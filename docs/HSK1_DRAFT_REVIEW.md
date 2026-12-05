# HSK1 — phản biện tổng hợp và hồ sơ nghiệm thu dự thảo
2026-12-05 · AI text/alt review · EDITORIAL QA ONLY · NOT IMPORTED / NOT APPROVED.

## 1. Baseline exact SHA
DEV `752c78810de53a7a92cae596008199c88e2e7672c0431143a7e36adf8b98b928`, PR #2 draft, base feature/alpha-offline-qa. [Push #302](https://github.com/phavathag/phanvanthang/actions/runs/47373533048) / [PR #303](https://github.com/phavathag/phanvanthang/actions/runs/47373545045): exact head_sha, completed/success, 4/4 jobs (test 145182490220/145182537642; browser 145182490452/145182537945). L4 Node test and CLI steps success cả hai test jobs. Không suy runtime browser CI là nghiệm thu đề HSK1, không gán baseline CI cho commit mới.

## 2. Ranh giới và phản biện toàn bộ đề
Đọc trực tiếp 7 JSON tại exact baseline, không chỉ tóm tắt; 40 câu +7 demo, 47 ID, 8 phần. Đối chiếu câu hỏi/kịch bản, các phương án (chữ/Pinyin hoặc altVi), khóa và feedback. Đây là AI review ngữ cảnh, không phải thẩm định chuyên gia hoặc một reviewer độc lập. Không render lại 30 SVG, không chạy lại lexical source projection trong lượt này; kết quả render/hash và 127/127 lexical fields (483 token occurrences, 120 IDs union) là chứng cứ từ các milestone đã ghim. CI #302/#303 xác nhận loader/checker mặc định với pinned assets, không chứng minh private --reference đã chạy.

Bảng rà soát dưới đây mô tả lựa chọn phù hợp nhất trong bank hiện có, không tuyên bố mọi phương án nhiễu đều sai ngoài ngữ cảnh. Các câu minh họa không tính điểm; chữ cái đáp án gốc vẫn nằm trong JSON đã ghim.

