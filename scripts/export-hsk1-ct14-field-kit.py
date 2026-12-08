#!/usr/bin/env python3
"""CT14 read-only field kit; shared models, no scores or audio."""
import copy
import hashlib
import io
import json
from pathlib import Path
import sys
import zipfile

SOURCE = '5849b4f0efdb0849c21b532d928c49a329badf4d0b8f65812cd5799c7ced0935'
ROOT = Path(__file__).resolve().parent.parent
KEYS = ('job', 'place', 'time', 'preference')


def sha(b):
    return hashlib.sha256(b).hexdigest()


def require(ok, msg):
    if not ok:
        raise ValueError(msg)


def load():
    b = (ROOT / 'docs/HSK1_TASK_BRIDGE_12.json').read_bytes()
    require(sha(b'blob ' + str(len(b)).encode() + b'\0' + b) == SOURCE, 'source blob')
    d = json.loads(b)
    validate(d)
    return d


def validate(d):
    require(d['format'] == 'pvt-hsk1-task-bridge-12-v1' and d['activityId'] == 'CT14' and d['status'] == 'draft-not-imported' and d['approved'] is False and d['scorePolicy'] == 'none' and d['audio'] is None, 'draft boundary')
    v = {x['hanzi']: x['pinyin'] for x in d['vocabulary']}
    require(len(v) == len(d['vocabulary']) == len({x['officialSerial'] for x in d['vocabulary']}) == 22 and all(1 <= x['officialSerial'] <= 300 for x in d['vocabulary']), 'vocabulary')
    def line(l, field, zh):
        end = zh[-1] if zh[-1] in '。？' else ''
        py = ' '.join(v[t] for t in l['tokens'])
        require(l['field'] == field and l['zh'] == zh == ''.join(l['tokens']) + end and l['pinyin'] == py[0].upper() + py[1:] + {'。': '.', '？': '?', '': ''}[end] and l['meaningVi'].strip(), 'line projection')
    require(len(d['questions']) == 4 and len(d['cards']) == 8, 'roster')
    for q,k,z in zip(d['questions'], KEYS, ('你做什么工作？', '你在哪儿工作？', '你几点上班？', '你喜欢你的工作吗？')):
        line(q,k,z)
    for i,c in enumerate(d['cards']):
        job,place = ('老师','学校') if i < 4 else ('医生','医院')
        hour,num = (8,'八') if i % 4 < 2 else (9,'九')
        likes = i % 2 == 0
        pref = '喜欢' if likes else '不喜欢'
        time = '上午' + num + '点'
        require((c['id'],c['job'],c['place'],c['period'],c['hour'],c['likes']) == (chr(65+i),job,place,'上午',hour,likes) and len(c['fields']) == len(c['responses']) == 4, 'card facts')
        for l,k,z in zip(c['fields'],KEYS,(job,place,time,pref)):
            line(l,k,z)
        for l,k,z in zip(c['responses'],KEYS,('我是'+job+'。','我在'+place+'工作。','我'+time+'上班。','我'+pref+'我的工作。')):
            line(l,k,z)


