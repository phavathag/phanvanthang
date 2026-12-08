#!/usr/bin/env python3
"""CT16 compact role-isolated kit; no scores, no audio, no duplicate model sheets."""
import copy
import hashlib
import io
import itertools
import json
from pathlib import Path
import sys
import zipfile

SOURCE = '3fb4c332eeda9f48a1baa395cb97653319ac10cb8bc7c36c20f4ac4c5c352243'
ROOT = Path(__file__).resolve().parent.parent
ROWS = [('S1','school','学校：很大','我的学校很大。'),('S2','school','学校：很小','我的学校很小。'),('T1','teacher','老师：三十岁','我的老师三十岁。'),('T2','teacher','老师：四十岁','我的老师四十岁。'),('C1','classmates','同学：三个','我有三个同学。'),('C2','classmates','同学：四个','我有四个同学。'),('A1','afterClass','下课后：想和同学看书','我下课后想和同学看书。'),('A2','afterClass','下课后：想和同学看电影','我下课后想和同学看电影。')]


def sha(b):
    return hashlib.sha256(b).hexdigest()


def require(ok, msg):
    if not ok:
        raise ValueError(msg)


def load():
    b = (ROOT / 'docs/HSK1_TASK_BRIDGE_14.json').read_bytes()
    require(sha(b'blob ' + str(len(b)).encode() + b'\0' + b) == SOURCE, 'source blob')
    d = json.loads(b)
    validate(d)
    return d


def validate(d):
    require(d['format']=='pvt-hsk1-task-bridge-14-v1' and d['activityId']=='CT16' and d['status']=='draft-not-imported' and d['approved'] is False and d['scorePolicy']=='none' and d['audio'] is None,'draft boundary')
    v={w['hanzi']:w['pinyin'] for w in d['vocabulary']}
    require(len(v)==len(d['vocabulary'])==len({w['officialSerial'] for w in d['vocabulary']})==21 and all(1<=w['officialSerial']<=300 for w in d['vocabulary']),'vocabulary')
    require({'下课','后','同学','想','和'} <= set(v) and '下课后' not in v,'compositional phrase')
    def line(l,zh):
        end='。' if zh.endswith('。') else ''
        p=' '.join(':' if t=='：' else v[t] for t in l['tokens']).replace(' :',':')
        require(l['zh']==zh==''.join(l['tokens'])+end and l['pinyin']==p[0].upper()+p[1:]+('.' if end else '') and l['meaningVi'].strip(),'line projection')
    require(len(d['options'])==8 and len(d['cards'])==16,'roster')
    for o,(k,f,a,b) in zip(d['options'],ROWS):
        require(o['id']==k and o['field']==f,'option identity')
        line(o['fact'],a);line(o['model'],b)
    for i,(c,(s,t,k,a)) in enumerate(zip(d['cards'],itertools.product((1,2),repeat=4))):
        require(set(c)=={'id','optionIds'} and c['id']==chr(65+i) and c['optionIds']==[f'S{s}',f'T{t}',f'C{k}',f'A{a}'],'card references')


