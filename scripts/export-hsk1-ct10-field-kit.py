#!/usr/bin/env python3
"""CT10 offline practice export; read-only, no scoring or approval."""
import copy
import hashlib
import io
import itertools
import json
import pathlib
import sys
import zipfile

PIN = "f506f791813684b266e78f068fed0caa466a47bb6688b33a82bc4587f1876765"
ROOT = pathlib.Path(__file__).resolve().parent.parent
STATUS = "AI biên soạn; đã nhận phản biện văn bản; chưa nhập, chưa duyệt, không chấm điểm."


def need(ok, message):
    if not ok:
        raise ValueError(message)


def sha(b):
    return hashlib.sha256(b).hexdigest()


def source():
    b = (ROOT / "docs/HSK1_TASK_BRIDGE_08.json").read_bytes()
    need(sha(b"blob " + str(len(b)).encode() + b"\0" + b) == PIN, "source pin")
    return json.loads(b)


def make(d):
    need(d["format"] == "pvt-hsk1-task-bridge-08-v1" and d["activityId"] == "CT10" and d["status"] == "draft-not-imported" and d["approved"] is False and d["scorePolicy"] == "none", "draft boundary")
    bs, ps, ss, ds, cs, ls = (d[k] for k in ("buyers", "prices", "stocks", "dates", "cards", "labels"))
    need([(b["id"], b["item"]) for b in bs] == [("B1", "book"), ("B2", "cup")], "buyers")
    for b, z, cl in zip(bs, ["书", "杯子"], ["本", "个"]):
        need(b["name"]["zh"] == z and b["intention"]["zh"] == "我想买一" + cl + z + "。" and [(q["id"], q["line"]["zh"]) for q in b["questions"]] == [("Q1", "一" + cl + z + "多少钱？"), ("Q2", "有" + z + "吗？")], "buyer facts")
    need([(p["id"], p["yuan"], p["line"]["zh"]) for p in ps] == [("P1", 5, "五元。"), ("P2", 8, "八元。")], "prices")
    need([(s["id"], s["available"], s["line"]["zh"]) for s in ss] == [("S1", True, "有。"), ("S2", False, "没有。")], "stocks")
    need([(t["id"], t["month"], t["day"], t["display"], t["reading"]["zh"]) for t in ds] == [("D1", 5, 1, "5月1日", "五月一日"), ("D2", 5, 2, "5月2日", "五月二日")], "dates")
    need([c["id"] for c in cs] == list("ABCDEFGH") and [l["id"] for l in ls] == ["L" + str(i) for i in range(1, 9)], "rosters")
    sheets, expected = {}, {}
    def add(path, lines):
        need(path not in sheets, "duplicate")
        sheets[path] = ("\n".join(lines) + "\n").encode("utf-8")
    def project(path, lines, hint=False):
        body = [v for l in lines for v in ([l["zh"], l["pinyin"], l["meaningVi"]] if hint else [l["zh"]])]
        add(path, body); expected[path] = body
    add("README-VI.txt", ["PHAN VĂN THẮNG | HSK 1 | CT10", STATUS, "Chỉ người tổ chức giữ ZIP. Không có mua bán thật. Giao một phiếu khách đúng mẫu và một thẻ người bán kín. Mẫu đã biết chung; giá niêm yết và trạng thái có hàng khác nhau. Không có hàng không khẳng định trước đây từng có; không cho biết số lượng tồn. Có hàng không bắt buộc bán.", "Khách đọc ý định rồi hỏi giá và hỏi tồn kho. Người bán chỉ nói dữ kiện được hỏi; nếu nói sớm ghi riêng. Có thể đáp ngắn hoặc nêu đầy đủ đơn vị hàng; không bắt buộc khớp chữ. Không coi ý định là đã mua. Khách ghi giá, đơn vị và tồn kho trước xem thẻ; phân biệt nghe được/suy ra/chưa rõ, gợi ý và tiếp xúc trước. Không xem toàn bộ mẫu.", "Chọn riêng một nhãn, không ghép theo thứ tự mã thẻ. Nếu ưu tiên khác tên hoặc giá với lượt nghe thì lựa chọn không độc lập xác suất; ghi cách chọn. Che tên tệp/mã khi giao nhãn; chỉ đưa ba dòng, không đưa gợi ý. Thứ tự là tên, giá một đơn vị bằng nhân dân tệ, ngày cập nhật nhãn giả định (không năm); quy ước này được thông báo trước, không suy từ ký hiệu ngày. Không suy hạn dùng, ngày sản xuất, hôm nay hay tồn kho.", "Ghi tên, giá, đơn vị, tháng, ngày và nguồn trực tiếp/suy ra/chưa rõ trước mở nghĩa. Ghi nếu dựa vị trí dòng, chữ số, biết trước hoặc trợ giúp. Giữ nguyên ghi nhận trước đối chiếu. Tháng cố định, không xác nhận nhận diện tháng độc lập hoặc toàn bộ chữ Hán; nhãn giả định không chứng minh đọc nhãn thực. Gợi ý chỉ mở khi cần và ghi trợ giúp; mẫu sau ghi nhận. Pinyin giữ thanh từ điển, chưa nghiệm thu phát âm.", "Hai bộ đủ tổ hợp lý thuyết nhưng không phải phân phối thực tế. Phiếu theo dõi riêng; không ép đủ lượt. Tự luyện, câu có sẵn và việc nhắc lại không chứng minh nói/nghe/đọc độc lập. Không ghi dữ liệu cá nhân, không chấm điểm."])
    add("01-vai/nguoi-ban.txt", [STATUS, "Chỉ xem thẻ riêng. Nghe ý định; trả lời giá trước, tồn kho sau khi được hỏi. Không để khách xem thẻ. Nếu cần gợi ý đúng thẻ, ghi trợ giúp."])
    expected["01-vai/nguoi-ban.txt"] = [STATUS, "Chỉ xem thẻ riêng. Nghe ý định; trả lời giá trước, tồn kho sau khi được hỏi. Không để khách xem thẻ. Nếu cần gợi ý đúng thẻ, ghi trợ giúp."]
    for b in bs:
        lines = [b["intention"]] + [q["line"] for q in b["questions"]]
        project("01-vai/khach-" + b["id"] + ".txt", lines)
        project("04-goi-y/khach-" + b["id"] + ".txt", lines, True)
    for c, (b, p, s) in zip(cs, itertools.product(bs, ps, ss)):
        need((c["buyerId"], c["priceId"], c["stockId"]) == (b["id"], p["id"], s["id"]) and c["models"] == [{"questionId":"Q1", "priceId":p["id"]}, {"questionId":"Q2", "stockId":s["id"]}], "card facts")
        lines = [b["name"], p["line"], s["line"]]
        project("02-the-ban/" + c["id"] + ".txt", lines)
        project("04-goi-y/the-" + c["id"] + ".txt", lines, True)
        project("05-mau/" + c["id"] + ".txt", [b["intention"], b["questions"][0]["line"], p["line"], b["questions"][1]["line"], s["line"]], True)
    for l, (b, p, t) in zip(ls, itertools.product(bs, ps, ds)):
        need((l["buyerId"], l["priceId"], l["dateId"]) == (b["id"], p["id"], t["id"]) and l["display"] == [b["name"]["zh"], str(p["yuan"]) + "元", t["display"]], "label facts")
        path = "03-nhan/" + l["id"] + ".txt"
        add(path, l["display"]); expected[path] = l["display"]
        project("04-goi-y/nhan-" + l["id"] + ".txt", [b["name"], p["line"], t["reading"]], True)
    add("01-vai/ghi-nghe-trong.txt", [STATUS, "Ghi trước xem thẻ; nguồn: nghe được / suy ra / chưa rõ.", "Tên mẫu đã cung cấp: ______", *[x + ": ______ | nguồn: ______" for x in ["Giá một đơn vị", "Đơn vị tiền", "Có hàng/không có hàng"]], "Gợi ý, tiếp xúc trước, tiết lộ sớm: ______", "Sau đối chiếu: khác biệt ______ (giữ bản ghi trước)"])
    add("01-vai/ghi-doc-trong.txt", [STATUS, "Ghi trước xem nghĩa; nguồn: đọc được / suy ra / chưa rõ.", *[x + ": ______ | nguồn: ______" for x in ["Tên hàng", "Giá", "Đơn vị tiền", "Tháng", "Ngày"]], "Loại ngày do tình huống cung cấp; không phải thông tin tự suy từ nhãn.", "Dựa vào vị trí dòng/chữ số/đã biết/gợi ý: ______", "Thứ tự đọc-nghe, đã tiếp xúc bản này/câu tương tự: ______", "Sau đối chiếu: khác biệt ______ (giữ bản ghi trước)"])
    add("00-to-chuc/theo-doi-trong.txt", [STATUS, "Phiếu riêng người tổ chức, không ghi tên; không ép hoàn thành.", "Thẻ bán | đã thử/dừng | trợ giúp", *[c["id"] + " | ____ | ____" for c in cs], "Nhãn | đã thử/dừng | trợ giúp", *[l["id"] + " | ____ | ____" for l in ls], "Thứ tự, cách chọn nhãn (ưu tiên khác/không ưu tiên), tiếp xúc: ______"])
    need(len(sheets) == 49 and len(expected) == 45, "sheet count")
    return sheets, expected


