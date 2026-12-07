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


## Tiếp nhận phản hồi riêng — 2026-12-07

Chỉ lập hồ sơ sau khi có phản hồi thật. Bảo toàn gói trung lập, phản hồi nguyên văn UTF-8 và chỉ mục JSON ở ba tệp riêng ngoài checkout tin cậy. Không gửi chỉ mục chứa phân tích tác giả cho reviewer trước khi capture.

```sh
python3 -I -B -S scripts/check-hsk1-guided-speech-receipt.py --self-test
python3 -I -B -S scripts/check-hsk1-guided-speech-receipt.py --template /private/HSK1_WRITTEN_SPEECH_REVIEW_01.json > /private/speech-receipt-template.json
sha256sum /private/response.txt
python3 -I -B -S scripts/check-hsk1-guided-speech-receipt.py --check /private/HSK1_WRITTEN_SPEECH_REVIEW_01.json /private/response.txt /private/speech-receipt.json
```

Windows dùng py -3, Get-FileHash -Algorithm SHA256 và đường dẫn phù hợp; bảo toàn UTF-8 khi chuyển hướng stdout. Không ghi đè gói/phản hồi gốc. Chép mẫu sang tệp mới khi đã có phản hồi thật. Mẫu 3675 bytes, SHA-256 f7569ee5ec23766372ad37ce1aa3d7d18813b1607e96abb87751b4ecc0c9dea5, trạng thái TEMPLATE_NOT_SUBMITTED; không phải phản hồi.

| Trường | Cách ghi |
|---|---|
| status | RESPONSE_UNVERIFIED_NOT_APPROVED chỉ sau khi nhận phản hồi thật |
| packetSha256 / rawResponseSha256 | Pin gói 2061 bytes và SHA-256 của phản hồi nguyên văn |
| reviewerType | separate-ai-session / human / unknown, đúng nguồn gốc thực |
| priorExposure / clozeReviewExposure | not-seen / seen / unknown cho mức tiếp xúc bản tác giả và phản biện điền từ; không tự suy luận |
| provenanceNoteVi | Ghi xuất xứ và điều kiện tiếp nhận, không thêm thông tin cá nhân |
| responses | S01–S10 theo thứ tự; không tự bổ sung nhận định cho mục thiếu |
| verdict | issue-noted / unresolved / no-issue-noted; nếu thiếu trường core thì unresolved; không phải phê duyệt |
| sentenceEcho | Câu và dấu câu do reviewer trả lại; null nếu thiếu, không sửa để khớp gốc |
| pinyin | Pinyin chính tả với thanh gốc và ranh giới từ |
| speechNotesVi / neutralToneNotesVi / prosodyNotesVi / variantsVi / explanationVi | Ghi đúng nhận xét về biến điệu, thanh nhẹ, ngữ điệu, biến thể và giải thích; null nếu không có |
| repairZh | Đề xuất của reviewer, không áp dụng vào nguồn |
| sourcesConsulted / uncertaintyVi | Chỉ ghi nguồn đã khai báo (tối đa 12 nguồn không trùng mỗi mục), [] nếu không có; ghi bất định |

Không ép reviewer cung cấp một cách đọc duy nhất. Các giá trị null là thiếu khai báo, không được thay bằng nhận xét tưởng tượng. Nếu người phản biện ghi đã xem trước hoặc không rõ, giữ nguyên. `sentenceEchoMatches` chỉ so sánh chuỗi nguyên văn với gói: false khi khác, null khi thiếu; không đánh giá tính đúng hay sửa chính tả. Báo cáo chỉ xuất mã S, số đếm, trạng thái/khai báo và vị trí thiếu; không xuất câu, Pinyin, nhận xét, nguồn nguyên văn, hash hoặc khóa tác giả. `approved:false` luôn giữ nguyên, exit 0 chỉ xác nhận cấu trúc; không xác nhận người phản biện thực sự truy cập nguồn, tính độc lập, đúng ngôn ngữ, phát âm hoặc quyền phát hành. Đối chiếu từng trường với raw response, sau đó mới so sánh với bản tác giả. Không chỉnh sửa raw response để lấy PASS.

Giới hạn: raw UTF-8 tối đa 1 MiB, chỉ mục JSON tối đa 128 KiB; văn bản chỉ mục một dòng tối đa 4000 ký tự, không ký tự điều khiển. Từ chối JSON trùng khóa/NaN/Infinity, sai pin, raw thay đổi, gói dùng lại làm phản hồi, cùng tệp/hardlink/direct symlink và đường dẫn nằm trong checkout. Không phải ranh giới bảo mật filesystem; chỉ dùng thư mục tin cậy. Exit 2 khi bị chặn, không ghi tệp hay gọi mạng.

Actual local Python 3.13.5 exact script 12145 bytes Git SHA-256 blob c9106e26c02c6a2991158a909e8d2d4de10281fcb2295a0460d1f27df21bb348, 8/8 self-tests PASS (including 16 receipt mutations), 13/13 negative CLI controls exit 2/no stdout; exact mounted packet pin verified, blank template and synthetic all-unresolved report repeated byte-identical, all input hashes unchanged. Synthetic fixture explicitly not an actual review and not committed. Added self-test and ephemeral blank template smoke in CI. No actual independent response, PDF/dictionary recheck, audio test, scoring, approval or import. Dev.20.94 unchanged. See [HANDOFF](HANDOFF.md).
