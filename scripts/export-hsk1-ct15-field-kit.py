#!/usr/bin/env python3
"""CT15 compact role-isolated kit; no scores, no audio, no duplicate model sheets."""
import copy
import hashlib
import io
import json
from pathlib import Path
import sys
import zipfile

SOURCE = '45fef17b30a6402f0f4c596eb024b61a747fe3b6046979f6a34b205ba4f5adee'
ROOT = Path(__file__).resolve().parent.parent
ROWS = [('B1','breakfast','早饭：包子','我早饭吃包子。'),('B2','breakfast','早饭：鸡蛋','我早饭吃鸡蛋。'),('L1','lunch','午饭：米饭','我午饭吃米饭。'),('L2','lunch','午饭：面条儿','我午饭吃面条儿。'),('D1','dinner','晚饭：米饭','我晚饭吃米饭。'),('D2','dinner','晚饭：面条儿','我晚饭吃面条儿。'),('P1','preference','喜欢吃：苹果','我喜欢吃苹果。'),('P2','preference','喜欢吃：饺子','我喜欢吃饺子。'),('C1','cooking','会做饭','我会做饭。'),('C2','cooking','不会做饭','我不会做饭。')]


def sha(b):
    return hashlib.sha256(b).hexdigest()


def require(ok, msg):
    if not ok:
        raise ValueError(msg)


def load():
    b = (ROOT / 'docs/HSK1_TASK_BRIDGE_13.json').read_bytes()
    require(sha(b'blob ' + str(len(b)).encode() + b'\0' + b) == SOURCE, 'source blob')
    d = json.loads(b)
    validate(d)
    return d


def validate(d):
    require(d['format']=='pvt-hsk1-task-bridge-13-v1' and d['activityId']=='CT15' and d['status']=='draft-not-imported' and d['approved'] is False and d['scorePolicy']=='none' and d['audio'] is None,'draft boundary')
    v={w['hanzi']:w['pinyin'] for w in d['vocabulary']}
    require(len(v)==len(d['vocabulary'])==len({w['officialSerial'] for w in d['vocabulary']})==15 and all(1<=w['officialSerial']<=300 for w in d['vocabulary']),'vocabulary')
    require('面条儿' in v and '面条' not in v,'official form')
    def line(l,zh):
        end='。' if zh.endswith('。') else ''
        p=' '.join(':' if t=='：' else v[t] for t in l['tokens']).replace(' :',':')
        require(l['zh']==zh==''.join(l['tokens'])+end and l['pinyin']==p[0].upper()+p[1:]+('.' if end else '') and l['meaningVi'].strip(),'line projection')
    require(len(d['options'])==10 and len(d['cards'])==16,'roster')
    for o,(k,f,a,b) in zip(d['options'],ROWS):
        require(o['id']==k and o['field']==f,'option identity')
        line(o['fact'],a);line(o['model'],b)
    for i,c in enumerate(d['cards']):
        b,l,p,k=1+i//8,1+i//4%2,1+i//2%2,1+i%2
        require(set(c)=={'id','optionIds'} and c['id']==chr(65+i) and c['optionIds']==[f'B{b}',f'L{l}',f'D{3-l}',f'P{p}',f'C{k}'],'card references')


