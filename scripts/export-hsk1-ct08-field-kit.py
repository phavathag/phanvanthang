#!/usr/bin/env python3
"""CT08 read-only practice export. No scoring, import, or approval."""
import copy
import hashlib
import io
import json
import pathlib
import re
import sys
import zipfile

PIN = "548dd7b8e364ab84e5e2d721e5db77b12b9759fdcc1d0f714ca3320f75e9d569"
ROOT = pathlib.Path(__file__).resolve().parent.parent
STATUS = "AI biên soạn; đã nhận phản biện văn bản; chưa nhập, chưa duyệt, không chấm điểm."
RULE = "Tình huống giả định, không chuyển giao vật thật, không xác định mượn hay tặng. Có vật sẵn thì đồng ý trong lượt mô phỏng; không có thì báo không có. Không có vật khác không muốn đưa. Có quyền từ chối hoặc dừng luyện; không coi đó là lỗi ngôn ngữ."


def need(ok, message):
    if not ok:
        raise ValueError(message)


def sha(b):
    return hashlib.sha256(b).hexdigest()


def source():
    b = (ROOT / "docs/HSK1_TASK_BRIDGE_06.json").read_bytes()
    need(sha(b"blob " + str(len(b)).encode() + b"\0" + b) == PIN, "source pin")
    return json.loads(b.decode("utf-8"))


