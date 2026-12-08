# CT15 — 问答饮食喜好: Giới thiệu ba bữa ăn, sở thích và khả năng nấu ăn

2026-12-08 · DỰ THẢO AI / CHƯA NHẬP / CHƯA DUYỆT / KHÔNG CHẤM ĐIỂM.

## 1. Phạm vi và tiền đề

Đọc text và xem ảnh render nguồn Project 新版HSK考试大纲1219.pdf, PDF6 (trang in 3), nhóm VII 问答饮食喜好, gạch 3 (T07.3): giới thiệu sở thích ăn uống và tình hình nấu ăn, ví dụ món thích và ba bữa. Chọn một phần ba bữa, món thích, khả năng nấu. Chưa bao quát số người, thời gian/địa điểm, đánh giá món, món nấu cụ thể hoặc thói quen/tần suất thực sự nấu. T07.1/2/4 giữ mức P cũ, không thêm slot thi. Mô tả năng lực HSK1: giao tiếp đơn giản trong sinh hoạt.

[Baseline](HSK1_COMMUNICATIVE_COVERAGE.json) ghi T07.3 S; CT06 ([nguồn](HSK1_TASK_BRIDGE_04.json)) thuộc nhóm XV, hỗ trợ chéo nhóm VII với hỏi sở thích và đọc tên trên thực đơn. Không đổi nhóm của CT06 hay sửa pin cũ. GP01 gọi đồ uống, GP09 viết hai vế song song; S17 mẹ/bố thích đồ uống, S30 ghép câu hỏi sở thích và S37 đọc về uống sữa, không thay nhiệm vụ giới thiệu ba bữa/nấu ăn. Không sao chép bài cũ hoặc đếm trùng slot. Giữ overlay 57P/2S/0G tới phản biện thực nhận; T07.3 và T13.3 còn S.

## 2. Nguồn và ngôn ngữ

[JSON](HSK1_TASK_BRIDGE_13.json) có 15 mục từ tiên quyết đã đối chiếu chính thức; ôn 5–10 mục/buổi nếu cần, không coi toàn bộ là từ mới. 11 hàng khớp trực tiếp text layout; 4 hàng watermark (午饭 224, 晚饭 216, 喜欢 225, 做饭 300) đã xem ảnh PDF85/87. 早饭 274 PDF86 cũng đã xem. 15/15 dòng CC-CEDICT exact simplified headword/reading/line; 苹果 chọn nghĩa quả táo, không tên công ty; 会1 (82) nghĩa có kỹ năng, không dự đoán tương lai/hội họp; 米饭 cơm đã nấu, không gạo sống; 面条儿 dạng nhi hóa, miàntiáor. 做饭 giữ Pinyin chính thức zuò fàn. Ngữ pháp PDF386–387: động từ năng nguyện 会, phủ định 不, danh từ thời gian làm trạng ngữ, động từ + tân ngữ, động từ làm vị ngữ. 早饭/午饭/晚饭 nêu bữa, không gán giờ. 喜欢吃 nêu thích ăn một món, không nói chỉ thích duy nhất hoặc thích nhất.

