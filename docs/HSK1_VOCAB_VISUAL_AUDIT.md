# HSK1 — đối chiếu trực quan từ vựng và kế hoạch sửa ánh xạ
2026-12-04 · PUBLIC VISUAL CANDIDATE / NOT IMPORTED / NOT APPROVED.

## Căn cứ và phân biệt phiên bản
Đọc ảnh từ [PDF HSK công khai trên máy chủ HSK](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf), bìa 2025-11/2026-07, 406 trang; ảnh các trang PDF80–87 (in77–84) hiển thị rõ từng hàng. Đọc lại tệp riêng Project cùng tên ở trang PDF80–83, 85, 87 bằng text; container ClientError, Files không trả ảnh. Bản mirror công khai cũng có text không nhất quán với ảnh về thứ tự, không dùng nó thay nguồn. Chưa có hash bytes hai PDF, chưa xem ảnh của tệp Project, chưa khẳng định hai file đồng nhất hoặc nguyên nhân duy nhất là thứ tự extract. Dữ liệu Project vẫn là nguồn đã ghim lịch sử; ảnh công khai là căn cứ hiệu chỉnh ứng viên, không tự thay thế phiên bản.

Chép nội bộ 300 Hanzi theo hàng trực quan, bỏ chỉ số nghĩa cuối, kiểm đủ 40/40/40/40/40/40/40/20 mục, so từng ID tham khảo trong 300 record private đã đọc lại, 300/300 identity. Không đăng bảng từ hoặc nguồn private. SHA-256 của UTF-8 JSON.stringify mảng [số mục ảnh, Hanzi đã bỏ chỉ số] nội bộ: `8892d11f92e301260bf1723fcd86c44a39aba7e2e747dba5cd577ee989dac33c`; hash projection nguồn từ vựng `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466` khớp pin; snapshot text hash JSON.stringify `f0b4f9ce9c84d1bf54ae290d23904e3280a678d7dd2af22e1d02cbe7f9e8fbf7`. Hash không thay bằng chứng ảnh, không phải SHA bytes PDF, không kiểm duplicate raw JSON. Chưa rà toàn bộ Pinyin/POS 300 mục từ ảnh; chỉ 14 cảnh báo, số thứ tự và Hanzi, 15 cấp phụ trong phạm vi milestone.

## Phân loại 14 cảnh báo lịch sử
| ID nguồn / số mục ảnh | Số mục text cũ | PDF page | Từ | Ô quan sát trên ảnh | Hướng xử lý |
|---|---:|---:|---|---|---|
| 14 | 14 | 80 | 不客气 | (ô trống) | Dạy như lời đáp lịch sự, không tự gán thán từ official. |
| 15 | 15 | 80 | 不要 | 副 | Phó từ; giữ chức năng cấp 1. |
| 16 | 16 | 80 | 菜 | 名 | Danh từ; giữ. |
| 23 | 23 | 80 | 穿 | 动 | Động từ; giữ. |
| 24 | 24 | 80 | 打电话 | (ô trống) | Cụm hoạt động gọi điện; nhãn động từ của nguồn là bổ trợ, không phải ô official. |
| 25 | 25 | 80 | 大 | 形 | Tính từ; giữ. |
| 44 | 44 | 81 | 对 | 形、介、（动、量） | Giữ đúng nhóm trong/ngoài ngoặc; không chuyển lượng từ thành nhãn ngoài ngoặc. |
| 46 | 46 | 81 | 多 | 形、动、代、（数、副） | Giữ đúng nhóm trong/ngoài ngoặc, không chuyển phó từ ra ngoài ngoặc. |
| 55 | 55 | 81 | 分 | 量、（动、名） | Giữ nhóm động/danh trong ngoặc, không chuyển danh từ ra ngoài ngoặc. |
| 120 | 120 | 82 | 没关系 | (ô trống) | Dạy lời đáp theo ngữ cảnh; không tự gán POS official. |
| 147 | 147 | 83 | 你好 | (ô trống) | Dạy lời chào; không tự gán POS official. |
| 218 | 218 | 85 | 喂 | wèi | Nhãn đề cương wèi, giữ biến thể wéi trong ghi chú điện thoại. |
| 227 | 230 | 85 | 下雨 | (ô trống) | Cụm chỉ hiện tượng mưa; nhãn ly hợp của nguồn là phân tích bổ trợ, không phải ô official. |
| 300 | 300 | 87 | 做饭 | (ô trống) | Cụm hoạt động nấu ăn; nhãn động từ của nguồn là bổ trợ, không phải ô official. |

