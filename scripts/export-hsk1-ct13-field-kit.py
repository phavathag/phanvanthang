#!/usr/bin/env python3
"""CT13 read-only role-isolated practice kit; draft, no learner scoring."""
import copy
import hashlib
import io
import json
from pathlib import Path
import sys
import zipfile

SOURCE = '2c60f4a8055943855033f467d91d46e0e0a92774feedd1277dc0e4f5070afcf3'
ROOT = Path(__file__).resolve().parent.parent
NUM = {3: '三', 5: '五', 6: '六', 7: '七', 8: '八', 9: '九'}

def sha(b):
    return hashlib.sha256(b).hexdigest()

def require(ok, msg):
    if not ok:
        raise ValueError(msg)

def load():
    b = (ROOT / 'docs/HSK1_TASK_BRIDGE_11.json').read_bytes()
    require(sha(b'blob ' + str(len(b)).encode() + b'\0' + b) == SOURCE, 'source blob')
    d = json.loads(b)
    validate(d)
    return d

def validate(d):
    require(d['format'] == 'pvt-hsk1-task-bridge-11-v1' and d['activityId'] == 'CT13' and d['status'] == 'draft-not-imported' and d['approved'] is False and d['scorePolicy'] == 'none', 'draft boundary')
    by = {v['hanzi']: v['pinyin'] for v in d['vocabulary']}
    require(len(by) == len(d['vocabulary']) == len({v['officialSerial'] for v in d['vocabulary']}) == 25 and all(1 <= v['officialSerial'] <= 300 for v in d['vocabulary']), 'lexical roster')
    require(not {'见面', '一起'}.intersection(by), 'out-of-level alternatives excluded')
    def line(l):
        end = '。' if l['zh'].endswith('。') else ''
        py = ' '.join(',' if t == '，' else by[t] for t in l['tokens']).replace(' ,', ',')
        require(l['zh'] == ''.join(l['tokens']) + end and l['pinyin'] == py[0].upper() + py[1:] + ('.' if end else ''), 'line projection')
    require(len(d['cards']) == 16 and len(d['notices']) == 8, 'roster')
    for i, c in enumerate(d['cards']):
        day = [6, 7][i // 8]
        period, hour = [('上午', 8), ('下午', 3)][i // 4 % 2]
        venue = ['学校', '大学'][i // 2 % 2]
        activity = ['唱歌', '看电影'][i % 2]
        date, time = '五月' + NUM[day] + '号', period + NUM[hour] + '点'
        require((c['id'], c['month'], c['day'], c['period'], c['hour'], c['venue'], c['activity']) == (chr(65+i), 5, day, period, hour, venue, activity), 'card facts')
        require([l['zh'] for l in c['fields']] == [date, time, venue, activity], 'card projection')
        require(c['introduction']['zh'] == date + time + '，我们在' + venue + activity + '。', 'intro facts')
        for l in c['fields'] + [c['introduction']]:
            line(l)
    for i, n in enumerate(d['notices']):
        venue, activity = [('电影院', '看电影'), ('书店', '读书')][i // 4]
        day = [8, 9][i // 2 % 2]
        period, hour = [('上午', 9), ('下午', 3)][i % 2]
        invite = '请来' + venue + activity + '。'
        require((n['id'], n['month'], n['day'], n['period'], n['hour'], n['venue'], n['activity']) == ('N' + str(i+1), 6, day, period, hour, venue, activity), 'notice facts')
        require(n['display'] == ['6月' + str(day) + '日', period + str(hour) + '点', invite], 'notice display')
        require([l['zh'] for l in n['reading']] == ['六月' + NUM[day] + '日', period + NUM[hour] + '点', invite], 'notice reading')
        for l in n['reading']:
            line(l)

def render(d):
    validate(d)
    sheets = {}
    def put(path, lines):
        require(path not in sheets, 'duplicate path')
        sheets[path] = ('\n'.join(lines) + '\n').encode('utf-8')
    put('roles/presenter.txt', ['Chỉ xem một thẻ kín. Bạn thuộc nhóm đã có kế hoạch. Dùng ngày, giờ hẹn, nơi và hoạt động để giới thiệu bằng tiếng Trung; không đọc mẫu, có thể diễn đạt khác hoặc dừng.'])
    put('roles/listener.txt', ['Không xem thẻ hoặc mẫu. Nghe người giới thiệu, ghi ngày/tháng, buổi/giờ, nơi và hoạt động trước khi đối chiếu. Nếu chỉ suy ra hoặc chưa rõ, ghi đúng nguồn; có thể xin nhắc lại hoặc dừng.'])
    put('roles/reader.txt', ['Chỉ xem một thông báo riêng. Dòng 1 ngày, dòng 2 giờ hẹn, dòng 3 lời mời do nơi đó đăng. Ghi bốn trường và diễn giải lời mời trước đối chiếu; không suy giờ bắt đầu chính thức, vé hay địa chỉ.'])
    for c in d['cards']:
        put('cards/' + c['id'] + '.txt', [l['zh'] for l in c['fields']])
        l = c['introduction']
        put('models/' + c['id'] + '.txt', [l['zh'], l['pinyin'], l['meaningVi'], 'Mẫu HSK1 theo dữ kiện; không ép nguyên văn. Giờ là lịch hẹn của nhóm, không xác nhận giờ bắt đầu chính thức.'])
    for n in d['notices']:
        put('notices/' + n['id'] + '.txt', n['display'])
        rows = []
        for l in n['reading']:
            rows += [l['zh'], l['pinyin'], l['meaningVi'], '']
        rows += ['Bốn trường: ngày/tháng; buổi/giờ; nơi; hoạt động.', 'Giờ hẹn theo ngữ cảnh; không suy giờ bắt đầu chính thức/kết thúc, vé hoặc địa chỉ.']
        put('reading-models/' + n['id'] + '.txt', rows)
    for i, v in enumerate(d['vocabulary'], 1):
        put('hints/%02d.txt' % i, [v['hanzi'], v['pinyin'], v['meaningVi']])
    put('GUIDE.txt', ['CT13 — DỰ THẢO AI / CHƯA NHẬP / CHƯA DUYỆT / KHÔNG CHẤM ĐIỂM', d['speakingRuleVi'], d['readingRuleVi'], 'Người tổ chức giữ ZIP, mã và roster. Chỉ đưa nội dung đúng vai, che tên tệp/mã; chọn riêng thẻ nói và thông báo đọc, không ghép mã. Ghi cách chọn và thứ tự thực tế, không gọi là độc lập ngẫu nhiên.', 'Người giới thiệu nhận thẻ trước, người nghe không thấy thẻ; ghi trước đối chiếu. Tháng cố định, buổi/giờ đi theo cặp; nơi và hoạt động nói kết hợp chéo. Hai nơi được quy ước khác nhau, không suy hai khái niệm luôn loại trừ nhau.', 'Giờ hẹn là lịch kế hoạch nhóm, không xác nhận giờ bắt đầu chính thức. Mẫu ngắn gắn giờ với hoạt động; không bắt buộc nêu gặp mặt rồi làm hoạt động. Chấp nhận cách nói tương đương, ghi khác biệt nếu có. Không đưa hai từ vượt cấp từ phản biện vào mẫu hoặc gợi ý bắt buộc.', 'Đọc riêng thông báo, nơi và hoạt động ghép cố định; nhận diện một trường có thể gợi trường kia. Chữ số Ả Rập và cách ghi ngày thay đổi đồng thời so với bộ nói, bố cục cố định; không đo tách riêng các ảnh hưởng. Nghĩa đọc sách và điểm nhìn bên mời đã được cung cấp theo ngữ cảnh.', 'Ghi nguồn nghe/đọc/suy ra/chưa rõ cho từng trường và từng thành phần nếu khác nhau; ghi nghe lại, tiếp xúc trước, gợi ý, tiết lộ sớm, dừng. Không suy hiểu độc lập chỉ vì nêu đúng.', 'Ghi lời nói thực tế nếu có, không đo nói tự phát. Giữ ghi nhận gốc; mở gợi ý/mẫu hoặc phiếu đối chiếu đọc khi cần hay sau lượt thử, ghi hỗ trợ. Đổi vai tùy ý, không ép đủ roster hoặc thu thông tin cá nhân.', 'Pinyin theo token từ điển, không xác nhận biến điệu/chính tả toàn câu, không có audio nghiệm thu, thử người học hoặc xác nhận HSK.'])
    put('records/listening.txt', ['Mã lượt do người tổ chức giữ: ____; ghi trước đối chiếu.', 'Tháng: ____ | nghe/suy ra/chưa rõ: ____; ngày: ____ | nghe/suy ra/chưa rõ: ____', 'Buổi: ____ | nghe/suy ra/chưa rõ: ____; giờ: ____ | nghe/suy ra/chưa rõ: ____', 'Nơi: ____ | nghe/suy ra/chưa rõ: ____', 'Hoạt động: ____ | nghe/suy ra/chưa rõ: ____', 'Tiếp xúc trước / nghe lại / gợi ý / tiết lộ sớm / dừng: ____'])
    put('records/introduction.txt', ['Mã lượt: ____; nội dung nói thực tế: ____', 'Ngày/tháng / buổi/giờ / nơi / hoạt động đã nêu: ____', 'Cách diễn đạt giờ hẹn và dữ kiện thêm (nếu có): ____', 'Xem thẻ / gợi ý / mẫu / tiếp xúc trước / dừng: ____', 'Không chấm điểm, không đo lời nói tự phát.'])
    put('records/reading.txt', ['Mã lượt: ____; ghi trước đối chiếu.', 'Tháng: ____ | đọc/suy ra/chưa rõ: ____; ngày: ____ | đọc/suy ra/chưa rõ: ____', 'Buổi: ____ | đọc/suy ra/chưa rõ: ____; giờ: ____ | đọc/suy ra/chưa rõ: ____', 'Nơi: ____ | đọc/suy ra/chưa rõ: ____', 'Hoạt động: ____ | đọc/suy ra/chưa rõ: ____', 'Diễn giải lời mời / giới hạn thông tin: ____', 'Dấu hiệu chữ số/bố cục/cặp cố định / tiếp xúc trước / hỗ trợ / dừng: ____'])
    put('records/organizer.txt', ['Chỉ người tổ chức giữ. Ghi thứ tự thật, đã thử/dừng/chưa thử, mức hỗ trợ; không ép đủ lượt.', 'Thẻ nói: ' + ' | '.join(chr(65+i) + ': ____' for i in range(16)), 'Thông báo: ' + ' | '.join('N%d: ____' % i for i in range(1,9)), 'Cách chọn / thứ tự / lượt lặp / tiết lộ trước: ____'])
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
    for c in d['cards']:
        match('cards/' + c['id'] + '.txt', [l['zh'] for l in c['fields']])
        l = c['introduction']
        require(sheets['models/' + c['id'] + '.txt'].decode('utf-8').splitlines()[:3] == [l['zh'], l['pinyin'], l['meaningVi']], 'intro model projection')
        checks += 1
    for n in d['notices']:
        match('notices/' + n['id'] + '.txt', n['display'])
        rows = sheets['reading-models/' + n['id'] + '.txt'].decode('utf-8').splitlines()
        require(all(rows[j*4:j*4+3] == [l['zh'], l['pinyin'], l['meaningVi']] for j,l in enumerate(n['reading'])), 'reading model projection')
        checks += 1
    for i, v in enumerate(d['vocabulary'], 1):
        match('hints/%02d.txt' % i, [v['hanzi'], v['pinyin'], v['meaningVi']])
    for role in ('presenter', 'listener', 'reader'):
        text = sheets['roles/' + role + '.txt'].decode('utf-8')
        require(all(c['introduction']['zh'] not in text for c in d['cards']) and all(l not in text for n in d['notices'] for l in n['display']) and all(l['zh'] not in text for c in d['cards'] for l in c['fields']), 'role isolation')
        checks += 1
    require(checks == 76 and len(sheets) == 81, 'sheet counts')
    require(all(word not in b.decode('utf-8') for b in sheets.values() for word in ('见面', '一起')), 'out-of-level alternatives leaked')
    mutations = [lambda x: x.update(approved=True), lambda x: x.update(status='approved'), lambda x: x.update(scorePolicy='numeric'), lambda x: x['vocabulary'].pop(), lambda x: x['vocabulary'][0].update(officialSerial=472), lambda x: x['vocabulary'][0].update(hanzi='一起'), lambda x: x['cards'].pop(), lambda x: x['cards'][0].update(day=7), lambda x: x['cards'][0]['fields'][2].update(zh='大学'), lambda x: x['cards'][0]['introduction'].update(zh='我们五月六号上午八点在学校见面，一起唱歌。'), lambda x: x['cards'][0]['introduction'].update(pinyin='Wǒmen.'), lambda x: x['notices'].pop(), lambda x: x['notices'][0].update(hour=3), lambda x: x['notices'][0]['display'].append('2026年'), lambda x: x['notices'][0]['reading'][2].update(zh='请来书店读书。'), lambda x: x['notices'][0]['reading'][0].update(pinyin='Liù yuè jiǔ rì')]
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
        require(z.testzip() is None and len(z.namelist()) == len(set(z.namelist())) == 82, 'ZIP inventory/CRC')
        require(all(z.read(p) == v for p,v in sheets.items()), 'ZIP readback')
        require(z.read('SHA256SUMS.txt').decode().splitlines() == [sha(v) + '  ' + p for p,v in sorted(sheets.items())], 'manifest readback')
    return dict(projections=checks, negativeControls=len(mutations), zipEntries=82, manifestHashes=81, bytes=len(b), sha256=sha(b), status='draft-not-approved-no-score')

if __name__ == '__main__':
    if sys.argv[1:] not in (['--self-test'], ['--zip']):
        raise SystemExit('use --self-test or --zip')
    data = load()
    if sys.argv[1] == '--self-test':
        print(json.dumps(self_test(data), sort_keys=True))
    else:
        sys.stdout.buffer.write(pack(render(data)))
