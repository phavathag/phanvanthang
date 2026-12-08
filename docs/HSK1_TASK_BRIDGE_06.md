# CT08 — Đọc tin nhắn và hồi đáp lời yêu cầu

2026-12-08 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Nguồn và phạm vi

Đã đọc text và ảnh PDF6 (trang in 3) của **新版HSK考试大纲1219.pdf**, mục VI 日常言语交往, đặc biệt gạch 4 đọc lời lịch sự và ý nguyện trong tin nhắn, mạng xã hội, email; liên quan gạch 2 hỏi/yêu cầu và gạch 3 nhu cầu. [Bản đồ 59 mục](HSK1_COMMUNICATIVE_COVERAGE.md) ghi T06.4 chưa có bằng chứng trong corpus đã kiểm. CT08 bổ sung thiết kế trực tiếp từng phần cho tin nhắn ngắn, không bao phủ mọi email/mạng xã hội/cảm xúc hoặc năng lực giao tiếp tổng quát. Giữ bản đồ ghim làm mốc, không tự chuyển trạng thái G thành đạt.

Đọc lại Foundation F01/F02, CT02, GP01/GP05, guided G08/G09 và các CT05–07, R2/R4: đã có mẫu chào/cảm ơn/xin lỗi, sở hữu, lượng từ sách, ý định và gọi điện. CT08 dùng lại từ và mẫu thông dụng với thao tác mới: đọc yêu cầu của người khác, đối chiếu điều kiện riêng rồi hồi đáp. Không tạo MCQ trùng hoặc coi câu lịch sự đã biết là từ mới.

## 2. Từ và cấu trúc

[JSON](HSK1_TASK_BRIDGE_06.json) ghi đủ 16 mục từ tiên quyết, số mục/trang PDF/cách đọc và dòng CC-CEDICT. Không yêu cầu học 16 từ mới trong một phiên; ôn hoặc dạy trước theo lộ trình 5–10 mục/buổi.

| Từ/cụm | Pinyin mục từ | Nghĩa theo bài |
|---|---|---|
| 能 | néng | có thể, có điều kiện thực hiện |
| 给 | gěi | đưa/cho |
| 本 | běn | lượng từ cho sách |
| 个 | gè | lượng từ (cho cốc trong bài) |
| 杯子 | bēizi | cốc, ly |
| 可以 | kěyǐ | được, có thể |
| 有 / 没有 | yǒu / méiyǒu | có / không có |
| 你好 / 谢谢 / 对不起 | nǐ hǎo / xièxie / duìbuqǐ | chào / cảm ơn / xin lỗi |