4 POS khớp; 6 ô trống thật, không có nghĩa cụm từ không có chức năng ngữ pháp; 3 ô khác cách nhóm dấu ngoặc. Ghi raw grouping theo ảnh, giữ scope nghĩa riêng, không suy tất cả từ loại thuộc HSK1. 喂1 mục 218 ghi wèi/叹 trên ảnh; CC-CEDICT dòng 22493 và 22494 có hai cách đọc theo nghĩa, không tự xóa wéi trong nguồn. CC-CEDICT dòng 2438/45029/63438/7536/2104/9257 cho 6 cụm để hỗ trợ cách dùng; từ điển không xác định ô POS đề cương. Giữ các nhãn biên tập bổ trợ tách khỏi dữ liệu official. 15 cấp phụ, trong đó 一下 ở visual 259, legacy 257; không đổi cấp của 医院 chỉ vì số legacy.

## 35 ánh xạ mâu thuẫn
| Reference ID | Số mục text cũ | Số mục ảnh |
|---:|---:|---:|
| 31 | 32 | 31 |
| 32 | 31 | 32 |
| 34 | 39 | 34 |
| 35 | 34 | 35 |
| 36 | 35 | 36 |
| 37 | 36 | 37 |
| 38 | 37 | 38 |
| 39 | 38 | 39 |
| 53 | 54 | 53 |
| 54 | 53 | 54 |
| 58 | 59 | 58 |
| 59 | 58 | 59 |
| 62 | 63 | 62 |
| 63 | 62 | 63 |
| 128 | 129 | 128 |
| 129 | 130 | 129 |
| 130 | 128 | 130 |
| 201 | 202 | 201 |
| 202 | 204 | 202 |
| 203 | 201 | 203 |
| 204 | 203 | 204 |
| 227 | 230 | 227 |
| 228 | 227 | 228 |
| 229 | 228 | 229 |
| 230 | 229 | 230 |
| 255 | 259 | 255 |
| 256 | 260 | 256 |
| 257 | 261 | 257 |
| 258 | 255 | 258 |
| 259 | 257 | 259 |
| 260 | 262 | 260 |
| 261 | 256 | 261 |
| 262 | 258 | 262 |
| 271 | 272 | 271 |
| 272 | 271 | 272 |
Tất cả 300 ID khớp thứ tự visual, 265 identity trước cũng giữ, 35 ngoại lệ lịch sử cần xử lý. Không đổi learner ID. Không xóa snapshot cũ để giữ provenance và pin của ledger. Không suy từ một số mục sang nghĩa hoặc cấp của cùng chữ.

## Ảnh hưởng tới draft đã ghim
| Draft | Mẫu | Token | Mẫu cần sửa số | Token cần sửa số | 
|---|---:|---:|---:|---:|
| HSK1_GRAMMAR_GAP_BATCH_01.json | 10 | 49 | 5 | 6 |
| HSK1_GRAMMAR_GAP_BATCH_02.json | 8 | 27 | 2 | 2 |
| HSK1_GRAMMAR_PRODUCTION.json | 18 | 70 | 9 | 9 |
| Tổng | 36 | 146 | 16 | 17 |

Checker in đúng ID mẫu, index token, referenceId, from/to. Không sửa nội dung hoặc key. Đây là phạm vi 3 JSON ngữ pháp, không phải toàn bộ repo. Đã phát hiện riêng trong docs/HSK1_DRAFT_BATCH_02.md §1 câu ghi 明天 official130, ảnh cho 129 (明年 128); phải sửa trong migration cùng các trích dẫn liên quan, không chỉ sửa JSON. Rà cả các báo cáo, crosswalk, cấp phụ/grammar/review pins. Không sửa các checkpoint lịch sử như thể chưa từng xảy ra. Không dùng số mục text cũ làm số official hiện tại.

## Công cụ và điều kiện chuyển đổi
```sh
node scripts/check-hsk1-visual-audit.mjs
node scripts/check-hsk1-visual-audit.mjs --check-isolation
node --test tests/hsk1-visual-audit-test.mjs
```
Mặc định exit1 BLOCKED dù integrity PASS; --check-isolation exit0 chỉ kiểm candidate snapshot, pin text, đủ 14 findings/35 corrections, bản đồ permutation, cấp phụ và impact trên draft; exit2 invalid/stale. Không truy cập mạng, private source, ảnh hoặc learner data trong CI; sourceCheck NOT_RUN. Không tự nhập, không chỉnh file. Lần này 24/24 synthetic assertions JS đã chạy, Node runner/CLI chờ CI. Khi quyết định dùng bản công khai: xác minh provenance và kiểm ảnh/bytes Project nếu khả dụng, lập revision mới cho crosswalk, tái kiểm toàn bộ 300 POS/Pinyin/cấp phụ, sửa đồng bộ officialNumber (không learner ID) và Markdown, reset toàn bộ evidence chịu ảnh hưởng về pending, chạy mọi validator/review gate/CI đúng SHA, phản biện độc lập và quyền/audio/device/owner. Không repin header để giữ bằng chứng cũ. Không merge/deploy.

