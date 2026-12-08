# CT11 — Hỏi đáp, giới thiệu kế hoạch đi lại và đọc thông tin chuyến

2026-12-08 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Nguồn và phạm vi

Nhóm VIII 问答出行信息 của 新版HSK考试大纲1219.pdf (PDF vật lý 6–7, trang in 3–4; pin trong [JSON](HSK1_TASK_BRIDGE_09.json)): nghe thông tin đi lại, hỏi đáp, giới thiệu việc đi lại, hỏi đường, đọc thông tin phương tiện. HSK1 giao tiếp đơn giản trong sinh hoạt theo PDF năng lực. CT11 nhắm một phần T08.1–3 và T08.5 của [bản đồ 59 mục tiêu](HSK1_COMMUNICATIVE_COVERAGE.md); không bổ sung T08.4 hỏi đường. Giữ nguyên snapshot 41P/14S/4G, không coi là tỷ lệ hoàn thành.

Đã đọc lại S06 (hỏi cách đi bệnh viện), S09 (giờ về nhà), S14 (máy bay), S16 (giờ đi học), S36 (đích đến), GP03 (kế hoạch cùng người khác) và CT07 (dự định/giờ sau học). Bảy tệp JSON liên quan có SHA ghim trong draft; không thay các tệp cũ, không tính lại slot. CT11 thêm tổ hợp dữ kiện riêng, lời giới thiệu chuyến đi và mẫu thông tin chuyến giả lập.

## 2. Từ vựng, ngữ pháp và phát âm

