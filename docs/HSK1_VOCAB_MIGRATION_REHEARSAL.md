# HSK1 — diễn tập hiệu chỉnh ánh xạ số mục

2026-12-04 · IN-MEMORY REHEARSAL / MIGRATION BLOCKED / NOT IMPORTED / NOT APPROVED.

## Căn cứ và giới hạn

Dựa trên snapshot [đối chiếu visual](HSK1_VOCAB_VISUAL_AUDIT.md) và [đối chiếu đầy đủ](HSK1_VOCAB_FULL_VISUAL_REVIEW.md) đã ghim, không đọc lại PDF ở milestone này. Bản công khai có 300/300 identity với reference ID, 35 khác với text historical. PDF Project chưa xác minh bytes/ảnh với bản công khai. Các ô POS/Pinyin chỉ là metadata ứng viên, không sửa nội dung từ vựng. Không quyết định nguồn thay cho người vận hành.

## Diễn tập và whitelist

| Phạm vi | Mẫu | Token | Sửa số mục (giả lập) | Mẫu chịu ảnh hưởng |
|---|---:|---:|---:|---:|
| batch01 | 10 | 49 | 6 | 5 |
| batch02 | 8 | 27 | 2 | 2 |
| production | 18 | 70 | 9 | 9 |
| Tổng | 36 | 146 | 17 | 16 |

Chỉ 17 leaf `officialNumber` có căn cứ theo 35 cặp correction. Practice có thêm đúng một `parentRevision` dự kiến. Revert các leaf được phép rồi so canonical JSON toàn draft với bản gốc: mọi thay đổi ID, Hanzi/Pinyin, grammarOnly, nghĩa, câu hỏi/đáp án, rubric, hoặc leaf khác đều bị từ chối. Không cấp ID learner mới. 4 lượt 杯 grammar-only vẫn null. Candidate crosswalk format mới riêng, không tự nhận là v1 hay nguồn official đang hoạt động. Giữ source pin, 6 blank, 3 POS difference, 1 Pinyin difference, 15 cấp phụ, 6 sense. Không ép POS cho ô trống hoặc xóa biến thể.

Lô từ vựng02 Markdown: kiểm đủ 12 hàng bảng theo mapping text cũ; hai thay thế exact/unique: câu mô tả 明天/明年 và hàng 明天 130→129. Câu mô tả mới ghi rõ nguồn ảnh public và hạn chế PDF Project. Không sửa các hàng còn lại, learner IDs, câu ví dụ hoặc khóa; giữ prerequisite digest lô01. Snapshot ghi hai delta cụ thể. Các báo cáo lịch sử không được sửa như thể chưa từng có lỗi; cần rà toàn repo trước migration thật. Không phát hành candidate JSON hoặc Markdown đã đổi: chỉ trả đối tượng trong bộ nhớ, CLI chỉ in metadata.

## Hồ sơ kiểm định dự kiến

| Ledger | Record | Gate | Pending sau reset |
|---|---:|---:|---:|
| gapLedger | 45 | 4 | 49 |
| productionLedger | 27 | 4 | 31 |
| vocabLedger | 26 | 5 | 31 |
| Tổng | 98 | 13 | 111 |

Parent grammar revision dự kiến `bc4ef1e926dc21b324203df8c5b1908cabef05b948acf200fce0f28e406dcf58`; practice revision dự kiến `a375b1d29ace502dae47030d659473404978688b2e30ab2fcef314b8e8e6038d`; vocab02 Markdown digest dự kiến `ea37c9dd3b6ed08c5d9efac9d9a51ef5b3ecf0392342cc51610c9013ef26cc89`. Đây là mã băm của bản sao hypothetical, không phải pin đang sử dụng. Đặt lại tất cả status/evidence/revision trong 3 ledger chịu ảnh hưởng trên bản sao; không chấp nhận evidence cũ dù ID giữ nguyên. Lô từ vựng01 không đổi. Canonical hash sort object keys, giữ array order, UTF-8; vocab Markdown và catalog text dùng hash raw UTF-8 text. Không phải hash PDF, không kiểm duplicate raw JSON key.