## Checkpoint
Đã đọc trực tiếp ảnh 8 trang PDF80–87 (in77–84, zero-based web 79–86) từ bản HSK công khai https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf (406 trang, 2025-11/2026-07), 2026-12-04. Chép nội bộ từng Hanzi theo hàng, bỏ chỉ số nghĩa cuối, so 300/300 với ID của 300 record nguồn private hsk3_all.json dòng1–303; projection SHA-256 khớp 7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466, hash vector abc/empty PASS. Kết quả visual identity 300/300, mâu thuẫn 35 ngoại lệ crosswalk text cũ (ví dụ 明天 129, 下雨 227, 一下 259); chưa xác nhận PDF private giống bytes public, container ClientError, Files chỉ trả text, ảnh mirror thất bại; ảnh URL public thành công. Không khẳng định nguyên nhân duy nhất do parser/phiên bản. 13 POS: 4 ô khớp (15/16/23/25), 6 ô trống trên ảnh (14/24/120/147/227/300; 下雨 legacy 230), 3 nhóm dấu ngoặc khác (44/46/55); Pinyin 218 wèi rõ trên ảnh, nguồn wèi/wéi và CC-CEDICT 22493/22494; không xóa biến thể. CC-CEDICT 2438/45029/63438/7536/2104/9257 hỗ trợ nghĩa 6 cụm, không lấp ô POS official. Cấp phụ 一下 ở visual 259 thay legacy 257; giữ raw bracket, không suy mọi nghĩa thuộc cấp 1. Hồ sơ này và JSON lưu candidate correction, 14 findings, 35 cặp số, 15 cấp phụ; không upload bảng nguồn. Checker read-only phát hiện 17 lượt token/16 ví dụ/mẫu bị ảnh hưởng trong 3 draft grammar (tổng 146 token/36 mẫu); báo từng ID/index, không sửa. Lô từ vựng 02 có câu khẳng định 明天 official130 nay phải hiệu chỉnh theo ảnh 129, cần rà các tài liệu khác, không sửa bản draft/ledger đã pin. 24/24 JS synthetic assertions PASS, Node CLI/runner mới chưa chạy; mặc định BLOCKED exit1, CI isolation exit0 không approval/source check. Baseline `21ce9417a75134cd2b83957d9d21a3512fa09b01ec5b3e47a7f38987b0092e6d` #194/#195 test jobs 144787204733/144787225801 completed/success, log production 2/2 Node tests mỗi job, 31 pending/BLOCKED/sourceCheck NOT_RUN; browser còn chạy lúc kiểm. Giữ crosswalk text historical và toàn bộ pins, draft/ledger (49+31 pending), catalog/runtime/candidate/Blueprint/IDs/schema learner/FSRS/deps/main/production. Không merge/deploy/migrate, 0đ. Tiếp theo exact CI, xác minh exact private PDF khi render/bytes khả dụng, rà toàn bộ 300 Pinyin/POS/cấp phụ từ ảnh public (lần này chỉ full Hanzi/order + 14 ô cảnh báo và 15 cấp phụ), thiết kế migration officialNumber riêng khỏi ID learner, cập nhật đồng bộ draft/Markdown/ledger với reset evidence sau khi giải quyết nguồn, phản biện độc lập/rights/audio/device/owner; tiếp tục 35 partial HSK1, không nhập. NOT IMPORTED / NOT APPROVED.

### Rà toàn bộ 300 hàng (2026-12-04)
[HSK1_VOCAB_FULL_VISUAL_REVIEW](HSK1_VOCAB_FULL_VISUAL_REVIEW.md) và snapshot riêng: Pinyin 299/300, POS 291 khớp/6 blank/3 khác, 15 cấp phụ/6 sense, 8 digest trang. Không thay snapshot/crosswalk đã ghim; migration BLOCKED, chưa xác nhận PDF private bytes. CI baseline #196/#197 completed/success, Node visual audit 2/2 mỗi test job. Xem hồ sơ mới trước khi rehearsal.
