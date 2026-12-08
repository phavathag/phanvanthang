# HSK1 — kiểm toán nguồn và đối soát cờ I1 (I2)

2026-12-08 · AUTHOR AUDIT / PROPOSALS NOT APPLIED / NOT IMPORTED / NOT APPROVED. [JSON](HSK1_SEQUENCE_SOURCE_RECONCILIATION.json) canonical; [I1](HSK1_SEQUENCE_INVENTORY_AUDIT.md). Exact baseline `bab24610ef7890a4265a03b5c254744568fb9db74c82e0c7a0c7d6ce430b8b38` [#942](https://github.com/phavathag/phanvanthang/actions/runs/48072264416)/[#943](https://github.com/phavathag/phanvanthang/actions/runs/48072272814) test/browser PASS incl Chromium/WebKit/PWA/update/artifact.

## 1. Kiểm toán CC-CEDICT thực tế

Current local private bytes SHA-256; actual 16 pinned Git JSON bodies re-read, 241 sorted officialNo|simplified|physicalLine|readingRaw rows fingerprinted by NFC code-point FNV-1a-64. Local source lines at each exact locator parsed and reconstructed in same order; both match 92538c19db348564. No source definitions or bulk source rows committed. FNV transfer check is not cryptographic proof. 24 entry physical locators compared separately to official simplified surface; raw reading metadata not present in most legacy MD rows so no claim of 24 stored readingRaw equality.

| Phạm vi | Kết quả |
|---|---:|
| P01–P31, 16 JSON pinned | 241/241 fingerprint match; không phát hiện mismatch |
| Entry D01–D04, 2 MD pinned | 24/24 mặt chữ đúng locator; không claim so sánh readingRaw lưu trong MD |
| Support | 7 locators opened |
| Tổ hợp 前边/后边/中国人 | 3 locators opened |
| Foundation | 3 cờ Pinyin selected opened, không claim toàn 35 |

SHA-256 nguồn dictionary `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`; snapshot 2026-11-30T21:46:55Z, 125528 dòng vật lý, 125498 mục, [MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict), CC BY-SA 4.0; rights gate vẫn pending. V8/local fingerprint `92538c19db348564`; SHA-256 riêng projection local `f74230b939a3d65f7d41d474cc1c8cc294a22040e993ded6bcaa896da9c724f5`. Không phân phối bảng dictionary hoặc định nghĩa. 248 学生 giữ ghi chú PDF xuéshēng / CEDICT xue2 sheng5; 130 明天 reference 129 vs official 130 không đổi.

## 2. Ba khác biệt Foundation

20 hàng PDF nguồn (3 + 17) render riêng và xem montage; cả ba SHA-256 Project khớp I1. [GB/T 16159-2012 registry](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5645BD8DB9D8D73053AD3A2397E15E74), [text §6.5.2, §6.1.9.1](https://pinyin.info/rules/GBT16159-2012.html). Không sửa catalog, ID, parser hay dữ liệu người học.

| No./ID | Current | PDF | Orthography candidate | Teaching candidate | CEDICT line | Phân loại |
| --- | --- | --- | --- | --- | --- | --- |
| 14 / f01-bukeqi | bù kèqi | bú kèqi | bù kèqi | bú kèqi | 2438 | tone-policy |
| 120 / f01-meiguanxi | méiguānxi | méi guānxi | méi guānxi | méi guānxi | 63438 | word-boundary |
| 153 / f06-nver | nǚ'ér | nǚ’ér | nǚ’ér | nǚ’ér | 29938 | apostrophe-typography |

- f01-bukeqi: Giữ thanh gốc cho chính tả; hướng dẫn biến điệu trong lời nói. PDF ghi biến điệu, GB/T 6.5.2 cho phép khi dạy; CC-CEDICT giữ thanh gốc. Từ điển MOE có qì và nghĩa không nhường/không khách sáo; không dùng nguồn đó phủ định âm nhẹ hay lời đáp cảm ơn trong bài. [Nguồn 1](https://pinyin.info/rules/GBT16159-2012.html) [Nguồn 2](https://dict.revised.moe.edu.tw/dictView.jsp?ID=20776&la=0&powerMode=0)
- f01-meiguanxi: PDF và mục giải thích 汉典 viết tách méi; tiêu đề có xì nhưng giải thích nghĩa không sao dùng xi nhẹ. Ứng viên tách; không mở nghĩa không liên quan; không chấm khoảng trắng. [Nguồn 1](https://www.zdic.net/hans/没关系) [Nguồn 2](https://pinyin.info/rules/GBT16159-2012.html)
- f06-nver: ASCII U+0027 và curly U+2019 đều thực hiện ranh giới âm tiết ở đây; GB/T 6.1.9.1 có ví dụ nǚ’ér. Giữ cả hai trong nhận diện khi thiết kế normalization, không tự sửa runtime hoặc tạo câu chấm phát âm. [Nguồn 1](https://www.zdic.net/hans/女儿) [Nguồn 2](https://pinyin.info/rules/GBT16159-2012.html)

汉典 不客气 direct inaccessible; local CEDICT và GB/T + MOE đối chiếu giới hạn. Không giả nhận mọi nguồn thống nhất thanh nhẹ. Hai ô POS nguồn 不客气/没关系 trống; không tự gán POS chính thức.

## 3. 17 metadata P01/P02

Tất cả 17 nhãn cấp 1 đã kiểm lại bằng ảnh PDF trang vật lý, đề xuất thêm `levelLabel: "1"` vào projection tương lai. Không sửa blob P01/P02 vì pin downstream. 

| No. | PDF | Field | Candidate |
| --- | --- | --- | --- |
| 26 | 80 | levelLabel | 1 |
| 124 | 83 | levelLabel | 1 |
| 148 | 83 | levelLabel | 1 |
| 150 | 83 | levelLabel | 1 |
| 201 | 85 | levelLabel | 1 |
| 202 | 85 | levelLabel | 1 |
| 203 | 85 | levelLabel | 1 |
| 205 | 85 | levelLabel | 1 |
| 222 | 85 | levelLabel | 1 |
| 66 | 81 | levelLabel | 1 |
| 142 | 83 | levelLabel | 1 |
| 152 | 83 | levelLabel | 1 |
| 155 | 83 | levelLabel | 1 |
| 231 | 85 | levelLabel | 1 |
| 199 | 84 | levelLabel | 1 |
| 181 | 84 | levelLabel | 1 |
| 289 | 87 | levelLabel | 1 |

## 4. Đối soát 12 dòng I1 chưa gán buổi

2 liên kết máy đọc được có sẵn nhưng I1 bỏ sót (singular questionLineId, grammar check), 8 thuộc section Markdown rõ, 2 đề xuất theo ngữ cảnh R2 P04. Không coi 12 dòng là lỗi vượt cấp. Đối chiếu tokens theo firstVocabularyNos tới chính buổi tương ứng; không có mục tương lai không khai báo. D13 P04 có 了 no.108, support công thức P19 đã khai báo. Không thêm mục từ hoặc sửa lesson order. Mọi đề xuất được khóa `applied:false`.

| File | ID | Buổi | Căn cứ | Support tương lai |
| --- | --- | --- | --- | --- |
| P01_P02 | T01 | P01 | transferCards P01-X2/P01-X4 askerPrivate.questionLineId; I1 checked plural only | — |
| P03_P04 | D06 | P04 | GC01 R1-386-23 lineId, P04 checkpoint; MD §3 | — |
| P03_P04 | D12 | P04 | R2 §8.1 says response to D09 in P04; negative size statement | — |
| P03_P04 | D13 | P04 | R2 §8.1 太…了 formula, P04 degree/exclamation; declared support 108 only | 108 formula-pre-exposure |
| P05_P06 | D09 | P06 | MD §3 explicitly opens prior P02 nationality question after 哪 in P06 | — |
| P05_P06 | D10 | P06 | MD §3 explicitly paired answer to D09, P02 review | — |
| P07_P08 | D05 | P07 | MD §2 age question, new 多 in P07 | — |
| P07_P08 | D06 | P07 | MD §2 answer to D05 | — |
| P07_P08 | D07 | P07 | MD §2 少一本书 quantity shortfall | — |
| P07_P08 | D11 | P08 | MD §3 在 locative PP before 学习 | — |
| P07_P08 | D12 | P08 | MD §3 negative position 上 | — |
| P07_P08 | D13 | P08 | MD §3 negative position 里 | — |

## 5. QA và tiếp theo

Actual V8 proposal/ID/scope/lock roundtrip + 10/10 negative controls rejected (approval; fingerprint; entry locator; metadata label; metadata applied; source Pinyin; association shift; missing association; undeclared early; import). Không có CI checker mới, không independent review. Audit I1 giữ nguyên, 300/300 actual inventory và 59P/0S/0G giữ nguyên. I2 chỉ hồ sơ phân loại/đề xuất chưa áp dụng, tránh rewrite pin chain. Sau exact I2 CI: lập bằng chứng actual cho 71 nhận đọc/50 viết chung và 6 early R1; 2 checkpoint P01 thiếu structured checks; phân biệt integrated tasks và 21 missing explicit tags. Sau đó semantic/orthography/audio/rights/independent/learner/IME/device/owner. No CT17/import/score/migrate/merge/deploy; Dev.20.97 và MASTER BLUEPRINT không đổi.
