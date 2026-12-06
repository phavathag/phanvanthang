# Dev.19.4.1 — Đối chiếu nguồn từ vựng HSK 3.0 (2026-12-03)

## Phạm vi và nguồn
- Catalog trước sửa metadata: commit `eedf45e16cbc860490cb1b0a9c535512ea95e2a68b9fe053d330e92cb86a0b7e`, blob SHA-256 Git `f3bc0d7f6a5208f1de9e7bb7c0964c16a4955d2b33e337543ed0cc645ef814b7`.
- Tệp riêng của project HSK: hsk3_all.json (1510941 bytes), SHA-256 `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`; metadata ghi Flexi Classes. Kiểm dữ liệu thật: 10920 rows/unique IDs; 1:300, 2:200, 3:500, 4:1000, 5:1600, 6:1800, 7-9:5520. Không khẳng định nguồn là đề cương chính thức hoặc đã cấp phép công bố. Không đưa tệp/định nghĩa hàng loạt lên GitHub.
- Chạy script bằng bản projection id/hanzi/pinyin của 36 mục chép từ catalog ở SHA trên, không phải byte toàn bộ catalog; hash catalog của lần chạy projection không được dùng làm hash catalog chính thức. Kết quả chỉ đối chiếu mục từ/Pinyin, không chứng minh nghĩa, grammar hay phân cấp chính thức.
- 32 exact, 2 normalized, 1 pinyin-mismatch, 1 unmatched. 不客气: bù kèqi trong catalog (thanh gốc), bú kèqi trong nguồn (biến điệu); giữ nguyên. 十一 không có mục độc lập, là số ghép hữu ích; giữ nguyên. 女儿: dấu nháy thẳng vs cong, không thay đổi âm tiết. Chênh lệch không phải kết luận lỗi.
- 12 mục Foundation 05/06: 11 exact, 1 normalized, tất cả unique và reference level 1.

| Word ID | Reference ID | Match |
|---|---:|---|
| f05-baba | 3 | exact |
| f05-mama | 114 | exact |
| f05-gege | 59 | exact |
| f05-jiejie | 92 | exact |
| f05-didi | 32 | exact |
| f05-meimei | 123 | exact |
| f06-jia | 86 | exact |
| f06-jiaren | 87 | exact |
| f06-erzi | 48 | exact |
| f06-nver | 153 | normalized |
| f06-pengyou | 156 | exact |
| f06-tongxue | 211 | exact |

