#!/usr/bin/env python3
"""CT06 read-only practice export; no scoring, import or approval."""
import copy
import hashlib
import io
import json
import pathlib
import sys
import zipfile

PIN = "cafabafe3edacecad6b5358547ae01026ee3369e8536e1840a720655d6aa31a6"
ROOT = pathlib.Path(__file__).resolve().parent.parent
STATUS = "AI biên soạn; đã nhận phản biện văn bản; chưa nhập, chưa duyệt, không chấm điểm."

def need(ok, message):
    if not ok:
        raise ValueError(message)

def sha(b):
    return hashlib.sha256(b).hexdigest()

def source():
    b = (ROOT / "docs/HSK1_TASK_BRIDGE_04.json").read_bytes()
    need(sha(b"blob " + str(len(b)).encode() + b"\0" + b) == PIN, "source pin")
    return json.loads(b.decode("utf-8"))

def make(d):
    need(d["format"] == "pvt-hsk1-task-bridge-04-v1" and d["activityId"] == "CT06" and d["status"] == "draft-not-imported" and d["approved"] is False and d["scorePolicy"] == "none", "draft boundary")
    need([q["id"] for q in d["questions"]] == ["CT06-Q1","CT06-Q2"] and [m["id"] for m in d["menu"]] == ["M1","M2","M3","M4","M5"] and [v["id"] for v in d["variants"]] == list("ABCDEF"), "roster")
    menu = {m["id"]:m for m in d["menu"]}
    need(len({(v["food"],v["drink"]) for v in d["variants"]}) == 6, "factorial")
    sheets = {}
    def add(name, title, lines):
        need(name not in sheets, "duplicate path")
        sheets[name] = ("\n".join(["PHAN VĂN THẮNG | HSK 1 | CT06",STATUS,title,"",*lines])+"\n").encode("utf-8")
    def line(l, hint=False):
        return [l["zh"],l["pinyin"],l["meaningVi"]] if hint else [l["zh"]]
    add("README-VI.txt","Hướng dẫn người tổ chức",[
        "Thực đơn và sở thích hoàn toàn giả định, không phải đặt món hoặc thói quen chung của người Trung Quốc.",
        "Chỉ người tổ chức giữ ZIP. Chọn kín một thẻ A-F, tránh phát theo thứ tự hoặc để lộ mã; có thể trộn thẻ và chọn lại giữa các lượt. Người hỏi không xem thẻ, mã hoặc mẫu.",
        "Hai vai có thể đọc thực đơn A trước. Úp thực đơn và gợi ý khi hỏi Q1 rồi Q2. Người đáp không nói trước đồ uống. Chỉ mở gợi ý đúng vai nếu cần; ghi loại và thời điểm trợ giúp, kể cả nhắc lại.",
        "Người hỏi ghi món và đồ uống nghe được bằng tiếng Việt, Pinyin hoặc Hán tự; ghi nguồn nghe được/suy ra/chưa rõ. Không yêu cầu viết Hán tự. Giữ nguyên phần ghi trước.",
        "Sau đó mở thực đơn A hoặc bố cục B do người tổ chức chọn, tìm mã mục tương ứng; ghi riêng, không sửa phần nghe. B thay đổi vị trí, giữ mã và chữ; không loại bỏ trí nhớ về mã hoặc từ. Ghi bố cục đã dùng và việc xem trước.",
        "Chỉ sau cả hai bước mới mở thẻ và mẫu để đối chiếu. Chấp nhận cách đáp ngắn phù hợp và nghĩa tương đương; dạng mì không nhi hóa cũng có thể truyền đạt cùng dữ kiện. Giữ dạng nhi hóa trong từ vựng nguồn.",
        "Đối chiếu từng dữ kiện, không chấm điểm. Không kết luận đọc/nghe/nói độc lập từ hoàn thành kịch bản. Tự luyện không phải thử nghiệm hai vai. Không ghi tên hay dữ liệu cá nhân; phiếu chưa có quan sát thật.",
        "Hai câu hỏi, năm mục, sáu thẻ và mẫu Hán tự/Pinyin giữ nguyên. Năm mục chỉ gồm tên món, không có giá hay thành phần. Chưa bao phủ toàn bộ mục XV; chưa có audio hoặc nghiệm thu người học."
    ])
    for hint in (False,True):
        folder = "03-goi-y" if hint else "01-phieu-vai"
        qlines = ["Hỏi theo thứ tự Q1 rồi Q2; không xem thẻ. Ghi nghe trước khi mở thực đơn."]
        for q in d["questions"]:
            qlines += ["",q["id"],*line(q["line"],hint)]
        add(folder+"/nguoi-hoi.txt","Vai người hỏi",qlines)
        add(folder+"/nguoi-dap.txt","Vai người đáp",[
            "Chỉ xem một thẻ riêng. Trả lời món ăn khi nghe Q1 và đồ uống khi nghe Q2.",
            "Không cho người hỏi xem thẻ; không nói trước đồ uống.",
            "Nếu cần gợi ý, chỉ mở gợi ý thẻ đang dùng; mẫu đầy đủ chỉ mở sau lượt thử."
        ] + (["Gợi ý cấu trúc: nói sở thích ăn hoặc uống bằng câu đầy đủ nếu có thể; đáp ngắn phù hợp cũng được."] if hint else []))
    for name,ids,hint in [
        ("02-thuc-don/A.txt",["M1","M2","M3","M4","M5"],False),
        ("02-thuc-don/B.txt",["M3","M1","M2","M5","M4"],False),
        ("03-goi-y/thuc-don.txt",["M1","M2","M3","M4","M5"],True)
    ]:
        lines = ["Thực đơn giả định. Chỉ mở theo giai đoạn đã quy định."]
        for mid in ids:
            m = menu[mid]
            lines += ["",mid+" | "+("Món ăn" if m["kind"]=="food" else "Đồ uống"),*line(m["line"],hint)]
        add(name,"Thực đơn",lines)
    for v in d["variants"]:
        need(len(v["rows"])==len(v["models"])==len(v["menuMatches"])==2, "card roster")
        for j,kind in enumerate(("food","drink")):
            r,m,match = v["rows"][j],v["models"][j],v["menuMatches"][j]
            qid = "CT06-Q"+str(j+1)
            need(r["kind"]==kind and r["line"]["zh"]==v[kind] and m["questionId"]==match["questionId"]==qid and menu[match["menuId"]]["kind"]==kind and menu[match["menuId"]]["line"]==r["line"],"row/menu parity")
            need(m["line"]["zh"]=="我喜欢"+("吃" if j==0 else "喝")+v[kind]+"。","model fact")
        for hint in (False,True):
            lines=["Chỉ người đáp xem. Dữ kiện giả định, không phải sở thích duy nhất ngoài đời."]
            for r in v["rows"]:
                lines += ["","Món ăn" if r["kind"]=="food" else "Đồ uống",*line(r["line"],hint)]
            add(("03-goi-y" if hint else "04-the-rieng")+"/the-"+v["id"]+".txt","Thẻ "+v["id"],lines)
        lines=["Chỉ mở sau ghi nhận và tìm mục. Không ép khớp nguyên văn."]
        for q,m,match in zip(d["questions"],v["models"],v["menuMatches"]):
            lines += ["",q["id"],*line(q["line"],True),*line(m["line"],True),"Mã mục: "+match["menuId"]]
        add("05-mau-sau-luot-thu/the-"+v["id"]+".txt","Mẫu thẻ "+v["id"],lines)
    add("01-phieu-vai/ghi-nhan-trong.txt","Phiếu ghi nhận trống",[
        "Ghi bằng tiếng Việt, Pinyin hoặc Hán tự trước khi mở thực đơn. Không có danh sách đáp án để chọn.",
        "Món ăn: __________ | nghe được / suy ra / chưa rõ",
        "Đồ uống: __________ | nghe được / suy ra / chưa rõ",
        "Đã xem trước thực đơn? __________",
        "Loại và thời điểm trợ giúp/nhắc lại/tiết lộ sớm: __________",
        "Giữ nguyên phần trên. Sau đó mở thực đơn và ghi riêng:",
        "Bố cục A/B: ____ | mã món ăn: ____ | mã đồ uống: ____",
        "Có nhớ vị trí hoặc mã từ lần xem trước không? __________",
        "Sau khi mở thẻ/mẫu: mã thẻ ____ | dữ kiện khớp/khác: __________",
        "Hình thức hai vai/tự luyện/chưa thử: ____ | điều kiện chưa quan sát: ____",
        "Không sửa ngược ghi nhận, không chấm điểm, không ghi thông tin cá nhân."
    ])
    need(len(sheets)==27,"sheet count")
    return sheets