| Mục | Lý do chọn nội dung phù hợp nhất / lưu ý |
|---|---|
| L1 demo | Hai cốc; phân biệt số lượng. |
| 1 | Máy tính có bàn phím, không phải TV hoặc điện thoại; cần test nhận diện sơ đồ. |
| 2 | Bốn quả trứng; số lượng, không suy được loài từ hình. |
| 3 | 6:30; hai kim, phân biệt 6:00 và 7:30. |
| 4 | Cốc dưới bàn; phương án cạnh bàn có kích thước nhỏ hơn, cần xử lý hình ở revision sau. |
| 5 | Bánh mì, khác cơm và bánh chẻo; chưa đo khả năng nhận diện. |
| L2 demo | Thứ Sáu, đúng loại thông tin hỏi thứ. |
| 6 | Đi bằng xe, đáp cách đi đến bệnh viện. |
| 7 | Không quen; hỏi xác nhận, chỉ một lời đáp trực tiếp trong bank. |
| 8 | Hai quyển; lượng từ 本, không phải giá/nơi mua. |
| 9 | Tám giờ tối; hỏi thời điểm về nhà. |
| 10 | Của chị gái; 谁的 hỏi sở hữu. |
| L3 demo | Bát cơm, món muốn ăn. |
| 11 | Điện thoại; hình không xác nhận chủ sở hữu. |
| 12 | Hai con chó, lượng từ 只. |
| 13 | Sách mở biểu tượng 看书; chưa chắc hoạt động đã diễn ra. |
| 14 | Máy bay, phương tiện; không suy đích đến. |
| 15 | Mây mưa; không suy mức độ/thời lượng. |
| L4 demo | Bác sĩ, nghề chị gái; giáo viên là nghề anh trai. |
| 16 | 8 giờ đi học, 7 giờ thức dậy. |
| 17 | Trà là đồ uống mẹ thích; sữa của bố, nước không nêu. |
| 18 | 30 tệ cho 这件; 50 tệ là 那件; phân biệt đối tượng chỉ định. |
| 19 | Xem phim Chủ nhật; hiệu sách vào thứ Bảy. |
| 20 | Hai quả táo của em gái, ba quả của người nói. |
| R1 demo | Hai quyển sách trên bàn; không phải ba. |
| 21 | Mèo dưới ghế, phân biệt mèo trên ghế. |
| 22 | Ba sách trên bàn, không phải hai. |
| 23 | Bốn quả táo, dựa vào số lượng. |
| 24 | Mèo trên ghế. |
| 25 | 9:30, kim phút số 6 và kim giờ giữa 9–10. |
| R2 demo | 是我的。 trả lời sở hữu điện thoại. |
| 26 | 不是，是学生。 phủ định giáo viên và nêu vai trò học sinh. |
| 27 | 5 giờ chiều là giờ tan làm. |
| 28 | 20 tệ, giá quyển sách. |
| 29 | Bệnh viện, nơi mẹ làm việc. |
| 30 | Sủi cảo, món thích ăn. |
| R3 demo | 喝一口水; động từ đi với nước và lượng từ 口. |
| 31 | 贵 trong ngữ cảnh giá 300 tệ; không phải nhận xét nhiệt độ. |
| 32 | 冷, mặc hai món đồ; phương án khác không phù hợp loại ngữ cảnh. |
| 33 | 本, lượng từ đếm sách. |
| 34 | 买一本; lược 书 đã nêu. |
| 35 | 点, đơn vị giờ trong 三点半. |
| 36 | Về nhà buổi chiều, không phải hiệu sách/bệnh viện. |
| 37 | Bố uống sữa hôm nay, phủ định trà. |
| 38 | Đọc sách ở nhà; mưa là bối cảnh. |
| 39 | Hai con mèo; không có chó không thay số mèo. |
| 40 | Nghỉ buổi chiều, không phải sáng/trưa. |

Không phát hiện khóa sai rõ ràng trong 47 mục khi xét bank hiện tại. Giữ tất cả gate ngôn ngữ/Pinyin/hình/AT pending. Các hạn chế có thể làm đề dễ: L2/R2 phân biệt loại thông tin; L3 nhận diện từ khóa thay vì nghe toàn hội thoại; shared bank R1/R2/R3/L3 có suy loại trừ; R4 chủ yếu truy xuất trực tiếp; L1-4 scale vật thể không đồng đều; L4-17 và R4-37 cùng tập ba đồ uống (không phải câu trùng nguyên văn, khóa khác nhau), cần đánh giá tái sử dụng. L4 distractors có ít nhất một thông tin có trong đoạn nói nhưng thuộc người/giờ/đối tượng khác; chưa có kết quả độ phân hóa/độ khó thật. R3 cloze đúng theo ngữ cảnh và bank, không khẳng định từ duy nhất có thể điền trong mọi ngữ cảnh ngoài bank.

## 3. Hiệu chỉnh thứ tự phương án có kiểm soát
[Review manifest](HSK1_DRAFT_REVIEW_MANIFEST.json), exact Git blob `f93913c4e9c722e0b7a0e7c07a471ee332a2247a1cbf8703933a1f092e01a23d`: ghim 7 draft JSON + source provenance + format snapshot (9 inputs); 8 review rows ghi đủ 47 ID/slot/demo, evidence doc paths và risk codes. Risk code là checklist còn mở, không thay thế approval.

Audit trên các phần có 3 lựa chọn riêng (L1, L2, L4, R4), không gộp với shared banks A–F. L1 gốc C,A,B,C,A và L4 gốc B,C,A,B,C đều có chu kỳ 3 ký tự lặp; L2 và R4 không có mẫu này. Candidate overlay đổi thứ tự 4 items, giữ sourceOptionId và exact option object (kể cả SVG path/pin, Hanzi/Pinyin/referenceIds); ánh xạ đúng display label, không di chuyển hoặc thay SVG, không sửa khóa gốc, không đổi item IDs/slots, không đổi demo. L1-4/5 đảo A↔C, L4-17/19 đảo B↔C. Dãy candidate L1 C,A,B,A,C; L4 B,B,A,C,C. Không coi đây là quy tắc phân bố của đề thi chính thức hoặc chứng minh chống đoán.

