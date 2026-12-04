# HSK1 — hồ sơ rà soát partial06
2026-12-04 · AI EDITORIAL REVIEW / NOT IMPORTED / NOT APPROVED.

## Nguồn và giới hạn
Baseline ae192559bdd50aababce53ad6724e748897cc40edc81916fd9ec5c64510cd188. Dùng ảnh PDF388/trang in385 đã đọc milestone trước; không tuyên bố render lại hoặc xác minh byte identity. Đọc lại grammar private G25/G26/G38/G61 tại dòng 839/863/1115/1688. Đối chiếu [HSK Guide — progressive](https://www.hsk.guide/grammar/zai-progressive) (nguồn tự ghi chưa xác minh primary source), [沪江 — 比较“正”“在”“正在”](https://m.hujiang.com/en/p597515/) và [HanziSkills — actions in progress](https://hanziskills.com/grammar/zheng-zai-ne) ngày 2026-12-04 về tiếp diễn, thời điểm quy chiếu và chức năng 在/呢; không dùng phân cấp HSK cũ/nguồn ngoài thay đề cương. Không áp dụng các phát biểu tuyệt đối của nguồn về động từ trạng thái hoặc biến điệu. CC-CEDICT: đọc 9 headword 也/还/在/正在/呢/打电话/会/汉字/贵 (dòng 4378/109704–109705/24966/60575/20957/45029/54820/68106/103638), chưa kiểm mọi nghĩa hoặc tất cả mục từ. Đọc đủ 300 dòng từ HSK1 trong hsk3_all.json, projection SHA-256 7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466 khớp; 46 bộ ba ID/Hanzi/Pinyin SHA-256 0cb3b8b48960dab96855829df4a2379197dd75b77cc67d6936bd64e1c8b87daf; 92 lượt token khớp. Pinyin giữ nguồn, chưa nghiệm thu phát âm/chính tả cấp câu.

## Rà từng cặp
Prefix hsk1-grammar-partial-. Đây là rà soát AI cùng workflow, không phải evidence độc lập.
| Cặp | Nhận xét |
|---|---|
| 26-1 | Hai sở thích tương đồng; không hàm ý đồng thời. |
| 26-2 | 也 trước 会 trong vế sau. |
| 26-3 | Cùng đặc điểm đắt, không cùng giá; sửa nhiễu. |
| 27-1 | 还 bổ sung dự định, không hàm ý đã mua; sửa câu hỏi/nhiễu. |
| 27-2 | 会 viết là khả năng, không phải hoạt động đang diễn ra; sửa nhiễu. |
| 27-3 | 还 hái bổ sung thông tin gia đình, không phải huán. |
| 28-1 | 在 chỉ tiếp diễn trước hành động, khác chỉ vị trí. |
| 28-2 | 正在 trực tiếp chỉ tiếp diễn. |
| 28-3 | 打电话 là mục từ dữ liệu, không phải một âm tiết; sửa nhiễu về thể. |
| 29-1 | 在 trước 看 và 呢 cuối lời kể. |
| 29-2 | 呢 trong ngữ cảnh này không phải dấu hỏi; sửa prompt/nhiễu. |
| 29-3 | 正在 trước 写汉字, 呢 cuối câu; không đồng nhất phần hành động với cả vị ngữ. |
| 30-1 | Hiểu tiếp diễn từ câu và ngữ cảnh trả lời. |
| 30-2 | Làm rõ ngữ cảnh và vị trí trợ từ 呢. |
| 30-3 | Không suy mọi 呢 đều có nghĩa đang; sửa prompt/nhiễu. |

## Cải tiến kiểm định
7 câu hỏi sửa prompt/nhiễu/giải thích: 26-q-3, 27-q-1/2, 28-q-3, 29-q-2, 30-q-2/3. Giữ ID, Hanzi, Pinyin, token, role, split, marker, bản dịch. Đổi vị trí đáp án của bản nháp chưa nhập theo chuỗi B/A/C/C/B/A/B/C/A/A/C/B/C/A/B; 5/5/5, không còn A/B/C lặp ở mỗi nhóm. Không thay đổi câu hỏi hoặc điểm của người học hiện hữu. Validator ghim Hanzi/ngữ cảnh/prompt/toàn bộ lựa chọn cùng đáp án theo từng item, không chỉ vị trí marker và nội dung lựa chọn đúng. Thêm 4 regression: đổi ngữ cảnh, prompt, nhiễu thành đáp án đồng nghĩa, thay câu với từ có ID hợp lệ. Điều này tăng tính nhất quán của revision, không chứng minh câu đúng về ngữ nghĩa. Khi sửa item phải xem lại anchor và ledger, không repin giữ evidence cũ.

[Ledger](HSK1_GRAMMAR_PARTIAL_BATCH_06.review.json): 35 record (5 unit/15 example/15 question) + 5 gate, 40 pending. Revision 622b4f25d18c514f4c0356744b30588631c1201c9f21cae96934a44ad5a9629e, 13 pin: draft, Markdown, 6 context JSON, 5 prior partial draft. Canonical JSON sort keys, giữ array order; Markdown UTF-8. Pending evidence=[]/revision=null; recorded/needs-fix cần evidence đúng revision. Checker không xác thực evidence thủ công, duplicate raw JSON keys, PDF bytes, quyền, audio hoặc thiết bị. Recorded không phải approval.

```sh
node scripts/check-hsk1-grammar-partial06.mjs
node --test tests/hsk1-grammar-partial06-test.mjs
node scripts/check-hsk1-grammar-partial06-review.mjs
node scripts/check-hsk1-grammar-partial06-review.mjs --check-isolation
node --test tests/hsk1-grammar-partial06-review-test.mjs
```
Default review exit1 BLOCKED; exit0 RECORDS COMPLETE / NOT APPROVAL; exit2 invalid/stale; isolation exit0 kỹ thuật, sourceCheck NOT_RUN. 30/35 partial có draft, 5 chưa có; reverse 30/35/9 và migration BLOCKED không đổi. Cần phản biện độc lập, provenance, rights, audio, device, owner. NOT IMPORTED / NOT APPROVED.
