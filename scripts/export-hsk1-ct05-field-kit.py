#!/usr/bin/env python3
"""CT05 read-only field kit. Reviewed text remains immutable; no score/approval."""
import copy
import hashlib
import io
import json
import pathlib
import re
import sys
import zipfile

PIN = "4101b0cf2fe1de785103f975a53886028dffc627d506a34662fcf2b88f28fed5"
ROOT = pathlib.Path(__file__).resolve().parent.parent
STATUS = "AI biên soạn; đã nhận phản biện văn bản; chưa nhập, chưa duyệt, không chấm điểm."
PATIENT = ["CT05-S1", "CT05-S2", "CT05-S5"]
FRIEND = ["CT05-Q1", "CT05-Q2", "CT05-S3", "CT05-S4"]
ORDER = ["CT05-S1", "CT05-S2", "CT05-Q1", "answer-Q1", "CT05-Q2", "answer-Q2", "CT05-S3", "CT05-S4", "CT05-S5"]
CARE = "S4: lời nhắc thể hiện sự quan tâm trong hội thoại giả định; không phải chỉ định điều trị."
RULE = "Tình huống hoàn toàn giả định. Ngày/giờ là ý định của vai người bệnh, không phải lịch hẹn hay lời khuyên về lúc đi khám. Không hỏi sức khỏe thật, chẩn đoán hoặc điều trị."

def need(ok, message):
    if not ok:
        raise ValueError(message)

def sha(b):
    return hashlib.sha256(b).hexdigest()

def source():
    b = (ROOT / "docs/HSK1_TASK_BRIDGE_03.json").read_bytes()
    need(sha(b"blob " + str(len(b)).encode() + b"\0" + b) == PIN, "source pin mismatch")
    return json.loads(b.decode("utf-8"))

def heading(title):
    return ["PHAN VĂN THẮNG | HSK 1 | CT05", STATUS, title, "", RULE, ""]

def gloss(line):
    return "Nghỉ ngơi nhiều nhé." if line["zh"] == "多休息。" else line["meaningVi"]

def render_line(line, hints):
    z = [line["zh"]]
    if hints:
        z += [line["pinyin"], gloss(line)]
    return z