def render(d):
    validate(d)
    s = {}
    def put(path, lines):
        require(path not in s, 'duplicate path')
        s[path] = ('\n'.join(lines) + '\n').encode('utf-8')
    put('roles/asker.txt', ['Chỉ nhận phiếu câu hỏi, không xem thẻ kín hoặc mẫu. Hỏi theo thứ tự tự chọn; ghi dữ kiện trước đối chiếu, có thể đổi vai hoặc dừng.'])
    put('roles/speaker.txt', ['Chỉ nhận một thẻ kín. Nhập vai giả định, không cung cấp thông tin thật. Trả lời câu đang được hỏi hoặc giới thiệu bốn trường ở lượt riêng; chấp nhận cách nói và thứ tự tương đương, có thể dừng.'])
    put('roles/listener.txt', ['Không xem chữ, thẻ hoặc mẫu. Lượt nghe câu hỏi: ghi loại thông tin được hỏi, không bắt buộc trả lời tiếng Trung. Lượt nghe giới thiệu: ghi dữ kiện trước đối chiếu và nguồn nghe/suy ra/chưa rõ. Có thể xin nhắc lại hoặc dừng.'])
    for i,q in enumerate(d['questions'],1):
        put('questions/Q%d.txt' % i,[q['zh']])
    for c in d['cards']:
        put('cards/'+c['id']+'.txt',[l['zh'] for l in c['fields']])
        # First four lines are the shared read-aloud/introduction script.
        rows = [l['zh'] for l in c['responses']] + ['']
        for l in c['responses']:
            rows += [l['pinyin'],l['meaningVi'],'']
        put('models/'+c['id']+'.txt',rows)
    put('organizer/hints.txt',['Chỉ người tổ chức giữ. Chép riêng mục cần gợi ý, không đưa cả bảng. Ghi mức hỗ trợ.'] + ['\t'.join([v['hanzi'],v['pinyin'],v['meaningVi']]) for v in d['vocabulary']])
    put('GUIDE.txt',['CT14 — DỰ THẢO AI / CHƯA NHẬP / CHƯA DUYỆT / KHÔNG CHẤM ĐIỂM',d['scenarioVi'],*d['modesVi'].values(),'Người tổ chức giữ ZIP, mã và roster. Chỉ đưa nội dung đúng vai, che mã và tên tệp. Chọn riêng lượt nghe câu hỏi, nghe giới thiệu, hỏi đáp và giới thiệu theo thẻ; ghi thứ tự thực tế, không công bố trước thứ tự câu hỏi. Không khẳng định ngẫu nhiên độc lập.','Đọc câu hỏi riêng hoặc bốn dòng đầu của một mẫu giới thiệu; không cho người nghe nhìn chữ, pinyin hoặc nghĩa. Không có audio nghiệm thu. Mẫu đọc chỉ dùng cho người tổ chức trong lượt nghe; trong lượt người học nói, mở mẫu sau ghi nhận hoặc khi cần và ghi hỗ trợ.','Nghề và nơi ghép cặp cố định, buổi sáng cố định; không coi bốn trường là bốn biến độc lập. Ghi buổi và số giờ riêng nếu nguồn khác nhau. Thời gian là giờ bắt đầu làm theo lịch giả định; không suy giờ đi/đến/tan ca, nguyên nhân, lương hoặc dữ kiện thật.','Chấp nhận thứ tự khác và cách nói tương đương. Ghi lời nói thực tế và phân biệt đọc mẫu, nhớ lại mẫu, tạo câu từ thẻ, có trợ giúp hoặc chưa rõ. Lặp 我 không bắt buộc và không phải lỗi. Ghi tiếp xúc trước, lặp lượt, gợi ý, tiết lộ sớm, nghe lại và dừng. Không ép đủ lượt, không thu thông tin cá nhân.','Giữ ghi nhận trước đối chiếu; không đổi thành kết quả sau khi xem mẫu. Pinyin ghép theo token, chưa nghiệm thu biến điệu/chính tả toàn câu, âm thanh hoặc hiệu quả học tập.'])
    put('records/question.txt',['Mã lượt do người tổ chức giữ: ____','Loại thông tin được hỏi (ghi trước đối chiếu): ____','Nguồn nghe/suy ra/chưa rõ: ____','Đã biết thứ tự/mã, tiếp xúc trước, nghe lại, gợi ý, tiết lộ sớm, dừng: ____'])
    put('records/facts.txt',['Mã lượt: ____; nghe giới thiệu/hỏi đáp: ____; ghi trước đối chiếu.','Nghề: ____ | nghe/suy ra/chưa rõ: ____','Nơi: ____ | nghe/suy ra/chưa rõ: ____','Buổi: ____ | nghe/suy ra/chưa rõ: ____; giờ: ____ | nghe/suy ra/chưa rõ: ____','Thích/không thích: ____ | nghe/suy ra/chưa rõ: ____','Thứ tự/cặp đã biết, tiếp xúc trước, nghe lại, hỗ trợ, tiết lộ sớm, dừng: ____'])
    put('records/speech.txt',['Mã lượt: ____; hỏi đáp/giới thiệu theo thẻ: ____','Lời nói thực tế: ____','Nghề/nơi/buổi/giờ/thái độ đã nêu: ____','Đọc mẫu/nhớ mẫu/tạo từ thẻ/hỗ trợ/chưa rõ: ____','Thứ tự, tiếp xúc trước, gợi ý, dừng, khác biệt khi đối chiếu: ____'])
    put('records/organizer.txt',['Chỉ người tổ chức giữ. Ghi cách chọn, thứ tự và lượt lặp thực tế; đã thử/dừng/chưa thử, hỗ trợ.','Câu hỏi: Q1 ____ | Q2 ____ | Q3 ____ | Q4 ____','Thẻ: '+' | '.join(chr(65+i)+' ____' for i in range(8)),'Không ép đủ lượt. Ghi tiết lộ sớm hoặc tiếp xúc giữa các chế độ: ____'])
    return s


