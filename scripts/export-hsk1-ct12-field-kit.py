#!/usr/bin/env python3
"""CT12 draft-only role-isolated field kit. Read-only; no learner scoring."""
import copy
import hashlib
import io
import json
from pathlib import Path
import sys
import zipfile

SOURCE = 'f6e738bda3aab3c37d1c2095b0012c48c1df408922ba2b6a6aa91fd3bb24b19e'
ROOT = Path(__file__).resolve().parent.parent

def sha(b):
    return hashlib.sha256(b).hexdigest()

def require(ok, msg):
    if not ok:
        raise ValueError(msg)

def load():
    b = (ROOT / 'docs/HSK1_TASK_BRIDGE_10.json').read_bytes()
    require(sha(b'blob ' + str(len(b)).encode() + b'\0' + b) == SOURCE, 'source blob')
    d = json.loads(b)
    validate(d)
    return d

def validate(d):
    require(d['format'] == 'pvt-hsk1-task-bridge-10-v1' and d['activityId'] == 'CT12' and d['status'] == 'draft-not-imported' and d['approved'] is False and d['scorePolicy'] == 'none', 'draft boundary')
    vocab = d['vocabulary'] + d['derivedForms']
    by = {v['hanzi']: v['pinyin'] for v in vocab}
    require(len(d['vocabulary']) == 17 and len(d['derivedForms']) == 2 and len(by) == 19, 'vocabulary')
    require(all('officialSerial' not in v for v in d['derivedForms']), 'derived boundary')
    def line(l):
        end = l['zh'][-1] if l['zh'][-1] in '。？' else ''
        py = ' '.join(',' if t == '，' else by[t] for t in l['tokens']).replace(' ,', ',')
        require(l['zh'] == ''.join(l['tokens']) + end and l['pinyin'] == py[0].upper() + py[1:] + {'。': '.', '？': '?', '': ''}[end], 'line projection')
    require(len(d['questions']) == 6 and len(d['cards']) == len(d['signs']) == 8, 'roster')
    for i, q in enumerate(d['questions']):
        place = ['超市', '电影院'][i // 3]
        guess = [None, '前边', '后边'][i % 3]
        qid = 'Q' + str(i // 3 + 1) + 'OFB'[i % 3]
        require((q['id'], q['place'], q['guess'], q['kind']) == (qid, place, guess, 'open' if guess is None else 'confirm'), 'question facts')
        require(q['line']['zh'] == '请问，' + place + ('在哪儿？' if guess is None else '在学校' + guess + '吗？'), 'question text')
        line(q['line'])
    for i, c in enumerate(d['cards']):
        place = ['超市', '电影院'][i // 4]
        direction = ['前边', '后边'][i // 2 % 2]
        size = ['大', '小'][i % 2]
        location = '学校' + direction
        require((c['id'], c['place'], c['anchor'], c['direction'], c['size']) == ('ABCDEFGH'[i], place, '学校', direction, size), 'card facts')
        require([l['zh'] for l in c['fields']] == [place, location, size], 'card projection')
        qs = [q for q in d['questions'] if q['place'] == place]
        require([m['questionId'] for m in c['models']] == [q['id'] for q in qs], 'reply ids')
        for q, m in zip(qs, c['models']):
            verdict = None if q['guess'] is None else q['guess'] == direction
            prefix = '' if verdict is None else '对，' if verdict else '不对，'
            require(m['verdict'] is verdict and m['line']['zh'] == prefix + '在' + location + '。', 'reply facts')
        require(c['introduction']['zh'] == place + '在' + location + '，很' + size + '。', 'intro facts')
        for l in c['fields'] + [m['line'] for m in c['models']] + [c['introduction']]:
            line(l)
    for i, s in enumerate(d['signs']):
        place = ['医院', '书店'][i // 4]
        anchor = ['学校', '电影院'][i // 2 % 2]
        direction = ['前边', '后边'][i % 2]
        require((s['id'], s['place'], s['anchor'], s['direction']) == ('S' + str(i + 1), place, anchor, direction), 'sign facts')
        require(s['display'] == [place, anchor + direction] and [l['zh'] for l in s['reading']] == s['display'], 'sign projection')
        for l in s['reading']:
            line(l)

def render(d):
    validate(d)
    sheets = {}
    def put(path, lines):
        require(path not in sheets, 'duplicate path')
        sheets[path] = ('\n'.join(lines) + '\n').encode('utf-8')
    put('roles/asker.txt', ['Chỉ nhận một câu hỏi riêng về đúng nơi cần tìm; không xem thẻ người đáp. Hỏi rồi ghi vị trí, mốc và kết quả xác nhận nếu có trước khi đối chiếu.'])
    put('roles/responder.txt', ['Chỉ xem thẻ riêng. Trả lời đúng câu đang được hỏi; nếu dự đoán sai, sửa vị trí. Kích thước dành cho lượt giới thiệu riêng. Có thể diễn đạt cách khác hoặc dừng.'])
    put('roles/reader.txt', ['Chỉ xem một biển riêng. Dòng 1 là nơi cần tìm, dòng 2 là mốc và phương vị của nơi đó. Ghi ba trường trước khi xem nghĩa; không suy lộ trình.'])
    for q in d['questions']:
        put('questions/' + q['id'] + '.txt', [q['line']['zh']])
    questions = {q['id']: q for q in d['questions']}
    for c in d['cards']:
        put('cards/' + c['id'] + '.txt', [l['zh'] for l in c['fields']])
        rows = []
        for m in c['models']:
            q = questions[m['questionId']]
            l = m['line']
            rows += [q['line']['zh'], l['zh'], l['pinyin'], l['meaningVi'], '']
        l = c['introduction']
        rows += ['Giới thiệu riêng:', l['zh'], l['pinyin'], l['meaningVi'], 'Mẫu tham khảo; chấp nhận cách diễn đạt tương đương. Các câu hỏi thay thế nhau, không phải ba dữ kiện độc lập.']
        put('models/' + c['id'] + '.txt', rows)
    for s in d['signs']:
        put('signs/' + s['id'] + '.txt', s['display'])
    for i, v in enumerate(d['vocabulary'] + d['derivedForms'], 1):
        put('hints/%02d.txt' % i, [v['hanzi'], v['pinyin'], v['meaningVi']])
    put('GUIDE.txt', ['CT12 — DỰ THẢO AI / CHƯA NHẬP / CHƯA DUYỆT / KHÔNG CHẤM ĐIỂM', d['scenarioRuleVi'], d['readingRuleVi'], 'Người tổ chức giữ ZIP, mã và toàn bộ roster. Chỉ đưa nội dung đúng vai, che tên tệp/mã; chọn riêng thẻ và biển, không nối mã hay áp thứ tự cố định. Ghi cách chọn và thứ tự thực tế; không gọi là độc lập ngẫu nhiên nếu chưa xác lập.', 'Thống nhất mặt trước/mặt sau của từng mốc liên quan, cả trường học và rạp chiếu phim ở bộ đọc. Không quy chiếu theo hướng nhìn của người hỏi.', 'Mỗi lượt chỉ đưa một câu hỏi đúng nơi trên thẻ. Câu xác nhận nêu dự đoán chứ không nêu dữ kiện thật; kết quả phụ thuộc cả câu hỏi lẫn thẻ. Nếu sai, sửa vị trí. Nếu lặp thẻ/câu, ghi tiếp xúc trước.', 'Mốc trường học và nơi cần tìm đã được cung cấp trong tình huống hỏi; không coi là dữ kiện nghe độc lập. Tám thẻ chỉ có bốn cấu hình vị trí; kích thước dùng riêng cho giới thiệu. Ghi tiết lộ sớm và nguồn nghe/suy ra/chưa rõ.', 'Giới thiệu nơi chốn từ thẻ: nơi, mốc/phương vị, kích thước. Chấp nhận cách nói phù hợp, kể cả tồn hiện; không ép nguyên văn, không suy duy nhất một cơ sở, không thêm sở thích hoặc lộ trình. Ghi đã nghe/đọc trước và nội dung thực nói.', 'Biển hai dòng chỉ là mẫu giả lập theo quy ước. Chọn riêng một biển, ghi nơi/mốc/phương vị trước đối chiếu; ghi dấu hiệu vị trí dòng và mã đã biết, tiếp xúc trước. Không tự thêm nhãn hoặc mũi tên, không coi là biển thật.', 'Đổi vai nếu muốn; cho phép dừng, giữ bản ghi trước đối chiếu, ghi hỗ trợ và khác biệt riêng. Không ép đủ tổ hợp; không thu thông tin cá nhân. Mẫu và gợi ý chỉ mở sau ghi nhận hoặc khi cần, ghi mức hỗ trợ.', 'Pinyin theo token từ điển, không xác nhận biến điệu/chính tả toàn câu. Không có audio nghiệm thu, quan sát người học, xác nhận chuẩn HSK hay hiệu quả.'])
    put('records/listening.txt', ['Mã lượt do người tổ chức giữ: ____; ghi trước đối chiếu.', 'Nơi cần tìm đã cung cấp: ____; mốc trường học đã cung cấp: ____', 'Dạng hỏi mở/xác nhận: ____; dự đoán nếu có: ____', 'Vị trí thật theo hồi đáp: ____ | nghe/suy ra/chưa rõ: ____', 'Mốc nhắc lại (nếu có): ____ | nghe/suy ra/chưa rõ/đã cung cấp: ____', 'Xác nhận đúng/sai/không áp dụng: ____ | nghe/suy ra/chưa rõ: ____', 'Tiếp xúc trước / nghe lại / gợi ý / tiết lộ sớm / dừng: ____'])
    put('records/introduction.txt', ['Mã lượt: ____; nội dung nói thực tế: ____', 'Nơi / mốc / phương vị / kích thước đã nêu: ____', 'Đã nghe/đọc trước / xem thẻ / hỗ trợ / mẫu / dừng: ____', 'Không chấm điểm, không đo lời nói tự phát.'])
    put('records/reading.txt', ['Mã lượt: ____; ghi trước đối chiếu.', 'Nơi cần tìm: ____ | đọc/suy ra/chưa rõ: ____', 'Mốc: ____ | đọc/suy ra/chưa rõ: ____', 'Phương vị: ____ | đọc/suy ra/chưa rõ: ____', 'Bố cục/mã đã biết / tiếp xúc trước / gợi ý / dừng: ____'])
    put('records/organizer.txt', ['Chỉ người tổ chức giữ. Ghi thẻ, dạng câu và thứ tự thật; đã thử/dừng/chưa thử, tiếp xúc và hỗ trợ; không ép đủ lượt.', 'Thẻ: ' + ' | '.join(x + ': ____' for x in 'ABCDEFGH'), 'Câu hỏi: ' + ' | '.join(q['id'] + ': ____' for q in d['questions']), 'Biển: ' + ' | '.join('S%d: ____' % n for n in range(1, 9)), 'Cách chọn / thứ tự / lượt lặp / tiết lộ sớm: ____'])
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
    for q in d['questions']:
        match('questions/' + q['id'] + '.txt', [q['line']['zh']])
    for c in d['cards']:
        match('cards/' + c['id'] + '.txt', [l['zh'] for l in c['fields']])
        rows = sheets['models/' + c['id'] + '.txt'].decode('utf-8').splitlines()
        qs = [q for q in d['questions'] if q['place'] == c['place']]
        require([rows[j] for j in (0, 5, 10)] == [q['line']['zh'] for q in qs] and [rows[j] for j in (1, 6, 11, 16)] == [m['line']['zh'] for m in c['models']] + [c['introduction']['zh']], 'model projection')
        for j, l in zip((1, 6, 11, 16), [m['line'] for m in c['models']] + [c['introduction']]):
            require(rows[j+1:j+3] == [l['pinyin'], l['meaningVi']], 'model hints')
        checks += 1
    for s in d['signs']:
        match('signs/' + s['id'] + '.txt', s['display'])
    for i, v in enumerate(d['vocabulary'] + d['derivedForms'], 1):
        match('hints/%02d.txt' % i, [v['hanzi'], v['pinyin'], v['meaningVi']])
    for role in ('asker', 'responder', 'reader'):
        text = sheets['roles/' + role + '.txt'].decode('utf-8')
        require(all(q['line']['zh'] not in text for q in d['questions']) and all(m['line']['zh'] not in text for c in d['cards'] for m in c['models']), 'role isolation')
        checks += 1
    require(checks == 52 and len(sheets) == 57, 'sheet count')
    mutations = [lambda x: x.update(approved=True), lambda x: x.update(status='approved'), lambda x: x.update(scorePolicy='numeric'), lambda x: x['derivedForms'][0].update(officialSerial=301), lambda x: x['questions'].pop(), lambda x: x['questions'][1].update(guess='后边'), lambda x: x['cards'].pop(), lambda x: x['cards'][0].update(size='小'), lambda x: x['cards'][0]['fields'][1].update(zh='学校后边'), lambda x: x['cards'][0]['models'][1].update(verdict=False), lambda x: x['cards'][0]['models'][2]['line'].update(zh='不对。'), lambda x: x['cards'][0]['introduction'].update(zh='超市很大。'), lambda x: x['signs'][0]['display'].append('北京'), lambda x: x['signs'][0]['reading'][1].update(pinyin='Xuéxiào hòubian')]
    for mutate in mutations:
        x = copy.deepcopy(d)
        mutate(x)
        try:
            render(x)
        except (ValueError, KeyError, IndexError):
            continue
        raise ValueError('invalid mutation accepted')
    b = pack(sheets)
    require(b == pack(render(d)), 'determinism')
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        require(z.testzip() is None and len(z.namelist()) == len(set(z.namelist())) == 58, 'ZIP inventory/CRC')
        require(all(z.read(p) == v for p, v in sheets.items()), 'ZIP readback')
        require(z.read('SHA256SUMS.txt').decode().splitlines() == [sha(v) + '  ' + p for p, v in sorted(sheets.items())], 'manifest readback')
    return dict(projections=checks, negativeControls=len(mutations), zipEntries=58, manifestHashes=57, bytes=len(b), sha256=sha(b), status='draft-not-approved-no-score')

if __name__ == '__main__':
    if sys.argv[1:] not in (['--self-test'], ['--zip']):
        raise SystemExit('use --self-test or --zip')
    data = load()
    if sys.argv[1] == '--self-test':
        print(json.dumps(self_test(data), sort_keys=True))
    else:
        sys.stdout.buffer.write(pack(render(data)))
