#!/usr/bin/env python3
"""Read-only CT07 role sheets. No learner state, scoring or approval."""
import copy
import hashlib
import io
import json
import pathlib
import re
import sys
import zipfile

PIN = "49e141b487cbc11feb6d903bce27f778e44c05fa05f91989179e2e3509e986ef"
ROOT = pathlib.Path(__file__).resolve().parent.parent
STATUS = "AI biên soạn; đã nhận phản biện văn bản; chưa nhập, chưa duyệt, không chấm điểm."
RULE = "Dự định giả định sau tiết cuối. Giờ muốn xuất phát khác giờ đến nơi, giờ chiếu phim và giờ bắt đầu hoạt động; không phải lịch hẹn thật."


def need(ok, message):
    if not ok:
        raise ValueError(message)


def sha(b):
    return hashlib.sha256(b).hexdigest()


def source():
    b = (ROOT / "docs/HSK1_TASK_BRIDGE_05.json").read_bytes()
    need(sha(b"blob " + str(len(b)).encode() + b"\0" + b) == PIN, "source pin")
    return json.loads(b.decode("utf-8"))


def make(d):
    need(d["format"] == "pvt-hsk1-task-bridge-05-v1" and d["activityId"] == "CT07" and d["status"] == "draft-not-imported" and d["approved"] is False and d["scorePolicy"] == "none", "draft boundary")
    schedule = d["sharedSchedule"]
    qs = d["questions"]
    need(schedule["id"] == "CT07-S0" and schedule["line"]["zh"] == "下午三点下课。", "schedule")
    need([q["id"] for q in qs] == ["CT07-Q1", "CT07-Q2"] and [v["id"] for v in d["variants"]] == list("ABCD"), "roster")
    need([q["line"]["zh"] for q in qs] == ["你下课后想做什么？", "你想几点去？"], "questions")
    activities = {"bookshop":"去书店买书", "cinema":"去电影院看电影"}
    times = {"four":"下午四点", "five":"下午五点"}
    need({(v["activity"],v["departure"]) for v in d["variants"]} == {(a,t) for a in activities for t in times}, "factorial")
    sheets = {}
    def add(path, title, lines):
        need(path not in sheets, "duplicate path")
        sheets[path] = ("\n".join(["PHAN VĂN THẮNG | HSK 1 | CT07", STATUS, title, "", RULE, "", *lines])+"\n").encode("utf-8")
    def line(l, hint=False):
        return [l["zh"],l["pinyin"],l["meaningVi"]] if hint else [l["zh"]]
    add("README-VI.txt", "Hướng dẫn người tổ chức", [
        "Chỉ người tổ chức giữ ZIP. Trước khi giao thẻ, đưa lịch Hán tự chung cho mỗi vai tự đọc và một bản phiếu đọc trống riêng. Không nói trước giờ hoặc cho xem bản dịch. Mỗi người ghi buổi, giờ, sự kiện và trợ giúp nếu có, trước khi đối chiếu. Sau đó cùng làm rõ lịch để hai vai có bối cảnh chung. Nếu đã biết trước đáp án, ghi rõ; đây là luyện đọc nhận diện một dòng quen thuộc, không phải kiểm định đọc độc lập.",
        "Chọn kín một thẻ, tránh thứ tự cố định; người đáp giữ thẻ riêng, người hỏi không xem mã, bảng tổ hợp hoặc mẫu. Hỏi Q1 rồi Q2. Q1 yêu cầu hoạt động và đích đến để tạo quy chiếu; nếu thiếu đích đến, làm rõ bằng hướng dẫn tiếng Việt và ghi nhận trợ giúp trước Q2. Không xem đáp ngắn thiếu đích đến là sai ngữ pháp.",
        "Q2 hỏi giờ muốn đi tới nơi vừa nêu. Nêu buổi và giờ là yêu cầu nhiệm vụ, không phải điều kiện ngữ pháp. Người đáp không tiết lộ giờ trong Q1. Người hỏi ghi riêng hoạt động, đích đến, buổi và giờ; có thể dùng tiếng Việt, Pinyin hoặc Hán tự, phân biệt nghe được/suy ra/chưa rõ.",
        "Nếu chỉ nghe số giờ mà suy ra buổi chiều từ lịch chung, ghi buổi là suy ra, không ghi là nghe được. Cả bốn thẻ đều thuộc buổi chiều; không đo riêng nhận diện buổi. Hoạt động và đích đến đi cùng nhau, không coi là hai dữ kiện biến thiên độc lập.",
        "Chỉ mở gợi ý đúng vai khi cần, ghi loại và thời điểm trợ giúp, nhắc lại hoặc tiết lộ sớm. Không sửa phần ghi trước khi đối chiếu. Chỉ sau khi đã ghi nhận nghe mới mở thẻ/mẫu; ghi khác biệt riêng, không ép khớp nguyên văn hoặc chấm điểm.",
        "Tự luyện không phải kiểm định nghe hay giao tiếp hai vai. Phiếu trống không phải quan sát thực tế. Không ghi tên hoặc dữ liệu cá nhân; chưa có nghiệm thu người học, phát âm, thiết bị, quyền hay phê duyệt."
    ])
    for hint in (False,True):
        folder = "03-goi-y" if hint else "01-phieu-vai"
        add(folder+"/nguoi-hoi.txt", "Vai người hỏi", ["Hỏi Q1 rồi Q2. Làm rõ đích đến nếu thiếu trước Q2; ghi nhận trợ giúp. Không xem thẻ hay mẫu.", *[x for q in qs for x in ["",q["id"],*line(q["line"],hint)]]])
        add(folder+"/lich-chung.txt", "Lịch chung"+(" — gợi ý" if hint else " — tự đọc"), ["Chỉ mở gợi ý sau khi đã thử đọc; ghi trợ giúp nếu dùng." if hint else "Tự đọc trước, ghi vào phiếu đọc riêng rồi mới đối chiếu.", "",*line(schedule["line"],hint)])
    add("01-phieu-vai/nguoi-dap.txt", "Vai người đáp", ["Chỉ xem một thẻ. Q1: nói hoạt động và đích đến, chưa nói giờ. Q2: nói buổi và giờ muốn xuất phát. Nếu cần, mở gợi ý đúng thẻ và ghi trợ giúp. Không đưa thẻ cho người hỏi."])
    for v in d["variants"]:
        a,t = activities[v["activity"]],times[v["departure"]]
        need(len(v["rows"]) == len(v["models"]) == 2, "row/model count")
        need([(r["kind"],r["line"]["zh"]) for r in v["rows"]] == [("activity",a),("departure",t)], "row facts")
        need([(m["questionId"],m["line"]["zh"]) for m in v["models"]] == [("CT07-Q1","我想"+a+"。"),("CT07-Q2","我想"+t+"去。")], "model facts")
        for hint in (False,True):
            folder = "03-goi-y" if hint else "02-the-rieng"
            add(folder+"/the-"+v["id"]+".txt", "Thẻ riêng "+v["id"], ["Chỉ người đáp xem.", *[x for r in v["rows"] for x in ["", "Hoạt động/đích đến" if r["kind"]=="activity" else "Giờ muốn xuất phát", *line(r["line"],hint)]]])
        add("04-mau-sau-luot-thu/the-"+v["id"]+".txt", "Mẫu tham khảo "+v["id"], ["Chỉ mở sau ghi nhận nghe. So sánh ý nghĩa, không ép nguyên văn.", *[x for q,m in zip(qs,v["models"]) for x in ["",q["id"],*line(q["line"],True),*line(m["line"],True)]]])
    add("01-phieu-vai/ghi-doc-trong.txt", "Phiếu đọc lịch — mẫu trống (mỗi vai một bản)", ["Ghi trước khi xem bản dịch hoặc nghe người khác giải thích. Không có sẵn đáp án.", "Buổi: ______ | Giờ: ______ | Sự kiện: ______", "Đã biết trước / tự đọc / dùng gợi ý / chưa rõ: ______", "Trợ giúp và thời điểm: ______", "Giữ nguyên phần trên; sau đối chiếu ghi khác biệt riêng: ______", "Không chấm điểm hoặc kết luận đọc hiểu độc lập từ một dòng lịch."])
    add("01-phieu-vai/ghi-nghe-trong.txt", "Phiếu nghe — mẫu trống", ["Ghi bằng tiếng Việt, Pinyin hoặc Hán tự trước khi mở thẻ/mẫu.", "Hoạt động: ______ | nghe được / suy ra / chưa rõ", "Đích đến: ______ | nghe được / suy ra / chưa rõ", "Buổi: ______ | nghe được / suy ra / chưa rõ", "Giờ: ______ | nghe được / suy ra / chưa rõ", "Đã làm rõ đích đến trước Q2 chưa? ______", "Gợi ý/nhắc lại/tiết lộ sớm, thời điểm: ______", "Giữ nguyên phần trên. Sau đối chiếu, mã thẻ: ______ | khác biệt: ______", "Hình thức hai vai/tự luyện/chưa thử: ______ | điều kiện chưa quan sát: ______", "Không chấm điểm; không ghi dữ liệu cá nhân."])
    need(len(sheets) == 20, "sheet roster")
    return sheets