def make(d):
    need(d["format"] == "pvt-hsk1-task-bridge-06-v1" and d["activityId"] == "CT08" and d["status"] == "draft-not-imported" and d["approved"] is False and d["scorePolicy"] == "none", "draft boundary")
    need([(m["id"],m["item"]) for m in d["messages"]] == [("M1","book"),("M2","cup")] and [c["id"] for c in d["cards"]] == list("ABCD"), "roster")
    words = {"book":("书","一本书"),"cup":("杯子","一个杯子")}
    messages = {m["id"]:m for m in d["messages"]}
    cards = {c["id"]:c for c in d["cards"]}
    pairs = [(m,c) for m in messages for c in cards]
    need([(c["messageId"],c["cardId"]) for c in d["cases"]] == pairs, "case roster")
    sheets = {}
    def add(p,title,lines):
        need(p not in sheets, "duplicate path")
        sheets[p] = ("\n".join(["PHAN VĂN THẮNG | HSK 1 | CT08",STATUS,title,"",RULE,"",*lines])+"\n").encode("utf-8")
    def line(l,hint=False):
        return [l["zh"],l["pinyin"],l["meaningVi"]] if hint else [l["zh"]]
    add("README-VI.txt","Hướng dẫn người tổ chức",[
        "Chỉ người tổ chức giữ ZIP. Chọn kín một tin và một thẻ. Giữ thẻ người nhận riêng, chỉ mở sau khi người nhận đã ghi đọc tin. Người gửi không xem thẻ, người nhận không xem tin/thẻ khác hoặc mẫu. Tránh thứ tự cố định; có thể dùng phiếu theo dõi để bổ sung tổ hợp chưa thử, không coi chọn kín là bảo đảm tần suất bằng nhau.",
        "Người nhận tự đọc tin Hán tự, ghi lời chào, cảm ơn, hành động, vật, lượng, người đưa, người nhận và yêu cầu hay việc đã xảy ra. Ghi từng nguồn đọc được/suy ra/chưa rõ; ghi trợ giúp, đã biết trước hoặc nhìn thẻ sớm. Giữ phần ghi ban đầu rồi mở thẻ riêng và hồi đáp. Nhận ra tên vật hoặc đáp đúng không chứng minh hiểu toàn câu; số lượng một và lời lịch sự cố định.",
        "Người gửi ghi nghĩa hồi đáp trước khi xem thẻ/mẫu. So sánh ý nghĩa theo vai: đại từ tôi/bạn đổi quy chiếu khi đổi người nói. Chấp nhận câu đồng ý ngắn hoặc mở rộng phù hợp, báo không có vật với hoặc không có lời xin lỗi; không ép nguyên văn hay dấu câu. Không suy rằng vật đã được chuyển giao. Việc gửi tin có sẵn không chứng minh tự viết yêu cầu.",
        "Hai nhánh mô phỏng: đồng ý đáp ứng / báo không có vật. Có vật nhưng không muốn đưa không nằm trong bộ thẻ. Người tham gia có thể không thực hiện hoặc dừng lượt, ghi riêng là dừng, không chấm sai. Không yêu cầu chuyển vật thật.",
        "Nếu diễn lại bằng lời, dùng phiếu riêng: tái hiện từ văn bản khác hiểu nội dung nghe sau khi đã đọc. Không dùng lại tin quen để kết luận nghe hiểu độc lập; ghi tiếp xúc, trợ giúp và điều chưa quan sát.",
        "Chỉ mở gợi ý đúng tin/thẻ khi cần và ghi thời điểm. Mẫu sau khi ghi nhận xong. Pinyin gốc theo token; khi nói có biến điệu số một, chưa nghiệm thu phát âm. Không chấm điểm, không ghi tên hoặc thông tin cá nhân. Phiếu đều trống, không phải kết quả người học."
    ])
    add("01-phieu-vai/nguoi-gui.txt","Vai người gửi",["Chỉ nhận một tin riêng và gửi nguyên tin cho người nhận. Không xem thẻ hoặc mẫu. Đọc hồi đáp và ghi nghĩa trước đối chiếu. Gửi tin cho sẵn không phải tự viết yêu cầu."])
    add("01-phieu-vai/nguoi-nhan.txt","Vai người nhận",["Chỉ đọc tin được gửi, ghi phiếu đọc trước khi mở thẻ riêng. Sau đó đọc thẻ và tự hồi đáp theo dữ kiện. Không nhìn mẫu trước lượt. Ghi gợi ý nếu dùng, có thể dừng."])
    for m in d["messages"]:
        z,q = words[m["item"]]
        need([l["zh"] for l in m["lines"]] == ["你好！","你能给我"+q+"吗？","谢谢！"], "message facts")
        for hint in (False,True):
            folder = "03-goi-y" if hint else "02-tin-va-the"
            add(folder+"/tin-"+m["id"]+".txt","Tin "+m["id"],["Chỉ xem tin của lượt này; gợi ý mở khi cần." if hint else "Gửi đúng tin này.","",*[x for l in m["lines"] for x in [*line(l,hint),""]]])
    for c,pair in zip(d["cards"],[(True,True),(True,False),(False,True),(False,False)]):
        need([(r["item"],r["available"],r["line"]["zh"]) for r in c["rows"]] == [(item,a,("有" if a else "没有")+words[item][0]+"。") for item,a in zip(words,pair)], "card facts")
        for hint in (False,True):
            folder = "03-goi-y" if hint else "02-tin-va-the"
            add(folder+"/the-"+c["id"]+".txt","Thẻ riêng "+c["id"],["Chỉ người nhận xem sau khi ghi đọc tin.","",*[x for r in c["rows"] for x in [*line(r["line"],hint),""]]])
    for c in d["cases"]:
        m = messages[c["messageId"]]
        card = cards[c["cardId"]]
        r = next(r for r in card["rows"] if r["item"] == m["item"])
        expected = ["可以。"] if r["available"] else ["对不起！","我没有"+words[m["item"]][0]+"。"]
        need(c["outcome"] == ("accept" if r["available"] else "decline") and [l["zh"] for l in c["lines"]] == expected, "case facts")
        add("04-mau-sau-luot-thu/"+m["id"]+"-"+card["id"]+".txt","Mẫu "+m["id"]+" × "+card["id"],["Chỉ mở sau ghi nhận. Đối chiếu nghĩa, không ép nguyên văn.","Tin:",*[x for l in m["lines"] for x in [*line(l,True),""]],"Thẻ:",*[x for r in card["rows"] for x in [*line(r["line"],True),""]],"Hồi đáp tham khảo ("+("đồng ý đáp ứng" if r["available"] else "báo không có vật")+"):",*[x for l in c["lines"] for x in [*line(l,True),""]]])
    add("01-phieu-vai/ghi-doc-trong.txt","Phiếu đọc của người nhận — trước khi mở thẻ",["Ghi từng nội dung bằng tiếng Việt, Pinyin hoặc Hán tự; nguồn: đọc được / suy ra / chưa rõ.",*[f"{x}: __________ | nguồn: __________" for x in ["Lời mở đầu","Lời cuối","Hành động được nhờ","Vật","Số lượng","Ai đưa","Ai nhận","Ý nghĩa: yêu cầu hay việc đã xảy ra"]],"Đã biết trước / nhìn thẻ sớm / trợ giúp, thời điểm: __________","Giữ nguyên phần trên. Sau đối chiếu, khác biệt: __________","Không suy từ một hồi đáp đúng rằng hiểu toàn câu."])
    add("01-phieu-vai/ghi-hoi-dap-trong.txt","Phiếu hiểu hồi đáp của người gửi",["Ghi trước khi mở thẻ hoặc mẫu.","Nội dung hồi đáp hiểu được: __________","Nguồn: đọc được / suy ra / chưa rõ: __________","Đồng ý đáp ứng, báo không có vật, khác hoặc chưa rõ: __________","Đã biết trước / trợ giúp / thời điểm: __________","Giữ nguyên phần trên; sau đối chiếu ghi khác biệt: __________","Dừng/không tham gia không phải lỗi ngôn ngữ."])
    add("01-phieu-vai/ghi-dien-lai-trong.txt","Phiếu lượt diễn lại bằng lời — nếu thực hiện",["Đã đọc/nghe/xem gợi ý trước lượt? __________","Tái hiện nội dung đã đọc, ghi điều quan sát: __________","Hiểu nội dung nghe sau khi đọc, ghi riêng: __________","Trợ giúp hoặc nhắc lại, thời điểm: __________","Nghe độc lập khi chưa tiếp xúc: chưa được đo bằng lượt diễn lại này.","Tự luyện/hai vai/chưa thử/dừng: __________","Không xác nhận phát âm hoặc năng lực nghe độc lập."])
    add("00-to-chuc/theo-doi-to-hop-trong.txt","Phiếu riêng người tổ chức — không phát cho hai vai",["Không ghi tên; chỉ ghi số lượt cục bộ và mã tổ hợp sau khi chọn. Không cho người học thấy danh sách mã chưa thử. Không đánh đồng tổ hợp dự kiến, đã thử, hoàn thành hoặc dừng.","Tổ hợp | Lượt dự kiến | Đã thử | Hoàn thành lượt | Dừng/không tham gia | Đã tiếp xúc/trợ giúp",*[f"{m}-{c} | ____ | ____ | ____ | ____ | ____" for m,c in pairs],"Tổ hợp chưa thử có thể bổ sung kín. Không ép đủ lượt nếu người tham gia muốn dừng. Không chấm điểm hoặc kết luận học tập từ số tổ hợp."])
    need(len(sheets) == 27, "sheet roster")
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
    def check(p,lines,hint):
        need(zh(p)==[l["zh"] for l in lines],"Hanzi projection")
        for l in lines:
            need((l["pinyin"] in s[p].decode().splitlines())==hint and (l["meaningVi"] in s[p].decode().splitlines())==hint,"hint projection")
    for x,kind,lines in [(m,"tin",m["lines"]) for m in d["messages"]]+[(c,"the",[r["line"] for r in c["rows"]]) for c in d["cards"]]:
        for folder,hint in [("02-tin-va-the",False),("03-goi-y",True)]:
            check(folder+"/"+kind+"-"+x["id"]+".txt",lines,hint)
    for c in d["cases"]:
        m = next(m for m in d["messages"] if m["id"]==c["messageId"])
        card = next(x for x in d["cards"] if x["id"]==c["cardId"])
        check("04-mau-sau-luot-thu/"+m["id"]+"-"+card["id"]+".txt",m["lines"]+[r["line"] for r in card["rows"]]+c["lines"],True)
    for p in s:
        if p.startswith(("00-","01-")) or p=="README-VI.txt":
            need(not zh(p),"public/blank isolation")
    tracker = s["00-to-chuc/theo-doi-to-hop-trong.txt"].decode().splitlines()
    need([l.split(" | ")[0] for l in tracker if re.match(r"M[12]-[A-D] \|",l)]==[c["messageId"]+"-"+c["cardId"] for c in d["cases"]],"tracker roster")
    b = pack(s)
    need(b==pack(make(copy.deepcopy(d))),"determinism")
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        need(z.testzip() is None and len(z.namelist())==len(set(z.namelist()))==28,"ZIP roster/CRC")
        need(all(z.read(p)==v for p,v in s.items()),"ZIP readback")
        rows = z.read("SHA256SUMS.txt").decode().splitlines()
        need(len(rows)==27 and all(sha(z.read(l.split("  ",1)[1]))==l.split("  ",1)[0] for l in rows),"manifest")
    mutations = [lambda x:x.update(approved=True),lambda x:x.update(scorePolicy="points"),lambda x:x.update(status="published"),lambda x:x["messages"].reverse(),lambda x:x["messages"][0]["lines"][1].update(zh="wrong"),lambda x:x["cards"].pop(),lambda x:x["cards"][0]["rows"].reverse(),lambda x:x["cards"][1]["rows"][1].update(available=True),lambda x:x["cases"].reverse(),lambda x:x["cases"][0].update(outcome="decline"),lambda x:x["cases"][2]["lines"][1].update(zh="wrong")]
    for mut in mutations:
        m=copy.deepcopy(d);mut(m)
        try:
            make(m)
        except ValueError:
            continue
        raise AssertionError("negative accepted")
    return dict(status="DRAFT_FIELD_KIT_ONLY",practiceSheets=22,guideAndBlankRecords=5,projections=22,zipEntries=28,checksums=27,negativeControls=len(mutations),zipBytes=len(b),zipSha256=sha(b),deterministic=True,approved=False)


if __name__ == "__main__":
    try:
        need(sys.argv[1:] in [["--self-test"],["--zip"]],"usage")
        d=source()
        if sys.argv[1:] == ["--self-test"]:
            print(json.dumps(test(d),ensure_ascii=False,indent=2))
        else:
            sys.stdout.buffer.write(pack(make(d)))
    except (ValueError,KeyError,TypeError,AssertionError,OSError):
        print("FAIL: CT08 field kit; no approval.",file=sys.stderr)
        sys.exit(2)