def render(d):
    validate(d)
    s={};by={o['id']:o for o in d['options']}
    def put(path,lines):
        require(path not in s,'duplicate path')
        s[path]=('\n'.join(lines)+'\n').encode('utf-8')
    put('roles/speaker.txt',['Chỉ xem một thẻ kín. Nhập vai giả định, giới thiệu bốn trường bằng tiếng Trung; chấp nhận cách nói và thứ tự tương đương. Không dùng dữ liệu thật. Có thể xin gợi ý hoặc dừng.'])
    put('roles/listener.txt',['Không xem thẻ, bảng lựa chọn hoặc mẫu. Ghi từng trường và các thành phần của dự định trước đối chiếu; ghi nguồn nghe/suy ra/chưa rõ. Không điền cho đủ nếu chưa rõ. Có thể xin nhắc lại hoặc dừng.'])
    for c in d['cards']:
        put('cards/'+c['id']+'.txt',[by[k]['fact']['zh'] for k in c['optionIds']])
    put('organizer/models.tsv',['id\tfact\tmodel\tpinyin\tmeaning']+['\t'.join([o['id'],o['fact']['zh'],o['model']['zh'],o['model']['pinyin'],o['model']['meaningVi']]) for o in d['options']])
    put('organizer/card-map.tsv',['card\tschool\tteacher\tclassmates\tafterClass']+['\t'.join([c['id']]+c['optionIds']) for c in d['cards']])
    put('organizer/hints.tsv',['hanzi\tpinyin\tmeaning']+['\t'.join([v['hanzi'],v['pinyin'],v['meaningVi']]) for v in d['vocabulary']])
    put('GUIDE.txt',['CT16 — DỰ THẢO AI / CHƯA NHẬP / CHƯA DUYỆT / KHÔNG CHẤM ĐIỂM',d['scenarioVi'],d['practiceVi'],'Người tổ chức giữ ZIP, mã, tên tệp, các bảng và roster. Chỉ đưa nội dung một thẻ; không đưa cả thư mục. Ghi cách chọn và thứ tự thật, không khẳng định ngẫu nhiên độc lập.','Tra card-map rồi lấy đúng bốn hàng models; không tạo 16 bản sao lời giới thiệu. Chỉ trích mẫu/gợi ý riêng sau ghi nhận hoặc khi cần, ghi hỗ trợ. Có thể chia câu dài thành chủ ngữ, mốc thời gian, mong muốn, người cùng tham gia, hoạt động; không yêu cầu thêm từ. Giữ ghi nhận ban đầu.','Bốn chiều thay đổi kết hợp chéo, nhưng sau tiết cuối, mong muốn và bạn học cùng tham gia là cố định. Ghi riêng các thành phần này và hoạt động là nghe/suy ra/chưa rõ. Không suy người nghe đã nhận biết tất cả chỉ vì nêu đúng hoạt động. Nhãn dự định gần như có sẵn câu; ghi đọc mẫu/nhớ mẫu/tạo từ thẻ/hỗ trợ/chưa rõ.','Chấp nhận trật tự thời gian trước chủ ngữ, gộp câu và diễn đạt tương đương. Trường lớn/nhỏ chỉ là nhận xét; số bạn học là người khác trong lớp nhỏ, không tính người nói hoặc suy tổng số học sinh toàn trường. Tuổi giáo viên giả định; không lấy tuổi thật. Mong muốn không đồng nghĩa lịch chắc chắn, không suy nơi, giờ, số bạn cùng tham gia hay sự đồng ý.','Ghi lời nói thực tế, tiếp xúc trước, nghe lại, hỗ trợ, tiết lộ sớm và quyền dừng. Không ép đủ lượt, không lấy thông tin thật. Pinyin theo token từ điển, chưa nghiệm thu chính tả toàn câu, biến điệu, audio hoặc hiệu quả học tập.'])
    put('records/listening.txt',['Mã lượt do người tổ chức giữ: ____; ghi trước đối chiếu.']+[f'{f}: ____ | nghe/suy ra/chưa rõ: ____' for f in ('Quy mô trường','Tuổi giáo viên','Số bạn học','Mốc thời gian','Mong muốn hay đã xác nhận','Người cùng tham gia','Hoạt động')]+['Đã biết thành phần cố định/thứ tự, tiếp xúc trước, nghe lại, gợi ý, tiết lộ sớm, dừng: ____'])
    put('records/speech.txt',['Mã lượt: ____; lời nói thực tế: ____','Quy mô trường / tuổi GV / số bạn học / mốc thời gian / mong muốn / người cùng tham gia / hoạt động đã nêu: ____','Đọc mẫu / nhớ mẫu / tạo từ thẻ / hỗ trợ / chưa rõ: ____','Thứ tự, gộp câu, tiếp xúc trước, gợi ý, khác biệt nghĩa, dừng: ____'])
    put('records/organizer.txt',['Chỉ người tổ chức giữ. Ghi cách chọn, thứ tự thật, lượt lặp, đã thử/dừng/chưa thử và hỗ trợ.','Thẻ: '+' | '.join(chr(65+i)+' ____' for i in range(16)),'Tiết lộ trước / tiếp xúc giữa lượt / chia cụm gợi ý: ____'])
    return s


