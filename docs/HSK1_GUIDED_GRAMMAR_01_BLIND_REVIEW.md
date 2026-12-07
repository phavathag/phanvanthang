# HSK1 guided grammar batch 01 — neutral review packet

2026-12-07 · REVIEW REQUEST ONLY / NOT IMPORTED / NOT APPROVED / NO SCORE.

## Mục đích

Gói phản biện dành cho một phiên AI khác, không có quyền truy cập nhận xét của người biên soạn. Nguồn là bản nháp nguyên gốc 10 bài điền từ có hướng dẫn ở lô 01; không sửa câu hỏi, thứ tự lựa chọn hoặc hướng dẫn tiếng Việt. Vì đây là bài luyện có hướng dẫn về ý định diễn đạt, không được bỏ phần hướng dẫn để biến bài thành đề kiểm tra không có gợi ý.

## Tạo gói riêng

Từ checkout tin cậy:

```sh
python3 -I -B -S scripts/export-hsk1-guided-grammar-blind01.py --self-test
python3 -I -B -S scripts/export-hsk1-guided-grammar-blind01.py > /private/HSK1_GUIDED_GRAMMAR_BLIND_REVIEW_01.json
```

Trên Windows dùng py -3 và đường dẫn riêng phù hợp; dùng cmd.exe hoặc PowerShell 7.4+ native stdout redirection để giữ UTF-8. Không ghi đè nguồn hoặc phản hồi đã nhận. Không cần PDF hoặc dữ liệu từ điển để xuất gói; người phản biện phải tự truy cập nguồn ngôn ngữ thích hợp. Bộ xuất chỉ đọc bản nháp ghim chính xác, không ghi, không truy cập mạng, không nhập/chấm/phê duyệt. Không phải ranh giới bảo mật filesystem đối với checkout không tin cậy. Exit 0 chỉ có nghĩa xuất thành công; exit 2 khi nguồn không đúng hoặc tham số không hợp lệ.

Nguồn: 8494 bytes, SHA-256 df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd. Gói riêng: 4287 bytes, SHA-256 5d46c35be79956b2ae423f8679f0d69bc9985e30e6ca3fe2f7b72a667f194551. Chỉ các trường schema, status, instructionsVi, items; mỗi item có itemId, instructionVi, cloze, options. Không gửi tệp này (báo cáo bàn giao), nguồn gốc, khóa đề xuất, ánh xạ G01–G10, nhận xét trước hoặc liên kết repo cho người phản biện trước khi nhận phản hồi. Ánh xạ Q01–Q10 tương ứng thứ tự G01–G10 dành riêng cho khâu đối chiếu sau khi nhận phản hồi.

## Quy trình phản biện AI riêng

1. Mở cuộc trò chuyện mới bên ngoài Project HSK và không cung cấp lịch sử biên tập hoặc đáp án. Chỉ gửi JSON trung lập; yêu cầu người phản biện khai báo mức độ đã tiếp xúc với bản nháp/nhận xét.
2. Đánh giá tất cả 30 lựa chọn theo hai khía cạnh riêng: câu có thể đúng/tự nhiên trong ngữ cảnh nào, và có phù hợp mục đích diễn đạt trong hướng dẫn hay không. Cho phép không có lựa chọn phù hợp, nhiều lựa chọn hoặc chưa xác định; không ép khóa duy nhất.
3. Ghi câu hoàn chỉnh, Pinyin chính tả, biến điệu/thanh nhẹ, nghĩa tiếng Việt, ngữ pháp, độ tự nhiên, đề xuất chỉnh sửa, nguồn thật sự truy cập và bất định. Giữ các đề xuất khác biệt với nguyên bản.
4. Lưu phản hồi nguyên văn UTF-8 vào tệp riêng và ghi nguồn gốc/mức tiếp xúc trước khi so với đáp án đề xuất. Không suy ra tính độc lập, tính đúng ngôn ngữ hoặc sự phê duyệt từ việc có đủ mục trả lời. Cần đối chiếu nguồn và xử lý bất đồng riêng; chưa có phản hồi độc lập trong đợt này.

Gói phản biện không phải đề thi chính thức, không đánh giá cấp HSK, không chấm điểm. Không thay đổi bản nháp hoặc các lô khác. Đây là quy trình với AI, chưa có chuyên gia tiếng Trung kiểm duyệt.

## Kết quả kiểm tra thực tế

HSK1 guided grammar batch 01 neutral review packet — exact 8494-byte authored source SHA-256 df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd unchanged; exported all 10 meaning-guided clozes, Vietnamese instructions and all 30 choices in source order under neutral Q01–Q10 IDs. Preserve intended-meaning hints because they are part of the actual exercise, not an unguided exam. No candidate answer, completed sentence, Pinyin, translation field, explanation, original ID, target label, lexical/grammar locators, prior reading difference or source digest in packet fields. A separate reviewer must assess grammatical possibility/naturalness independently from the intended meaning, assess every option, allow multiple/unknown preferences, record prior exposure, sources actually accessed, orthographic Pinyin/spoken differences and uncertainty. This is a review request, not an independent review or gate promotion. Actual local Python 3.13.5 isolated exporter self-tests 6/6 PASS (exact 10/30 projection, field allowlist, no editorial fields/text, guided instructions, deterministic UTF-8 and unchanged source, six changed-byte negative controls). Two actual CLI exports byte-identical; private packet 4287 bytes SHA-256 5d46c35be79956b2ae423f8679f0d69bc9985e30e6ca3fe2f7b72a667f194551. Exact locally tested exporter Git SHA-256 blob 7e1466261701495587c51290ed9bda2ba4dd5ce66a772341547516bea0787e5d (6751 bytes) matches created blob. Added self-test to existing CI; no packet or real reviewer response committed, no change to existing staged dispatchers. Exact parent 341dea52cf5db2080da272bb858befff79f7303547382337c560474478877d1a [#750](https://github.com/phavathag/phanvanthang/actions/runs/47787789168)/[#751](https://github.com/phavathag/phanvanthang/actions/runs/47787804084): test jobs 146522228397/146522273341 success, actual logs each 294/294 core, 19/19 FSRS, Vitest audit zero vulnerabilities, HSK1 guided structure-test step success; #750 browser and PWA readback completed/success, #751 accessibility/learning steps completed/success, PWA readback pending at observation. Exact runtime Dev.20.91 #748/#749 all 4/4 jobs completed/success. New exact CI pending; no cross-SHA PASS. Isolated local exporter harness only, no full app/browser/PWA/device/audio/IME tests locally. Runtime Dev.20.91, MASTER BLUEPRINT, owner-pinned Dev.20.19 device candidate, source draft/other private drafts, learner data/catalog/IDs, FSRS, schema, dependencies/lockfiles and main/production unchanged; no approval/import/migrate/merge/deploy, 0 VND additional. Next verify exact CI, obtain actual separate AI response to the neutral packet, preserve raw bytes/provenance and compare only after capture; prepare receipt intake separately, keep official scope/rights and physical device/audio/IME/native accessibility gates open. [Prior exact HANDOFF](https://github.com/phavathag/phanvanthang/blob/341dea52cf5db2080da272bb858befff79f7303547382337c560474478877d1a/docs/HANDOFF.md).