[汉典 给](https://zdic.net/hans/%E7%BB%99), [可以](https://zdic.net/hans/%E5%8F%AF%E4%BB%A5), [能够](https://zdic.net/hans/%E8%83%BD%E5%A4%9F) bổ trợ phân biệt nghĩa chuyển vật, khả năng/điều kiện và đồng ý trong ngữ cảnh. Không đồng nhất tất cả nghĩa của 能/可以. Đề cương PDF386–387: 能/可以, 是非问句, 双宾语句, lượng từ, phủ định 没有. 给 số 61: động từ cấp 1; chức năng giới từ cấp phụ 2, không dạy chức năng đó ở đây. 帮 số 305 thuộc cấp 2, không đưa làm từ bắt buộc. [CC-CEDICT/MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict), CC BY-SA 4.0; giải nghĩa Việt tự soạn, chưa duyệt quyền toàn bộ.

Mẫu **你 + 能 + 给 + 我 + số lượng + đồ vật + 吗？** là lời yêu cầu lịch sự qua câu hỏi về khả năng/điều kiện. 给 không tự xác định cho mượn, tặng hoặc quyền sở hữu; bối cảnh chỉ đưa để dùng trong hoạt động. 可以 trong lượt đáp biểu thị chấp nhận, không nói vật đã được đưa. Dữ liệu Pinyin giữ thanh mục từ yī/gè theo đề cương để kiểm token, khi nói thường có yì běn, yí ge; chưa nghiệm thu giọng hoặc chính tả toàn câu.

## 3. Hai tin nhắn giả định

| Mã | Tin nhắn |
|---|---|
| M1 | 你好！你能给我一本书吗？谢谢！ |
| M2 | 你好！你能给我一个杯子吗？谢谢！ |

M1: Nǐ hǎo! Nǐ néng gěi wǒ yī běn shū ma? Xièxie! — Xin chào! Bạn có thể đưa cho tôi một quyển sách không? Cảm ơn!

M2: Nǐ hǎo! Nǐ néng gěi wǒ yī gè bēizi ma? Xièxie! — Xin chào! Bạn có thể đưa cho tôi một cái cốc không? Cảm ơn!

Cùng lời chào/cảm ơn, cùng số lượng một: chỉ luyện nhận diện chức năng trong ngữ cảnh, không đo phân biệt lời lịch sự hoặc số lượng độc lập.

## 4. Thẻ người nhận và hồi đáp

| Thẻ | Sách | Cốc |
|---|---|---|
| A | 有书。 | 有杯子。 |
| B | 有书。 | 没有杯子。 |
| C | 没有书。 | 有杯子。 |
| D | 没有书。 | 没有杯子。 |

Có/không trên thẻ là tình trạng vật sẵn để đưa trong lượt giả lập; có thì đồng ý, không thì báo không có. Đây là quy ước cho bài luyện chứ không nói ngoài đời ai có đồ đều phải đưa, không loại bỏ quyền từ chối.

| Tin | A | B | C | D |
|---|---|---|---|---|
| M1 | Đồng ý | Đồng ý | Báo không có sách | Báo không có sách |
| M2 | Đồng ý | Báo không có cốc | Đồng ý | Báo không có cốc |

Mẫu tham khảo sau lượt thử: 可以。 hoặc 对不起！我没有书。 / 对不起！我没有杯子。 Một lượt hồi đáp có thể gồm một hoặc nhiều câu, không bắt buộc trùng văn bản, chỉ đối chiếu nghĩa và tình huống. Cả hai tin đều có hai trường hợp đồng ý và hai từ chối; không biết trạng thái của vật còn lại từ kết quả một yêu cầu. Không biến 8 trường hợp thành 8 câu thi.

## 5. Tổ chức luyện tập

1. Người tổ chức chọn kín một tin và một thẻ độc lập, tránh thứ tự cố định. Người gửi chỉ xem tin của mình, người nhận xem tin được gửi và thẻ riêng; không xem bảng tổng hợp hay đáp án.
2. Người nhận đọc tin chữ Hán trước, ghi lời chào/cảm ơn, hành động, vật/lượng, ai đưa cho ai; phân biệt yêu cầu với việc đã xảy ra. Ghi riêng đọc được/suy ra/chưa rõ và gợi ý đã dùng.
3. Đọc thẻ và viết/gõ/nói hồi đáp theo điều kiện; người gửi ghi hiểu đồng ý/từ chối trước đối chiếu. Giữ ghi nhận ban đầu, không chấm điểm, không dùng dữ liệu cá nhân.
4. Mở thẻ/mẫu và đối chiếu nghĩa, đổi vai hoặc tin. Có thể diễn lại bằng lời trong lượt riêng; ghi rõ đã đọc/biết nội dung, không coi là nghe độc lập. Tự luyện không phải quan sát hai vai thật. Viết/gõ là hỗ trợ học, không suy HSK1 có phần viết thi.

## 6. Kiểm thử và phản biện

```sh
node scripts/check-hsk1-task-bridge-06.mjs --self-test
node scripts/check-hsk1-task-bridge-06.mjs --report
node scripts/check-hsk1-task-bridge-06.mjs --packet
```

Chỉ gửi riêng HSK1_CT08_neutral_review.json sang cuộc trò chuyện AI mới ngoài Project; không gửi bản này, kho mã, mẫu hay bảng kết quả. Gói yêu cầu 2 diễn giải tin, 8 diễn giải hàng, 8 hồi đáp/căn cứ, 2 nhận xét tin và 1 nhận xét thiết kế. Khai báo exposure; chưa có phản hồi thực nhận. Chưa tạo bộ phiếu tách vai. Không coi kiểm cấu trúc là xác minh ngôn ngữ/ngữ dụng.

CT08 DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Actual Project syllabus hash d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad verified, extracted and visually inspected physical PDF6 (printed 3), VI 日常言语交往 bullet 4 reading politeness and intentions in social/text/email, related bullet 2 requests and 3 needs. Checked 16 HSK1 words/serials/Pinyin from PDF80–86 text, visually checked ambiguous rows PDF83/86; 帮 is level 2 item 305 in PDF87 and not used as required word. Actual CC-CEDICT hash 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c, Python 16/16 exact simplified headword/reading/line locators. Checked grammar PDF386–387 能/可以, yes/no question, double-object verb 给, 本/个 and negation 没有. 给61 is level 1 verb with secondary preposition at level 2; use transfer verb gěi only, not infer gifting/loan from sentence. Consulted 汉典 给 and 可以, related 能够 for capability/condition distinction; not a full Chinese-Chinese review of all 16. Lexical-token Pinyin yī/gè, note yì běn and yí ge common contextual reading, no pronunciation QA. Two short original messages M1/M2 request one book or one cup; 4 private recipient cards independently cover yes/no availability of each object, 8 message/card cases, 4 accept/4 decline, both outcomes for each message. Task convention available => accepts, unavailable => states lack; not grammar rule, actual obligation or real transfer; not measuring spontaneous decisions. Reading requires object, quantity, direction of transfer and request vs completed act, greeting and thanks are fixed (not independent discrimination), quantities fixed at one. Sender sees own message only, recipient sees received message/own card, records reading before comparison, no scoring or exact-match. Later spoken reenactment not independent listening. Checked exact 9 related source pins incl previous coverage, Foundation, entry CT02, guided grammar, GP01/GP05, CT05–07, R2/R4; conventional courtesy and possession wording deliberately reused; no full-corpus originality/rights assertion. Target T06.4 partial draft plus T06.2–3, preserve prior 41P/14S/4G audit as historical bounded snapshot; no automatic relabel/import. V8 core actual draft: 26/26 line reconstructions, 56 tokens, 8/8 cases, 20 negative controls, deterministic neutral isolation PASS. Draft blob 548dd7b8e364ab84e5e2d721e5db77b12b9759fdcc1d0f714ca3320f75e9d569, checker blob bd6980c13b433c0e073f49c51085bd14c3462198c57c95861db23242574d5ee3. HSK1_CT08_neutral_review.json 3802 bytes SHA-256 2a9627c045aca606615f076eb5e252ea6838351ca4fc3fdb4a646a795427a006, independently reconstructed locally Python and Git blob 656480a887d3d0213cbd6e6f490b80747cd73a1318d86d90797bae55e8e898a5 matched, JSON readback PASS. Packet includes messages and cards, no outcomes/models/Pinyin/Vi gloss or author source. Context explicitly discloses task rules, review checks semantics not mystery answer. Delivered separately, no packet committed. No actual separate CT08 reply, new learner/audio/IME/native accessibility/rights evidence, full local Node/checkout/browser execution. Dev.20.97, MASTER BLUEPRINT, previous CT and audit pins, learner data/schema/FSRS/deps/main/production unchanged; no approval/import/score/migration/merge/deploy; 0 added paid cost.

Exact prior 5e6adb4 #828/#829 4/4 jobs completed/success verified previously. Exact parent b73ad70ab0e743214fdd1dba1fe3c213328bb4eb8b23cee8e7c256d3bc5fb734 [#830](https://github.com/phavathag/phanvanthang/actions/runs/47912826945)/[#831](https://github.com/phavathag/phanvanthang/actions/runs/47912837099): tests 146954615004/146954660459 completed/success including consolidated 59-objective checker, browser 146954615568/146954660998 in progress at observation, both accessibility steps completed/success, learning/PWA/readback pending. 2/4 whole jobs PASS. New exact CI pending.

Next: verify exact CI and actual separate CT08 textual response if provided; assess contextual equivalent replies and politeness, then export role sheets if useful. CT09 weather next; preserve unresolved learner/audio/device/rights and owner gates.


## 7. Tiếp nhận phản biện và bộ thực hành CT08

2026-12-08 · REVIEW RECEIVED / NOT IMPORTED / NOT APPROVED / NO SCORE.

Actual user-supplied CT08 report, private UTF-8 pasted file 19353 bytes/433 lines SHA-256 15c0bfb39a4d8815ed3c961afd96dcf69ecf4885f98e65d6c7a041f882b1cc14. Reviewer declares no prior author answer or CT08 review access in available context, no outside sources; separate session and independence not authenticated. Original packet 3802 bytes SHA-256 2a9627c045aca606615f076eb5e252ea6838351ca4fc3fdb4a646a795427a006 and Git blob 656480a887d3d0213cbd6e6f490b80747cd73a1318d86d90797bae55e8e898a5 verified. Local Python reconstructed exact original source JSON 14776 bytes from connector values and packet; Git SHA-256 548dd7b8e364ab84e5e2d721e5db77b12b9759fdcc1d0f714ca3320f75e9d569 matched, message/card projections equal packet. Parsed 2 message interpretations, 8 row interpretations and 8 replies/bases from actual report; author-side contextual comparison 2/2, 8/8, 8/8 compatible; zero exact full reply strings, four same-word replies after punctuation normalization, four expanded acceptances. Two message reviews and one design review retained. Private receipt HSK1_CT08_receipt_received.json 21386 bytes SHA-256 25c97954a834b1665d44f6e08eb1cfe0eb44c95fe5259f6bfb68574dcd9d2b1b, JSON readback PASS. Not exact-match scoring, expert review, verified independence or approval. Raw and receipt remain outside repo; user storage unverified.

| Nhận xét thực nhận | Xử lý |
|---|---|
| Tám hồi đáp phù hợp, không trùng nguyên văn | Giữ mẫu gốc, chấp nhận nghĩa tương đương. Ví dụ 可以，我给你一本书。 diễn đạt thêm dự định đáp ứng; không xác nhận đã chuyển giao. 我 và 你 đổi quy chiếu khi đổi người nói. Lời xin lỗi không phải điều kiện ngữ pháp; không ép dấu câu hoặc mẫu. Không thêm câu mới vào dữ liệu bắt buộc |
| Có vật không đồng nghĩa có nghĩa vụ đưa, không có khác không muốn đưa | Giữ hai nhánh của thẻ. Nhãn hiển thị trong bộ thực hành: đồng ý đáp ứng / báo không có vật. Enum decline trong nguồn giữ nguyên vì đã ghim, không phải mọi kiểu từ chối. Có vật nhưng không muốn đưa không nằm trong thiết kế này. Người tham gia có quyền không tham gia hoặc dừng; ghi riêng, không coi sai |
| Có thể dựa vào từ khóa, vị trí lời lịch sự, số lượng cố định | Ghi riêng tám trường đọc (mở đầu, lời cuối, hành động, vật, lượng, người đưa, người nhận, yêu cầu hay hoàn thành) và nguồn đọc/suy ra/chưa rõ trước mở thẻ; ghi trợ giúp và tiếp xúc trước. Hồi đáp phù hợp không chứng minh hiểu toàn câu; không đo độc lập lượng hoặc chức năng lịch sự |
| Gửi tin mẫu và diễn lại không chứng minh viết/nghe độc lập | Người gửi ghi nghĩa hồi đáp trước xem thẻ/mẫu. Tách phiếu diễn lại: tái hiện đã đọc và hiểu nghe sau khi đọc; chưa đo nghe chưa tiếp xúc. Không xác nhận phát âm hoặc tự tạo lời yêu cầu |
| Tám tổ hợp đủ về lý thuyết, không bảo đảm tần suất thực tế | Phiếu người tổ chức riêng gồm dự kiến, đã thử, hoàn thành, dừng/không tham gia, tiếp xúc/trợ giúp; bổ sung kín tổ hợp chưa thử nếu phù hợp. Không ép đủ lượt, không tính điểm hoặc coi số lượt là hiệu quả |

### Bộ thực hành ngoại tuyến

Chỉ người tổ chức giữ ZIP. Giao một tin cho người gửi, một thẻ riêng cho người nhận nhưng chỉ mở sau ghi đọc tin; không phát bảng tổ hợp, mẫu hoặc phiếu theo dõi cho hai vai. Gợi ý đúng phần khi cần, mẫu chỉ mở sau ghi nhận đọc và hiểu hồi đáp. Giữ nguyên ghi nhận trước đối chiếu; ghi khác biệt riêng. Phiếu trống, không có quan sát thực tế, không thu tên hoặc dữ liệu cá nhân. Các quy trình bổ sung do bên soạn lựa chọn từ phản biện, chưa được reviewer kiểm lại hoặc thử với người học. Không yêu cầu lặp phản biện nguyên văn giữ nguyên.

Tái tạo từ checkout tin cậy:

```sh
python3 -I -B -S scripts/export-hsk1-ct08-field-kit.py --self-test
python3 -I -B -S scripts/export-hsk1-ct08-field-kit.py --zip > /tmp/PVT-HSK1-CT08-practice-field-kit.zip
```

Preserve CT08 original source/checker/packet, two messages/four cards/eight models and all existing source bytes; no new required Chinese lines or vocabulary. Accept contextual short/expanded replies; pronouns 我/你 switch referents with role, apology optional, punctuation not scoring. Source outcome enum decline preserved as pinned historical data; user-facing field kit says đồng ý đáp ứng / báo không có vật, distinguish material absence, personal refusal and withdrawal. Availability is task convention, not real obligation; right to stop without language error, no actual transfer. Recipient records opening/closing, request action, object, quantity, giver/recipient, request vs completion before opening private card; each read/inferred/unclear, prior exposure/early card/help, preserve pre-reveal record. Sender records meaning of response before reveal; provided message not autonomous writing evidence. Separate spoken reenactment, heard-after-reading, unexposed listening not measured. Organizer-only blank eight-pair log distinguishes planned/attempted/completed/stopped and prior exposure/help, supplement missing pairs privately if wanted; not guaranteed equal sampling or empirical evidence. Fixed quantity/courtesy and keyword recognition limits remain. New read-only exporter scripts/export-hsk1-ct08-field-kit.py exact Git blob 248d2e237c9577dce2c2ae12d7dcc1608c9c302e9b756ef3c94c9a2e076209b9 matches actual local bytes; isolated Python CLI self-test/--zip on exact source: 22/22 role/message/card/model projections (2 role isolation checks, 20 text/hint projections), 11 invalid mutations rejected, 28 ZIP entries CRC/readback, 27 SHA-256 checksums, identical repeat ZIP. PVT-HSK1-CT08-practice-field-kit.zip 30655 bytes SHA-256 9ad269b36dccc10ea39b363094f2e610ed0db1ac29301fb78f40eee004d421ac delivered via chat. 2 role sheets,2 messages,4 cards,6 hints,8 cases, organizer guide,4 blank records, manifest. CI adds isolated exporter self-test and exact ZIP hash check. No learner trials, independent protocol review, audio/pronunciation/device/IME/native accessibility/rights acceptance. CT08 unchanged-text review cycle closed, still draft. Preserve 59-objective historical audit 41P/14S/4G, prior CT pins, Dev.20.97, MASTER BLUEPRINT, FSRS/deps/schema/data/main/production. No import/approval/score/migration/merge/deploy or added paid service.

Exact prior b73ad70ab0e743214fdd1dba1fe3c213328bb4eb8b23cee8e7c256d3bc5fb734 [#830](https://github.com/phavathag/phanvanthang/actions/runs/47912826945)/[#831](https://github.com/phavathag/phanvanthang/actions/runs/47912837099) 4/4 jobs completed/success including consolidated audit. Exact parent 3ea888431fba9ece6003718d3248e4af770e277af26647d6a68f00dd7d164cdb [#832](https://github.com/phavathag/phanvanthang/actions/runs/47914101305)/[#833](https://github.com/phavathag/phanvanthang/actions/runs/47914116500) 4/4 jobs completed/success: test 146959154499/146959209830 incl CT08 checker and packet hash; browser 146959155146/146959210564 incl accessibility, learning, PWA and sealed artifact readback. New exact CI pending.

Next: verify exact new CI, retain private reports. Proceed CT09 IV weather, reopening source and existing GP02/pilot materials; no redundant review of unchanged CT08. Future coverage delta may add CT08 partial design, do not silently rewrite pinned baseline. Actual audio/learner/device/rights and owner gates remain unresolved.
