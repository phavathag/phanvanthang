# CT16 — 交流学校情况、课后活动: Giới thiệu trường, giáo viên, bạn học và dự định sau giờ

2026-12-08 · DỰ THẢO AI / CHƯA NHẬP / CHƯA DUYỆT / KHÔNG CHẤM ĐIỂM.

## 1. Phạm vi và tiền đề

Đọc text và xem ảnh render nguồn Project 新版HSK考试大纲1219.pdf, PDF8 (trang in 5), nhóm XIII, gạch 3 T13.3: 能简单介绍自己的学校情况和课后活动信息。如老师、同学、学校、课后安排等。 Chọn giới thiệu quy mô trường, tuổi giáo viên giả định, số bạn học cùng lớp nhỏ và điều muốn làm sau tiết cuối. Không bao quát tên/địa chỉ, cơ sở vật chất, thông tin chi tiết giáo viên/bạn, môn, giờ, địa điểm hoặc lịch đã xác nhận. T13.1/2/4 giữ P cũ; không tạo slot thi hay bảng học sinh mới. HSK1 ability page 1: giao tiếp đơn giản trong sinh hoạt.

Đối chiếu [CT07](HSK1_TASK_BRIDGE_05.json) và [mô tả](HSK1_TASK_BRIDGE_05.md): hỏi đáp dự định đi hiệu sách/rạp và giờ muốn xuất phát, lịch chung; thiếu lượt giới thiệu trường/giáo viên/bạn học riêng. [D02](HSK1_DRAFT_BATCH_01.md) có trường, học tiếng Trung và đồ vật; [GP03](HSK1_GRAMMAR_PRODUCTION.json) luyện nói muốn làm việc với một người; [CT03B revision4](HSK1_TASK_BRIDGE_02_REVISION4.json) gắn lịch học với hỏi/đáp. Không sửa hoặc sao chép chúng. Giữ [baseline](HSK1_COMMUNICATIVE_COVERAGE.json) và overlay CT08–15, 58P/1S/0G tới phản biện thực nhận; T13.3 vẫn S.

## 2. Đối chiếu từ và ngữ pháp

[JSON](HSK1_TASK_BRIDGE_14.json) chứa 21 mục từ tiên quyết, chia ôn 5–10 mục/buổi nếu cần; không coi 21 từ là toàn bộ từ mới. 15 hàng layout text khớp chính xác, 6 hàng đọc ảnh render tại PDF80 (大25), PDF81 (个60, 和1 78, 后80), PDF84 (十184), PDF86 (有263). Python đối chiếu 21/21 CC-CEDICT simplified headword/numbered reading/dòng. Giữ 个 gè theo mục từ, không xác nhận thanh nhẹ trong câu. 和1 (78) dẫn người cùng tham gia, 后 (80) nghĩa sau thời điểm, không nghĩa hoàng hậu. 看 kàn trong 看书 và 看电影. 很 không nhất thiết phải dịch nhấn mạnh "rất"; mô tả quy mô tương đối, không gán ngưỡng. Đồng học là người học cùng lớp trong tình huống này, không nhất thiết bạn thân. 下课 là kết thúc một tiết học; quy ước tiết cuối để biểu đạt sau giờ học. 想 nêu mong muốn, không xác định người khác đồng ý hoặc lịch chắc chắn.