def pack(sheets):
    manifest = "".join(sha(b)+"  "+p+"\n" for p,b in sorted(sheets.items())).encode("utf-8")
    buf = io.BytesIO()
    with zipfile.ZipFile(buf,"w",compression=zipfile.ZIP_STORED) as z:
        for p,b in sorted({**sheets,"SHA256SUMS.txt":manifest}.items()):
            info=zipfile.ZipInfo(p,date_time=(1980,1,1,0,0,0))
            info.create_system=3
            info.external_attr=0o100644<<16
            z.writestr(info,b)
    return buf.getvalue()

def test(d):
    s=make(d)
    import re
    zh=lambda p:[l for l in s[p].decode().splitlines() if re.search(r"[\u3400-\u9fff]",l)]
    for folder,hint in [("01-phieu-vai",False),("03-goi-y",True)]:
        p=folder+"/nguoi-hoi.txt"
        need(zh(p)==[q["line"]["zh"] for q in d["questions"]],"question projection")
        for q in d["questions"]:
            need((q["line"]["pinyin"] in s[p].decode().splitlines())==hint,"question hint isolation")
        need(zh(folder+"/nguoi-dap.txt")==[],"respondent data isolation")
    menu={m["id"]:m["line"]["zh"] for m in d["menu"]}
    for p,ids in [("02-thuc-don/A.txt",["M1","M2","M3","M4","M5"]),("02-thuc-don/B.txt",["M3","M1","M2","M5","M4"]),("03-goi-y/thuc-don.txt",list(menu))]:
        need(zh(p)==[menu[i] for i in ids],"menu projection")
    for v in d["variants"]:
        for folder,hint in [("04-the-rieng",False),("03-goi-y",True)]:
            p=folder+"/the-"+v["id"]+".txt"
            need(zh(p)==[r["line"]["zh"] for r in v["rows"]],"card projection")
            for r in v["rows"]:
                need((r["line"]["pinyin"] in s[p].decode().splitlines())==hint,"card hint isolation")
        p="05-mau-sau-luot-thu/the-"+v["id"]+".txt"
        need(zh(p)==[l["zh"] for q,m in zip(d["questions"],v["models"]) for l in [q["line"],m["line"]]],"model projection")
        need([l for l in s[p].decode().splitlines() if l.startswith("Mã mục: ")]==["Mã mục: "+m["menuId"] for m in v["menuMatches"]],"model menu matches")
    need(not zh("01-phieu-vai/ghi-nhan-trong.txt") and not zh("README-VI.txt"),"blank/public isolation")
    b=pack(s)
    need(b==pack(make(copy.deepcopy(d))),"determinism")
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        need(z.testzip() is None and len(z.namelist())==28 and len(set(z.namelist()))==28,"ZIP roster")
        need(all(z.read(p)==v for p,v in s.items()),"ZIP readback")
        rows=z.read("SHA256SUMS.txt").decode().splitlines()
        need(len(rows)==27 and all(sha(z.read(l.split("  ",1)[1]))==l.split("  ",1)[0] for l in rows),"manifest")
    mutations=[lambda x:x.update(approved=True),lambda x:x.update(scorePolicy="points"),lambda x:x["menu"].reverse(),lambda x:x["variants"].pop(),lambda x:x["variants"][0]["rows"].reverse(),lambda x:x["variants"][0]["menuMatches"][0].update(menuId="M1"),lambda x:x["variants"][0]["models"][0]["line"].update(zh="wrong"),lambda x:x["questions"].reverse()]
    for mut in mutations:
        m=copy.deepcopy(d)
        mut(m)
        try:
            make(m)
        except ValueError:
            continue
        raise AssertionError("negative accepted")
    return dict(status="DRAFT_FIELD_KIT_ONLY",sheets=27,roleMenuCardModelProjections=25,zipEntries=28,checksums=27,negativeControls=len(mutations),zipBytes=len(b),zipSha256=sha(b),deterministic=True,approved=False)

if __name__=="__main__":
    try:
        need(sys.argv[1:] in [["--self-test"],["--zip"]],"usage")
        d=source()
        if sys.argv[1]=="--self-test":
            print(json.dumps(test(d),ensure_ascii=False,indent=2))
        else:
            sys.stdout.buffer.write(pack(make(d)))
    except (ValueError,KeyError,TypeError,AssertionError,OSError):
        print("FAIL: CT06 field kit; no approval.",file=sys.stderr)
        sys.exit(2)