## Rà soát ngữ nghĩa và nguồn công khai
- 6 cách gọi bố/mẹ/anh/chị/em: phân biệt vai vế/giới đúng phạm vi bài; thanh nhẹ ở âm tiết thứ hai. Tra [ThoughtCo – Immediate Family Members](https://www.thoughtco.com/family-members-2279695), [pinyin.life – Family Members](https://pinyin.life/en/vocabulary/family-members-in-chinese) và [Jane's Mandarin Tutor – Family and Friends](https://janesmandarintutor.co.uk/resources/gcse-mandarin/family-and-friends/), qua nội dung được lập chỉ mục.
- 家/家人: nghĩa nhà/gia đình so với thành viên; [ChineseDict 家](https://chinesedict.com/word/%E5%AE%B6/) và [MOE Concised Dictionary 家人](https://dict.concised.moe.edu.tw/dictView.jsp?ID=21850) (nội dung lập chỉ mục). 儿子/女儿 chỉ quan hệ với cha mẹ; [Yabla 女儿](https://chinese.yabla.com/chinese-english-pinyin-dictionary.php?define=%E5%A5%B3%E5%84%BF) mở trực tiếp, có hai âm tiết; nguồn dự án dùng nǚ’ér.
- 朋友: [ChineseDict 朋友](https://chinesedict.com/word/%E6%9C%8B%E5%8F%8B/) (lập chỉ mục) xác nhận thanh nhẹ và nghĩa bạn; 同学: [Yabla 同学](https://chinese.yabla.com/chinese-english-pinyin-dictionary.php?define=%E5%90%8C%E5%AD%A6) mở trực tiếp, có nghĩa người cùng trường/lớp. Không đồng nhất bạn học với bạn thân.
- 12 câu hỏi được đọc lại trong phạm vi nghĩa/Pinyin đã dạy; phương án đúng phù hợp, không nhận ra mâu thuẫn cần đổi đáp án. Không phải đánh giá độc lập hoặc chuyên gia. Ví dụ/giải thích gốc vẫn AI biên soạn; chưa thẩm định chính thức.
- Thay hai metadata nguồn ở index 8 (Wanyu) và 11 (Yabla truy vấn friend), do không truy xuất được trực tiếp bằng công cụ, bằng nguồn lập chỉ mục có nội dung phù hợp. Không kết luận URL cũ hỏng, không bảo đảm truy cập trực tiếp các URL mới. Không đổi source indices, tám nguồn đầu, nội dung sáu bài hay fixture. Không đưa trích dẫn dài hoặc sao chép bài tập.

## Chạy lại offline
Từ root repo, đặt tệp tham chiếu ở ngoài repo:
```sh
python3 scripts/audit-hsk-reference.py --reference /path/to/hsk3_all.json
python3 scripts/audit-hsk-reference.py --reference /path/to/hsk3_all.json --lesson foundation-05 --lesson foundation-06 --require-unique
python3 tests/hsk-reference-test.py
```
- Mặc định script đọc catalog hiện tại; chỉ in JSON gồm hash, số đếm, ID/mức cấp tham chiếu và trạng thái, không ghi catalog hay DB, không in toàn bộ nghĩa. Không tự chọn nếu nhiều ứng viên. Exit 0 thành công, 1 khi strict có mục không unique, 2 input không hợp lệ/không đọc được. Chuẩn hóa NFC/whitespace/dấu nháy typographic, giữ thanh, chữ và dấu phân âm tiết. Không dùng match để tự gắn nhãn HSK.
- Tests cục bộ: 6/6 synthetic passed; file script SHA-256 f8cc3f1216ad3f88e8db8a51332132b50cb83122dd1c6292bba6a83ca7599f55; test SHA-256 dc2ea00dc9090f7e0a818bfa101a0cb4a0c6c83abe655ddc24253d4f1d00e33f. Đã so blob Git với tệp chạy. CI thêm test synthetic, không có dữ liệu nguồn riêng; kết quả CI mới chưa xác nhận.

## Rà soát lại Foundation 05/06 — 2026-12-03, cùng phiên phát triển

Baseline: `content/foundation.json` tại `37bb86d4a425a2ed4d9890488ffda44acb62b149f2513820a145ae9bc1559f5d`, Git blob `d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529`. Đọc lại toàn bộ hai bài, 12 word rows, 12 questions, intro, source indices. Tệp private hsk3_all.json dòng 1–303 được đọc lại; dòng mỗi mục ID+3. CC-CEDICT file `cedict_1_0_ts_utf-8_mdbg.txt`, mục từ tìm theo simplified Hanzi chính xác; header CC BY-SA 4.0, MDBG, https://www.mdbg.net/chinese/dictionary?page=cc-cedict, tra 03/12/2026. Không chép định nghĩa nguồn; dùng nghĩa/đọc để kiểm nội dung gốc đang có. Chưa đối chiếu đề cương chính thức và chưa thẩm định quyền dùng toàn bộ dữ liệu. Đây là review cùng phiên AI, **không** thay thế phản biện độc lập được yêu cầu ở HANDOFF.

| ID | Ref ID / dòng hsk3_all | Dòng CC-CEDICT | Kết quả đối chiếu | Câu |
|---|---|---:|---|---|
| f05-baba | 3 / 6 | 71558 | Thanh 4 + nhẹ, cách gọi cha; phù hợp. | f05-q1 |
| f05-mama | 114 / 117 | 31087 | Thanh 1 + nhẹ, mẹ; phù hợp. | f05-q2 |
| f05-gege | 59 / 62 | 21810 | Thanh 1 + nhẹ, anh trai; vai vế đúng. | f05-q3 |
| f05-jiejie | 92 / 95 | 30568 | Thanh 3 + nhẹ, chị gái; vai vế đúng. | f05-q4 |
| f05-didi | 32 / 35 | 39312 | Thanh 4 + nhẹ, em trai; vai vế đúng. | f05-q5 |
| f05-meimei | 123 / 126 | 30500 | Thanh 4 + nhẹ, em gái; phù hợp phạm vi thân thuộc. | f05-q6 |
| f06-jia | 86 / 89 | 32885 | Nhà/gia đình; bài chủ động không dạy nghĩa lượng từ; phù hợp. | f06-q1 |
| f06-jiaren | 87 / 90 | 32890 | Người trong gia đình, không chỉ nhà ở; phù hợp nghĩa hiện đại. | f06-q2 |
| f06-erzi | 48 / 51 | 10951 | Thanh 2 + nhẹ, con trai trong quan hệ cha mẹ. | f06-q3 |
| f06-nver | 153 / 156 | 29938 | Hai âm tiết (nu:3 er2 ở CEDICT), nǚ'ér; dấu nháy thẳng/cong cùng phân âm tiết. Không phải hậu tố erhua. | f06-q4 |
| f06-pengyou | 156 / 159 | 55377 | Thanh 2 + nhẹ, bạn bè; phù hợp. | f06-q5 |
| f06-tongxue | 211 / 214 | 20110 | Hai thanh 2, bạn học cùng lớp/trường; phân biệt phạm vi nghĩa 朋友. | f06-q6 |

- Đọc từng stem/options/answer/explanation: trong phạm vi đã dạy, cả 12 khóa phù hợp, không nhận thấy lựa chọn trùng hoặc đáp án khác cũng đúng trong ngữ cảnh câu. Hai bài có 2/2/2 vị trí khóa; chỉ kiểm thủ công cùng phiên, không phải kết quả test semantic độc lập.
- Intro 05 có thể làm rõ “âm tiết thứ hai trong sáu từ xưng hô lặp ở bài này” để không tổng quát hóa mọi từ lặp tiếng Trung; nội dung hiện có đã giới hạn “Trong bài này”, chưa cần thay catalog. Intro 06 giới hạn nghĩa 家, phân biệt 同学/朋友 và ghi 的 là hỗ trợ; giữ nguyên. Audio thực, cách đọc theo ngữ cảnh và phản biện độc lập vẫn pending.
- Không sửa catalog, ID, trạng thái source-checked, candidate, hoặc dữ liệu học. Không khẳng định 12 mục thuộc phạm vi chính thức nếu chưa chỉ ra mục/trang đề cương. Next: phản biện độc lập từng ID/câu, đối chiếu exact syllabus và ghi kết quả; sau đó cân nhắc xử lý phát hiện mới. Xem [HSK1_DRAFT_BATCH_01](HSK1_DRAFT_BATCH_01.md) về lô thử nghiệm tiếp theo ngoài runtime.

## Đối chiếu phạm vi đề cương chính thức — Foundation 05/06 (2026-12-03)

新版HSK考试大纲1219.pdf — HSK 考试大纲, 中外语言交流合作中心, 2025-11 发布 / 2026-07 实施 (406 trang PDF; trang in + 3 = số trang PDF), đọc 2026-12-03. Đọc văn bản theo trang 77–83 (PDF 80–86); ảnh trang PDF không khả dụng, container ClientError. Không sao chép bảng đầy đủ, chỉ map mục đang dạy. So với catalog blob d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529. Mọi mục dưới có mức cấp 1, 家 có thêm hậu tố ở cấp 3, phạm vi bài chỉ nhà/gia đình. Dấu nháy 女儿 chuẩn hóa typography. Không đổi ID learner, không xem số mục nguồn private là số mục official.

| Catalog word ID | ID private | Trang in / PDF | Mục official | Pinyin official |
|---|---:|---|---:|---|
| f05-baba | 3 | 77 / 80 | 3 | bàba |
| f05-mama | 114 | 79 / 82 | 114 | māma |
| f05-gege | 59 | 78 / 81 | 58 | gēge |
| f05-jiejie | 92 | 79 / 82 | 92 | jiějie |
| f05-didi | 32 | 77 / 80 | 31 | dìdi |
| f05-meimei | 123 | 80 / 83 | 123 | mèimei |
| f06-jia | 86 | 79 / 82 | 86 | jiā |
| f06-jiaren | 87 | 79 / 82 | 87 | jiārén |
| f06-erzi | 48 | 78 / 81 | 48 | érzi |
| f06-nver | 153 | 80 / 83 | 153 | nǚ’ér |
| f06-pengyou | 156 | 80 / 83 | 156 | péngyou |
| f06-tongxue | 211 | 82 / 85 | 211 | tóngxué |

12/12 có mục cấp 1 và Pinyin phù hợp sau chuẩn hóa dấu nháy, trong phạm vi hai bài. Khung nhiệm vụ I hỏi đáp thông tin cá nhân/gia đình/bạn bè trang in 2 (PDF 5) phù hợp mục tiêu hạn chế của bài; không tuyên bố hoàn thành toàn nhiệm vụ. Cảnh báo cụ thể: 哥哥 và 弟弟 khác số mục giữa nguồn private và official, vì vậy không ánh xạ tự động bằng số, không sửa ID hiện có. Review này là đối chiếu nguồn trong phiên phát triển, không thay cho review độc lập, không nâng trạng thái nội dung/cấp chính thức toàn Foundation, không sửa catalog. Lô 12 mục mới xem [HSK1_DRAFT_BATCH_01](HSK1_DRAFT_BATCH_01.md) mục 5. Rights/audio/physical gate vẫn pending.

## Crosswalk toàn cấp HSK1 (2026-12-04)
Đọc lại text PDF chính thức 80–87 (trang in 77–84) và hsk3_all.json dòng 1–303; khôi phục đủ 300/300 mục HSK1 theo thứ tự số mục và các cột bị tách. So NFC/trim, chỉ bỏ chỉ số nghĩa ở cuối Hanzi official: 300/300 Hanzi unique, cấp cơ bản 1, 299/300 Pinyin khớp; 35 ID tham khảo khác số mục (265 giữ identity), ánh xạ hai chiều 300/300. 290 mục có POS rõ trong text: 287 khớp, 3 khác phạm vi dấu ngoặc (official 44/46/55); 10 POS chưa xác định (14–16/23–25 nhóm tách cột, 120/147/230/300 không có ô đọc được). 15 mục có cấp phụ, 6 có chỉ số nghĩa; 喂1 mục 218 wèi vs wèi/wéi. Không sửa ID/nguồn/catalog. [HSK1_VOCAB_CROSSWALK](HSK1_VOCAB_CROSSWALK.md) và JSON chỉ chứa số mục/flags và digest projection, không chứa bảng từ hoặc bản dịch. Checker Node `scripts/check-hsk1-crosswalk.mjs` tái lập phép so trên private JSON + text đúng định dạng, fail closed khi lệch; mặc định chỉ kiểm toàn vẹn bản đồ, không approval. JS chạy exact core trên text 8 trang + 300 records, 13 synthetic assertions PASS, Node runner/CLI mới chưa chạy. PDF page images unavailable qua Files; container ClientError; chưa kiểm render/bytes PDF hoặc nghĩa/độc lập. Baseline `0bb1b3c18d0e075af0024a989f7fbd63c43870bd77b1bfefb83d351469b4e820` [push #174](https://github.com/phavathag/phanvanthang/actions/runs/47247303225)/[PR #175](https://github.com/phavathag/phanvanthang/actions/runs/47247310608) completed/success; test jobs 144753728342/144753753621 log 15/15 draft-review PASS mỗi job, batch02 isolation PASS nhưng BLOCKED 26+5, NOT IMPORTED / NOT APPROVED. Giữ ledger01/02, draft, runtime/candidate/Blueprint/IDs/schema/learner/FSRS/deps/main/production. Không merge/deploy/migrate, 0đ. Tiếp theo xác minh CI exact SHA, rà 13 POS + 1 Pinyin, kiểm hình trang khi khả dụng, crosswalk grammar HSK1 theo chức năng và intake HSK2, phản biện độc lập/rights/audio/physical/owner trước import.
Không thay reference IDs trong bảng Foundation trên; số mục official tra riêng qua bảng numeric, không dùng làm ID runtime.

## Follow-up — independent review intake (2026-12-05)

[Foundation 05/06 staged A/B/C review](FOUNDATION_05_06_INDEPENDENT_REVIEW.md) prepares exact catalog projections and source lookup fields; no returned independent review, no new source verification or status promotion. Prior ID/page mappings remain historical.

## Follow-up — reading comparison reference level 3 (2026-12-06)
Xem [HSK3_REFERENCE_READING_AUDIT](HSK3_REFERENCE_READING_AUDIT.md). Actual snapshot 500 IDs/499 headwords, 125498 dictionary entries, 444 single +37 multi reading matches, 19 differences; 6/6 synthetic tests PASS. Chỉ so cách đọc tham khảo, không xác định official sense/level hoặc nhập runtime; các khác biệt và multiple readings vẫn review riêng.
