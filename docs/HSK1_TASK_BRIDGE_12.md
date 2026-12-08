# CT14 — 交流工作信息: Trao đổi thông tin công việc

2026-12-08 · DỰ THẢO AI / CHƯA NHẬP / CHƯA DUYỆT / KHÔNG CHẤM ĐIỂM.

## 1. Phạm vi và nguồn

Đề cương Project 新版HSK考试大纲1219.pdf, trang vật lý 8 (trang in 5), nhóm XIV: T14.1 nghe câu hỏi/lời giới thiệu công việc, T14.2 hỏi đáp thông tin công việc/nghề, T14.3 giới thiệu nghề hoặc công việc. T14.4 (đọc) giữ mức P đã ghi; không tạo slot đọc hoặc thi mới. Chỉ chọn nghề, nơi làm, giờ bắt đầu theo lịch và sở thích công việc; chưa bao quát giờ tan làm, ca làm, nội dung chi tiết nghề, người thân/bạn bè với ngôi thứ ba. Đọc lại mô tả năng lực HSK1: giao tiếp đơn giản trong sinh hoạt. D01, DEMO-L4, S27/S29, GP09 đã đối chiếu ở [checkpoint tiền đề](https://github.com/phavathag/phanvanthang/blob/3e17aadd80520144fee407dbf7b75840066bdb729025222301b2ab0a2fceff94/docs/PROJECT_STATE.md#ct14-preflight); không thay thế nội dung cũ.

[JSON duy nhất](HSK1_TASK_BRIDGE_12.json) ghim 8 tệp tham chiếu và 3 nguồn Project. 22 mục từ là vốn từ tiên quyết; chia ôn 5–10 mục nếu cần, không coi toàn bộ là từ mới. Ngữ pháp trang PDF386–387: 做 + 什么工作, 在 + nơi + 工作, 几点/上午 + số + 点, 上班 (离合词), 喜欢 + sở thuộc 的 + 工作, 吗 và phủ định 不, 是 giới thiệu nghề. Từ để hỏi nằm ở vị trí trường chưa biết, không thêm 吗 vào các câu hỏi mở. Pinyin ghép theo cách đọc từ vựng, không phải xác nhận chính tả/ngữ điệu/biến điệu toàn câu. 哪儿 nǎr tương ứng na3 r5 trong CC-CEDICT. 点 mục 33 dùng nghĩa giờ; 工作 mục 62 dùng cả danh/động từ; 上班 trong ngữ cảnh là giờ bắt đầu làm theo lịch, không suy giờ rời nhà, đến nơi, tan ca hoặc lịch thật. CC-CEDICT/MDBG (CC BY-SA 4.0) dùng đối chiếu, không phân phối toàn bộ nguồn.

## 2. Một nguồn dữ liệu, ba nhiệm vụ

Hai người bạn giả định trò chuyện. Người trả lời nhập vai, không khai thông tin cá nhân thật. Bốn câu hỏi và tám thẻ, mỗi thẻ bốn trường: nghề, nơi làm, giờ bắt đầu, thích/không thích công việc.

- Roster 2 × 2 × 2: cặp nghề–nơi (老师/学校 hoặc 医生/医院), giờ 8/9 sáng, thích/không thích. Nghề và nơi đi cùng nhau, buổi sáng cố định; chỉ ba biến nhị phân. Không suy nghề luôn quyết định nơi làm. Không xem 32 trường hoặc 32 câu mẫu là 32 quan sát độc lập. Không hỏi lý do khi chưa có dữ kiện.
- T14.1: người tổ chức đọc một câu hỏi hoặc bốn câu trả lời như lời giới thiệu ngôi thứ nhất; người nghe chưa thấy chữ/thẻ, xác định trường được hỏi hoặc ghi bốn dữ kiện. Đây là thiết kế nghe bằng người đọc, chưa có audio (audio:null), chưa có quan sát nghe.
- T14.2: người hỏi giữ câu hỏi, người trả lời giữ một thẻ kín; hỏi theo thứ tự tùy chọn, đáp theo dữ kiện. Chấp nhận hồi đáp ngắn/đầy đủ tương đương, không buộc nguyên văn. Người hỏi ghi nhận trước đối chiếu.
- T14.3: lượt riêng, nhập vai từ thẻ, giới thiệu nghề, nơi làm, giờ và sở thích. 4 câu trả lời của mỗi thẻ cũng là 1 chuỗi giới thiệu, không lưu bản sao. Không đo nói tự phát.
- Người tổ chức giữ mã, tên tệp và roster, chọn từng lượt riêng; ghi tiếp xúc trước/lặp lại, nghe/suy ra/chưa rõ, hỗ trợ, tiết lộ sớm, quyền dừng. Mở mẫu sau ghi nhận hoặc khi cần, ghi hỗ trợ. Không ép hết roster; chưa khẳng định các lượt độc lập ngẫu nhiên.

## 3. Kiểm thử và phản biện

```sh
node scripts/check-hsk1-task-bridge-12.mjs --self-test
node scripts/check-hsk1-task-bridge-12.mjs --report
node scripts/check-hsk1-task-bridge-12.mjs --packet
```

Checker kiểm mã Git blob của dữ liệu, pin nguồn, cấu trúc, tái tạo Hanzi/Pinyin theo token, các trường và phép chiếu gói; không chép toàn bộ dữ liệu vào checker. Không tạo checker độ bao phủ riêng; khi có phản biện thực nhận và bộ thực hành mới đánh giá overlay CT14 bằng checker chung. Giữ baseline và các overlay đã ghim, hiện 54P/5S/0G.

Gói HSK1_CT14_neutral_review.json, 6082 bytes, SHA-256 `10a32000672b31815c7c440ac76ed7f8ba41ca682fbf7011f21a7ac8994f1995`, bàn giao ngoài repo. Chỉ gửi JSON này vào phiên AI khác ngoài Project HSK; không gửi tài liệu tác giả, Pinyin, nghĩa hoặc GitHub. Gói gồm câu hỏi, thẻ và câu mẫu thực tế, nên không phải blind production. Yêu cầu 4 nhận xét câu hỏi, 32 diễn giải dòng thẻ, 32 đối chiếu câu mẫu/căn cứ, 8 nhận xét giới thiệu và 1 nhận xét thiết kế. Khai báo tiếp xúc trước; không tự xác nhận độc lập, không suy audio/phát âm hoặc duyệt. Lưu raw report riêng trước đối chiếu. 

## 4. Bằng chứng

AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Actual Project source bytes rehashed: syllabus d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad, ability 2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427, CC-CEDICT 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c. Official group XIV 交流工作信息 PDF8 (printed 5) text and rendered page inspected, HSK1 ability text, grammar PDF386–387 text; 22 HSK1 vocabulary rows PDF80–87: 17 direct layout matches, five watermark-split rows 九/哪儿/上班/喜欢/医生 visually checked on PDF82–86. Local Python verified 22/22 CC-CEDICT simplified headwords/readings/line locators. 汉典 [上班](https://zdic.net/hant/%E4%B8%8A%E7%8F%AD) and [喜欢](https://zdic.net/hans/%E5%96%9C%E6%AC%A2) consulted 2026-12-08; 喜欢 xǐhuan per syllabus and CC-CEDICT neutral tone, 汉典 shows xǐ huān, sense corroboration only. Eight prior GitHub pins matched: baseline/three overlays, D01, DEMO-L4, S27/S29, GP09. Source blob 5849b4f0efdb0849c21b532d928c49a329badf4d0b8f65812cd5799c7ced0935, 30083 bytes; checker 48814941320155e8d92fa7c2f1473d84b41d441e65670a37448637f5e0edf44b, 5175 bytes, both re-fetched and independently Git SHA-256 verified in V8. Actual V8 core: 22 entries, 4 questions, 8 cards/32 fields, 32 response line occurrences, 8 introduction sequences reuse responses, 68 reconstructed lines, 210 lexical token occurrences, 20 negative controls rejected. Independent local Python packet reconstruction/readback matches V8 projection of exact remote source: 6082 UTF-8 bytes SHA-256 10a32000672b31815c7c440ac76ed7f8ba41ca682fbf7011f21a7ac8994f1995. Packet includes actual authored models for contextual text review, explicitly not blind production. No full local Node CLI/check-out or actual audio; CI adds exact source/packet checks. No actual separate CT14 review or field kit yet.

Exact parent `3e17aadd80520144fee407dbf7b75840066bdb729025222301b2ab0a2fceff94`, [#860](https://github.com/phavathag/phanvanthang/actions/runs/47970596193)/[#861](https://github.com/phavathag/phanvanthang/actions/runs/47970605697): test jobs 147155396187/147155427700 completed/success, including real Node coverage-chain self-test and retired duplicate path/reference guard. Browser jobs 147155396534/147155427260 still in progress; accessibility/learning PASS, PWA normal/update and sealed readback pending at last observation. 2/4 whole jobs PASS, not full workflow PASS. New exact CI pending.

Giữ MASTER BLUEPRINT V1.0 FINAL, Dev.20.97, schema/ID/learner data/FSRS/dependencies/main/production. Không merge/deploy/import/approval/scoring/migration, 0 VND. Audio, pronunciation, actual learner, device, native accessibility, IME, rights, owner gates còn mở. Next: xác minh CI, phản biện CT14 thực nhận, xử lý và cân nhắc kit tách vai không lặp dữ liệu, sau đó overlay và CT15/CT16.

## 5. Phản biện thực nhận, bộ thực hành tinh gọn và độ bao phủ

2026-12-08 · REVIEW RECEIVED / NOT IMPORTED / NOT APPROVED / NO SCORE.

Báo cáo thực nhận 400 dòng/22964 bytes, SHA-256 `07ac7bf12134aaa1f2ca8ed8fac2320284970d6e8de6231ee1d938c3fe599ddb`. Người phản biện khai chỉ dùng gói JSON, chưa ghi nhận tiếp xúc khác; không xác thực độc lập của phiên. Gói exact 6082 bytes SHA-256 `10a32000672b31815c7c440ac76ed7f8ba41ca682fbf7011f21a7ac8994f1995`. Python tái tạo 30083 bytes nguồn Git blob `5849b4f0efdb0849c21b532d928c49a329badf4d0b8f65812cd5799c7ced0935`, khớp 4 câu hỏi/32 dòng thẻ/32 câu mẫu. Phân tích bảng báo cáo và đối chiếu ngữ nghĩa: 4/4 câu hỏi, 32/32 diễn giải/căn cứ, 32/32 câu mẫu được trích nguyên văn phù hợp, 8/8 nhận xét giới thiệu, 1 nhận xét thiết kế. Đây là phản biện câu mẫu có sẵn, không phải sản xuất lời nói mù, không có 32 câu mới. Không yêu cầu sửa câu hỏi/mẫu. Receipt riêng HSK1_CT14_receipt_received.json 18724 bytes SHA-256 `8cc33ce10c5cc23aa67bac57565ff902e02eeeaf06fe1b7c8316935c797a8f95`; raw/receipt giữ ngoài repo, lưu lâu dài chưa xác nhận.

### Kiểm tra 上班

Người phản biện chưa có danh mục chuẩn, đề nghị kiểm 上班. Đã rehash đúng 3 nguồn Project như mục 4, mở lại PDF84 (trang in 81), nhìn trực tiếp hàng 176: cấp 1, 上班 shàngbān, động từ. CC-CEDICT dòng 1776 [shang4 ban1], có nghĩa đi làm và bắt đầu làm việc. [汉典 上班](https://zdic.net/hant/%E4%B8%8A%E7%8F%AD), truy cập 2026-12-08, xác nhận hai nghĩa; trong CT14 chọn giờ bắt đầu làm theo lịch giả định. Không suy giờ đi/đến/tan ca. Không thêm từ/câu mới. Đây là tái kiểm mục được nêu, không phải audit mới toàn bộ 22 từ.

### Tổ chức thực hành

- Chọn riêng lượt nghe câu hỏi, nghe giới thiệu, hỏi đáp và giới thiệu; che mã/tên tệp/roster, không công bố thứ tự câu hỏi. Nhận diện loại trường qua nghe không đòi trả lời tiếng Trung.
- Nghề và nơi ghép cặp cố định; buổi sáng cố định, chỉ số giờ thay đổi. Ghi dữ kiện nghe/suy ra/chưa rõ, tách buổi và giờ nếu nguồn khác nhau; ghi thứ tự thực tế, tiếp xúc trước, nghe lại, gợi ý, tiết lộ sớm và dừng. Không coi bốn trường là bốn biến độc lập.
- Chấp nhận thứ tự/cách nói tương đương, lặp 我 không phải lỗi. Ghi lời thực nói và phân biệt đọc mẫu, nhớ mẫu, tạo câu theo thẻ, hỗ trợ/chưa rõ. Không đo nói tự phát. Mở mẫu/gợi ý sau ghi nhận hoặc khi cần, ghi hỗ trợ.
- Không chép nguyên phiếu đề xuất có trạng thái điền sẵn trong báo cáo; dùng phiếu trống riêng cho nhận diện câu hỏi, dữ kiện, lời nói và tổ chức. Người tổ chức giữ bảng 22 gợi ý gộp, chỉ trích mục cần thiết, không đưa cả bảng. 8 mẫu dùng chung, bốn dòng đầu là script đọc, không tạo bản sao transcript. Không audio, chưa thử người học, không chấm điểm.

```sh
python3 -I -B -S scripts/export-hsk1-ct14-field-kit.py --self-test
python3 -I -B -S scripts/export-hsk1-ct14-field-kit.py --zip > PVT-HSK1-CT14-practice-field-kit.zip
```

Exporter read-only `08f8fea798b959853886b04a6a9d73cbe44256a4283fd7ae419f790ad72ca6e8` (10843 bytes) khớp local Python đã chạy. 45 kiểm tra phiếu/hint/role isolation, 14 negative controls, ZIP CRC/readback 30 entries, 29 manifest hashes, deterministic repeat PASS. ZIP 15048 bytes SHA-256 `6b1023e60354f3e496a196cc4d514f9f209b759f84b474ff4ac166b1b06a57ca`: 3 role sheets, 4 câu hỏi, 8 thẻ, 8 mẫu dùng chung, 1 bảng gợi ý, 4 phiếu ghi nhận, guide, manifest. Không commit ZIP/raw/receipt. Quy trình mới chưa phản biện riêng hay thử người học.

### Bổ sung độ bao phủ và CI

Đọc lại text nhóm XIV PDF8 (trang in 5) và baseline; T14.1–3 đủ căn cứ **thiết kế trực tiếp từng phần**: kịch bản nghe có người đọc và phiếu ghi nhận (T14.1, audio:null), hỏi đáp theo thẻ (T14.2), giới thiệu nghề và dữ kiện công việc theo thẻ (T14.3). Không xác nhận hoạt động nghe đã thực hiện hay năng lực người học. Không bao quát toàn bộ nghề/nội dung công việc. Overlay riêng [CT14](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT14.json): 57P/2S/0G; baseline và 3 overlay trước giữ nguyên, còn T07.3/T13.3. Dùng checker chain chung, không thêm checker riêng. Không thay slot nghe/đọc, không thêm audio, duyệt, nhập hoặc điểm.

Exact prior 3e17aadd80520144fee407dbf7b75840066bdb729025222301b2ab0a2fceff94 #860/#861 4/4 jobs PASS, including Node cumulative checker, retired-reference guard, PWA normal/update and sealed readback. Exact parent 67dff4e960bf7d90a80bcba3f72fd558d8838be44b8cc2d67ae2716ea5cb0a1e [#862](https://github.com/phavathag/phanvanthang/actions/runs/47971636203) test/browser 147158891088/147158891430 completed/success; [#863](https://github.com/phavathag/phanvanthang/actions/runs/47971645900) test 147158922477 completed/success, browser 147158921887 in progress at observation (accessibility/learning/PWA normal PASS, update/readback pending). CT14 exact Node self-test and neutral packet checks PASS in both test jobs. New exact CI pending.

Next: xác minh exact CI, CT15 T07.3 sau kiểm scope/nguồn/tiền đề, rồi CT16 T13.3. Giữ MASTER BLUEPRINT, Dev.20.97, dữ liệu người học, schema/FSRS/deps/main/production. Audio/phát âm/learner/device/IME/native accessibility/rights/owner gates remain; 0 VND, no merge/deploy/import/migrate.