def make(d):
    need(d["format"] == "pvt-hsk1-task-bridge-03-v1" and d["status"] == "draft-not-imported" and d["approved"] is False and d["scorePolicy"] == "none" and d["activityId"] == "CT05", "draft boundary")
    need(d["sequence"] == ORDER and [v["id"] for v in d["variants"]] == list("ABCD"), "sequence/card roster")
    turns = {x["id"]: x["line"] for x in d["fixedTurns"] + d["questions"]}
    need(set(turns) == set(PATIENT + FRIEND), "turn roster")
    need([(x["id"], x["role"]) for x in d["fixedTurns"]] == [("CT05-S1","patient"),("CT05-S2","patient"),("CT05-S3","friend"),("CT05-S4","friend"),("CT05-S5","patient")], "role roster")
    need(all(len(v["rows"]) == 2 and [m["questionId"] for m in v["models"]] == ["CT05-Q1","CT05-Q2"] for v in d["variants"]), "row/model roster")
    sheets = {}
    def add(path, lines):
        need(path not in sheets and not path.startswith("/") and ".." not in path.split("/"), "file path")
        sheets[path] = ("\n".join(lines) + "\n").encode("utf-8")
    add("README-VI.txt", heading("Hướng dẫn người tổ chức") + [
        "Chỉ người tổ chức giữ toàn bộ ZIP. Chọn riêng một thẻ A-D; người bệnh nhận phiếu vai và một thẻ, người bạn nhận phiếu vai và phiếu ghi nhận trống. Không để người bạn xem thẻ, mã thẻ, bảng tổ hợp hoặc câu mẫu trước và trong lượt thử.",
        "Thứ tự: S1, S2, Q1, đáp Q1, Q2, đáp Q2, S3, S4, S5. Người bệnh không nói trước ngày/giờ trong S1/S2. Q1 chỉ yêu cầu ngày; Q2 yêu cầu cả buổi và giờ theo quy ước, mặc dù câu hỏi tiếng Trung tự nó không bắt buộc nêu buổi.",
        CARE,
        "Chỉ mở gợi ý đúng vai khi cần. Nếu câu trả lời thiếu buổi, ghi nhận thiếu trước khi yêu cầu người đáp nói lại bằng hướng dẫn tiếng Việt; không tự điền buổi dựa vào số giờ.",
        "Người bạn ghi ngày, buổi và giờ đã nghe vào phiếu riêng trước khi xem bất kỳ thẻ hay mẫu nào. Nếu chỉ suy ra một phần, đánh dấu suy ra, không gọi là đã nghe. Nếu thông tin được nói sớm, có gợi ý, hoặc đã nhìn thẻ, ghi rõ.",
        "Sau khi ghi xong, giữ nguyên phần ghi trước khi đối chiếu. Người tổ chức đối chiếu với thẻ và ghi nhận sự khác biệt riêng; không sửa ngược phần ghi trước, không chấm điểm hoặc ép khớp nguyên văn.",
        "Bốn thẻ đủ tổ hợp 2 ngày x 2 thời điểm; buổi và số giờ trong một thời điểm vẫn liên kết cố định. Không dùng bộ này để kết luận khả năng hiểu buổi và số giờ độc lập.",
        "Tự luyện được phép nhưng không phải bằng chứng nghe độc lập hoặc thực hành hai vai. Không lưu tên, tài khoản, bệnh thật hoặc âm thanh. Mẫu quan sát chưa được điền; không có nghiệm thu người học, phát âm, thiết bị, quyền hoặc phê duyệt.",
        "Giữ nguyên tệp nguồn, chữ Hán và Pinyin. Nghĩa hiển thị S4 bỏ nhãn an ủi cũ; dùng ghi chú quan tâm ở trên. Đây là bổ sung biên tập, không đổi lời thoại nguồn. Nội dung chỉ nhằm luyện ngôn ngữ."
    ])
    for hints in (False, True):
        folder = "03-goi-y" if hints else "01-phieu-vai"
        for role, ids, title in [("nguoi-benh",PATIENT,"Vai người bệnh"),("nguoi-ban",FRIEND,"Vai người bạn")]:
            lines = heading(title + (" — gợi ý" if hints else " — phiếu lượt thử"))
            if hints:
                lines += ["Chỉ mở khi cần trợ giúp và ghi nhận việc dùng gợi ý.", ""]
            if role == "nguoi-benh":
                lines += ["Chỉ xem một thẻ riêng. Nói S1/S2 trước, chưa nêu ngày hoặc giờ. Khi bạn hỏi Q1, trả lời ngày; Q2 trả lời đủ buổi và giờ từ thẻ. Kết thúc bằng S5.", ""]
            else:
                lines += ["Không xem thẻ/mã thẻ/mẫu. Hỏi Q1 rồi Q2; ghi thông tin thực sự nghe được vào phiếu riêng. Chỉ nói S3/S4 sau khi đã thử hai lượt hỏi.", CARE, ""]
            for i in ids:
                lines += [i] + render_line(turns[i], hints) + [""]
            add(folder + "/" + role + ".txt", lines)
    for v in d["variants"]:
        for hints in (False, True):
            folder = "03-goi-y" if hints else "02-the-nguoi-benh"
            lines = heading("Thẻ riêng của người bệnh " + v["id"] + (" — gợi ý" if hints else ""))
            lines += ["Không đưa thẻ cho người bạn.", ""]
            for r in v["rows"]:
                lines += render_line(r, hints) + [""]
            add(folder + "/the-" + v["id"] + ".txt", lines)
        models = {f"answer-Q{i+1}":m["line"] for i,m in enumerate(v["models"])}
        lines = heading("Mẫu tham khảo sau lượt thử — thẻ " + v["id"])
        lines += ["Chỉ mở sau khi đã ghi dữ kiện nghe được. So sánh ý nghĩa, không ép khớp nguyên văn.", CARE, ""]
        for i in ORDER:
            lines += [i] + render_line(models[i] if i in models else turns[i], True) + [""]
        add("04-mau-sau-luot-thu/the-" + v["id"] + ".txt", lines)
    add("01-phieu-vai/phieu-ghi-nhan-trong.txt", heading("Phiếu ghi nhận nghe — mẫu trống") + [
        "Điền trước khi xem thẻ/mẫu. Ghi phần thực sự nghe được bằng chữ Hán hoặc tiếng Việt; nếu không nghe được, ghi chưa rõ. Không chọn từ danh sách có sẵn.",
        "Ngày: ________________________ | Nguồn: nghe được / suy ra / chưa rõ",
        "Buổi: ________________________ | Nguồn: nghe được / suy ra / chưa rõ",
        "Giờ:  ________________________ | Nguồn: nghe được / suy ra / chưa rõ",
        "Thông tin nói trước câu hỏi, nếu có: ________________________",
        "Đã dùng gợi ý, nhìn thẻ, nghe nhắc lại hay yêu cầu làm rõ chưa? ________________________",
        "Sau khi ghi xong, không sửa phần trên.",
        "",
        "ĐỐI CHIẾU SAU LƯỢT THỬ — người tổ chức điền riêng",
        "Hình thức: hai vai / tự luyện / chưa thử. Mã thẻ sau khi mở: ______",
        "Dữ kiện trên thẻ: ngày ______ buổi ______ giờ ______",
        "Điểm khớp/khác với phần đã ghi, kể cả suy luận: ________________________",
        "Điều kiện còn thiếu hoặc chưa quan sát: ________________________",
        "Chỉ ghi điều đã xảy ra; không chấm điểm, không ghi dữ liệu cá nhân. Hoàn thành hội thoại không tự chứng minh nghe hiểu. Việc đối chiếu là phản hồi thực hành, không phải kiểm định độc lập."
    ])
    need(len(sheets) == 18, "sheet count")
    return sheets