Đối chiếu thêm [汉典 会](https://zdic.net/hans/%E4%BC%9A), [做飯](https://zdic.net/hans/%E5%81%9A%E9%A3%AF), [米饭](https://zdic.net/hans/%E7%B1%B3%E9%A5%AD); tham khảo [Educora food/drink lesson](https://educora-academy.com/en/chinese/hsk1-food-and-drink/) và [Phương Lan, Giáo trình Hán ngữ 1 bài 7](https://ngoainguphuonglan.edu.vn/giao-trinh-han-ngu-1-bai-7-ban-an-gi-%E4%BD%A0%E5%90%83%E4%BB%80%E4%B9%88-5/) (truy cập 2026-12-08), chỉ đối chiếu cách dùng/vốn từ theo chủ đề, không dùng danh mục bên ngoài thay đề cương, không sao chép bài khóa. CC-CEDICT/MDBG CC BY-SA 4.0, dùng đối chiếu, không phân phối nguồn đầy đủ. Pinyin ghép token từ điển, nhãn dấu hai chấm không là từ; bù huì ghi theo mục từ, khi nói thường bú huì. Không xác nhận chính tả toàn câu, ngữ điệu, phát âm/audio.

## 3. Một bảng lựa chọn, 16 thẻ

10 cặp dữ kiện–câu mẫu lưu một lần trong options; mỗi thẻ chỉ chứa ID và năm optionIds (80 tham chiếu). Khi xuất phiếu sẽ chiếu 5 dòng dữ kiện/5 mẫu theo mã, không phát mã lựa chọn cho người học. Không lưu 80 câu lặp. Ví dụ thẻ A: 早饭：包子 / 午饭：米饭 / 晚饭：面条儿 / 喜欢吃：苹果 / 会做饭. Dấu hai chấm là nhãn dữ kiện, không phải câu hội thoại. 16 tổ hợp đầy đủ 2 bữa sáng (baozi/trứng) × 2 cặp trưa–tối đảo cơm/mì × 2 món thích (táo/sủi cảo) × 2 khả năng nấu. Bốn chiều biến thiên nhị phân, năm trường; trưa và tối phụ thuộc, một trường có thể gợi trường kia. 80 trường/câu xuất hiện không phải 80 câu khác nhau hoặc phép thử độc lập. Mỗi bữa nêu một món, không phải chế độ ăn đầy đủ hoặc khuyến nghị dinh dưỡng; khả năng nấu không suy tần suất, địa điểm, món nấu. Nhập vai giả định, không lấy thông tin cá nhân thật.

Người tổ chức giữ roster/IDs/mẫu; đưa một thẻ chỉ gồm dữ kiện. Người giới thiệu nói theo thẻ, người nghe không nhìn thẻ, ghi từng trường trước đối chiếu. Chấp nhận thứ tự, gộp câu và diễn đạt tương đương; ghi lời thực tế, đọc mẫu/nhớ mẫu/tạo từ thẻ/hỗ trợ/chưa rõ; ghi nghe/suy ra/chưa rõ, thứ tự, tiếp xúc trước, gợi ý và quyền dừng. Nhãn cung cấp một phần cấu trúc, không đo nói tự phát; không buộc hết 16 thẻ, không có audio hoặc lượt nghe thực.

## 4. Kiểm thử và gói phản biện

```sh
node scripts/check-hsk1-task-bridge-13.mjs --self-test
node scripts/check-hsk1-task-bridge-13.mjs --report
node scripts/check-hsk1-task-bridge-13.mjs --packet
```

Source Git blob `45fef17b30a6402f0f4c596eb024b61a747fe3b6046979f6a34b205ba4f5adee` (16258 bytes), checker `165e60afa07840652febf53a5f0680c63e4b5c044f93f9c610eecef763abde77` (5592 bytes). Re-fetched, verified exact Git SHA-256 in V8; 9 prior connector pins match. V8 exact re-fetched core: 15 entries, 10 option pairs, 20 unique reconstructed Hanzi/Pinyin lines, 62 lexical token occurrences (colon excluded), 16 unique cards/80 fact and 80 model projections, 22 negative controls rejected. No local full Node filesystem/pin CLI this turn; CI executes. Local independent Python reconstructed packet/readback exact match to V8 packet from re-fetched checker, 6436 bytes SHA-256 `5036d7790e5f902789acf72a43bf3444182999712af03b5e7b5d3fe1611420a9`. HSK1_CT15_neutral_review.json outside repo, contains actual 10 author models and references, not blind production; no Pinyin/glosses/source metadata. Send only JSON to separate AI session, ask exposure declaration, 10 fact/model reviews, 16 cards (80 fields/16 sequence reviews) and design critique. No actual report or kit yet; keep original data until actual adjudication, no repeat unchanged reviews. No statistical independence or reviewer independence claim.

Actual Project SHA-256 rehashed: syllabus d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad, ability 2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427, CC-CEDICT 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c.

Exact parent `2ea8b7701431dd7ee5ce02017b8639420a48728dd0d252573f3a5d1b42004f39`, [#864](https://github.com/phavathag/phanvanthang/actions/runs/47972839900)/[#865](https://github.com/phavathag/phanvanthang/actions/runs/47972846413): 3/4 jobs completed/success at observation. test 147162931753 completed/success; browser 147162932147 in_progress; test 147162954870 completed/success; browser 147162955318 completed/success. Both test jobs PASS cumulative coverage-chain, retired history guard, CT14 exporter, exact kit ZIP and neutral packet. Browser jobs not all complete; no cross-SHA PASS. New exact CI pending.

Next verify exact CI, actual CT15 review, compact kit with shared models, then bounded overlay using existing coverage-chain checker and CT16 T13.3. No new coverage checker, no redundant history snapshots. MASTER BLUEPRINT, Dev.20.97, learner data/schema/FSRS/deps/main/production unchanged; no import/approval/scoring/migration/merge/deploy. Actual learner/audio/pronunciation/device/IME/native accessibility/rights/owner gates remain. 0 VND.

## 5. Phản biện thực nhận, bộ thực hành tinh gọn và độ bao phủ

2026-12-08 · REVIEW RECEIVED / NOT IMPORTED / NOT APPROVED / NO SCORE.

Báo cáo thực nhận 435 dòng/24957 bytes SHA-256 `b3060a27f450cb8cef243bd73b8bca64ef93a2fe0c7e25b7690298a8709cc197`; reviewer khai chỉ dùng packet, đã thấy toàn bộ mẫu, không dùng phản biện cũ/nguồn ngoài. Không xác thực độc lập phiên. Local Python tái tạo exact 16258 bytes nguồn Git blob `45fef17b30a6402f0f4c596eb024b61a747fe3b6046979f6a34b205ba4f5adee` từ packet và dữ liệu tác giả, đối chiếu 10 cặp fact/model và 16 thẻ. Phân tích hàng bảng/căn cứ trong báo cáo: 10/10 dữ kiện và mẫu trích đúng, 10 nhận xét phù hợp; 16 thẻ/80 trường đúng nghĩa, 16 chuỗi tham chiếu đúng, một phản biện thiết kế. Không có mẫu mới bắt buộc, không phải tạo câu mù. Receipt riêng HSK1_CT15_receipt_received.json 17375 bytes SHA-256 `8f0b7dfae6ddd95eda966e6aeb5fd1d39c97651e14d86cd8ff2994d646b27308` JSON readback PASS; raw/receipt ngoài repo, lưu lâu dài chưa xác nhận.

### Cấp từ và biến thể

Rehash đúng 3 nguồn Project, trích lại danh mục HSK1 và kiểm chính xác 15/15 dòng CC-CEDICT. Các mục reviewer lưu ý đều có trong nguồn chính thức: 包子 8, 鸡蛋 84, 饺子 90, 面条儿 127, 晚饭 216, 午饭 224, 早饭 274, 做饭 300; 会1 82, 不 13. Mở lại ảnh render PDF83 (in80) xác nhận mục 127 面条儿 miàntiáor; giữ xác minh watermark từ lượt soạn trước. CC-CEDICT 123950 面条 [mian4 tiao2], 123951 面条儿 [mian4 tiao2 r5] ghi biến thể nhi hóa; [汉典 面条](https://zdic.net/hant/%E9%9D%A2%E6%9D%A1) và [MOE 麵條](https://dict.concised.moe.edu.tw/dictView.jsp?ID=4700&la=0&powerMode=0) đối chiếu nghĩa ngày 2026-12-08. Không tìm thấy mục từ riêng 面条 trong text trích 300 từ HSK1; không kết luận vượt cấp hay thay chuẩn từ chính thức. Giữ nguyên 面条儿 trong dữ liệu và gợi ý, chấp nhận 面条 tương đương trong ngữ cảnh giao tiếp; không thêm một mục từ bắt buộc, không đánh giá phát âm. Giữ bù huì dạng ghép từ điển, không phải xác nhận biến điệu thực tế. Không bắt buộc đổi trật tự hoặc thêm câu phản biện. Không coi các ví dụ khác nghĩa trong báo cáo là mẫu học. Nguồn/checker/packet giữ nguyên byte.

### Bộ thực hành

- Người tổ chức giữ ZIP và các bảng riêng; chỉ đưa nội dung một thẻ kín, che mã/tên tệp/roster. Ghi cách chọn, thứ tự, tiếp xúc trước, gợi ý, nghe lại, tiết lộ sớm và quyền dừng. Không khẳng định ngẫu nhiên độc lập.
- Ghi từng trường nghe/suy ra/chưa rõ; trưa–tối liên kết, năm trường chỉ có bốn chiều nhị phân. Nhãn thẻ hỗ trợ từ và cấu trúc, nhất là 会做饭. Ghi lời thực tế và nguồn tạo câu, không suy nói tự phát hoặc hiểu nghe độc lập. Chấp nhận diễn đạt/gộp câu/thứ tự tương đương. Giữ ghi nhận trước đối chiếu.
- Không đổi sở thích thành thích nhất, duy nhất hoặc tần suất; không đổi khả năng thành hành động hoặc sở thích nấu. Chỉ một món mỗi bữa, không phải thực đơn đầy đủ, không suy dinh dưỡng/khẩu phần/ai nấu thay. Dữ kiện giả định, không lấy thông tin thật.
- Chỉ một bảng 10 mẫu và một bảng ánh xạ 16 thẻ, một bảng 15 gợi ý; người tổ chức trích phần cần thiết sau ghi nhận hoặc khi cần, không đưa cả bảng. Ba phiếu ghi nhận trống. Không tạo 16 bản sao mẫu.

```sh
python3 -I -B -S scripts/export-hsk1-ct15-field-kit.py --self-test
python3 -I -B -S scripts/export-hsk1-ct15-field-kit.py --zip > PVT-HSK1-CT15-practice-field-kit.zip
```

Exporter Git blob `37a313bb1d08e7ccdae63c63a0350b2e648e3da75da627e73f072a6dd8d5ebde` (9788 bytes) exact local bytes; isolated Python CLI PASS: 59 sheet/row projections and role-isolation checks, 15 rejected mutations, 26 ZIP entries CRC/readback, 25 manifest hashes and deterministic repeat. ZIP 12233 bytes SHA-256 `9b45dcacd6fada1cf9232d9f5734eff3f9835d4aacdc269a62bee0d9f4542c8c` delivered outside repo: 16 bare cards, 2 role sheets, 3 organizer tables, 3 blank records, guide, manifest. No ZIP/raw/receipt committed. New organization protocol not separately reviewed or learner-tested.

### Độ bao phủ và CI

T07.3 S→P: 16 lượt giới thiệu theo thẻ năm trường, 10 cặp mẫu dùng chung. Direct partial design only; thiếu giới thiệu thói quen/tần suất nấu thật, món nấu, người/giờ/nơi và nhận xét món; chưa có audio, lời nói tự phát hoặc dữ liệu người học. [Overlay CT15](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT15.json) 58P/1S/0G, T13.3 còn S. Baseline và các overlay cũ giữ nguyên. Dùng checker chain chung, không thêm checker riêng.

Exact parent `2bd33cc3021626122e4b74491434e63b9ab6057d28396830e0164e3718561b37` [#866](https://github.com/phavathag/phanvanthang/actions/runs/47973869059)/[#867](https://github.com/phavathag/phanvanthang/actions/runs/47973877019): 4/4 whole jobs completed/success (test 147166349968/147166376247, browser 147166349777/147166376521). CT15 Node exact source/pins, neutral packet, shared coverage checker, retired-file guard, accessibility/learning/PWA normal/update and sealed artifact readback PASS. New exact CI pending.

Next verify exact new CI; CT16 T13.3 after official scope and prior CT07/D02/GP03 audit, then bounded residual audit inside all 59 objectives. No actual learner/audio/pronunciation/device/IME/native accessibility/rights/owner acceptance, no approval/import/score/migration/merge/deploy; MASTER BLUEPRINT, Dev.20.97, schema/IDs/FSRS/learner data/deps/main/production unchanged. 0 VND added.
