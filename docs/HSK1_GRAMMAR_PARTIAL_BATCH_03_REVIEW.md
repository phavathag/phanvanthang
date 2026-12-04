# HSK1 — hồ sơ rà soát partial03
2026-12-04 · AI EDITORIAL REVIEW / NOT IMPORTED / NOT APPROVED.

Đọc JSON/Markdown baseline `66aee1370f6aa0154e405c782d6f2f42e9847d643951384aa59db6fb60dfed44`; đọc lại bytes grammar HSK1 v2.0.0, SHA-256 `909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5`, G26/28/49/36/39/38/61. G26 gộp nhiều nghĩa, G28/G49 diễn đạt quá tuyệt đối về vị trí, G36 gộp định ngữ và tỉnh lược, G39 gán mức xác suất không có căn cứ, G38/G61 chưa tách rõ ngữ cảnh 呢. Dùng ảnh PDF386 đã ghi ở draft trước, không render lại; chưa xác nhận public/private identity hay chỉ số nghĩa.

Đọc trực tiếp CC-CEDICT Project dòng 109704/109705 (还), 24966 (在), 77293 (的), 20560 (吧), 20957 (呢); đối chiếu Hán Điển [还](https://zdic.net/hans/%E8%BF%98), [在](https://zdic.net/hans/%E5%9C%A8), [的](https://zdic.net/hans/%E7%9A%84), [吧](https://zdic.net/hans/%E5%90%A7), [呢](https://zdic.net/hans/%E5%91%A2) ngày 2026-12-04. Nguồn hỗ trợ nghĩa/chức năng, không xác nhận chỉ số HSK; Hán Điển ghi 在 dẫn cả thời gian và nơi chốn, CC-CEDICT không nêu riêng thời gian. Các trợ từ có cách đọc khác ngoài chức năng trong lô. Không sao chép nguyên văn nguồn.

Node 22.16.0 đọc private hsk3_all.json: projection 300 mục SHA-256 `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466`; 42 bộ ba theo referenceId SHA-256 `edb9e9e59024d8b60b1bffd71a02cd0e74a6716f8b31e96ea0ae5b08f34bb76d`. Giữ cách đọc hái cho 还, token, Hanzi, Pinyin, role, ID và đáp án A/B/C 4/4/4. Không upload private source, chưa kiểm phát âm.

## Rà từng unit

| ID cuối | Nhận xét |
|---|---|
| 11 | Sửa diễn giải để không suy thứ tự mua; giữ nghĩa thêm trong ngữ cảnh, chưa xác minh 还1. |
| 12 | Giới hạn khả năng lược 在 vào mẫu hẹn; phân biệt thời gian/nơi chốn/tiếp diễn. |
| 13 | Tách sở hữu, liên hệ, thuộc tính; cần thêm bài riêng về đại từ làm định ngữ. |
| 14 | Tình huống quyết định lời mời/lời khuyên, không tự gán xác suất hoặc lịch sự. |
| 15 | 正在 trực tiếp biểu thị tiếp diễn; 呢 có thể nhấn tình huống, không gán từng chỉ số nghĩa. |

## Rà từng cặp example/question
Prefix `hsk1-grammar-partial-`; 11-1 tương ứng 11-ex-1 và 11-q-1. Đây là biên tập AI cùng workflow, chưa dùng làm evidence độc lập.

| Cặp | Nhận xét |
|---|---|
| 11-1 | 还 nêu thêm dự định, không quy định thứ tự mua; B. |
| 11-2 | 还 thêm khả năng nói bên cạnh viết; C. |
| 12-1 | 在 dẫn mốc hẹn, lược trong mẫu cụ thể; A. |
| 12-2 | 在家 là nơi uống trà; B. |
| 13-1 | 妹妹的 bổ nghĩa 电脑; C. |
| 13-2 | 学校的老师 biểu thị quan hệ; sửa câu hỏi để kiểm định ngữ; A. |
| 13-3 | 漂亮 mô tả 衣服; B. |
| 14-1 | 我们…吧 là lời rủ; A. |
| 14-2 | Mời uống nước; sửa bản dịch/diễn giải; C. |
| 15-1 | Hỏi tiếp mong muốn về đồ uống; sửa phương án gộp hai câu hỏi; B. |
| 15-2 | Hỏi vị trí trong ngữ cảnh tìm sách; C. |
| 15-3 | Sửa câu hỏi để đánh giá sắc thái 呢 thay vì chỉ dịch 正在; A. |

## Ledger fail-closed
[Ledger](HSK1_GRAMMAR_PARTIAL_BATCH_03.review.json): 29 record (5 unit/12 example/12 question) + 5 gate syllabus-provenance/rights/audio/device-qa/owner, 34 pending. Revision `73e50c072c1efa06b559cca200eb897658f40be5bd9664723facf6acd2baebf2`, 10 pin gồm draft, Markdown, 6 context JSON và hai prior partial. Canonical JSON sort keys, giữ array order, Markdown UTF-8. Nếu input đổi phải reset evidence và lập revision mới, không repin để giữ evidence cũ. Pending evidence=[]/revision=null, recorded/needs-fix cần đúng revision. Checker không xác thực evidence thủ công, ngữ nghĩa, duplicate raw JSON keys, PDF bytes, phát âm hay quyền. Recorded không phải approval.

```sh
node scripts/check-hsk1-grammar-partial03-review.mjs
node scripts/check-hsk1-grammar-partial03-review.mjs --check-isolation
node --test tests/hsk1-grammar-partial03-review-test.mjs
```

Default exit1 BLOCKED, exit0 RECORDS COMPLETE / NOT APPROVAL, exit2 invalid/stale; isolation exit0 kỹ thuật, sourceCheck NOT_RUN. Không --apply/import. Phản biện độc lập, provenance, rights, audio, device, owner còn pending. 15/35 partial có draft, 20 chưa có; reverse 30/35/9 và migration BLOCKED giữ nguyên. NOT IMPORTED / NOT APPROVED.
