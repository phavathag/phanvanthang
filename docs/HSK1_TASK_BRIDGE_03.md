# CT05 — Báo bị bệnh, hỏi dự định đi khám và thăm hỏi

2026-12-08 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Phạm vi nguồn và mục tiêu

Đối chiếu Project PDF **新版HSK考试大纲1219.pdf**, trang vật lý 7 (in 4), mục X 告知生病、探病. Đã đọc văn bản và xem ảnh render trang này. Ba mục bao gồm hiểu thông báo bị bệnh/ý định đi khám, lời dặn đơn giản và an ủi; thông báo bệnh và ý định đi khám; bày tỏ ý định thăm và an ủi. CT05 chỉ triển khai hội thoại giả định cho một phần các mục đó. Không dạy chẩn đoán, điều trị, dùng thuốc, triage hay chọn thời điểm khám thực tế; ngày/giờ trên thẻ chỉ là dữ kiện ngôn ngữ giả lập, không phải lịch hẹn đã xác nhận. Không yêu cầu thông tin sức khỏe thật.

[HSK1_PILOT_TASK_MAP](HSK1_PILOT_TASK_MAP.md) ghi nhận nhóm X chưa có slot chính; đọc lại 7 JSON gốc đúng pins. Các lượt có 医院/医生/休息 chủ yếu là đi lại, nghề nghiệp hoặc giờ nghỉ. Bài CT05 có nhiệm vụ giao tiếp mới, không thay đề mô phỏng. Số câu hoặc chuẩn thi chính thức không được suy từ hoạt động này.

## 2. Vốn từ và ngữ pháp trước khi học

[JSON](HSK1_TASK_BRIDGE_03.json) ghi 22 mục từ với Hanzi, Pinyin, nghĩa theo ngữ cảnh do AI viết, số mục và trang PDF, dòng CC-CEDICT và reading. Không coi 22 mục đều mới hoặc đã học; kiểm điều kiện tiên quyết và dạy/ôn phần thiếu trước khi thử.

| Cụm trọng tâm | Pinyin | Nghĩa và giới hạn |
|---|---|---|
| 生病 | shēngbìng | bị bệnh; không chỉ loại bệnh cụ thể |
| 看病 | kànbìng | trong vai người bệnh: đi khám; trong vai bác sĩ có thể là khám cho bệnh nhân |
| 医院 | yīyuàn | bệnh viện |
| 想 | xiǎng | muốn, có ý định; không khẳng định sẽ thực hiện |
| 看 | kàn | trong 看你: đến thăm; không đồng nhất mọi nghĩa của 看 với thăm |
| 休息 | xiūxi | nghỉ ngơi; chọn cách đọc theo đề cương/CC-CEDICT |
| 哪 + 天 | nǎ tiān | hỏi ngày nào, tách token trong dự thảo |
| 几 + 点 | jǐ diǎn | hỏi mấy giờ; cần nói rõ buổi và giờ theo quy ước |
| 多休息 | duō xiūxi | lời an ủi mẫu trong hội thoại giả định; không phải chỉ định điều trị |

Tham chiếu trực tiếp phần ngữ pháp HSK1 trang 386–388: 想 (động từ năng nguyện), 生病/看病 (ly hợp từ), 哪/几, 了 cuối câu biểu thị thay đổi, cụm thời gian làm trạng ngữ, liên động chỉ mục đích và câu hỏi đặc chỉ. Không dạy ly hợp mở rộng ngoài phạm vi. 多 ở mục từ 46 có loại từ trong ngoặc thuộc mức cao hơn; cụm 多休息 xuất hiện trong nhóm nhiệm vụ X, giữ như công thức giao tiếp ngữ cảnh, không coi đây là bằng chứng cho phép mọi cấu trúc phó từ 多 ở HSK1. Pinyin theo thanh từ điển, tách token phục vụ đối chiếu, chưa xác nhận chính tả toàn câu, biến điệu hoặc âm thanh.