def render(d):
    validate(d)
    s={};by={o['id']:o for o in d['options']}
    def put(path,lines):
        require(path not in s,'duplicate path')
        s[path]=('\n'.join(lines)+'\n').encode('utf-8')
    put('roles/speaker.txt',['Chỉ xem một thẻ kín. Nhập vai giả định, giới thiệu năm dữ kiện bằng tiếng Trung, không cần đúng nguyên văn hay đúng thứ tự mẫu. Không kể thông tin thật. Có thể xin gợi ý hoặc dừng.'])
    put('roles/listener.txt',['Không xem thẻ, bảng lựa chọn hoặc mẫu. Ghi năm dữ kiện trước đối chiếu, từng trường nghe được/suy ra/chưa rõ; không điền cho đủ nếu chưa nghe rõ. Có thể xin nhắc lại hoặc dừng.'])
    for c in d['cards']:
        put('cards/'+c['id']+'.txt',[by[k]['fact']['zh'] for k in c['optionIds']])
    put('organizer/models.tsv',['id\tfact\tmodel\tpinyin\tmeaning']+['\t'.join([o['id'],o['fact']['zh'],o['model']['zh'],o['model']['pinyin'],o['model']['meaningVi']]) for o in d['options']])
    put('organizer/card-map.tsv',['card\tbreakfast\tlunch\tdinner\tpreference\tcooking']+['\t'.join([c['id']]+c['optionIds']) for c in d['cards']])
    put('organizer/hints.tsv',['hanzi\tpinyin\tmeaning']+['\t'.join([v['hanzi'],v['pinyin'],v['meaningVi']]) for v in d['vocabulary']])
    put('GUIDE.txt',['CT15 — DỰ THẢO AI / CHƯA NHẬP / CHƯA DUYỆT / KHÔNG CHẤM ĐIỂM',d['scenarioVi'],d['practiceVi'],'Người tổ chức giữ ZIP, mã, tên tệp, bảng mẫu và roster. Chỉ đưa nội dung một thẻ, không đưa cả thư mục. Chọn và ghi thứ tự thật; không khẳng định các lượt độc lập ngẫu nhiên.','Tra card-map rồi lấy đúng năm hàng trong models; không cần lưu 16 bản sao mẫu. Chỉ trích mẫu/gợi ý riêng sau ghi nhận hoặc khi cần, ghi hỗ trợ; không phát cả bảng. Giữ ghi nhận ban đầu.','Trưa và tối phụ thuộc nhau; ghi riêng từng nguồn nghe/suy ra/chưa rõ. Nhãn thẻ hỗ trợ cả từ và cấu trúc; trường khả năng nấu gần như có sẵn vị ngữ. Ghi lời nói thật, đọc mẫu/nhớ mẫu/tạo từ thẻ/hỗ trợ/chưa rõ. Chấp nhận thứ tự, gộp câu và cách nói tương đương.','Giữ dạng 面条儿 theo đề cương; chấp nhận 面条 cùng nghĩa trong ngữ cảnh, không thêm mục từ bắt buộc hoặc xác nhận phát âm. Không thêm nghĩa thích nhất, duy nhất, tần suất hay đổi khả năng thành hành động/sở thích. Không suy khẩu phần, dinh dưỡng hoặc ai nấu thay.','Ghi tiếp xúc trước, nghe lại, hỗ trợ, tiết lộ sớm, dừng; không ép đủ lượt, không thu thông tin cá nhân. Pinyin theo token từ điển, chưa kiểm biến điệu/âm thanh hoặc hiệu quả học tập.'])
    put('records/listening.txt',['Mã lượt do người tổ chức giữ: ____; ghi trước đối chiếu.']+[f'{f}: ____ | nghe/suy ra/chưa rõ: ____' for f in ('Bữa sáng','Bữa trưa','Bữa tối','Món thích','Khả năng nấu')]+['Đã biết cặp trưa–tối / tiếp xúc trước / nghe lại / hỗ trợ / tiết lộ sớm / dừng: ____'])
    put('records/speech.txt',['Mã lượt: ____; lời nói thực tế: ____','Năm dữ kiện đã nêu (ghi riêng): ____','Đọc mẫu / nhớ mẫu / tạo từ thẻ / hỗ trợ / chưa rõ: ____','Tiếp xúc trước / thứ tự / gộp câu / khác biệt nghĩa / dừng: ____'])
    put('records/organizer.txt',['Chỉ người tổ chức giữ. Ghi cách chọn, thứ tự thật, lượt lặp, đã thử/dừng/chưa thử và hỗ trợ.','Thẻ: '+' | '.join(chr(65+i)+' ____' for i in range(16)),'Tiết lộ trước / tiếp xúc giữa lượt: ____'])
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
    require(len(rows('organizer/card-map.tsv'))==17 and len(rows('organizer/models.tsv'))==11 and len(rows('organizer/hints.tsv'))==16,'table counts')
    for role in ('speaker','listener'):
        t=s['roles/'+role+'.txt'].decode()
        require(all(o[k]['zh'] not in t for o in d['options'] for k in ('fact','model')),'role isolation');checks+=1
    require(checks==59 and len(s)==25,'sheet count')
    mutations=[lambda x:x.update(approved=True),lambda x:x.update(status='published'),lambda x:x.update(scorePolicy='numeric'),lambda x:x.update(audio='fake'),lambda x:x['vocabulary'].pop(),lambda x:x['vocabulary'][0].update(officialSerial=472),lambda x:x['vocabulary'][8].update(hanzi='面条'),lambda x:x['options'].pop(),lambda x:x['options'][9]['model'].update(zh='我会做饭。'),lambda x:x['options'][3]['fact'].update(zh='午饭：米饭'),lambda x:x['options'][9]['model'].update(pinyin='Wǒ bú huì zuò fàn.'),lambda x:x['cards'].pop(),lambda x:x['cards'][0]['optionIds'].__setitem__(2,'D1'),lambda x:x['cards'][0].update(modelLines=[]),lambda x:x['cards'][0]['optionIds'].append('P2')]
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
