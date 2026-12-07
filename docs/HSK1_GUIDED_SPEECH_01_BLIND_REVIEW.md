# HSK1 — separate written speech review, batch 01

2026-12-07 · REVIEW REQUEST ONLY / NOT IMPORTED / NOT APPROVED / NO SCORE.

## Tạo gói riêng

Từ checkout tin cậy, xuất ra tệp mới ngoài repository:

```sh
python3 -I -B -S scripts/export-hsk1-guided-speech-blind01.py --self-test
python3 -I -B -S scripts/export-hsk1-guided-speech-blind01.py > /private/HSK1_WRITTEN_SPEECH_REVIEW_01.json
```

Windows: dùng py -3 và đường dẫn riêng phù hợp; dùng cmd.exe hoặc PowerShell 7.4+ native stdout redirection để giữ nguyên UTF-8. Không ghi đè nguồn hoặc phản hồi đã nhận. Exporter không cần từ điển hay PDF, không ghi tệp hoặc gọi mạng; kiểm tra pin 8494 bytes SHA-256 df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd. Exit 2 khi nguồn/đối số không đúng. Chỉ dùng checkout tin cậy; không phải cơ chế bảo mật filesystem.

## Tách người phản biện

- Gói phát âm chỉ có schema, status, instructions, items; mỗi mục S01–S10 có itemId và câu hoàn chỉnh nguyên văn. Không có Pinyin, lựa chọn, khóa, lời giải, ghi chú tác giả, mã G hoặc tọa độ nguồn.
- **Không gửi gói này cho phiên phản biện điền từ trước khi phản hồi điền từ được lưu**: câu hoàn chỉnh có thể làm lộ khóa. Tạo phiên riêng ngoài Project HSK, chỉ gửi gói riêng, không gửi tài liệu này, HANDOFF, repo, nhận xét trước hoặc đáp án. Không suy diễn độc lập chỉ từ việc dùng phiên mới. Yêu cầu khai báo mức tiếp xúc.
- Yêu cầu Pinyin chính tả (thanh gốc), tách từ, phân tích khả năng biến điệu, thanh nhẹ, nhóm ngữ điệu, ngữ cảnh và biến thể, giải thích tiếng Việt, nguồn thực sự kiểm tra và bất định. Không ép một chuỗi thanh nói cố định, không bịa nguồn hoặc âm thanh.
- Giữ phản hồi nguyên văn UTF-8 ngoài checkout, ghi nguồn gốc, mức tiếp xúc và SHA-256 trước đối chiếu. S01–S10 tương ứng G01–G10 theo thứ tự, chỉ đối chiếu sau khi nhận. Gói không phải mẫu phản hồi, không dùng receipt của bài điền từ cho gói phát âm. Chưa có phản hồi thực, chưa có kiểm tra phát âm/âm thanh thực tế, không có kiểm duyệt chuyên môn.

## Kết quả kiểm tra

Python 3.13.5, exact script 5689 bytes Git SHA-256 blob aa789db4627cc6b8cb73c3d1df543b4019e3f043bb936bab6f2ebcbe6991a42f, 6/6 self-tests PASS, 8 blocked CLI controls (missing, empty, truncated, appended, same-length modified bytes, two status/policy edits, unexpected argument) exit 2/no stdout; positive CLI reproduced private 2061-byte packet SHA-256 ccb75e105ad5759c8a6a11fce4bf9e3a665ffb73f5dd120dca0e78da49a4d98f; exact draft SHA-256 unchanged. Packet bytes repeated exactly. Checker self-test rerun 8/8 PASS on parent exact blob. New CI self-test does not upload packet or access private dictionary. No PDF or external dictionary recheck in this step; no source/rights or device gate promotion. See [HANDOFF](HANDOFF.md).
