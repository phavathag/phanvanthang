# HSK1 — tổng hợp hồ sơ phản biện local (read-only)
2026-12-04 · NOT IMPORTED / NOT APPROVED

## Baseline
Exact HEAD `36edd092e8243676ac760c5ec38db902a8cae7db447cd19d1d33873064e16c50`: [push #264](https://github.com/phavathag/phanvanthang/actions/runs/47337903276) và [PR #265](https://github.com/phavathag/phanvanthang/actions/runs/47337912215), cả hai test job success, bước 28 local-review-input tests success; browser đang chạy tại lần kiểm. Không gọi CI toàn bộ PASS. Không sửa runtime hoặc nội dung đã ghim.

## Mục đích
Dùng chung [gói glossary A/B](HSK1_GLOSS_REVIEW.md), [giai đoạn C](HSK1_GLOSS_EDITORIAL_OVERLAY.md) và [gói supplement](HSK1_GRAMMAR_SUPPLEMENT_REVIEW_PACKET.md). CLI đọc hồ sơ local bằng bounded strict JSON, sử dụng loader và validator thật của từng gói. Không nhận báo cáo summary làm chứng cứ, không tạo response tự động, không thay ID/revision/schema. C chỉ nhận khi A/B có đủ 16+16 records đúng cấu trúc và raw digest khớp; không chứng minh thứ tự, độc lập hoặc nội dung evidence.

| Nhóm | Số record/field | Trạng thái khi chưa cung cấp hồ sơ |
|---|---:|---|
| Gloss A | 16 | 0 ghi nhận trong invocation |
| Gloss B | 16 | 0 ghi nhận trong invocation |
| Gloss C | 10 | WAITING FOR A/B |
| Supplement ngôn ngữ | 38 | 0 ghi nhận trong invocation |
| Supplement câu hỏi | 38 | 0 ghi nhận trong invocation |
| Điều kiện bên ngoài | 6 | pending |

Không cộng các nhóm thành % độ phủ giáo trình. NOT PROVIDED nghĩa là file không được cung cấp cho lần chạy, không chứng minh chưa từng có review. EMPTY là file hợp lệ nhưng trống; PARTIAL và RECORDS_COMPLETE chỉ mô tả dữ liệu đã ghi. Báo pending IDs và findings IDs (needs-fix, uncertain, needs-rewrite, MCQ disagreement kể cả khi reviewer chọn retain). Không in đáp án, notes, evidence, raw digest, đường dẫn file hay dữ liệu riêng. Khi toàn bộ records có mặt, vẫn migration BLOCKED, approval NOT IMPORTED / NOT APPROVED, independence/evidence/phaseOrderVerified false và 6 gates pending. nextSuggestedStep chỉ là thứ tự gợi ý do AI chọn (A/B/C, câu hỏi rồi ngôn ngữ supplement, xử lý findings, external gates); không khóa các phiên review song song hay thay điều kiện phê duyệt.

## Chạy local
```sh
node scripts/check-hsk1-review-status.mjs
node scripts/check-hsk1-review-status.mjs --ab /private/gloss-response.json
node scripts/check-hsk1-review-status.mjs --supplement /private/supplement-response.json
node scripts/check-hsk1-review-status.mjs --ab /private/gloss-response.json --c /private/c-response.json --supplement /private/supplement-response.json
node --test tests/hsk1-review-status-test.mjs
```
Thay đường dẫn bằng file local thực. Không commit file/summary của reviewer; chỉ cung cấp file muốn kiểm, không dùng dữ liệu learner. Exit 0 là report hợp lệ kể cả BLOCKED, exit 2 là lỗi input/integrity với stderr generic và stdout trống. Không --apply, không xuất file, không mạng. Không thay CLI cũ, không mở rộng quyền.

## Kiểm thử và giới hạn
20/20 core JS checks thực chạy trong JS environment với exact pilot, overlay, 4 supplement và các hàm checkGlossResponse/buildAdjudication/checkAdjudication/checkReviewResponse lấy từ baseline. Tạo fixture supplement template/keys từ ID/key gốc, chưa chạy full supplement loader/editorial projection ở core. Synthetic response thử missing/blank/partial/complete, stale revisions/digest, findings, privacy, no approval, no mutation và CLI args. Thêm 22 Node tests vào CI: 20 cases chạy với full loaders và 2 CLI subprocess cases. Chưa chạy Node suite/CLI mới local; kết quả CI mới chờ xác minh. Không có response thật, không đọc lại PDF, CC-CEDICT hoặc private source. Không xác minh quyền, nghĩa từ, phát âm hay thiết bị.

Giữ riêng 32 A/B +10 C fields, 76 supplement records/6 gates, 288 audit v1 +14 predicate +30 interrogative +38 pronoun +18 classifier, reverse 30/35/9, 0 định nghĩa chỉ số xác minh, 75 token ID chưa mở rộng. Dev.20.19 candidate, MASTER BLUEPRINT V1.0 FINAL, catalog, learner data, schema, dependency, main và production giữ nguyên. External verify-pair/audio/device NOT RUN; rights/provenance/owner pending. Chi phí tăng thêm 0đ. Không merge/deploy/import.
