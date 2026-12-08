#!/usr/bin/env python3
"""CT11 draft-only, read-only role-isolated field kit. No learner scoring."""
import copy
import hashlib
import io
import json
from pathlib import Path
import sys
import zipfile

SOURCE = '94465827e84a6aecf3186aad43b8b060ac4609d7abf40f0cf983eeb23c96a933'
ROOT = Path(__file__).resolve().parent.parent

def sha(b):
    return hashlib.sha256(b).hexdigest()

def require(ok, message):
    if not ok:
        raise ValueError(message)

def load():
    b = (ROOT / 'docs/HSK1_TASK_BRIDGE_09.json').read_bytes()
    require(sha(b'blob ' + str(len(b)).encode() + b'\0' + b) == SOURCE, 'source blob')
    d = json.loads(b)
    validate(d)
    return d

def validate(d):
    require(d['format'] == 'pvt-hsk1-task-bridge-09-v1' and d['activityId'] == 'CT11' and d['status'] == 'draft-not-imported' and d['approved'] is False and d['scorePolicy'] == 'none', 'draft boundary')
    require([q['id'] for q in d['questions']] == ['Q1', 'Q2', 'Q3'], 'question ids')
    require([q['line']['zh'] for q in d['questions']] == ['你明天去哪里？', '你怎么去？', '你几点去？'], 'questions')
    by = {v['hanzi']: v['pinyin'] for v in d['vocabulary']}
    require(len(by) == len(d['vocabulary']) == 18, 'lexical roster')
    require(len(d['cards']) == len(d['reading']) == 8, 'rosters')
    def line(l):
        end = l['zh'][-1] if l['zh'][-1] in '。？' else ''
        py = ' '.join(by[t] for t in l['tokens'])
        require(l['zh'] == ''.join(l['tokens']) + end and l['pinyin'] == py[0].upper() + py[1:] + {'。': '.', '？': '?', '': ''}[end], 'line reconstruction')
    for q in d['questions']:
        line(q['line'])
    for i, c in enumerate(d['cards']):
        dest = ['学校', '医院'][i // 4]
        mode = ['出租车', '火车'][i // 2 % 2]
        hour = [7, 8][i % 2]
        time = '上午' + ['七', '八'][i % 2] + '点'
        require((c['id'], c['destination'], c['transport'], c['hour']) == ('ABCDEFGH'[i], dest, mode, hour), 'card facts')
        require([l['zh'] for l in c['fields']] == [dest, mode, time], 'card projection')
        require([m['questionId'] for m in c['models']] == ['Q1', 'Q2', 'Q3'], 'reply ids')
        require([m['line']['zh'] for m in c['models']] == ['我去' + dest + '。', '坐' + mode + '。', time + '。'], 'reply facts')
        require(c['introduction']['zh'] == '我明天' + time + '坐' + mode + '去' + dest + '。', 'intro facts')
        for l in c['fields'] + [m['line'] for m in c['models']] + [c['introduction']]:
            line(l)
    for i, r in enumerate(d['reading']):
        mode = ['火车', '飞机'][i // 4]
        period = ['上午', '晚上'][i // 2 % 2]
        hour = [7, 8][i % 2]
        require((r['id'], r['transport'], r['period'], r['hour']) == ('L' + str(i + 1), mode, period, hour), 'reading facts')
        require(r['display'] == [mode, period + str(hour) + '点'], 'display')
        require([l['zh'] for l in r['reading']] == [mode, period + ['七', '八'][i % 2] + '点'], 'reading projection')
        for l in r['reading']:
            line(l)

def render(d):
    validate(d)
    sheets = {}
    def put(path, lines):
        require(path not in sheets, 'duplicate path')
        sheets[path] = ('\n'.join(lines) + '\n').encode('utf-8')
    put('roles/asker.txt', [q['line']['zh'] for q in d['questions']])
    put('roles/traveler.txt', ['Chỉ xem một thẻ riêng do người tổ chức đưa. Trả lời từng câu theo dữ kiện, không đọc mẫu. Sau đó giới thiệu chuyến đi ngày mai từ thẻ; có thể nói cách khác hoặc dừng.'])
    put('roles/reader.txt', ['Chỉ xem một phiếu riêng. Dòng 1 là phương tiện; dòng 2 là buổi và giờ khởi hành theo lịch giả định. Ghi trước khi đối chiếu; không suy ngày, tuyến, giờ đến hay vé.'])
    for c in d['cards']:
        put('cards/' + c['id'] + '.txt', [l['zh'] for l in c['fields']])
        rows = []
        for q, m in zip(d['questions'], c['models']):
            rows += [q['line']['zh'], m['line']['zh'], m['line']['pinyin'], m['line']['meaningVi'], '']
        l = c['introduction']
        rows += ['Giới thiệu riêng:', l['zh'], l['pinyin'], l['meaningVi'], 'Mẫu tham khảo; chấp nhận hồi đáp ngắn hoặc đầy đủ tương đương.']
        put('models/' + c['id'] + '.txt', rows)
    for r in d['reading']:
        put('reading/' + r['id'] + '.txt', r['display'])
    for i, v in enumerate(d['vocabulary'], 1):
        put('hints/%02d.txt' % i, [v['hanzi'], v['pinyin'], v['meaningVi']])
    put('GUIDE.txt', ['CT11 — DỰ THẢO AI / CHƯA NHẬP / CHƯA DUYỆT / KHÔNG CHẤM ĐIỂM', d['scenarioRuleVi'], d['readingRuleVi'], 'Người tổ chức giữ ZIP và mã thẻ; chỉ đưa nội dung đúng vai, từng thẻ/phiếu, không lộ tên tệp, bảng tổ hợp, mẫu hoặc gợi ý.', 'Hỏi theo thứ tự; nếu người trả lời nêu nhiều trường sớm, ghi tiết lộ sớm. Người hỏi ghi nguồn từng dữ kiện trước khi đối chiếu.', 'Ngày mai đã cho từ ngữ cảnh; buổi sáng cố định ở thẻ nói. 怎么去 hỏi cách đi nói chung; ở đây hỏi phương tiện chính. 几点去 hỏi giờ bắt đầu lượt đi theo quy ước. Không suy tuyến trực tiếp.', 'Giới thiệu riêng sau hỏi đáp; ghi đã nghe/đọc trước, mức hỗ trợ và nội dung thực nói. Không dùng mẫu trước khi ghi. Không đo lời nói tự phát.', 'Chọn riêng phiếu đọc, không nối mã với thẻ nói; ghi trước gloss. Ưu tiên khác dữ kiện nếu có thể, không gọi là độc lập ngẫu nhiên. Bố cục và chữ số có thể gợi đáp án.', 'Đổi vai tùy ý; cho phép dừng, giữ ghi nhận gốc; không ép hết roster, không ghi dữ liệu cá nhân. Gợi ý và mẫu chỉ dùng khi cần và ghi hỗ trợ.', 'Pinyin theo token từ điển, không xác nhận biến điệu/chính tả nói. Không có audio nghiệm thu, quan sát người học hoặc xác nhận HSK.'])
    put('records/listening.txt', ['Ghi trước đối chiếu; mã lượt: ____; ngày mai được cung cấp: ____', 'Nơi đến: ____ | nghe/suy ra/chưa rõ: ____', 'Phương tiện: ____ | nghe/suy ra/chưa rõ: ____', 'Buổi: ____ | nghe/suy ra/chưa rõ: ____', 'Giờ: ____ | nghe/suy ra/chưa rõ: ____', 'Tiếp xúc trước / gợi ý / nghe lại / tiết lộ sớm / dừng: ____'])
    put('records/introduction.txt', ['Mã lượt: ____; nội dung nói nguyên văn nếu có: ____', 'Ngày / buổi / giờ / phương tiện / đích đến đã nêu: ____', 'Đã nghe/đọc trước / xem thẻ / gợi ý / mẫu / dừng: ____', 'Không chấm điểm, không đo lời nói tự phát.'])
    put('records/reading.txt', ['Ghi trước đối chiếu; mã lượt: ____', 'Phương tiện: ____ | đọc/suy ra/chưa rõ: ____', 'Buổi: ____ | đọc/suy ra/chưa rõ: ____', 'Giờ: ____ | đọc/suy ra/chưa rõ: ____', 'Dấu hiệu chữ số/vị trí / tiếp xúc trước / hỗ trợ / dừng: ____'])
    put('records/organizer.txt', ['Chỉ người tổ chức giữ. Ghi thứ tự thực tế, đã thử/dừng/chưa thử, tiếp xúc và hỗ trợ; không bắt buộc hoàn thành.', 'Thẻ nói: ' + ' | '.join(x + ': ____' for x in 'ABCDEFGH'), 'Phiếu đọc: ' + ' | '.join('L%d: ____' % n for n in range(1, 9)), 'Thứ tự / cách chọn / lượt lặp / tiết lộ trước: ____'])
    return sheets

def pack(sheets):
    files = dict(sheets)
    files['SHA256SUMS.txt'] = ''.join(sha(b) + '  ' + p + '\n' for p, b in sorted(sheets.items())).encode('utf-8')
    out = io.BytesIO()
    with zipfile.ZipFile(out, 'w', compression=zipfile.ZIP_STORED) as z:
        for p, b in sorted(files.items()):
            info = zipfile.ZipInfo(p, (2026, 12, 8, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info, b)
    return out.getvalue()

def self_test(d):
    sheets = render(d)
    checks = 0
    def match(path, lines):
        nonlocal checks
        require(sheets[path].decode('utf-8').splitlines() == lines, 'sheet ' + path)
        checks += 1
    match('roles/asker.txt', [q['line']['zh'] for q in d['questions']])
    for c in d['cards']:
        match('cards/' + c['id'] + '.txt', [l['zh'] for l in c['fields']])
        lines = sheets['models/' + c['id'] + '.txt'].decode('utf-8').splitlines()
        require([lines[j] for j in (0, 5, 10)] == [q['line']['zh'] for q in d['questions']] and [lines[j] for j in (1, 6, 11, 16)] == [m['line']['zh'] for m in c['models']] + [c['introduction']['zh']], 'model projection')
        checks += 1
    for r in d['reading']:
        match('reading/' + r['id'] + '.txt', r['display'])
    for i, v in enumerate(d['vocabulary'], 1):
        match('hints/%02d.txt' % i, [v['hanzi'], v['pinyin'], v['meaningVi']])
    for role in ('traveler', 'reader'):
        require(all(q['line']['zh'].encode() not in sheets['roles/' + role + '.txt'] for q in d['questions']), 'role isolation')
        checks += 1
    require(checks == 45 and len(sheets) == 50, 'sheet counts')
    changes = [lambda x: x.update(approved=True), lambda x: x.update(status='approved'), lambda x: x.update(scorePolicy='numeric'), lambda x: x['questions'].pop(), lambda x: x['cards'].pop(), lambda x: x['cards'][0].update(hour=8), lambda x: x['cards'][0]['fields'][1].update(zh='飞机'), lambda x: x['cards'][0]['models'][0].update(questionId='Q2'), lambda x: x['cards'][0]['introduction'].update(zh='我去学校。'), lambda x: x['reading'][0]['display'].append('北京'), lambda x: x['reading'][0].update(period='晚上'), lambda x: x['reading'][0]['reading'][1].update(pinyin='Shàngwǔ bā diǎn')]
    for change in changes:
        x = copy.deepcopy(d)
        change(x)
        try:
            render(x)
        except (ValueError, KeyError, IndexError):
            continue
        raise ValueError('invalid mutation accepted')
    b = pack(sheets)
    require(b == pack(render(d)), 'determinism')
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        require(z.testzip() is None and len(z.namelist()) == 51 and len(set(z.namelist())) == 51, 'zip inventory/CRC')
        require(all(z.read(p) == v for p, v in sheets.items()), 'zip readback')
        require(z.read('SHA256SUMS.txt').decode().splitlines() == [sha(v) + '  ' + p for p, v in sorted(sheets.items())], 'manifest readback')
    return {'projections': checks, 'negativeControls': len(changes), 'zipEntries': 51, 'manifestHashes': 50, 'bytes': len(b), 'sha256': sha(b), 'status': 'draft-not-approved-no-score'}

if __name__ == '__main__':
    if sys.argv[1:] not in (['--self-test'], ['--zip']):
        raise SystemExit('use --self-test or --zip')
    data = load()
    if sys.argv[1] == '--self-test':
        print(json.dumps(self_test(data), sort_keys=True))
    else:
        sys.stdout.buffer.write(pack(render(data)))