Đối chiếu nghĩa:
- CC-CEDICT, [MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict), CC BY-SA 4.0; sử dụng locator/reading, không chép nguyên dữ liệu nghĩa tiếng Anh.
- Bộ Giáo dục Đài Loan: [生病](https://dict.revised.moe.edu.tw/dictView.jsp?ID=132278&la=0&powerMode=0), [看病](https://dict.revised.moe.edu.tw/dictView.jsp?ID=77414&la=0&powerMode=0), [看 kàn](https://dict.revised.moe.edu.tw/dictView.jsp?ID=4531&la=0&powerMode=0), [休息](https://dict.concised.moe.edu.tw/dictView.jsp?ID=27163&la=0&powerMode=0). So sánh cách dùng và nghĩa; riêng 休息 nguồn Đài Loan ghi xiūxí, đề cương và CC-CEDICT ghi xiūxi, giữ cách đọc của đề cương, không phủ định biến thể. Không sao chép câu ví dụ dài, không tự xác nhận quyền phát hành nguồn.

## 3. Thực hành tách vai

Bốn thẻ bí mật chỉ dành cho vai người bệnh, một thẻ mỗi lượt:

| Mã | Ngày | Giờ |
|---|---|---|
| A | 今天 | 上午九点 |
| B | 今天 | 下午三点 |
| C | 明天 | 上午九点 |
| D | 明天 | 下午三点 |

Người bạn không nhìn thẻ hoặc các mẫu đáp. Thứ tự: S1 → S2 → Q1 → đáp Q1 → Q2 → đáp Q2 → S3 → S4 → S5.

| Vai | Lời thoại | Nghĩa |
|---|---|---|
| Người bệnh | 我生病了。 | Tôi bị bệnh rồi. |
| Người bệnh | 我想去医院看病。 | Tôi muốn đến bệnh viện khám bệnh. |
| Người bạn | 你想哪天去看病？ | Bạn muốn đi khám ngày nào? |
| Người bạn | 你想几点去看病？ | Bạn muốn đi khám lúc mấy giờ? |
| Người bạn | 我想去看你。 | Tôi muốn đến thăm bạn. |
| Người bạn | 多休息。 | Nghỉ ngơi nhiều nhé (lời an ủi mẫu). |
| Người bệnh | 谢谢！ | Cảm ơn! |

Ví dụ đối với thẻ B sau lượt thử:
- Q1: 我想今天去看病。 Wǒ xiǎng jīntiān qù kànbìng. — Tôi muốn đi khám hôm nay.
- Q2: 我想下午三点去看病。 Wǒ xiǎng xiàwǔ sān diǎn qù kànbìng. — Tôi muốn đi khám lúc 3 giờ chiều.

Câu hỏi ngày và giờ có hai thông tin riêng; bốn tổ hợp bao phủ đầy đủ không gian 2×2 đã chọn. Người bệnh không nói trước ngày/giờ khi báo ý định, Q1 không yêu cầu giờ. Lời thăm hỏi không phải lần thu thập dữ kiện mới; không suy ra người bạn sẽ thăm ở bệnh viện hoặc đúng giờ khám. Không ép đáp án nguyên văn; không chấm khớp chuỗi.

### Lộ trình luyện bốn kỹ năng hỗ trợ

1. Đọc: tự đọc hai hàng trên thẻ, hiểu ngày và giờ, phân biệt ngày/giờ với lời mở đầu.
2. Nghe: bạn học đọc câu hỏi và lời thoại không cho xem trước chữ. Người hỏi ghi ngày/giờ nghe được; người đáp nghe và trả lời. Chưa có audio được nghiệm thu, không gọi tự đọc là kiểm định nghe độc lập. Chưa bao phủ lời dặn ăn/ngủ trong mục X.
3. Nói: đổi vai/thẻ, đọc Hán tự trước, gợi ý Pinyin/Vi đúng vai chỉ mở khi cần; so mẫu sau lượt thử. Không yêu cầu nói thông tin bệnh thực hoặc diễn bệnh thật.
4. Viết/gõ: ghi lại hai dữ kiện và viết lại một lời thông báo theo thẻ giả lập. Đây là hoạt động hỗ trợ học, không suy rằng đề thi HSK1 có phần viết.

Tự kiểm định tính: đã thử/chưa thử/cần trợ giúp, đọc đúng dữ kiện, hỏi/đáp phù hợp, phân biệt ý định đi khám và thăm, giữ quyền xem thẻ. Không chấm phát âm hay HSK. Không có người học thử hoặc nghiệm thu thực tế.

## 4. Phản biện và kiểm thử tái lập

```sh
node scripts/check-hsk1-task-bridge-03.mjs --self-test
node scripts/check-hsk1-task-bridge-03.mjs --report
node scripts/check-hsk1-task-bridge-03.mjs --packet
```

Chỉ gửi riêng tệp HSK1_CT05_neutral_review.json đã giao qua chat cho reviewer mới ngoài project. Không gửi tài liệu này, JSON gốc, kho mã, Pinyin/Vi hoặc mẫu đáp. Packet giữ lời thoại cố định và câu hỏi vì đây là đối tượng cần nhận xét, không tiết lộ 8 lời đáp biến thể. Reviewer tự trả lời 8 trường hợp, diễn giải 8 hàng, nhận xét 7 lời thoại/câu hỏi và thiết kế chung; khai báo mức tiếp xúc. Chưa có phản hồi CT05. Nếu nhận được, lưu riêng, không tự chứng nhận tính độc lập.

CT05 DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Actual Project PDF 新版HSK考试大纲1219.pdf SHA-256 d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad: read physical page 7 (printed 4), render inspected, group X 告知生病、探病; text pages 80–86 vocabulary and 386–388 grammar. Actual PyMuPDF coordinate row and CC-CEDICT simplified headword/numbered reading: 22/22 exact PDF serial/page/word/Pinyin + 22/22 dictionary locators (private 9884470-byte SHA-256 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c). Initial row extraction captured diagonal watermark in 下午 row; excluded tall watermark boxes and reran all 22 PASS. Chinese-Chinese sense cross-check MOE 生病/看病/看/休息 (Taiwan xiūxí vs syllabus and CEDICT xiūxi, choose syllabus). 多 adverb sense bracketed higher level in vocabulary row 46; 多休息 is explicit comfort example in group X, teach as fixed contextual phrase, not blanket HSK1 grammar claim. 七 pilot JSONs exact pins, examined actual illness/medical/rest word hits (hospital travel/work/option, doctor demo, rest schedule), no target illness-notification exchange; seven distinct normalized Hanzi lines >=6 compared, 0 exact full-line collisions (not comprehensive originality/rights proof). Four fictional cards day x full clock = complete 2x2, each given day/clock leaves two possible values of other; two retrieval questions and five fixed role utterances, 8 card rows, 8 modeled cases, 23 line occurrences, 92 token occurrences, 22 vocabulary prerequisites (not all new or already taught). No diagnosis, clinical instruction, actual health data or timing recommendation; intended day/time not confirmed appointment; visit intention not actual arrangements. Scripted comfort is language only. Includes reading/role-play/listening-by-partner/writing-support plan, no accepted audio or clinical-advice assessment. Draft JSON blob 4101b0cf2fe1de785103f975a53886028dffc627d506a34662fcf2b88f28fed5, checker blob 81b829c34693a2a5b1f358f005a8f6be41bd69e9c4339d6b4ecefad2df9501f5. Actual V8 core on exact seven connector pilots, 23 line reconstructions, 22 negative controls, neutral isolation and deterministic report PASS. Initial V8 wrapper failed on import.meta outside module, corrected loader exclusion, reran; no full Node/checkout/browser run claimed. Neutral packet HSK1_CT05_neutral_review.json delivered separately (4064 UTF-8 bytes SHA-256 7afffb71caf09c66a09f1d67ea43501dbebd00f4c13a171e93dcb197686231de; Git blob hash 4542c1e18027056630d07f68d31c36f575199712fd81d8e4d38436e8cd8cbe42 matched independent Python reconstruction, readback PASS). Includes role rules, five fixed utterances, 2 prompts, 4 cards, no variable answers/Pinyin/glosses. No actual CT05 feedback. CI new Node checker + exact neutral packet SHA check pending. R4 text adjudication closed for unchanged text, original pins and field kit retained. Runtime Dev.20.97, MASTER BLUEPRINT, production/main, learner data/schema/FSRS/deps, other review gates and source pins unchanged. No approval/import/score/migrate/merge/deploy; 0 VND additional.

Prior #812–#815 8/8 jobs PASS on their exact R4 SHAs (documented previously). Exact parent 02c6c6da4bd42c95b68bc1582b08e1715b0cf30cd1094423ca09d529332363b0 push/PR run queries returned no runs at observation; do not infer PASS for this SHA. New exact CI pending.

Next: verify exact new CI and receive actual separate AI textual review of CT05 if available, with exposure declaration; preserve raw response privately. Teach lexical prerequisites before role-play; independently verify pronunciation/audio, physical device, accessibility, rights and owner release gates. Continue other curriculum gaps without automatic approval.


## 5. Tiếp nhận phản biện và thực hành CT05

2026-12-08 · REVIEW RECEIVED / NOT IMPORTED / NOT APPROVED / NO SCORE.

Actual user-supplied CT05 report, private pasted copy, 14378 UTF-8 bytes / 315 lines, SHA-256 5e31e107c1bcf6efeb30b69b36e7da0497b9c4e34c570f140c8c24c1abb2e75e. Actual local neutral packet 4064 bytes SHA-256 7afffb71caf09c66a09f1d67ea43501dbebd00f4c13a171e93dcb197686231de verified. Reconstructed exact source JSON from connector values, 15800 bytes, Git SHA-256 4101b0cf2fe1de785103f975a53886028dffc627d506a34662fcf2b88f28fed5 matched; exact model projection matched parsed reviewer response. Actual Python parsed 8/8 row interpretations, 8/8 answer facts, 8/8 bases, 8/8 exact model wordings, 7 utterance/question reviews, 1 design review, raw line pointers. Reviewer notes short context-appropriate answers also acceptable; no exact-match score. Private receipt HSK1_CT05_receipt_received.json 15454 bytes SHA-256 294f4c2d49d2fb669fbcb55267378b6f1e7ee04836af486d813a42cc2701143a, JSON readback PASS; author-side comparison, not expert review or independent verification. Reviewer declares no prior content access, separate session unknown/unverified; raw and receipt kept outside repo and delivered privately in chat only; user storage not verified.

### Quyết định biên tập

| Phát hiện trong phản biện thật | Xử lý |
|---|---|
| 8/8 câu trả lời đúng dữ kiện; cách đáp ngắn có thể chấp nhận | Giữ câu mẫu để tham khảo, không bắt buộc khớp chuỗi |
| S4 多休息 thiên về nhắc nhở thể hiện quan tâm | Giữ nguyên câu và Pinyin. Trong bộ thực hành, nghĩa hiển thị là Nghỉ ngơi nhiều nhé; chú thích vai trò là lời nhắc thể hiện quan tâm trong tình huống giả định, không phải chỉ định điều trị. Không sửa ngược nhãn cũ trong nguồn đã ghim |
| Q2 几点 không bắt buộc nói buổi trong tiếng Trung tự nhiên | Giữ nguyên câu hỏi, nêu rõ buổi + giờ là yêu cầu riêng của nhiệm vụ. Thiếu buổi là thiếu dữ kiện yêu cầu, không tự kết luận sai ngữ pháp |
| Buổi và số giờ phụ thuộc nhau trong bốn thẻ | Giữ 2×2 ngày/thời điểm, không tuyên bố 2×2×2 độc lập; ghi rõ hạn chế. Không mở rộng thêm thẻ chỉ để tăng số lượng |
| Hoàn thành S3/S4 chưa chứng minh nghe đúng Q1/Q2 | Thêm phiếu ghi ngày, buổi và giờ trước khi mở thẻ; phân biệt nghe được/suy ra/chưa rõ; ghi nhận trợ giúp và tiết lộ sớm; đối chiếu sau lượt thử, không sửa ngược |

Quyền nhìn thẻ và thứ tự đã có trong gói trung lập, được cụ thể hóa trong phiếu riêng. Chỉ người tổ chức giữ ZIP; người bạn không nhìn thẻ/mã thẻ/câu mẫu. Gợi ý mở khi cần, mẫu sau khi đã ghi nhận nghe. Phiếu trống không phải bằng chứng thực nghiệm; hoàn thành hội thoại, tự luyện hoặc đối chiếu đúng không tự chứng minh khả năng nghe độc lập. Chưa thử phát âm, thiết bị, quyền hoặc người học. Không dùng dữ kiện giả lập như lịch hẹn hoặc tư vấn y tế.

### Bộ thực hành ngoại tuyến

Tái tạo từ checkout tin cậy, Python chuẩn, không gọi mạng hoặc ghi dữ liệu người học; giữ pin nguồn. ZIP lưu ngoài repository.

```sh
python3 -I -B -S scripts/export-hsk1-ct05-field-kit.py --self-test
python3 -I -B -S scripts/export-hsk1-ct05-field-kit.py --zip > /tmp/PVT-HSK1-CT05-practice-field-kit.zip
```

Tệp ZIP đã giao trong chat gồm 16 phiếu thực hành, hướng dẫn người tổ chức, phiếu ghi nhận trống, SHA256SUMS.txt. Không gửi toàn bộ ZIP cho người đang thực hiện vai hỏi. Không gửi receipt hoặc báo cáo gốc lên GitHub. Chưa cần phản biện lại nguyên văn CT05 vì không đổi chữ Hán hay thẻ; nếu sửa nội dung tiếng Trung hoặc mở rộng mục tiêu, rà soát lại phần thay đổi. Phiếu bổ sung chưa được reviewer độc lập xem hoặc người học thử.

CT05 text review adjudication: retain exact four cards, five fixed utterances, two questions, eight variable model answers and all source bytes; no new Chinese content or vocabulary. S4 多休息 is a caring reminder rather than pure consolation: editorial display gloss omits old parenthetical label; source unchanged, retain original wording/Pinyin, no medical advice. Q2 几点 naturally asks time, explicit period+hour is task requirement; keep question and reinforce instructions, do not declare bare hour linguistically wrong. Full 2 day x 2 complete time factorial remains; period/hour themselves linked (上午 with 九, 下午 with 三), not independent; no expansion solely for count. Listening: friend writes date, period and hour before revealing card/models; classify heard/inferred/unclear and note premature disclosure, prompts or visibility; comparison separately after recording, no score or evidence claim from completion alone. New read-only Python field kit exporter scripts/export-hsk1-ct05-field-kit.py exact Git blob 66a51f3a217f73108c69715203837b608d9c0da3a8204e4ad85f16ec8f496c54 matches locally executed bytes; source pin checked. Actual local Python isolated CLI self-test and --zip: 16/16 role/card/model projections, 8/8 invalid data controls rejected, 19/19 ZIP entries CRC/readback, 18/18 manifest SHA-256, deterministic ZIP. PVT-HSK1-CT05-practice-field-kit.zip 21986 bytes SHA-256 a672635ea04389574cb4ff8a047c2a4e9193571b87742ea55dbb006571c806dd delivered via chat. 2 role sheets,4 cards,6 hint sheets,4 complete models, organizer guide, blank listening record, checksum file. No actual learner observations, audio, pronunciation, physical/IME/native accessibility or rights checks. CI adds isolated exporter self-test and ZIP exact-byte check, new CI pending. Preserve original CT05 source/checker/neutral packet and prior R4 review/kit pins. Runtime Dev.20.97, MASTER BLUEPRINT, FSRS, schema, learner data, deps, main/production unchanged. No import, approval, score, migrate, merge or deploy; 0 VND additional.

Exact #816/#817 on 02c6c6da4bd42c95b68bc1582b08e1715b0cf30cd1094423ca09d529332363b0 [#816](https://github.com/phavathag/phanvanthang/actions/runs/47903690631)/[#817](https://github.com/phavathag/phanvanthang/actions/runs/47903787200) 4/4 jobs completed/success, accessibility/learning/PWA update and artifact readback PASS. Exact parent 4b722ca1fb0feeb265a8c68d439271131f787e36a7210d61bbd96d7a8298eb67 [#818](https://github.com/phavathag/phanvanthang/actions/runs/47904454042)/[#819](https://github.com/phavathag/phanvanthang/actions/runs/47904474599): tests 146925373385/146925440593 completed/success including CT05 checker and exact neutral packet SHA; browsers 146925373963/146925440018 in_progress at observation, both accessibility and learning success, PWA update and sealed artifact readback pending; 2/4 whole jobs PASS. New exact CI pending; no cross-SHA PASS.

Next: verify exact CI, retain private reports; CT05 unchanged-text review cycle closed, continue other unresolved curriculum gaps rather than repeating same review. Actual two-role/learner/audio/device/rights evidence and owner release gates still required; do not auto-approve.
