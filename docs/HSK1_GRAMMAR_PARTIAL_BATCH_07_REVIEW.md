# HSK1 — hồ sơ rà soát partial07
2026-12-04 · AI EDITORIAL REVIEW / NOT IMPORTED / NOT APPROVED.

## Nguồn
Baseline e316c72c3b9b836f73d3c8df277aaa3fe349f0f85f02568327eb484660d32485. Dùng ảnh PDF387–388/trang in384–385 đã đọc milestone trước; không render lại hoặc xác minh byte identity public/private lượt này. Mở lại grammar private G14/57/64/65 và CC-CEDICT private 一下/不要/回/两/半/块/元/点/分; đối chiếu [Mango Languages — telling time](https://www.mangolanguages.com/resources/learn/grammar/mandarin-chinese/how-to-tell-time-using-the-clock-in-mandarin-chinese), [HanziStack — money](https://char.hanzistack.com/grammar/kuai-yuan-mao-jiao-money-amounts), [ChineseDict — tone changes](https://chinesedict.com/learn/tone-changes/) ngày 2026-12-04. Không dùng các nguồn ngoài quyết định cấp HSK; giữ giới hạn nguồn Project.
Mở lại 300 mục level1 hsk3_all.json, projection SHA-256 7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466, 61 bộ ba ID/Hanzi/Pinyin SHA-256 d31d3a752dc2ed5049629f1e05e5f904f8d1dac2e0ebdd350c96934a6fdc8315, 88 token khớp. Không sửa raw source hay upload toàn nguồn.

| Từ | CC-CEDICT, thanh gốc | Pinyin nguồn giữ trong draft | Lưu ý |
|---|---|---|---|
| 一下 | yī xià | yíxià | 一 đổi thanh trước thanh 4 trong cách đọc thông dụng; không coi dạng ghép là chính tả đã nghiệm thu. |
| 不要 | bù yào | búyào | 不 đổi thanh trước thanh 4 trong cách đọc thông dụng; không khẳng định mọi cách đọc ngữ cảnh. |
| 两点 | liǎng + diǎn (mục từ riêng) | liǎng diǎn | Hai thanh 3 liền nhau có biến điệu trong lời nói; không tự sửa bản ghép nguồn. |

Không phải xác minh toàn bộ cách đọc hoặc audio. Các giá/giờ đều giả định.

## Rà từng cặp
Prefix hsk1-grammar-partial-. AI editorial cùng workflow, chưa phản biện độc lập.
| Cặp | Nhận xét |
|---|---|
| 31-1 | 一下 không đếm đúng một lần; hỏi rõ cả 看一下. |
| 31-2 | Lời đề nghị nghe thử; thay nhiễu vô lý bằng nghe rồi nhắc lại. |
| 31-3 | 两回 đếm hai lần; 了 là trợ từ thể, 回 không phải quay về. |
| 32-1 | Trần thuật nơi học, không yêu cầu. |
| 32-2 | Trần thuật phủ định sở thích, không cấm đoán. |
| 32-3 | 是 là động từ trong vị ngữ 是学生. |
| 32-4 | Vị ngữ 九岁 nêu tuổi, chỉnh nhiễu câu hỏi. |
| 33-1 | Lời mời 请喝茶. |
| 33-2 | 不要 ngăn cản trong ngữ cảnh. |
| 33-3 | 吧 cuối lời đề nghị; sửa prompt/giải thích. |
| 34-1 | 两块钱 = 200 phân tiền. |
| 34-2 | 二十元 = 2000 phân tiền. |
| 34-3 | 五块八 = 580 phân tiền; thêm 5,80 vào dịch, làm rõ phép tính. |
| 34-4 | 一百元 = 10000 phân tiền. |
| 35-1 | 下午两点 = 14:00; 去 không nhất thiết là đến nơi, chỉnh dịch/prompt. |
| 35-2 | 晚上八点半 = 20:30. |
| 35-3 | 七点零三分 thiếu buổi; contextPeriod am và prompt nói rõ sáng. |
| 35-4 | 上午十点二十分 = 10:20. |

## Cải tiến kỹ thuật
Giữ source/ID/Hanzi/Pinyin/token/role/span/khóa/giá trị numeric; 6 câu hỏi sửa prompt/nhiễu (31-q-1/2,32-q-4,33-q-3,35-q-1/3), thêm giải thích tiền, 2 bản dịch. Numeric bổ sung contextPeriod cho 8 bài: null khi có buổi trong chữ Hán hoặc là giá, am/pm bắt buộc khi thiếu buổi. Hàm cũ mặc định sáng cho giờ trần và áp cùng công thức PM cho 12 giờ tối; hàm mới yêu cầu context và loại giờ 12 khỏi parser hẹp, không kết luận tiếng Trung không có cách nói 12 giờ. Tách helper kiểm phương án số, chuẩn hóa 5,8/5,80 thành cùng giá, từ chối giá vượt safe integer, giờ không hợp lệ; kiểm trực tiếp helper để anchor không che lỗi. Không phải parser tổng quát. Dữ liệu draft-only, không thay schema backup/runtime.

[Ledger](HSK1_GRAMMAR_PARTIAL_BATCH_07.review.json): 41 record (5 unit/18 example/18 question) + 5 gate, 46 pending. Revision a7be6616845f051c2e9233bad35dcfcc8f65edae341854aee716ac7e3e4d184a, 14 pin (draft, Markdown, 6 context JSON, 6 prior drafts). Canonical JSON sort keys, giữ array order, Markdown UTF-8. Pending evidence=[]/revision=null; recorded/needs-fix cần evidence đúng revision. Không repin giữ chứng cứ cũ; recorded không approval. Kiểm tra không xác thực quyền, âm thanh, PDF bytes, duplicate raw JSON keys hoặc evidence thủ công.

```sh
node scripts/check-hsk1-grammar-partial07.mjs
node --test tests/hsk1-grammar-partial07-test.mjs
node scripts/check-hsk1-grammar-partial07-review.mjs
node scripts/check-hsk1-grammar-partial07-review.mjs --check-isolation
node --test tests/hsk1-grammar-partial07-review-test.mjs
```
Default review exit1 BLOCKED; exit0 RECORDS COMPLETE / NOT APPROVAL; exit2 invalid/stale; isolation exit0 kỹ thuật. 35/35 partial có draft, không đóng toàn bộ tiểu dạng. Cần audit tổng hợp, phản biện độc lập, provenance, rights, audio, device, owner. NOT IMPORTED / NOT APPROVED.