def pack(s):
    files=dict(s);files['SHA256SUMS.txt']=''.join(sha(b)+'  '+p+'\n' for p,b in sorted(s.items())).encode()
    out=io.BytesIO()
    with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_STORED) as z:
        for p,b in sorted(files.items()):
            info=zipfile.ZipInfo(p,(2026,12,8,0,0,0));info.create_system=3;info.external_attr=0o100644<<16
            z.writestr(info,b)
    return out.getvalue()


def self_test(d):
    s=render(d);by={o['id']:o for o in d['options']};checks=0
    def rows(p):return s[p].decode().splitlines()
    for c,r in zip(d['cards'],rows('organizer/card-map.tsv')[1:]):
        require(rows('cards/'+c['id']+'.txt')==[by[k]['fact']['zh'] for k in c['optionIds']],'card projection');checks+=1
        require(r.split('\t')==[c['id']]+c['optionIds'],'map projection');checks+=1
    for o,r in zip(d['options'],rows('organizer/models.tsv')[1:]):
        require(r.split('\t')==[o['id'],o['fact']['zh'],o['model']['zh'],o['model']['pinyin'],o['model']['meaningVi']],'model projection');checks+=1
    for v,r in zip(d['vocabulary'],rows('organizer/hints.tsv')[1:]):
        require(r.split('\t')==[v['hanzi'],v['pinyin'],v['meaningVi']],'hint projection');checks+=1
    require(len(rows('organizer/card-map.tsv'))==17 and len(rows('organizer/models.tsv'))==9 and len(rows('organizer/hints.tsv'))==22,'table counts')
    for role in ('speaker','listener'):
        t=s['roles/'+role+'.txt'].decode()
        require(all(o[k]['zh'] not in t for o in d['options'] for k in ('fact','model')),'role isolation');checks+=1
    require(checks==63 and len(s)==25,'sheet count')
    mutations=[lambda x:x.update(approved=True),lambda x:x.update(status='published'),lambda x:x.update(scorePolicy='numeric'),lambda x:x.update(audio='fake'),lambda x:x['vocabulary'].pop(),lambda x:x['vocabulary'][0].update(officialSerial=472),lambda x:x['vocabulary'][14].update(hanzi='下课后'),lambda x:x['options'].pop(),lambda x:x['options'][2]['model'].update(zh='我的老师四十岁。'),lambda x:x['options'][4]['fact'].update(zh='同学：四个'),lambda x:x['options'][6]['model'].update(zh='我下课后和同学看书。'),lambda x:x['options'][7]['model'].update(pinyin='Wǒ.'),lambda x:x['cards'].pop(),lambda x:x['cards'][0]['optionIds'].__setitem__(2,'C2'),lambda x:x['cards'][0].update(modelLines=[]),lambda x:x['cards'][0]['optionIds'].append('A2')]
    for mutate in mutations:
        x=copy.deepcopy(d);mutate(x)
        try:render(x)
        except (ValueError,KeyError,IndexError):continue
        raise ValueError('invalid mutation accepted')
    b=pack(s);require(b==pack(render(d)),'determinism')
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        require(z.testzip() is None and len(z.namelist())==len(set(z.namelist()))==26,'ZIP inventory/CRC')
        require(all(z.read(p)==v for p,v in s.items()),'ZIP readback')
        require(z.read('SHA256SUMS.txt').decode().splitlines()==[sha(v)+'  '+p for p,v in sorted(s.items())],'manifest readback')
    return dict(projections=checks,negativeControls=len(mutations),zipEntries=26,manifestHashes=25,bytes=len(b),sha256=sha(b),status='draft-not-approved-no-score')


if __name__=='__main__':
    if sys.argv[1:] not in (['--self-test'],['--zip']):raise SystemExit('use --self-test or --zip')
    d=load()
    if sys.argv[1:] == ['--self-test']:print(json.dumps(self_test(d),sort_keys=True))
    else:sys.stdout.buffer.write(pack(render(d)))
