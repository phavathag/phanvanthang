# HSK1 L3 — ứng viên hội thoại tương phản
2026-12-05 · Editorial QA-only · NOT IMPORTED / NOT APPROVED.

## Evidence
Baseline `8d8239d24522cecc508dacffb1aef4b908721754f28854ebf9591c6f776b7d22`: [push #312](https://github.com/phavathag/phanvanthang/actions/runs/47422488976)/[PR #313](https://github.com/phavathag/phanvanthang/actions/runs/47422496405) exact SHA completed/success 4/4 jobs (test 145354360222/145354386982; browser 145354359409/145354387339). L2–L4 layout Chromium/WebKit steps success cả hai browser jobs, mỗi engine assertions 60 views/234 choices/108 decodes và 4 negative controls. Candidate L3 slots 11/13, 2 dialogue revisions, giữ source IDs/keys D/B, bank A–F và source pins; JSON blob `c7b0d7962c9509ad7a8f62d1364d596f304863423c620b943c7606832318badb`, checker `8d30e3f89591b0450a7dbafe61fe24e8b17fd566fb7fd66979684c81ba038236`. Lượt trước chạy JS core PASS 2 items/4 fields/20 tokens/10 IDs, 8/8 negative controls; lexical 4/4 match theo báo cáo lượt trước, không chạy lại private reference hay full Node CLI trong lượt commit này. Hai hội thoại phủ định và xác nhận đối tượng khác; vẫn có cue từ cuối và cấu trúc đối xứng, chưa calibration/recognition/independent review. Thêm CLI step vào CI, kết quả exact SHA mới PENDING. Candidate riêng, không apply source/runtime/keys/pins/overlay; 40/40 draft slots+7 demos, 0 audio/0 listening accepted, NOT IMPORTED / NOT APPROVED, ZIP BLOCKED (last 213532672/395322335 bytes, chưa đo lại), migration BLOCKED; rights/AT/device/real voice/timing/owner/PR1 native pending. Dev.20.19 runtime/candidate/catalog/schema/learner data/Blueprint/deps/main/production/ledger giữ nguyên; 0đ. Tiếp theo kiểm CI exact SHA, sửa nếu đỏ, review L2 distractors với điều kiện không tạo nhiều đáp án hợp lý; review L3 nhận diện và cue cuối. Không merge/deploy/import.

## Nội dung và phản biện
| Slot | Hỏi | Đáp | Source ID |
|---|---|---|---|
| 11 | 你想买书吗？ | 不，我想买手机。 | D |
| 13 | 你在看手机吗？ | 不，我在看书。 | B |

Câu 11 thay ngữ cảnh sở hữu bằng ý định mua; câu 13 thay ngữ cảnh ý muốn bằng hành động đang diễn ra. Không thay hình hoặc đáp án. Cả hai câu có hai đối tượng trong bank; phủ định rồi xác nhận, nên từ khóa câu hỏi không tự xác định đáp án. Tuy vậy hai câu dùng chung cặp đối tượng và cấu trúc gần nhau, đối tượng xác nhận ở lượt cuối. Không suy độ khó tăng, không suy mua điện thoại là hành động đã xảy ra. Cần xem xét phương án ít đối xứng hơn, kiểm tra nhận diện hình sách mở và điện thoại, review độc lập, Pinyin/phát âm thật. Đây là lựa chọn biên tập chưa phê duyệt, không phải quy định HSK.

## QA và ranh giới
[Candidate JSON](HSK1_L3_DIALOGUE_REVISION_CANDIDATE.json), [checker](../scripts/check-hsk1-l3-dialogue-revision.mjs). Pin SHA-256 raw Git blobs của candidate, L2, L3. Core kiểm source identity, slots, answer IDs, vocabulary IDs/ghép Hán tự, format Pinyin, speaker order, contrast pattern và 8 negative controls; CLI mặc định không xác nhận lexical Pinyin với private source. Tùy chọn `--reference` kiểm projection hash và lexical fields, không ghi nguồn ra repo. Không chạy lại CLI/--reference trong lượt này. Không thay runtime, queue nguồn, audio, scoring, preview hay tích hợp. Mọi gates pending.
