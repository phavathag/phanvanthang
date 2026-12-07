#!/usr/bin/env python3
"""Project the exact authored guided cloze draft into a neutral review request."""
import hashlib
import json
from pathlib import Path
import sys
import unittest

DRAFT = Path(__file__).resolve().parents[1] / 'docs' / 'HSK1_GUIDED_GRAMMAR_01.json'
SIZE = 8494
DIGEST = 'df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd'
INSTRUCTIONS = (
    'Phản biện từng bài điền từ có hướng dẫn, tiếng Phổ thông chữ giản thể, '
    'dành cho người Việt. Không coi đây là đề thi chính thức. '
    'Chỉ sử dụng gói này và nguồn ngôn ngữ thực sự truy cập; '
    'không tìm bản biên soạn, đáp án hoặc nhận xét trước đó. '
    'Nếu đã xem bản gốc hay phân tích trước, ghi rõ mức độ tiếp xúc; '
    'không tự nhận phản biện mù khi đã biết đáp án. '
    'Trả lời Q01–Q10 theo thứ tự. Với từng lựa chọn 1–3, '
    'viết câu hoàn chỉnh, đánh giá riêng tính đúng ngữ pháp và độ tự nhiên '
    'trong một ngữ cảnh khả dĩ, rồi đánh giá mức phù hợp với instructionVi. '
    'Nêu lý do, nghĩa, chức năng, ngữ cảnh cần thêm và mức chắc chắn. '
    'Nêu mọi vị trí phù hợp với ý định, vị trí ưu tiên nếu có, '
    'cho phép nhiều đáp án hoặc chưa xác định; không ép chọn duy nhất. '
    'Cho câu ưu tiên, cung cấp Pinyin chính tả (thanh gốc), ghi chú '
    'thanh nhẹ/biến điệu khi nói, bản dịch tiếng Việt và giải thích. '
    'Nếu chưa có câu ưu tiên, ghi rõ lý do. Đánh giá cả chất lượng hướng dẫn '
    'và phương án nhiễu; đề xuất sửa nếu cần, tách đề xuất khỏi nguyên bản. '
    'Ghi nguồn cụ thể thực sự kiểm tra và điểm còn chưa chắc cho từng mục; '
    'nếu không truy cập được nguồn, ghi rõ. '
    'Không xác nhận cấp HSK, chấm điểm hay phê duyệt phát hành. '
    'Giữ phản hồi riêng, không đăng công khai.'
)


def project(raw):
    if len(raw) != SIZE or hashlib.sha256(raw).hexdigest() != DIGEST:
        raise ValueError('Pinned draft mismatch')
    draft = json.loads(raw)
    rows = draft['items']
    if (draft['status'] != 'draft-not-imported' or draft['approved'] is not False
            or draft['scorePolicy'] != 'none' or len(rows) != 10
            or [row['id'] for row in rows] != [f'G{i:02d}' for i in range(1, 11)]
            or any(len(row['options']) != 3 for row in rows)):
        raise ValueError('Unexpected draft shape')
    return {
        'schema': 'guided-cloze-blind-review-v1',
        'status': 'review-request-not-approved',
        'instructionsVi': INSTRUCTIONS,
        'items': [
            {'itemId': f'Q{i:02d}', 'instructionVi': row['instructionVi'],
             'cloze': row['cloze'], 'options': list(row['options'])}
            for i, row in enumerate(rows, 1)
        ],
    }


def encode(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + '\n').encode('utf-8')


def read_draft():
    with DRAFT.open('rb') as stream:
        return stream.read(SIZE + 1)


class PacketTests(unittest.TestCase):
    def setUp(self):
        self.raw = read_draft()
        self.rows = json.loads(self.raw)['items']
        self.packet = project(self.raw)

    def test_exact_projection(self):
        items = self.packet['items']
        self.assertEqual(len(items), 10)
        self.assertEqual(sum(len(row['options']) for row in items), 30)
        self.assertEqual([row['itemId'] for row in items], [f'Q{i:02d}' for i in range(1, 11)])
        for actual, source in zip(items, self.rows):
            self.assertEqual(actual['instructionVi'], source['instructionVi'])
            self.assertEqual(actual['cloze'], source['cloze'])
            self.assertEqual(actual['options'], source['options'])

    def test_field_allowlist(self):
        self.assertEqual(set(self.packet), {'schema', 'status', 'instructionsVi', 'items'})
        self.assertEqual(self.packet['status'], 'review-request-not-approved')
        for row in self.packet['items']:
            self.assertEqual(set(row), {'itemId', 'instructionVi', 'cloze', 'options'})

    def test_no_editorial_leaks(self):
        payload = encode(self.packet).decode('utf-8')
        for field in ('candidateAnswer', 'grammarPage', 'stemIds', 'optionIds',
                      'lexicalEvidence', 'pinyinPolicy', 'candidateLevel',
                      'explanationVi', 'meaningVi', 'readingMatch', 'cedictLine'):
            self.assertNotIn('"' + field + '"', payload)
        for source in self.rows:
            for field in ('pinyin', 'explanationVi', 'sentence'):
                self.assertNotIn(source[field], payload)
            self.assertNotIn('"' + source['id'] + '"', payload)
        self.assertNotIn(DIGEST, payload)

    def test_preserves_meaning_guidance_without_claiming_unique_answer(self):
        self.assertIn('instructionVi', self.packet['instructionsVi'])
        self.assertIn('không ép chọn duy nhất', self.packet['instructionsVi'])
        self.assertIn('mức độ tiếp xúc', self.packet['instructionsVi'])
        self.assertIn('tính đúng ngữ pháp và độ tự nhiên', self.packet['instructionsVi'])

    def test_deterministic_utf8_and_immutable_source(self):
        before = self.raw
        encoded = encode(self.packet)
        self.assertEqual(encoded, encode(project(self.raw)))
        self.assertEqual(json.loads(encoded), self.packet)
        self.assertTrue(encoded.endswith(b'\n'))
        self.assertEqual(read_draft(), before)

    def test_fail_closed_on_changed_bytes(self):
        edits = (b'', self.raw[:-1], self.raw + b'\n',
                 self.raw.replace(b'false', b'true ', 1),
                 self.raw.replace(b'none', b'NONE', 1),
                 b'X' + self.raw[1:])
        for raw in edits:
            with self.subTest(size=len(raw)), self.assertRaises(ValueError):
                project(raw)


def main():
    if sys.argv[1:] == ['--self-test']:
        suite = unittest.defaultTestLoader.loadTestsFromTestCase(PacketTests)
        return 0 if unittest.TextTestRunner(verbosity=2).run(suite).wasSuccessful() else 1
    if sys.argv[1:]:
        print('Usage: export-hsk1-guided-grammar-blind01.py [--self-test]', file=sys.stderr)
        return 2
    try:
        output = encode(project(read_draft()))
    except (OSError, ValueError, KeyError, TypeError):
        print('Cannot export exact pinned draft', file=sys.stderr)
        return 2
    sys.stdout.buffer.write(output)
    return 0


if __name__ == '__main__':
    sys.exit(main())
