# HSK1 — Kiểm toán tập hợp nội dung thực tế, vòng I1

2026-12-08 · DEVELOPMENT ONLY / AUTHOR INVENTORY AUDIT / NOT IMPORTED / NOT APPROVED. [JSON kết quả và danh sách cờ](HSK1_SEQUENCE_INVENTORY_AUDIT.json). Exact baseline `9f37f30b4e56bb36532ebfd6f63260bfaff679db9af596c69067e00692b381aa`; [#940](https://github.com/phavathag/phanvanthang/actions/runs/48068740613)/[#941](https://github.com/phavathag/phanvanthang/actions/runs/48068759137) test/browser PASS (Chromium, WebKit, PWA normal/update and artifact readback). No runtime changes, no CT17.

## 1. Phạm vi và phương pháp thực tế

Đọc đúng Git blob ở SHA baseline: 16 tệp JSON P01–P31, catalog Foundation, hai tệp MD entry, Sequence V1, reverse grammar, baseline coverage và overlay CT16. Đối chiếu 119 prior-draft pins. SHA-256 ba tệp Project khớp pin; PyMuPDF trích theo tọa độ PDF vật lý 80–87 (300 mục từ), 356–357 (246 nhận đọc), 377 (100 chữ viết chung HSK1–2). Bỏ token watermark; kiểm hình riêng hàng 71 có nhãn 1（2）（4）. Các vector nguồn chuyển vào phiên kiểm tra V8 được kiểm FNV-1a-64 trên code point NFC để phát hiện lỗi chép vector, không coi là bảo đảm mật mã hoặc kiểm định hình ảnh toàn bảng. Không commit bảng nguồn, bytes PDF/CEDICT hoặc ảnh. Kiểm tra số mục bằng Hanzi và số chính thức; bỏ hậu tố số chỉ nghĩa của headword khi đối chiếu mặt chữ, không sửa ID nguồn. Không dùng reference ID private thay số chính thức.

Ba SHA-256 nguồn ghim: syllabus `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`, ability `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`, CEDICT `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. Pinyin đối chiếu NFC nguyên trường; dấu nháy và khoảng trắng khác vẫn được báo. Đây là kiểm toán inventory/structural, chưa đối chiếu ngữ nghĩa của mọi mục hoặc từng dòng CEDICT. Các locator CEDICT trong 241 mục P có mặt, không coi là đã mở lại đủ 241.

## 2. Kết quả tập hợp

| Nguồn | Mục chính thức thực tế | Nhận diện |
|---|---:|---:|
| Foundation 6 bài | 35 | 36 câu (gồm tổ hợp 十一) |
| Entry 4 bài | 24 | 24 câu, đếm ID/stem và khóa MD |
| P01–P31 (16 JSON) | 241 | 241 khóa đối chiếu mặt chữ |
| Tổng | 300 | 301 câu nhận diện |

Không thiếu/trùng số mục chính thức 1–300. 十一 (f04-shiyi, components 184+254) là tổ hợp, không đếm thành mục từ chính thức thứ 301. Foundation kiểm tham chiếu word và chỉ số đáp án, entry chỉ đếm khóa/stem; chưa đánh giá độc lập chất lượng câu. P241 đối chiếu Hanzi, Pinyin nguyên trường, POS (null = ô trống) và trang PDF: không phát hiện khác biệt. P01/P02 có 17 mục thiếu levelLabel; ghi nhận thiếu metadata, không sửa ID hoặc phát hành.

| Bản thảo | Từ | Nhận đọc | Viết chung | R1 checkpoint | Kiểm R1 | Dòng | Thẻ | Phiếu đọc / checks |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| P01/P02 | 17 | 11 | 6 | 2 | 0 | 25 | 8 | 0/0 |
| P03/P04 | 16 | 13 | 5 | 5 | 5 | 31 | 8 | 4/10 |
| P05/P06 | 16 | 13 | 0 | 3 | 3 | 28 | 10 | 4/12 |
| P07/P08 | 17 | 15 | 10 | 6 | 6 | 33 | 10 | 4/12 |
| P09/P10 | 16 | 7 | 5 | 7 | 7 | 39 | 10 | 4/14 |
| P11/P12 | 16 | 7 | 4 | 5 | 5 | 45 | 10 | 5/15 |
| P13/P14 | 17 | 9 | 2 | 3 | 7 | 45 | 12 | 5/17 |
| P15/P16 | 17 | 13 | 4 | 4 | 10 | 46 | 16 | 5/16 |
| P17/P18 | 16 | 12 | 2 | 10 | 15 | 55 | 20 | 8/26 |
| P19/P20 | 13 | 13 | 2 | 10 | 19 | 69 | 22 | 10/37 |
| P21/P22 | 16 | 8 | 1 | 3 | 12 | 77 | 26 | 14/49 |
| P23/P24 | 17 | 13 | 1 | 3 | 16 | 92 | 26 | 14/55 |
| P25/P26 | 15 | 17 | 1 | 3 | 16 | 96 | 32 | 17/65 |
| P27/P28 | 12 | 9 | 0 | 1 | 6 | 74 | 26 | 15/59 |
| P29/P30 | 15 | 9 | 0 | 1 | 6 | 86 | 30 | 19/64 |
| P31 | 5 | 6 | 2 | 2 | 10 | 54 | 18 | 14/48 |
| Tổng P | 241 | 175 | 45 | 68 | 143 | 895 | 284 | 142/499 |

109 contrast cases, 241 khóa P. 0 lỗi tham chiếu/chiếu Hanzi/khóa mặt chữ trong các trường được kiểm. 8 lần dùng support khai báo; 12 dòng không xác định buổi từ các trường liên kết đã xét (không tuyên bố vượt cấp). Số đếm/composed morphology, toàn bộ chính tả Pinyin, ngữ nghĩa, uniqueness của đáp án theo ngữ cảnh chưa được xác minh. Không có audio đã nghiệm thu.

## 3. Khoảng trống cần phân biệt

| Hạng mục | Dữ liệu đã kiểm thực tế | Kế hoạch/giới hạn |
|---|---|---|
| Nhận đọc | 175 ID duy nhất P, khớp source Hanzi | 71 ID ở 10 buổi đầu mới xác nhận phân bổ plan trong audit này; tổng 246. Chưa kiểm hết bằng chứng Foundation/entry đã có khác |
| Viết chung HSK1–2 | 45 ID duy nhất P, mặt chữ khớp nguồn, mã nét chỉ kiểm dạng 1–5 | 50 ID early scheduled; 5 deferred (6/12/25/75/94). Không coi mã nét đúng hình thức là kiểm thứ tự nét hoặc asset |
| Ngữ pháp | 68 checkpoint P, 66 ID có structured checks (143 lượt) | 6 early checkpoint theo plan; 8 ID chưa có structured check trong P. 74 là editorial units, không số câu thi |
| Giao tiếp | 38 ID có taskRehearsal explicit tags trong P JSON | 21 ID không có tag explicit ở tập tệp này, không kết luận thiếu hoạt động. Overlay CT16 hiện 59P/0S/0G (partial design); không thay đổi |

Tám ID chưa có structured grammar check trong P: R1-386-30, R1-387-18/19/24/14/25 (early), R1-386-02/08 (P01). Kiểm lại nguồn và bài thực tế, không thêm checkpoint chỉ vì thiếu trường dữ liệu. Danh sách 21 mục chưa gắn tag và ID chưa xác minh nhận đọc/viết có trong JSON. Reverse states lịch sử 30 direct/35 partial/9 gap không được nâng trạng thái trong lần này.

## 4. Cờ cần phân loại trước khi sửa

| Mục | Dữ liệu hiện tại | PDF | Xử lý |
|---|---|---|---|
| F01 14 不客气 | bù kèqi | bú kèqi | Tách chính tả/biến điệu; không tự đổi catalog |
| F01 120 没关系 | méiguānxi | méi guānxi | Rà ranh giới từ và quy ước nguồn |
| F06 153 女儿 | nǚ'ér | nǚ’ér | Dấu nháy kiểu chữ, không tự coi là lỗi âm |
| P01/P02 | 17 thiếu levelLabel | có nhãn cấp | Bổ sung provenance sau kiểm riêng, không thay learner ID |
| P01–P08 | 12 dòng chưa gán buổi từ trường đã thử | cần xác định association | Đọc lại cấu trúc cũ, phân loại/mapping trước khi kết luận vượt cấp |

Không sửa dữ liệu hiện có trong I1. JSON ghi cờ theo đường dẫn/ID, không ghi bản sao toàn bộ từ vựng chính thức. Đọc lại từng cờ trước sửa, tránh coi khác biệt chính tả là lỗi phát âm.

## 5. Gate tiếp theo

1. Exact I1 CI. Kiểm toàn bộ locator/reading CEDICT trên bytes private, phân loại 3 Pinyin/17 metadata/12 association; không auto-fix. Kiểm mẫu đặc biệt, ranh giới Pinyin, từ loại đa cấp, đáp án ngữ nghĩa. 
2. Lập evidence map thực tế 10 bài đầu cho 71 nhận đọc/50 viết chung/6 R1; kiểm 2 R1 P01 không structured check; kiểm 21 task tags/integrated task theo nguồn và bridge, không nâng coverage chỉ vì thêm tag.
3. Phản biện AI riêng (không nhận tự rà làm độc lập), rights, audio, learner, IME, device và owner. No CT17/import/score/migrate/merge/deploy. MASTER BLUEPRINT V1.0 FINAL và Dev.20.97 không đổi. Không tự động nâng 59P/0S/0G hoặc tuyên bố 100% hoàn thành giáo trình.
