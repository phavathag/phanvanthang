#!/usr/bin/env python3
"""Emit a neutral review packet from one exact authored draft; never approve/import."""
import hashlib
import json
from pathlib import Path
import sys
import unittest

DRAFT = Path(__file__).resolve().parents[1] / 'docs' / 'HSK5_CONTEXT_EXAMPLES_01.json'
SIZE = 4090
DIGEST = '6f48bd18b3cb81ce74f12b8f010d07fb0b4cc9b8e8274d34a1659798e36e59a0'
INSTRUCTIONS = (
    'Phản biện độc lập từng câu tiếng Phổ thông, chữ giản thể, dành cho người Việt. '
    'Chỉ dùng gói này và nguồn ngôn ngữ đáng tin cậy; không tra bản nháp/nhận xét/đáp án của người biên soạn. '
    'Nếu đã xem bản biên tập trước, hãy nói rõ và không nhận là phản biện mù. '
    'Trả lời đủ Q01–Q10 theo itemId, mỗi mục có Pinyin chính tả (thanh gốc), '
    'ghi chú biến điệu/thanh nhẹ khi nói nếu có, bản dịch tiếng Việt, nghĩa và chức năng của từ đích, '
    'nhận xét độ tự nhiên/ngữ pháp, cách sửa nếu cần, nguồn kiểm tra và điều còn chưa chắc. '
    'Không suy đoán khi thiếu chứng cứ; không xác nhận cấp HSK hoặc phê duyệt phát hành. '
    'Ghi nguồn cụ thể đã thực sự truy cập. Giữ phản hồi riêng, không đăng công khai.'
)


def packet(raw):
    if len(raw) != SIZE or hashlib.sha256(raw).hexdigest() != DIGEST:
        raise ValueError('Pinned draft mismatch')
    rows = json.loads(raw)['examples']
    return {
        'schema': 'context-blind-review-v1',
        'status': 'review-request-not-approved',
        'instructionsVi': INSTRUCTIONS,
        'items': [
            {'itemId': f'Q{i:02d}', 'target': row['target'], 'hanzi': row['hanzi']}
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
        self.rows = json.loads(self.raw)['examples']
        self.value = packet(self.raw)

    def test_exact_projection(self):
        items = self.value['items']
        self.assertEqual(len(items), 10)
        self.assertEqual([i['itemId'] for i in items], [f'Q{i:02d}' for i in range(1, 11)])
        self.assertEqual([(i['target'], i['hanzi']) for i in items],
                         [(r['target'], r['hanzi']) for r in self.rows])

    def test_allowlist(self):
        self.assertEqual(set(self.value), {'schema', 'status', 'instructionsVi', 'items'})
        self.assertEqual(self.value['status'], 'review-request-not-approved')
        for row in self.value['items']:
            self.assertEqual(set(row), {'itemId', 'target', 'hanzi'})

    def test_no_prior_answers(self):
        payload = encode(self.value).decode('utf-8')
        for row in self.rows:
            for field in ('pinyin', 'meaningVi', 'usageVi'):
                self.assertNotIn(row[field], payload)
            self.assertNotIn(str(row['referenceId']), payload)
            self.assertNotIn(str(row['cedictLine']), payload)
        self.assertNotIn(DIGEST, payload)

    def test_deterministic_utf8(self):
        encoded = encode(self.value)
        self.assertEqual(encoded, encode(packet(self.raw)))
        self.assertEqual(json.loads(encoded), self.value)
        self.assertTrue(encoded.endswith(b'\n'))

    def test_fail_closed_on_changed_bytes(self):
        for raw in (b'', self.raw[:-1], self.raw + b'\n',
                    self.raw.replace(b'false', b'true ', 1),
                    self.raw.replace(b'none', b'NONE', 1)):
            with self.subTest(size=len(raw)), self.assertRaises(ValueError):
                packet(raw)


def main():
    if sys.argv[1:] == ['--self-test']:
        suite = unittest.defaultTestLoader.loadTestsFromTestCase(PacketTests)
        return 0 if unittest.TextTestRunner().run(suite).wasSuccessful() else 1
    if sys.argv[1:]:
        print('Usage: export-hsk5-context-blind01.py [--self-test]', file=sys.stderr)
        return 2
    try:
        output = encode(packet(read_draft()))
    except (OSError, ValueError):
        print('Cannot export exact pinned draft', file=sys.stderr)
        return 2
    sys.stdout.buffer.write(output)
    return 0


if __name__ == '__main__':
    sys.exit(main())