| Phần | A/B/C trước | A/B/C candidate | Chu kỳ trước → sau |
|---|---|---|---|
| L1 | 2/1/2 | 2/1/2 | Có → không |
| L2 | 2/2/1 | 2/2/1 | Không → không |
| L4 | 1/2/2 | 1/2/2 | Có → không |
| R4 | 1/2/2 | 1/2/2 | Không → không |

Tổng 20 scored items có lựa chọn riêng: A6/B7/C7 không đổi. Candidate không tự áp dụng vào source/runtimes: chọn overlay vì chuỗi loader của L1–L4 ghim theo blob; sửa trực tiếp L1 sẽ kéo theo nhiều thay pin và review. `reorderChoices` tạo deep-copy option + sourceOptionId + displayId và correctDisplayId chỉ phục vụ kiểm định biên tập, tuyệt đối không đưa toàn object này vào player. Sau khi có review/approval phù hợp mới cân nhắc revision chính thức và re-pin có regression; không shuffle tự động trong kỳ thi, không tuyên bố 4 câu đã phát hành hoặc đã thay trong đề gốc.

## 4. Kế hoạch âm thanh offline
Đọc exact `architecture-preview/src/local-speech.tsx` blob `d92b6d4d0dce72e3600628df2fa9b304d3031ca840bcfca393558c1dc2408de3`: component hiện chỉ đọc từ trong catalog trên click; lọc `localService===true` và tag Quan thoại rõ, từ chối remote/default/generic zh; xử lý cancel, onend/onerror, pagehide. Không sửa component, không coi giọng do trình duyệt báo local là chứng minh offline hoặc phát âm đúng.

Checker mới `buildAudioReviewQueue` tạo danh sách biên tập trong bộ nhớ từ exact drafts: 24 item IDs (20 scored +4 demo), 36 lượt đọc, L1 6 prompt, L2 6 prompt, L3 12 lượt speaker1/speaker2, L4 12 lượt narration/question. Chỉ ID/demo flag và role/zh; không lựa chọn, Pinyin, đáp án, feedback hay source IDs; không gọi speechSynthesis, ghi file, truyền mạng, hoặc xuất nội dung qua CLI. Role không phải voiceURI; chưa gán giọng giới tính, nhịp nghỉ, playbackCount hay timing.

Ma trận kiểm định cần chạy trên thiết bị thật sau khi có nguồn/approval thích hợp:
| Điều kiện | Cách kiểm và điều kiện đạt | Hiện tại |
|---|---|---|
| Nguồn và quyền | Xác minh full sample/rights; nếu TTS runtime, chỉ giọng thiết bị đã được phép dùng; không ghi/phân phối audio của engine khi chưa rõ quyền. | BLOCKED/pending |
| Chọn voice | Chỉ Mandarin tag allowlist và localService true; không voice phù hợp/voice list rỗng thì khóa nghe, không fallback. | Component từ vựng có guard; chưa kiểm player |
| Offline thật | iOS Safari, Android Chrome, desktop: cài voice hợp lệ trước, mở offline/airplane mode, kiểm phát nghe và không cần mạng; thiếu voice là unsupported, không ghi PASS. | NOT RUN |
| Ngữ âm | Người kiểm nghe từng 36 lượt, đối chiếu script và sandhi/neutral tones, số/giờ/tên từ, ghi item ID và vấn đề; không lấy Pinyin match làm chứng cứ audio. | NOT RUN |
| Trình tự | Demo tách điểm; L3 đúng speaker order; L4 narration trước question; kiểm error/cancel/pagehide/interruption, không phát chồng/skip. | Queue structure checked; playback NOT RUN |
| Timing/score | Đối chiếu đề mẫu đầy đủ trước quy định số lần nghe, thời gian, quy đổi điểm; không suy từ minh họa. | BLOCKED |
| AT/physical | Test screen reader, bàn phím, zoom và audio controls; không coi alt tương đương đề chính thức. | NOT RUN |