def pack(s):
    manifest = "".join(sha(b) + "  " + p + "\n" for p, b in sorted(s.items())).encode()
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_STORED) as z:
        for p, b in sorted({**s, "SHA256SUMS.txt":manifest}.items()):
            info = zipfile.ZipInfo(p, date_time=(1980,1,1,0,0,0)); info.create_system = 3; info.external_attr = 0o100644 << 16
            z.writestr(info, b)
    return buf.getvalue()


def test(d):
    s, expected = make(d)
    need(all(s[p].decode().splitlines() == lines for p, lines in expected.items()), "projection")
    for l in d["labels"]:
        need(s["03-nhan/" + l["id"] + ".txt"].decode().splitlines() == l["display"], "label isolation")
    for b in d["buyers"]:
        need(s["01-vai/khach-" + b["id"] + ".txt"].decode().splitlines() == [b["intention"]["zh"]] + [q["line"]["zh"] for q in b["questions"]], "buyer isolation")
    b = pack(s); need(b == pack(make(copy.deepcopy(d))[0]), "determinism")
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        need(z.testzip() is None and len(z.namelist()) == len(set(z.namelist())) == 50, "ZIP/CRC")
        need(all(z.read(p) == v for p, v in s.items()), "readback")
        rows = z.read("SHA256SUMS.txt").decode().splitlines()
        need(len(rows) == 49 and all(sha(z.read(l.split("  ",1)[1])) == l.split("  ",1)[0] for l in rows), "manifest")
    mutations = [lambda x:x.update(approved=True), lambda x:x.update(scorePolicy="points"), lambda x:x.update(status="published"), lambda x:x["buyers"].reverse(), lambda x:x["prices"][0].update(yuan=8), lambda x:x["stocks"][1].update(available=True), lambda x:x["dates"][0].update(day=2), lambda x:x["cards"].pop(), lambda x:x["cards"][0]["models"].reverse(), lambda x:x["labels"].pop(), lambda x:x["labels"][0]["display"].append("有"), lambda x:x["labels"][1].update(dateId="D1")]
    for mut in mutations:
        m = copy.deepcopy(d); mut(m)
        try:
            make(m)
        except ValueError:
            continue
        raise AssertionError("negative accepted")
    return dict(status="DRAFT_FIELD_KIT_ONLY", projections=len(expected), supplements=4, zipEntries=50, checksums=49, negativeControls=len(mutations), zipBytes=len(b), zipSha256=sha(b), deterministic=True, approved=False)


if __name__ == "__main__":
    try:
        need(sys.argv[1:] in [["--self-test"], ["--zip"]], "usage")
        d = source()
        if sys.argv[1:] == ["--self-test"]:
            print(json.dumps(test(d), ensure_ascii=False, indent=2))
        else:
            sys.stdout.buffer.write(pack(make(d)[0]))
    except (ValueError, KeyError, TypeError, AssertionError, OSError):
        print("FAIL: CT10 field kit; no approval.", file=sys.stderr); sys.exit(2)
