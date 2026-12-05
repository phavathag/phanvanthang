# HSK1 — kiểm định bản hiệu chỉnh và mô phỏng phát giọng cục bộ
2026-12-05 · QA-only simulation · NOT IMPORTED / NOT APPROVED.

## Baseline đã xác minh
DEV HEAD `0e44a4a8e41749f6c7044c96dccdbe2dfad695eaad0722f978001f389e14cc74` khớp PR #2 draft, base feature/alpha-offline-qa. [Push #304](https://github.com/phavathag/phanvanthang/actions/runs/47410994474) / [PR #305](https://github.com/phavathag/phanvanthang/actions/runs/47411001380): exact commit workflow runs completed/success, 4/4 jobs (test 145314141355/145314165019; browser 145314142161/145314165516); Node draft-review tests và CLI thành công cả hai test jobs. Không gán baseline CI cho commit mới. Không coi browser jobs cũ là nghiệm thu player HSK1.

## Phản biện revision candidate
Đọc lại [manifest](HSK1_DRAFT_REVIEW_MANIFEST.json) exact blob `f93913c4e9c722e0b7a0e7c07a471ee332a2247a1cbf8703933a1f092e01a23d` và 7 JSON nguồn, GitHub metadata pins 7/7 match. Rà bốn phép hoán vị và khóa đích, đối chiếu nội dung option gốc:
| Slot | Khóa gốc → nhãn candidate | Nội dung đúng giữ nguyên |
|---|---|---|
| 4 | C → A | Cốc dưới mặt bàn, giữa hai chân bàn |
| 5 | A → C | Bánh mì |
| 17 | C → B | 茶, mẹ thích uống trà |
| 19 | B → C | 看电影, xem phim Chủ nhật |
Actual JS kiểm đủ 6 hoán vị ×4 items =24 phép ánh xạ, correct source option ID và object deep equality, không đổi ID/slot/asset/pin/key gốc. Literal cycles L1/L4 2→0 trong overlay, phân bố tổng A6/B7/C7 của 20 scored MCQ giữ nguyên (chứng cứ checker trước #304/#305). Candidate vẫn chưa áp dụng source hoặc runtime. Không chuẩn hóa ngẫu nhiên hóa đề thi; không coi phân bố cân bằng là chứng minh độ khó/khả năng chống đoán.

Risk review: L1 scale và recognition chưa sửa; L2/R2 distractors theo loại thông tin; L3 keyword/shared bank; R1/R3 shared-bank elimination và R3 context cloze; L4/R4 tập lựa chọn đồ uống overlap, R4 direct retrieval; audio/AT chưa nghiệm thu. Giữ risk codes và mọi gates pending. Không render lại 30 SVG hay chạy lại lexical private --reference, không phải phản biện chuyên gia độc lập.

## Fixture mới
[tests/fixtures/hsk1-speech-review-fixture.mjs](../tests/fixtures/hsk1-speech-review-fixture.mjs), blob `62469a41f1bff33750269290eb0f50004f2514fb82b8d7413732b9d65f51d53f`. Module riêng cho QA, injected fake port (getVoices/createUtterance/speak/cancel), không import runtime, không gọi speechSynthesis thật, browser globals, mạng, storage, microphone, timers, hoặc ghi audio. Giữ nguyên architecture-preview/src/local-speech.tsx và Dev.20.19.
- Lấy exact queue qua existing pinned loadReview/validateReview/buildAudioReviewQueue, snapshot deep-copy các segments; chỉ itemId/example/segments role+zh, giới hạn shape, unique ID, đúng 1 prompt hoặc 2 speaker1/speaker2, narration/question. Từ chối extra fields như key/answer/Pinyin. Fixture không phải trust boundary của player production.
- Chỉ start sau yêu cầu explicit bằng item ID; không tự chạy item kế tiếp, không phát đồng thời. Chọn voice localService===true, allowlist 7 Mandarin tags cùng policy cũ, yêu cầu voiceURI không rỗng để giữ identity; không default, generic zh, Cantonese, remote. Mỗi segment recheck local flag + URI + normalized lang; không đổi voice giữa một item nếu mất voice. Hai role chỉ là thứ tự text, chưa gán hai giọng thực.
- Mỗi utterance có identity riêng; callback end/error chỉ có hiệu lực khi đúng active job/utterance. Hủy invalidates active trước cancel, xử lý cả callback đồng bộ và đến muộn, không auto-resume khi pageHide. Chặn start mới nếu cancel throws; cần stop/cancel thành công mới mở khóa. Error từ voice list/create/speak/onerror kết thúc job, không fallback.
- simulateStall là explicit QA event, không có thời gian chờ/timeout chính thức; kiểm thử pageHide là gọi method giả lập, chưa DOM pagehide hoặc real browser lifecycle. Status completed chỉ nghĩa mock onend đủ, không chứng minh phát âm đã phát.

## Kết quả kiểm thử thực chạy
[tests/hsk1-speech-review-test.mjs](../tests/hsk1-speech-review-test.mjs), blob `80281257aaffe3593ea5dac62c8e366bb889ccf712c450fa811ae277069276f4`.
22/22 core JS cases thực chạy trong isolate JS bằng chính function bodies được commit, queue được tạo bằng exact previous checker functions trên 7 fetched drafts (metadata pins match). Bao phủ 24 item IDs (20 scored +4 demo), 36 utterance objects theo thứ tự chính xác, không auto-start/advance item; 7 allowlisted tags và reject remote/generic/khác ngôn ngữ/thiếu metadata; engine/voice missing, explicit retry, voice loss/remote transition, concurrent start, duplicate/stale callbacks, synchronous cancel callback, pageHide, onerror, throwing enumeration/create/speak/cancel, cancel lock/recovery, manual stall, synchronous completion, unknown ID, invalid queue, mutation isolation, 24 permutations và 4 semantic targets. Không dùng real TTS, không đánh giá ngữ âm.

Thêm 23 Node tests (22 core +1 pinned review loader/blocked audio/scoring) vào GitHub Actions, giữ nguyên mọi bước CI cũ. Container.exec ClientError khi kiểm node/git version; Node runner/filesystem loader của code mới chưa chạy local, CI mới pending. Không gán 22 core pass cho 23 Node tests. Module/test blob readback xác nhận có nội dung; không phát âm thanh trong môi trường này.

```sh
node --test tests/hsk1-speech-review-test.mjs
```

## Nghiệm thu còn thiếu
40/40 draft slots +7 demos, 47 IDs, 0 audio files/0 accepted listening items; mọi source/rights/audio/timing/owner/AT/physical gates giữ pending. Last mounted ZIP observation 2026-12-04 213532672/395322335 bytes, invalid ZIP, chưa đo lại; cần bản đầy đủ private verify pin, không upload nguồn. Không suy playbackCount, voice gender, rate, pause, official timing hoặc scoring. Browser mock test và kiểm thực tế offline/airplane mode, giọng Quan thoại/sandhi/neutral tones trên iOS Safari/Android Chrome/desktop, quyền giọng và thiết bị thật chưa chạy. Không có chuyên gia duyệt. Giữ Dev.20.19 candidate/runtime/catalog/schema/learner data/Blueprint/deps/main/production, ledger A/B/C/21 mismatch/5 blockers+176 flags, migration BLOCKED; 0đ; không merge/deploy/import.

Tiếp theo exact SHA CI mới (23 tests), sửa nếu đỏ; nếu xanh, thêm browser QA-only fixture dùng fake port, thực sự kiểm keyboard/status/live region/pagehide/visibility/cancel/stale callback, network guard; tách mock/browser/device evidence, không tích hợp runtime và không gọi voice thật khi chưa đủ điều kiện. Rà soát rủi ro hình L1-4 và cân nhắc candidate layout revision có pin/negative controls sau bước browser. Full sample/audio/rights/owner vẫn chặn import.