def zip_bytes(sheets):
    manifest = "".join(sha(b) + "  " + p + "\n" for p,b in sorted(sheets.items())).encode("utf-8")
    content = {**sheets, "SHA256SUMS.txt":manifest}
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_STORED) as z:
        for p,b in sorted(content.items()):
            info = zipfile.ZipInfo(p, date_time=(1980,1,1,0,0,0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            info.compress_type = zipfile.ZIP_STORED
            z.writestr(info,b)
    return buf.getvalue()

def self_test(d):
    s = make(d)
    turns = {x["id"]:x["line"] for x in d["fixedTurns"]+d["questions"]}
    hanzi = lambda b: [l for l in b.decode("utf-8").splitlines() if re.search(r"[\u3400-\u9fff]",l)]
    projections = 0
    for h in (False,True):
        folder = "03-goi-y" if h else "01-phieu-vai"
        for role,ids in [("nguoi-benh",PATIENT),("nguoi-ban",FRIEND)]:
            b=s[folder+"/"+role+".txt"]
            need(hanzi(b)==[turns[i]["zh"] for i in ids],"role projection")
            for i in ids:
                line=turns[i]
                need((line["pinyin"] in b.decode().splitlines())==h and (gloss(line) in b.decode().splitlines())==h,"hint isolation")
            projections += 1
    for v in d["variants"]:
        for h in (False,True):
            b=s[("03-goi-y" if h else "02-the-nguoi-benh")+"/the-"+v["id"]+".txt"]
            need(hanzi(b)==[r["zh"] for r in v["rows"]],"card projection")
            for r in v["rows"]:
                need((r["pinyin"] in b.decode().splitlines())==h and (r["meaningVi"] in b.decode().splitlines())==h,"card hint isolation")
            projections+=1
        models={f"answer-Q{i+1}":m["line"] for i,m in enumerate(v["models"])}
        lines=[models[i] if i in models else turns[i] for i in ORDER]
        b=s["04-mau-sau-luot-thu/the-"+v["id"]+".txt"]
        need(hanzi(b)==[l["zh"] for l in lines],"model projection")
        for l in lines:
            need(l["pinyin"] in b.decode().splitlines() and gloss(l) in b.decode().splitlines(),"model hint projection")
        projections+=1
    need(turns["CT05-S4"]["meaningVi"] == "Nghỉ ngơi nhiều nhé. (Lời an ủi trong hội thoại giả định.)" and all(turns["CT05-S4"]["meaningVi"] not in v.decode() for v in s.values()),"S4 gloss overlay")
    need(not hanzi(s["01-phieu-vai/phieu-ghi-nhan-trong.txt"]) and not hanzi(s["README-VI.txt"]),"public data leakage")
    b=zip_bytes(s)
    need(b==zip_bytes(make(copy.deepcopy(d))),"nondeterministic")
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        need(z.testzip() is None and len(z.namelist())==19 and len(set(z.namelist()))==19,"ZIP roster/CRC")
        need(all(z.read(p)==v for p,v in s.items()),"ZIP readback")
        entries=z.read("SHA256SUMS.txt").decode().splitlines()
        need(len(entries)==18 and all(sha(z.read(l.split("  ",1)[1]))==l.split("  ",1)[0] for l in entries),"manifest")
    mutations = [
        lambda x:x.update(approved=True),
        lambda x:x.update(status="published"),
        lambda x:x.update(scorePolicy="points"),
        lambda x:x["sequence"].reverse(),
        lambda x:x["variants"].pop(),
        lambda x:x["fixedTurns"][0].update(role="friend"),
        lambda x:x["variants"][0]["rows"].pop(),
        lambda x:x["variants"][0]["models"][0].update(questionId="CT05-Q2")
    ]
    for mutate in mutations:
        x=copy.deepcopy(d);mutate(x)
        try:
            make(x)
        except ValueError:
            continue
        raise AssertionError("negative accepted")
    return dict(status="DRAFT_FIELD_KIT_ONLY",roleProjections=projections,practiceSheets=16,guideAndBlankRecord=2,zipEntries=19,checksums=18,negativeControls=len(mutations),zipBytes=len(b),zipSha256=sha(b),deterministic=True,approved=False)

if __name__ == "__main__":
    try:
        need(sys.argv[1:] in [["--self-test"],["--zip"]],"usage: --self-test | --zip")
        d=source()
        if sys.argv[1]=="--self-test":
            print(json.dumps(self_test(d),ensure_ascii=False,indent=2))
        else:
            sys.stdout.buffer.write(zip_bytes(make(d)))
    except (ValueError,KeyError,TypeError,AssertionError,OSError):
        print("FAIL: CT05 field kit; no approval.",file=sys.stderr)
        sys.exit(2)