## Kiểm thử

```sh
node scripts/check-hsk1-migration-rehearsal.mjs
node scripts/check-hsk1-migration-rehearsal.mjs --check-isolation
node --test tests/hsk1-migration-rehearsal-test.mjs
```

Default exit1 (BLOCKED); isolation exit0 nếu pin, whitelist và validators tích hợp đạt, exit2 nếu invalid/stale hoặc bất kỳ arg không hỗ trợ (kể cả --apply). Dùng snapshot metadata để phát hiện drift. CLI kiểm validators hiện có trên baseline, đối chiếu danh sách delta với buildImpact, rồi kiểm draft candidate bằng adapter v1 tạm thời chỉ trong bộ nhớ và ledger bằng crosswalk candidate thật; adapter không ghi/không được dùng làm pin. Việc chuyển đổi validator/schema chính thức vẫn là công việc riêng trước khi áp dụng. Không chứng minh nguồn, ngữ nghĩa, quyền hoặc QA thiết bị; sourceCheck NOT_RUN. Không có writeFile, importer, lệnh apply, learner data hay network. Lần này 30 core JS assertions đã chạy, Node runner/CLI tích hợp chờ CI.

## Checkpoint

Diễn tập migration officialNumber HSK1 chỉ trong bộ nhớ, không apply. Hồ sơ này + JSON metadata pin 13 input (12 file + text catalog), candidate crosswalk schema visual-v2 riêng chưa approved; giữ 35 mapping conflicts, 15 cấp phụ/6 sense, 6 blank POS/3 grouping/1 Pinyin. Từ 3 draft grammar, đổi giả lập đúng 17 officialNumber/16 mẫu trong 146 token/36 mẫu (6/2/9), không đổi ID/Hanzi/Pinyin/meaning/keys; 4 token 杯 grammar-only không đổi. Practice parentRevision đổi theo pin candidate. Lô từ vựng02 kiểm 12 hàng bảng, 2 thay thế text cụ thể (明天 129, 明年 128 theo ảnh public) và tính lại draft_sha256 giả lập; giữ prerequisite/candidate learner data. Hai ledger grammar 49+31 và vocab02 31 = 111 record/gate pending sau reset, bỏ evidence revision cũ (thử synthetic recorded→pending); không ghi hoặc repin file ledger thật. 30/30 core JS assertions PASS trên exact repo data, SHA-256 vector abc/empty PASS, whitelist reverse-delta, snapshot/pins/stale/evidence tests; Node runner và các validator tích hợp CLI mới chưa chạy. CLI read-only mặc định BLOCKED exit1, isolation exit0 chỉ kỹ thuật, --apply reject exit2; candidate adapter legacy trong bộ nhớ chỉ để chạy lại draft validators, không phải active source. Baseline `40657ca5e4faee75ef183cd3af8c7ad04ca694a1f4603e90227d0760648b4b12` #198/#199 test jobs 144796173550/144796196352 completed/success, log full visual Node 3/3 mỗi job, pinyin299/POS291, sourceCheck NOT_RUN/BLOCKED; #199 browser success, #198 browser còn chạy lúc kiểm. Không đọc lại PDF lần này, provenance public/private bytes vẫn NOT_VERIFIED; không suy nguồn Project đã khớp. Chỉ scope 3 JSON grammar và lô vocab02 Markdown/ledger, chưa quét mọi tài liệu; giữ historical snapshots và runtime/learner data/FSRS/backup/Blueprint/catalog/deps/main/production. Không merge/deploy/migrate, 0đ. Tiếp theo exact CI, sửa lỗi nếu đỏ, rà các tham chiếu lịch sử còn lại và xác minh ảnh/bytes PDF Project hoặc chốt nguồn public rõ ràng, sau đó mới xét áp dụng migration đồng bộ validator/Markdown/ledger. Tiếp tục 35 partial HSK1 (tách khỏi số mục đang tranh chấp), phản biện độc lập/rights/audio/device/owner. NOT IMPORTED / NOT APPROVED.
