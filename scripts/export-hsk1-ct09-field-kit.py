#!/usr/bin/env python3
"""Read-only CT09 practice sheets, no scoring or approval."""
import copy
import hashlib
import io
import json
import pathlib
import re
import sys
import zipfile

PIN = "56d3cd7012653ac13fe523f9f2bf2bdc65ca149374552477f56e7148f158f25e"
ROOT = pathlib.Path(__file__).resolve().parent.parent
STATUS = "AI biên soạn; đã nhận phản biện văn bản; chưa nhập, chưa duyệt, không chấm điểm."


def need(ok, msg):
    if not ok:
        raise ValueError(msg)


def sha(b):
    return hashlib.sha256(b).hexdigest()


def source():
    b = (ROOT / "docs/HSK1_TASK_BRIDGE_07.json").read_bytes()
    need(sha(b"blob " + str(len(b)).encode() + b"\0" + b) == PIN, "source pin")
    return json.loads(b.decode("utf-8"))


def make(d):
    need(d["format"] == "pvt-hsk1-task-bridge-07-v1" and d["activityId"] == "CT09" and d["status"] == "draft-not-imported" and d["approved"] is False and d["scorePolicy"] == "none", "draft boundary")
    qs, rs, ps, cs = (d[k] for k in ("questions", "reports", "preferences", "cards"))
    need([q["id"] for q in qs] == ["CT09-Q1", "CT09-Q2"] and [q["line"]["zh"] for q in qs] == ["你那儿现在天气怎么样？", "你喜欢下雨吗？"], "questions")
    need([r["id"] for r in rs] == ["R1", "R2", "R3", "R4"] and [p["id"] for p in ps] == ["P1", "P2"] and [c["id"] for c in cs] == list("ABCDEFGH"), "roster")
    for i, r in enumerate(rs):
        temp, rain = ("cold" if i < 2 else "hot"), i % 2 == 0
        need(r["temp"] == temp and r["rain"] is rain and [l["zh"] for l in r["lines"]] == ["我这儿现在很" + ("冷" if temp == "cold" else "热") + "。", "现在在下雨。" if rain else "现在没有下雨。"], "report facts")
    for i, p in enumerate(ps):
        need(p["likesRain"] is (i == 0) and p["line"]["zh"] == ("我喜欢下雨。" if i == 0 else "我不喜欢下雨。"), "preference facts")
    s = {}
    def add(path, title, lines):
        need(path not in s, "duplicate path")
        s[path] = ("\n".join(["PHAN VĂN THẮNG | HSK 1 | CT09", STATUS, title, "", *lines]) + "\n").encode("utf-8")
    def project(lines, hint=False):
        return [v for l in lines for v in ([l["zh"], l["pinyin"], l["meaningVi"]] if hint else [l["zh"]])]
    add("README-VI.txt", "Hướng dẫn người tổ chức", [
        "Thời tiết và sở thích giả định, không phải dự báo hoặc dữ liệu thật. Dùng hai nơi giả định A/B (không phải mã thẻ), thống nhất ai ở nơi nào; người hỏi chỉ nơi người đáp, người đáp chỉ nơi mình. Khi đổi vai đổi quy chiếu; không ghi vị trí thật.",
        "Chỉ người tổ chức giữ ZIP, chọn kín một thẻ A–H, tránh thứ tự cố định; không phát bảng tổ hợp. Người hỏi chỉ xem phiếu hỏi; người đáp chỉ xem thẻ riêng. Q1 nói nóng/lạnh và mưa hiện tại, Q2 nói sở thích mưa; không tiết lộ Q2 trước. Hai dữ kiện ở Q1 là quy ước, không phải điều kiện ngữ pháp.",
        "Ghi riêng nơi, thời điểm, nóng/lạnh, mưa và sở thích với nguồn nghe được/suy ra/chưa rõ trước mở thẻ hoặc mẫu. Ghi gợi ý, nhắc lại, tiếp xúc trước, tiết lộ sớm. Không suy không mưa là nắng hoặc sở thích từ mưa; không yêu cầu nhiệt độ số. Đáp ngắn tương đương được chấp nhận; không chấm khớp chữ.",
        "Lượt đọc: chọn kín một bản tin chữ Hán; ưu tiên bản khác với bản đã nghe nếu đọc sau nói. Có thể đọc trước lượt nói ở một lượt riêng, nhưng ghi tiếp xúc ở cả hai lượt. Người đọc ghi thông tin trước mở nghĩa; không đưa thẻ có sở thích. Các bản tin dùng lại câu mẫu, kể cả bản khác cũng không chứng minh đọc ngữ liệu mới. Ghi mã bản, thứ tự lượt và đã tiếp xúc với chính bản hay mẫu tương tự.",
        "Chỉ sau ghi nhận mới đối chiếu, giữ phần ghi trước. Dùng ghi chú ngữ pháp và gợi ý sau lượt thử hoặc khi cần, ghi trợ giúp. Sở thích theo vai không phải sở thích thật; câu trên thẻ hỗ trợ nói, không chứng minh tự tạo câu. Chưa có nhiệm vụ giới thiệu riêng. Phiếu theo dõi chỉ dành người tổ chức; không ép đủ lượt. Tự luyện khác thử hai vai. Không ghi dữ liệu cá nhân hoặc chấm điểm."
    ])
    add("01-phieu-vai/nguoi-hoi.txt", "Vai người hỏi", ["Hỏi Q1 rồi Q2, không xem thẻ hoặc bản tin. Ghi trước khi đối chiếu.", *project([q["line"] for q in qs])])
    add("01-phieu-vai/nguoi-dap.txt", "Vai người đáp", ["Chỉ xem một thẻ riêng. Q1 nói hai dòng thời tiết; Q2 nói dòng sở thích. Không cho người hỏi xem thẻ. Nếu cần gợi ý đúng thẻ, ghi trợ giúp."])
    add("03-goi-y/nguoi-hoi.txt", "Gợi ý câu hỏi", ["Chỉ mở khi cần, ghi trợ giúp.", *project([q["line"] for q in qs], True)])
    for r in rs:
        for folder, hint in [("02-ban-tin", False), ("03-goi-y", True)]:
            add(folder + "/ban-tin-" + r["id"] + ".txt", "Bản tin " + r["id"], ["Ngữ liệu giả định; ghi đọc trước khi xem nghĩa.", *project(r["lines"], hint)])
    for i, c in enumerate(cs):
        r, p = rs[i // 2], ps[i % 2]
        need(c["reportId"] == r["id"] and c["preferenceId"] == p["id"] and c["models"] == [{"questionId":"CT09-Q1", "reportId":r["id"]}, {"questionId":"CT09-Q2", "preferenceId":p["id"]}], "card/model facts")
        lines = r["lines"] + [p["line"]]
        for folder, hint in [("04-the-rieng", False), ("03-goi-y", True)]:
            add(folder + "/the-" + c["id"] + ".txt", "Thẻ " + c["id"], ["Chỉ người đáp xem; hai dòng thời tiết trước, sở thích sau.", *project(lines, hint)])
        add("05-mau-sau-luot-thu/the-" + c["id"] + ".txt", "Mẫu " + c["id"], ["Chỉ mở sau ghi nhận. Không ép nguyên văn.", "Q1", *project([qs[0]["line"]] + r["lines"], True), "Q2", *project([qs[1]["line"], p["line"]], True)])
    add("01-phieu-vai/ghi-nghe-trong.txt", "Phiếu nghe trống", ["Ghi trước xem thẻ bằng tiếng Việt, Pinyin hoặc Hán tự; nguồn nghe được/suy ra/chưa rõ.", *[x + ": ______ | nguồn: ______" for x in ["Nơi quy chiếu", "Thời điểm", "Nóng/lạnh", "Mưa hiện tại", "Sở thích mưa"]], "Gợi ý/nhắc lại/tiết lộ sớm/tiếp xúc trước: ______", "Sau đối chiếu: mã thẻ ______ | khác biệt ______", "Giữ ghi nhận trước; không chấm điểm."])
    add("01-phieu-vai/ghi-doc-trong.txt", "Phiếu đọc trống", ["Ghi trước xem nghĩa. Dùng tiếng Việt, Pinyin hoặc Hán tự; nguồn đọc được/suy ra/chưa rõ.", *[x + ": ______ | nguồn: ______" for x in ["Nơi người viết", "Thời điểm", "Nóng/lạnh", "Mưa hiện tại"]], "Thứ tự đọc trước/sau lượt nói: ______", "Đã tiếp xúc chính bản này/câu tương tự/chưa rõ: ______", "Gợi ý và thời điểm: ______", "Sau đối chiếu: mã bản ______ | khác biệt ______", "Không sửa ghi nhận trước; không xác nhận đọc độc lập."])
    add("00-to-chuc/theo-doi-trong.txt", "Theo dõi riêng người tổ chức", ["Không phát cho người học, không ghi tên. Không coi dự kiến là đã thử.", "Thẻ | dự kiến | đã thử | dừng | bản đọc | thứ tự | tiếp xúc/trợ giúp", *[c["id"] + " | ____ | ____ | ____ | ____ | ____ | ____" for c in cs], "Không ép đủ lượt; không tính điểm."])
    add("06-giai-thich/sau-luot-thu.txt", "Giải thích sau lượt thử", ["Giữ nguyên câu nguồn; đây là ghi chú, không phải câu mới bắt buộc.", "现在 | xiànzài | bây giờ", "在 | zài | đang", "下雨 | xià yǔ | trời mưa", "现在在下雨。 = Bây giờ trời đang mưa. Hai chữ 在 liền nhau thuộc hai thành phần khác nhau.", "很冷 / 很热: lạnh/nóng, rất tùy ngữ cảnh; không phải ngưỡng nhiệt độ.", "没有下雨: hiện không mưa, không suy ra nắng hoặc thời tiết cả ngày.", "不喜欢下雨: không thích mưa, không nhất thiết là ghét.", "那儿 / 这儿: nơi người được hỏi / nơi người nói hoặc viết trong tình huống này. Khi đổi vai, quy chiếu đổi theo. Không chấm phát âm; Pinyin theo token nguồn."])
    need(len(s) == 40, "sheet roster")
    return s


def pack(s):
    manifest = "".join(sha(b) + "  " + p + "\n" for p, b in sorted(s.items())).encode("utf-8")
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_STORED) as z:
        for p, b in sorted({**s, "SHA256SUMS.txt":manifest}.items()):
            info = zipfile.ZipInfo(p, date_time=(1980, 1, 1, 0, 0, 0)); info.create_system = 3; info.external_attr = 0o100644 << 16
            z.writestr(info, b)
    return buf.getvalue()