18 từ tiên quyết trong JSON có số mục chính thức, trang PDF, Pinyin, số dòng/cách đọc CC-CEDICT và nghĩa theo ngữ cảnh. Không mặc định số mục chính thức bằng learner/reference ID. Chia ôn/dạy 5–10 mục nếu cần. Đối chiếu [CC-CEDICT/MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) (CC BY-SA 4.0), [汉典 坐](https://zdic.net/hans/%E5%9D%90) nghĩa sử dụng phương tiện và [MOE 點](https://dict.concised.moe.edu.tw/dictView.jsp?ID=8812&la=0&powerMode=0) nghĩa đơn vị thời gian (truy cập 2026-12-08). Hai nguồn Trung–Trung kiểm các nghĩa đích, không phải kiểm toàn bộ 18 từ bằng từng từ điển. 点1 mục 33 là lượng từ chỉ giờ trong bài, không gán toàn bộ nghĩa khác vào cấp 1.

| Cấu trúc | Công dụng |
|---|---|
| 明天 + 去 + 哪里 | Hỏi nơi đến ngày mai |
| 怎么 + 去 | Hỏi cách đi |
| 几点 + 去 | Hỏi giờ đi |
| 坐 + phương tiện + 去 + nơi | Nêu phương tiện và đích đến |
| 我 + 明天 + buổi/giờ + động ngữ | Giới thiệu kế hoạch |

Ngữ pháp PDF386–388: từ nghi vấn, lượng từ thời gian, trạng ngữ và các mẫu câu tương ứng. Pinyin trong JSON là cách đọc theo token từ điển, không phải phiên âm nói biến điệu hoặc xác nhận chính tả Pinyin toàn câu; đặc biệt 哪 里 (trong từ 哪里 nǎlǐ) và 几点 có thể biến điệu thanh 3 trong lời nói. Không phát audio hoặc chấm phát âm.

## 3. Hỏi đáp và giới thiệu

Ba câu hỏi theo thứ tự Q1 nơi đến ngày mai, Q2 cách đi, Q3 giờ đi. Người tổ chức chọn kín một trong tám thẻ; người trả lời biết ba trường, người hỏi không biết. Thẻ chỉ chứa dữ kiện chữ Hán, không bắt buộc đáp đúng từng chữ mẫu. Vùng hư cấu có thể đi taxi hoặc tàu hỏa đến khu vực trường/bệnh viện, không mặc định tàu dừng trực tiếp tại nơi đó. Giờ bắt đầu đi theo quy ước tình huống, không phải giờ đến hoặc cam kết vé. Câu hỏi sau tiếp nối chuyến đi ngày mai đã xác định. Hai buổi/giờ trong nhóm đọc không được dùng để suy giờ của nhóm nói.

Tám tổ hợp destination × transport × hour, mỗi yếu tố có hai lựa chọn, ngày mai/buổi sáng cố định. 24 mẫu đáp và 8 mẫu giới thiệu riêng trong JSON. Sau hỏi đáp, người trả lời tự giới thiệu kế hoạch đủ ngày, buổi/giờ, phương tiện, đích đến từ thẻ, không đọc nguyên mẫu; giai đoạn này có thể đã nghe/đọc thông tin trước, không đánh giá lời nói độc lập hay tự phát. Đổi vai nếu muốn; cho phép dừng và ghi trợ giúp, dữ kiện lộ sớm, số lần thử.

## 4. Đọc thông tin chuyến riêng

Tám phiếu, mỗi phiếu hai dòng: phương tiện 火车 hoặc 飞机; buổi 上午 hoặc 晚上 và giờ 7 hoặc 8 kèm 点. Giờ là giờ khởi hành theo lịch giả định do tình huống quy định. Phiếu không có ngày, ga/sân bay, tuyến, số chuyến, giá vé hay giờ đến. Không phải vé thật. Chọn riêng một phiếu, không ghép theo mã A–H/L1–L8; có thể ưu tiên dữ kiện khác lượt nói nếu có thể nhưng không coi là ngẫu nhiên độc lập. Không trình bày Pinyin, nghĩa hay bảng tổng hợp trước khi ghi câu trả lời. Chữ số Ả Rập và vị trí cố định có thể hỗ trợ đoán; 24 trường đọc không phải 24 câu kiểm tra hay bằng chứng nhận diện độc lập.

## 5. Thực hành có hướng dẫn

- Ôn từ và cấu trúc, chọn kín thẻ; người hỏi dùng ba câu, người trả lời nêu từng trường. Không xem mẫu khi đang truy xuất.
- Ghi nơi, phương tiện, buổi/giờ theo nghe được/suy ra/chưa rõ, ngày được cung cấp; ghi hỗ trợ, tiết lộ sớm và tiếp xúc trước, giữ ghi nhận trước khi so sánh.
- Tự giới thiệu lại chuyến đi rồi đối chiếu ý nghĩa, chấp nhận cách diễn đạt tương đương. Đây là luyện tập với thông tin cho sẵn, không phải kiểm tra năng lực nói độc lập.
- Chọn riêng phiếu đọc, ghi phương tiện, buổi, giờ trước khi đối chiếu; đánh dấu đọc được/suy ra/chưa rõ và dấu hiệu vị trí, chữ số, tiếp xúc trước. Đọc lại hoặc đổi vai tùy người học; không ép hoàn thành. Viết/gõ lại chỉ hỗ trợ học, không suy HSK1 có phần thi viết.

Chưa xuất bộ phiếu tách vai, chưa quan sát người học hoặc nghiệm thu âm thanh. Không đưa bản tác giả cho phiên phản biện riêng trước khi lưu phản hồi.

## 6. Kiểm tra và phản biện

```sh
node scripts/check-hsk1-task-bridge-09.mjs --self-test
node scripts/check-hsk1-task-bridge-09.mjs --report
node scripts/check-hsk1-task-bridge-09.mjs --packet
```

Gói riêng HSK1_CT11_neutral_review.json: 4089 bytes, SHA-256 `9006e9d6279972e47976a712824b802a09b27217293d7170ebfd88a4b137d87d`. Chỉ gửi gói riêng sang phiên AI khác ngoài Project HSK, yêu cầu khai báo tiếp xúc; không gửi JSON tác giả, checker, tài liệu này hoặc kết luận. Không xác thực độc lập chỉ từ việc mở phiên mới. Lưu nguyên phản hồi UTF-8 riêng ngoài repo trước đối chiếu; chưa có phản hồi thật. Các dữ kiện trong thẻ hiển thị một phần từ ngữ cần đáp, không gọi là blind production.

## 7. Bằng chứng thực hiện và giới hạn

CT11 DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Group VIII 问答出行信息: actual Project syllabus SHA-256 d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad, physical PDF6–7 (printed 3–4), five bullets; ability PDF 2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427; CC-CEDICT 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c. Rechecked all 18 exact simplified headword/numbered reading/dictionary line locators, PDF80–87 official rows (七 visually confirmed on PDF83); 点1 serial33 clock-time classifier sense, not all senses. Grammar PDF386–388: interrogatives 哪里/怎么/几, clock units and time adjuncts, sequential verbal expression. 汉典 坐 transport sense and MOE 點 time-unit sense rechecked 2026-12-08. Seven related JSON pins matched via connector at parent: historical 59-objective audit, S06/S09/S14/S16, S36, GP03, CT07. Preserve prior learner/reference IDs and baseline 41P/14S/4G. CT11 partly targets T08.1–3 and T08.5, not T08.4 directions; no baseline relabel. Fictional next-day trips: destination school/hospital × main taxi/train × morning 7/8, eight private cards with three facts, three questions, 24 response models and eight standalone introduction models. Context makes either transport feasible to the area; no direct route or real schedule, booking, arrival or duration implied. Morning/date fixed in dialogue, not independent discrimination; short and equivalent replies allowed. Separate eight two-line read-only display samples train/plane × morning/evening × 7/8 with Arabic digits, 24 semantic fields across 16 lines; scheduled departure by context, no actual ticket/date/route/arrival/booking, no link to dialogue card. Fixed layout and digit cues may explain reading; record heard/read/inferred/unclear and exposure before comparison, no learner evidence or spontaneous speech claim. Source and checker blobs created prior turn and recovered: source 94465827e84a6aecf3186aad43b8b060ac4609d7abf40f0cf983eeb23c96a933 (29206 UTF-8 bytes), checker 89a632615a12e9dbb427c4b4b6ed18441f1fdecc1ae998ef59a8f7db8a39cd4f (12057 bytes); reconstructed exact Git SHA-256 matches locally. Node 22.16.0 syntax/core actual 75/75 source line reconstructions, 219 lexical token occurrences, 18 vocabulary, 8+8 rosters, 24 response refs/8 intro models, 24+16 display projections, 24 negative data mutations rejected. Canonical equality is intentionally strict, not linguistic validation. Local Git DNS failure; no full checkout/pin CLI PASS. Exact CLI missing-pin --self-test/--packet and unknown flag fail closed (exit1, no stdout); 7/7 actual pin SHAs match connector separately, not a local byte readback. Neutral packet HSK1_CT11_neutral_review.json 4089 bytes SHA-256 9006e9d6279972e47976a712824b802a09b27217293d7170ebfd88a4b137d87d generated from exact checker core, JSON readback PASS; 3 questions/24 card fields/16 reading lines, no author models/Pinyin/gloss/metadata, no commit of packet; given facts and prompts limit blindness. CI adds exact Node self-test and packet-byte hash. No actual CT11 review, field kit, learner/audio/pronunciation/device/IME/native accessibility/rights or owner acceptance. No import/approval/scoring/migration/merge/deploy; Dev.20.97, MASTER BLUEPRINT, historical pins, learner data/schema/FSRS/deps/main/production unchanged, 0 VND added. Exact parent a2106e94af46ca53140743738cb4ab5b0f00def1181e54f60146afb77ca11d28 [#842](https://github.com/phavathag/phanvanthang/actions/runs/47958036966)/[#843](https://github.com/phavathag/phanvanthang/actions/runs/47958047209) 4/4 whole jobs completed/success, CT10 exporter/ZIP/packet and both browser/PWA/sealed readback PASS. New exact CI pending. Next verify exact new CI, receive actual CT11 review from separate session with exposure declaration, adjudicate and consider field kit; no repeat unchanged CT10; consider bounded coverage delta after CT11 review, preserve original baseline.