def pack(s):
    files = dict(s)
    files['SHA256SUMS.txt'] = ''.join(sha(b)+'  '+p+'\n' for p,b in sorted(s.items())).encode()
    out = io.BytesIO()
    with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_STORED) as z:
        for p,b in sorted(files.items()):
            info = zipfile.ZipInfo(p,(2026,12,8,0,0,0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info,b)
    return out.getvalue()


def self_test(d):
    s = render(d)
    checks = 0
    for i,q in enumerate(d['questions'],1):
        require(s['questions/Q%d.txt'%i].decode().splitlines()==[q['zh']],'question sheet'); checks += 1
    for c in d['cards']:
        require(s['cards/'+c['id']+'.txt'].decode().splitlines()==[l['zh'] for l in c['fields']],'card sheet'); checks += 1
        rows = s['models/'+c['id']+'.txt'].decode().splitlines()
        require(rows[:4]==[l['zh'] for l in c['responses']] and all(rows[5+3*i:7+3*i]==[l['pinyin'],l['meaningVi']] for i,l in enumerate(c['responses'])),'model sheet'); checks += 1
    hints=s['organizer/hints.txt'].decode().splitlines()[1:]
    require(len(hints)==22,'hint count')
    for h,v in zip(hints,d['vocabulary']):
        require(h.split('\t')==[v['hanzi'],v['pinyin'],v['meaningVi']],'hint row'); checks += 1
    for role in ('asker','speaker','listener'):
        t=s['roles/'+role+'.txt'].decode()
        require(all(l['zh'] not in t for l in d['questions']+[l for c in d['cards'] for l in c['fields']+c['responses']]),'role isolation'); checks += 1
    require(checks==45 and len(s)==29,'sheet counts')
    mutations=[lambda x:x.update(approved=True),lambda x:x.update(status='published'),lambda x:x.update(scorePolicy='numeric'),lambda x:x.update(audio='fake'),lambda x:x['vocabulary'].pop(),lambda x:x['vocabulary'][0].update(officialSerial=472),lambda x:x['questions'].pop(),lambda x:x['questions'][2].update(zh='你几点下班？'),lambda x:x['cards'].pop(),lambda x:x['cards'][0].update(hour=9),lambda x:x['cards'][0].update(likes=False),lambda x:x['cards'][0]['fields'][1].update(zh='医院'),lambda x:x['cards'][0]['responses'][3].update(zh='我不喜欢我的工作。'),lambda x:x['cards'][0]['responses'][2].update(pinyin='Wǒ.')]
    for mutate in mutations:
        x=copy.deepcopy(d);mutate(x)
        try:
            render(x)
        except (ValueError,KeyError,IndexError):
            continue
        raise ValueError('invalid mutation accepted')
    b=pack(s)
    require(b==pack(render(d)),'determinism')
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        require(z.testzip() is None and len(z.namelist())==len(set(z.namelist()))==30,'ZIP inventory/CRC')
        require(all(z.read(p)==v for p,v in s.items()),'ZIP readback')
        require(z.read('SHA256SUMS.txt').decode().splitlines()==[sha(v)+'  '+p for p,v in sorted(s.items())],'manifest readback')
    return dict(projections=checks,negativeControls=len(mutations),zipEntries=30,manifestHashes=29,bytes=len(b),sha256=sha(b),status='draft-not-approved-no-score')


if __name__=='__main__':
    if sys.argv[1:] not in (['--self-test'],['--zip']):
        raise SystemExit('use --self-test or --zip')
    d=load()
    if sys.argv[1]=='--self-test':
        print(json.dumps(self_test(d),sort_keys=True))
    else:
        sys.stdout.buffer.write(pack(render(d)))