def pack(sheets):
    manifest = "".join(sha(b)+"  "+p+"\n" for p,b in sorted(sheets.items())).encode("utf-8")
    buf = io.BytesIO()
    with zipfile.ZipFile(buf,"w",compression=zipfile.ZIP_STORED) as z:
        for p,b in sorted({**sheets,"SHA256SUMS.txt":manifest}.items()):
            info = zipfile.ZipInfo(p,date_time=(1980,1,1,0,0,0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info,b)
    return buf.getvalue()


def test(d):
    s = make(d)
    zh = lambda p:[l for l in s[p].decode().splitlines() if re.search(r"[\u3400-\u9fff]",l)]
    def check(path, lines, hint):
        need(zh(path) == [l["zh"] for l in lines], "Hanzi projection")
        for l in lines:
            need((l["pinyin"] in s[path].decode().splitlines()) == hint and (l["meaningVi"] in s[path].decode().splitlines()) == hint, "hint projection")
    for folder,hint in [("01-phieu-vai",False),("03-goi-y",True)]:
        check(folder+"/nguoi-hoi.txt",[q["line"] for q in d["questions"]],hint)
        check(folder+"/lich-chung.txt",[d["sharedSchedule"]["line"]],hint)
    need(not zh("01-phieu-vai/nguoi-dap.txt"),"respondent isolation")
    for v in d["variants"]:
        for folder,hint in [("02-the-rieng",False),("03-goi-y",True)]:
            check(folder+"/the-"+v["id"]+".txt",[r["line"] for r in v["rows"]],hint)
        check("04-mau-sau-luot-thu/the-"+v["id"]+".txt",[l["line"] for q,m in zip(d["questions"],v["models"]) for l in [q,m]],True)
    for p in ["README-VI.txt","01-phieu-vai/ghi-doc-trong.txt","01-phieu-vai/ghi-nghe-trong.txt"]:
        need(not zh(p),"public/blank isolation")
    need("Buổi: ______" in s["01-phieu-vai/ghi-nghe-trong.txt"].decode() and "Giờ: ______" in s["01-phieu-vai/ghi-nghe-trong.txt"].decode(),"separate time fields")
    b = pack(s)
    need(b == pack(make(copy.deepcopy(d))), "determinism")
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        need(z.testzip() is None and len(z.namelist()) == len(set(z.namelist())) == 21, "ZIP roster/CRC")
        need(all(z.read(p)==v for p,v in s.items()),"ZIP readback")
        rows = z.read("SHA256SUMS.txt").decode().splitlines()
        need(len(rows)==20 and all(sha(z.read(l.split("  ",1)[1]))==l.split("  ",1)[0] for l in rows),"manifest")
    mutations = [lambda x:x.update(approved=True),lambda x:x.update(scorePolicy="points"),lambda x:x.update(status="published"),lambda x:x["questions"].reverse(),lambda x:x["sharedSchedule"]["line"].update(zh="wrong"),lambda x:x["variants"].pop(),lambda x:x["variants"][0]["rows"].reverse(),lambda x:x["variants"][0]["models"][1]["line"].update(zh="wrong"),lambda x:x["variants"][1].update(departure="four")]
    for mut in mutations:
        m = copy.deepcopy(d)
        mut(m)
        try:
            make(m)
        except ValueError:
            continue
        raise AssertionError("negative accepted")
    return dict(status="DRAFT_FIELD_KIT_ONLY",practiceSheets=17,guideAndBlankRecords=3,projections=17,zipEntries=21,checksums=20,negativeControls=len(mutations),zipBytes=len(b),zipSha256=sha(b),deterministic=True,approved=False)


if __name__ == "__main__":
    try:
        need(sys.argv[1:] in [["--self-test"],["--zip"]],"usage")
        d = source()
        if sys.argv[1:] == ["--self-test"]:
            print(json.dumps(test(d),ensure_ascii=False,indent=2))
        else:
            sys.stdout.buffer.write(pack(make(d)))
    except (ValueError,KeyError,TypeError,AssertionError,OSError):
        print("FAIL: CT07 field kit; no approval.",file=sys.stderr)
        sys.exit(2)