Ngữ pháp PDF386–387: 的1 sở thuộc, 很, tính từ làm vị ngữ, số và 岁 làm vị ngữ danh từ (không cần 是), 有 biểu đạt sở hữu, lượng từ 个, phương vị 后, ly hợp 下课, trạng ngữ thời gian, năng nguyện 想, giới từ 和1 và động–tân. Pinyin theo token từ vựng, không xác nhận chính tả nối/tách từ, biến điệu, nhịp hay phát âm. Đối chiếu [汉典 同学](https://zdic.net/hans/%E5%90%8C%E5%AD%A6) và [下課](https://zdic.net/hans/%E4%B8%8B%E8%AA%B2); tham khảo [Atlas Open Academy Mandarin I](https://atlasopenacademy.org/learn/hs-chinese1.html) ngữ cảnh trường/lịch/hoạt động sau giờ, truy cập 2026-12-08; không lấy danh mục bên ngoài thay đề cương, không chép bài khóa. CC-CEDICT/MDBG CC BY-SA 4.0; chỉ dùng đối chiếu, không phân phối toàn bộ nguồn.

## 3. Một bảng lựa chọn, 16 thẻ

8 cặp fact/model lưu một lần; mỗi thẻ chỉ id và bốn optionIds. Roster 2×2×2×2: trường lớn/nhỏ × giáo viên 30/40 tuổi × 3/4 bạn cùng lớp × muốn đọc sách/xem phim cùng bạn học. 64 trường và 64 lượt mẫu là phép chiếu từ 8 lựa chọn, không phải 64 câu khác nhau. Bốn chiều nhị phân kết hợp chéo trong thiết kế; không có nghĩa độc lập thống kê hoặc độc lập khi nghe. Phần sau giờ, mong muốn và bạn học là thành phần cố định, có thể suy ra thay vì nghe; ghi nguồn riêng nếu cần. Nhận xét trường lớn/nhỏ không phải diện tích hoặc tổng số học sinh. Số bạn học đếm người khác trong lớp nhỏ đang nói tới, không phải tổng học sinh toàn trường, không tính người nói. Một giáo viên phụ trách lớp, dữ kiện hư cấu; không lấy tuổi hoặc tên thật. Hoạt động cùng một hoặc vài bạn học, không xác định mọi người đều tham gia. Không suy giờ, nơi, thói quen, lịch thật hay sự đồng ý.

Người tổ chức giữ bảng/mã/mẫu, chọn một thẻ riêng, che mã/tên tệp/roster. Người giới thiệu nhận bốn nhãn, nói từ dữ kiện; người nghe chưa thấy chữ ghi từng trường trước đối chiếu. Chấp nhận thứ tự khác, gộp câu, cách nói tương đương; ghi lời thực tế, đọc mẫu/nhớ mẫu/tạo từ thẻ/hỗ trợ/chưa rõ và nghe/suy ra/chưa rõ, thứ tự thực, tiếp xúc trước, nghe lại, gợi ý, tiết lộ sớm, quyền dừng. Mở mẫu sau ghi nhận hoặc khi cần, ghi hỗ trợ; không sửa ngược ghi nhận. Nhãn hỗ trợ cả từ lẫn cấu trúc (nhất là dự định); không đo nói tự phát, không ép đủ 16 lượt, không có lượt nghe thực hoặc audio. Không dùng dữ liệu cá nhân.

## 4. Kiểm thử và phản biện

```sh
node scripts/check-hsk1-task-bridge-14.mjs --self-test
node scripts/check-hsk1-task-bridge-14.mjs --report
node scripts/check-hsk1-task-bridge-14.mjs --packet
```

Actual Project rehash: syllabus d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad, ability 2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427, CC-CEDICT 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c. 10 connector pins match. Source Git blob `3fb4c332eeda9f48a1baa395cb97653319ac10cb8bc7c36c20f4ac4c5c352243` (17629 bytes), checker `bfd18cfd0fbbf186e904842fbc6c790614eefd8848a811613e7eaf1318a66476` (5556 bytes), re-fetched and independently Git SHA-256 verified in V8. Actual exact re-fetched checker core: 21 entries, 8 shared pairs, 16 unique reconstructed lines, 82 lexical token occurrences (colon excluded), 16 unique cards/64 fact and 64 model projections, 22 negative controls rejected. No local full Node filesystem CLI/checkout; CI executes it. Independent local Python packet reconstruction and readback match V8 projection: HSK1_CT16_neutral_review.json 6520 bytes SHA-256 `7d3894fd96d91c10812259c0765a226ff7981a5c2aae467d194dba45d79ff468`; delivered outside repo. Contains actual author models, not blind production, no Pinyin/gloss/source metadata. Send only packet to separate AI session, ask exposure declaration, 8 fact/model reviews, 16 cards/64 fields/16 sequence reviews and design critique. No actual separate CT16 review, field kit or learner evidence yet.

Exact parent `d6b75469bca3561960740db5b71fb62c0793656d34a70975e5eb372b55bdc160` [#868](https://github.com/phavathag/phanvanthang/actions/runs/47976037315)/[#869](https://github.com/phavathag/phanvanthang/actions/runs/47976043126) 4/4 whole jobs completed/success: test 147173513142/147173529865, browser 147173512810/147173530274. Real Node coverage-chain, retired-file guard, CT15 exporter/exact ZIP and packet, accessibility/learning/PWA normal/update and sealed artifact readback PASS. New exact CI pending.

Next verify exact CI, receive CT16 actual review, adjudicate, compact kit, then bounded overlay with existing chain (59P possible, not HSK1 completion). Then audit residual scope within all 59 objectives; do not automatically promote or add redundant tasks. Keep MASTER BLUEPRINT V1.0 FINAL, Dev.20.97, schema/IDs/learner data/FSRS/deps/main/production. Audio/pronunciation/actual learner/device/IME/native accessibility/rights/owner gates remain. No import/approval/scoring/migration/merge/deploy, 0 VND.
