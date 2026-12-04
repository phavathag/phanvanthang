# HSK1 — đọc hiểu R1, lô dự thảo 03
2026-12-04 · AI biên soạn và vẽ vector gốc · NOT IMPORTED / NOT APPROVED.

## Căn cứ
Baseline `e39d5e36a7929c79802e0e96aae39a6cc30ad83a845a5533dd49691e858c7eca` · [push #288](https://github.com/phavathag/phanvanthang/actions/runs/47357045633), [PR #289](https://github.com/phavathag/phanvanthang/actions/runs/47357054000), exact head_sha completed/success, 4/4 jobs. Test jobs 145124243753/145124273591: lexical test + CLI success; browser 145124243048/145124274418 success. Không gán cho commit mới.

Mở lại [bản minh họa cấu trúc HSK1](https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf), public mirror 7 trang, xem ảnh PDF5 (trang in 4): R1 câu 21–25, ví dụ một câu chữ/Pinyin ghép ảnh E, bố cục 6 lựa chọn A–F; chỉ một ảnh mẫu hiển thị. Không sao chép câu, ảnh hoặc đáp án nguồn; không suy quy tắc dùng lại ảnh từ một ví dụ. Thiết kế dự án chọn mỗi ảnh dùng một lần, demo không điểm. Chưa xác minh full sample ZIP, byte identity, timing, rights, scoring.

## Dữ liệu và hình gốc
[JSON draft](HSK1_READING_PILOT_03.json), exact blob `4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be`. 5 scored items, 1 demo, 6 SVG cục bộ (240×200; tổng 6252 bytes) trong [thư mục hình](hsk1-reading-r1-assets/). ID/slot riêng, giữ R2/R3/R4 blobs; tổng 20/20 slot đọc dự thảo, 3 demo không điểm. Không phải bộ thi HSK1 đầy đủ (còn 20 câu nghe), không có score hoặc runtime import.

| Hình | Nội dung hình do AI vẽ bằng mã vector | Phân biệt |
|---|---|---|
| A | Bốn quả táo | Số lượng, hình dáng |
| B | Mèo dưới ghế | Quan hệ vị trí |
| C | Đồng hồ 9:30 | Kim giờ/kim phút |
| D | Hai quyển sách trên bàn | Số lượng |
| E | Ba quyển sách trên bàn | Số lượng |
| F | Mèo trên ghế | Quan hệ vị trí |

Không dùng tài nguyên bên thứ ba, logo, font ngoài, ảnh đề mẫu, script, network hoặc chữ đáp án trong SVG; nét vector tự viết cho draft này. Origin original-ai-vector-code, rights pending-owner-review; không tự tuyên bố giấy phép/đã được phép phát hành. File name A–F, altVi mô tả nội dung, không chèn key hoặc chữ Hán. Alt là cơ sở cho thực hành tiếp cận (có thể thay đổi yêu cầu nhận diện thị giác); chưa chứng minh tương đương thi chuẩn, không được dùng để tuyên bố nghiệm thu screen reader. Cần kiểm keyboard, zoom/reflow, screen reader, tương phản và nhận diện với người dùng thật khi có UI. Không dùng màu làm tín hiệu duy nhất.

Python 3.13.5/CairoSVG render 6 hình, xem contact sheet 240×200; phát hiện sách cách mặt bàn, sửa y/center; render lại toàn bộ ở 120×100, AI quan sát số sách, vị trí mèo, số quả và hai kim giờ/phút. 6 Git blob SHA-256 của SVG cuối khớp đúng byte đã render (tính Python rồi so với blob create/readback metadata); đây không phải Chromium/WebKit mới hoặc kiểm nghiệm người học. Chưa xác minh độ nhận diện rộng; hình C không ghi AM/PM, câu chỉ hỏi chín giờ rưỡi. Hình E/D có độ phân hóa hạn chế do demo đã dùng D; B/F dùng cùng ghế và mèo, khác vị trí; các cặp còn lại dễ. Cần review riêng trước khi duyệt.

## Đối chiếu nguồn và kiểm định
Đọc lại 300 rows hsk3_all.json dòng 4–303, extracted PDF80–87 của 新版HSK考试大纲1219.pdf; 19/19 ID và mặt chữ tại trang locator, 32 lượt token, 6/6 Hanzi/Pinyin match sau chuẩn hóa. 上 (PDF84 dòng 6857, danh/động), 下 (PDF85 dòng 7014, danh/động/lượng) dùng chỉ vị trí trong câu; chưa xác minh từng nghĩa đánh số, lexical tone không phải phát âm. So 6 câu với 1028 chuỗi parse từ 3 đề tham khảo HSK1 (1672 dòng): 0 exact full-string matches sau NFC/lowercase/bỏ punctuation/spacing; không dò substring, không chứng minh quyền/tính độc lập. Không render lại PDF riêng hay upload nguồn.

[scripts/check-hsk1-reading-r1.mjs](../scripts/check-hsk1-reading-r1.mjs) ghim draft, prior loader/pins, sáu asset paths cố định và Git blob/size; không nhận đường dẫn SVG từ manifest để đọc. Kiểm ID, slot, unique key, token reconstruction, alt/provenance/gates, coverage. Không coi kiểm pin là parser an toàn cho SVG bất kỳ; chỉ chấp nhận exact bytes đã ghim. Dùng lexical core đã có cho cả bốn phần. Chạy trực tiếp JS trên exact 3 drafts và source text: 55/55 fields Hanzi/Pinyin MATCH, 201 token occurrences, union 92 reference IDs, 6 blanks, 1 alternate-reading field. Không tính lại hash projection trong JS isolate; optional --reference kiểm hash bằng Node, mặc định NOT_RUN; không in source/private content. 17/17 core tests chạy với actual draft, pins và mutations. Thêm 19 Node tests (17 core + 2 loader/aggregate tests) và CLI vào CI; container.exec ClientError, chưa chạy Node runner/CLI mới local. Script blob `9a635c787d57bee3398671de6c58b8c3370dc4fdd623035e74b98ed06cc6f427`, tests `d3859da5ec88deaabbb4e09f161644a147ed152c783dbbd288cc8e72e62a0618`. CI commit mới pending.

```sh
node --test tests/hsk1-reading-r1-test.mjs
node scripts/check-hsk1-reading-r1.mjs
node scripts/check-hsk1-reading-r1.mjs --reference /private/hsk3_all.json
```

## Gate
7 R1 gates language/pinyin/visual/accessibility/fullSample/rights/owner pending; 5 gates các draft trước giữ nguyên. Dev.20.19 runtime/candidate/catalog/schema/learner data/deps/Blueprint/main/production không đổi; 0đ. Các ledger HSK1 và 21 reference mismatches/5 blockers+176 flags giữ riêng. Physical/audio/timing/owner/PR1 native pending, migration BLOCKED. Không merge/deploy/import.
Tiếp theo kiểm exact CI, phản biện R1 hình và câu phiên riêng, xác minh đề mẫu đầy đủ; thiết kế L1–L4 ngữ liệu gốc, asset/audio provenance, script và manual review, không đưa audio chưa đủ quyền hoặc tự chấm nói/điểm.

### R1 review và browser QA sau baseline CI
Xem [R1 review và browser QA](HSK1_READING_R1_REVIEW.md). Giữ nguyên exact manifest/assets, mọi gate pending; lưu blocker ZIP mounted thiếu bytes.