def test(d):
    s = make(d); qs, rs, ps, cs = (d[k] for k in ("questions", "reports", "preferences", "cards")); n = 0
    def zh(p):
        return [l for l in s[p].decode().splitlines() if re.search(r"[\u3400-\u9fff]", l)]
    def check(p, lines, hint):
        nonlocal n
        need(zh(p) == [l["zh"] for l in lines], "Hanzi projection")
        for l in lines:
            need((l["pinyin"] in s[p].decode().splitlines()) == hint and (l["meaningVi"] in s[p].decode().splitlines()) == hint, "hint isolation")
        n += 1
    check("01-phieu-vai/nguoi-hoi.txt", [q["line"] for q in qs], False)
    check("03-goi-y/nguoi-hoi.txt", [q["line"] for q in qs], True)
    check("01-phieu-vai/nguoi-dap.txt", [], False)
    for r in rs:
        for folder, hint in [("02-ban-tin", False), ("03-goi-y", True)]:
            check(folder + "/ban-tin-" + r["id"] + ".txt", r["lines"], hint)
    for i, c in enumerate(cs):
        r, p = rs[i // 2], ps[i % 2]
        for folder, hint in [("04-the-rieng", False), ("03-goi-y", True)]:
            check(folder + "/the-" + c["id"] + ".txt", r["lines"] + [p["line"]], hint)
        check("05-mau-sau-luot-thu/the-" + c["id"] + ".txt", [qs[0]["line"]] + r["lines"] + [qs[1]["line"], p["line"]], True)
    need(n == 35, "projection count")
    for p in ["README-VI.txt", "01-phieu-vai/ghi-nghe-trong.txt", "01-phieu-vai/ghi-doc-trong.txt", "00-to-chuc/theo-doi-trong.txt"]:
        need(not zh(p), "blank/public isolation")
    b = pack(s); need(b == pack(make(copy.deepcopy(d))), "determinism")
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        need(z.testzip() is None and len(z.namelist()) == len(set(z.namelist())) == 41, "ZIP roster/CRC")
        need(all(z.read(p) == v for p, v in s.items()), "ZIP readback")
        rows = z.read("SHA256SUMS.txt").decode().splitlines()
        need(len(rows) == 40 and all(sha(z.read(l.split("  ", 1)[1])) == l.split("  ", 1)[0] for l in rows), "manifest")
    mutations = [lambda x:x.update(approved=True), lambda x:x.update(scorePolicy="points"), lambda x:x.update(status="published"), lambda x:x["questions"].reverse(), lambda x:x["reports"].pop(), lambda x:x["reports"][0].update(rain=False), lambda x:x["reports"][1]["lines"][1].update(zh="wrong"), lambda x:x["preferences"].reverse(), lambda x:x["cards"].pop(), lambda x:x["cards"][1].update(preferenceId="P1"), lambda x:x["cards"][0]["models"].reverse()]
    for mut in mutations:
        m = copy.deepcopy(d); mut(m)
        try:
            make(m)
        except ValueError:
            continue
        raise AssertionError("negative accepted")
    return dict(status="DRAFT_FIELD_KIT_ONLY", projections=n, supplements=5, zipEntries=41, checksums=40, negativeControls=len(mutations), zipBytes=len(b), zipSha256=sha(b), deterministic=True, approved=False)


if __name__ == "__main__":
    try:
        need(sys.argv[1:] in [["--self-test"], ["--zip"]], "usage")
        d = source()
        if sys.argv[1:] == ["--self-test"]:
            print(json.dumps(test(d), ensure_ascii=False, indent=2))
        else:
            sys.stdout.buffer.write(pack(make(d)))
    except (ValueError, KeyError, TypeError, AssertionError, OSError):
        print("FAIL: CT09 field kit; no approval.", file=sys.stderr); sys.exit(2)