Ưu tiên thử local TTS có sẵn, không API trả phí/backend, không upload giọng/dữ liệu học. Chưa tạo file audio; 0 accepted listening items, no score conversion. Nếu không có giọng offline đủ tốt, giữ listening blocked; không tự dùng cloud fallback.

## 5. Kiểm định thực chạy
[scripts/check-hsk1-draft-review.mjs](../scripts/check-hsk1-draft-review.mjs), blob `1b0cb8c780e2f98bec2cdd59667e8b092c6d56fdc52b0d9cec23fa4ca2c249ed`: exact manifest/source pins, gọi loadL4/validateL4/validateCoverage, kiểm source boundary, 8 review rows, 47 IDs, slot/record, pending gates, fixed candidate permutations/bijection/mapping, per-part distribution và cycle, queue order/shape/audio null. CLI chỉ aggregate, không transcripts/keys riêng/item IDs. Source byte pins chỉ xác minh trong loader khi Node chạy; không tự xác minh official raw ZIP qua pins.

17/17 core JS cases thực chạy trên exact fetched manifest/drafts/provenance, actual GitHub metadata pins và mutations: coverage/immutability, deep-copy semantic mapping, identity mapping, invalid permutations, slot/ID mismatch, distribution/cycle, review row/IDs, source pin drift, approval injection, archive recheck, audio readiness, queue order/shape, aggregate privacy. [Node tests](../tests/hsk1-draft-review-test.mjs) blob `5aa9d7e12b48487c46c0220cddced83e0bfe1c216f58e0995bdf333892235f04`: 18 Node tests (17 core +1 pinned loader), CLI thêm vào workflow. Container.exec ClientError; Node runner/filesystem hash loader/CLI bản mới chưa chạy cục bộ, CI mới pending. Không báo PASS trước khi có exact SHA CI.

```sh
node --test tests/hsk1-draft-review-test.mjs
node scripts/check-hsk1-draft-review.mjs
```

## 6. Gate / tiến độ
40/40 draft slots, 7 demos, 47 IDs; không đổi 7 JSON/30 SVG cũ, runtime/candidate/catalog/schema/learner data/Blueprint/deps/main/production. Full sample ZIP: hồ sơ pin expected 395322335 bytes; last observed 2026-12-04 mounted 213532672 bytes/invalid ZIP; không đo lại lượt này, không kết luận file gốc hỏng. Cần bản đầy đủ private verify raw bytes/hash theo provenance, không upload raw source. 10 review manifest gates và tất cả draft gates pending; rights, full sample, semantic/visual/Pinyin, AT, audio, timing, physical/device, owner/PR1 native pending; migration BLOCKED; ledger A/B/C/21 mismatch/5 blockers+176 flags giữ riêng. 0đ. Không merge/deploy/import.
Tiếp theo exact CI review manifest (18 tests + CLI), sửa nếu đỏ; nếu xanh phản biện candidate 4 permutations và risk codes, tiếp tục QA-only fixture/voice guard/queue cancellation tests, giữ runtime unmodified; thu thập evidence thật trước bất kỳ import hoặc scoring. Cần owner cung cấp ZIP đầy đủ private và thiết bị/voice để mở các gate tương ứng. 

### Candidate và mô phỏng sau CI
#304/#305 exact SHA completed/success, 4/4 jobs; [speech review fixture](HSK1_SPEECH_REVIEW_FIXTURE.md) xác minh 24 permutations và mô phỏng 36 lượt đọc. Giữ candidate overlay và source pins; chưa tạo audio, chưa nghiệm thu, không import.
