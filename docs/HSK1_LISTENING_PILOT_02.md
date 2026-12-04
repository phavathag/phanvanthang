# HSK1 — nghe hiểu L2, lô dự thảo 02
2026-12-04 · AI biên soạn gốc · SCRIPT ONLY · NOT IMPORTED / NOT APPROVED.

## Baseline và nguồn cấu trúc
Exact DEV HEAD `aa219c6cf4d811b7dde12b7003afa7f066805799a76efd97e431408c65a12872`, PR #2 draft. [Push #296](https://github.com/phavathag/phanvanthang/actions/runs/47368129926)/[PR #297](https://github.com/phavathag/phanvanthang/actions/runs/47368144321) REST head_sha đúng SHA, completed/success; 4/4 jobs. L1 Node test+CLI steps PASS cả hai test jobs. Phản biện riêng L1: [L1 review](HSK1_LISTENING_L1_REVIEW.md). Không gán baseline CI cho commit mới.

Mở lại [bản minh họa HSK1](https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf), xem screenshot PDF3 (trang in 2): L2 slots6–10, nghe một câu, ba lựa chọn A/B/C hiển thị Hanzi và Pinyin, một ví dụ. Không sao chép ví dụ; chỉ áp dụng cấu trúc quan sát. Không suy số lần nghe, timing, giọng, quy tắc quy đổi điểm hay full sample từ trang minh họa.

## Dữ liệu
[JSON draft](HSK1_LISTENING_PILOT_02.json), exact blob `8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385`: 5 câu có khóa dự thảo +1 demo, mỗi câu 3 lựa chọn lời đáp; 6 scripts +18 response fields, audio null. L1+L2 10/20 listening script slots +2 demo; 20/20 reading draft slots +3 demo, tổng 30/40 draft slots +5 demo; 0 audio files và 0 listening items nghiệm thu. Không phải bộ đề HSK1 hoàn chỉnh hay điểm HSK.

AI review cùng phiên về 18 cặp câu/lời đáp (mỗi ô theo ngữ cảnh, không coi mọi distractor là câu sai ngữ pháp):
| Mục | A | B | C |
|---|---|---|---|
| Demo | ✓ thứ trong tuần | giờ | địa điểm |
| 6 | địa điểm hiện tại | ✓ phương tiện đi viện | ngày trong tuần |
| 7 | ✓ không quen | vị trí bản thân | sở hữu sách |
| 8 | địa điểm mua | giá tiền | ✓ số lượng sách |
| 9 | ✓ giờ về | địa điểm hiện tại | phương tiện |
| 10 | vị trí áo | ✓ người sở hữu | số lượng áo |

5/5 scored keys +demo phù hợp qua review cùng phiên. Chủ điểm: thứ trong tuần, phương tiện, câu hỏi 吗, lượng từ sách, thời gian, sở hữu. Câu 7 có thể trả lời có/không trong thực tế nhưng chỉ một lời đáp trực tiếp trong bank. Câu 6 坐车 đi bằng xe, không nhất thiết taxi/ô tô riêng; câu 10 谁的 và 是我姐姐的 tỉnh lược danh từ 衣服 trong ngữ cảnh. Các distractor chủ yếu khác loại thông tin, dễ loại trừ, chưa đo độ phân hóa hoặc thử người học. Không phải thẩm định độc lập; cần phản biện phiên tiếp theo.

## Nguồn từ vựng và độ trùng
Đọc trực tiếp 300 rows HSK1 hsk3_all.json và extracted text PDF80–87 của 新版HSK考试大纲1219.pdf; 50 unique reference IDs và page locators, 78 lượt token. 家 ở PDF82 dòng 6591 bị watermark dính chữ, đã tìm lại exact dòng. 谁 có alternate shéi/shuí, dùng shéi trong câu 10. JS lexical core kiểm 24/24 Hanzi và Pinyin theo source (NFC/case/punctuation/spacing, giữ thanh; cho alternatives); 1 alternate field. Combined L1+L2 30/30 fields, 95 occurrences, 59 unique IDs, 1 alternate field. Không kiểm word-spacing tuyệt đối, sense scope đầy đủ, pronunciation thực tế hoặc sandhi. Local Python 3.13.5 đọc hsk3_all.json (1510941 bytes) và tính SHA256 projection [id,hanzi,pinyin,pos,level,meaning_vi] của 300 rows: MATCH pin `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466`, không upload source; chưa chạy Node --reference/ raw-byte identity.

Đọc lại 1672 dòng của 3 đề HSK1 tham khảo, 1028 string values; 6 L2 prompts có 0 exact normalized full-string matches; so với 61 fields của R1–R4 + L1 cũng 0 prompt matches. Một lời đáp ngắn phổ biến 星期五。 trùng trong source string, giữ vì là cụm ngôn ngữ thông dụng phù hợp câu hỏi. Không dò substring, không chứng minh độc lập hay quyền. Không copy đáp án hoặc bài đầy đủ.

## Kiểm định
[scripts/check-hsk1-listening-l2.mjs](../scripts/check-hsk1-listening-l2.mjs) blob `97a24a0d21d4498fbabccf805ab54a41d6f976a31d54ca0b5b7ded51e5d7d66e` pin manifest và prior L1/snapshot thông qua loaders hiện có. Kiểm slot/ID, shape, option bank, không echo hoặc trùng trong item, token reconstruction, audio null, script-only, không remote fallback, playbackCount null, 7 pending gates. Preview projection QA chỉ chứa ID, demo flag và lời đáp zh/pinyin; không transcript, answerId, feedback, IDs nguồn, audio hoặc scoring. JSON biên tập public không phải bảo mật đề thi; projection không được tích hợp runtime. Optional --reference xác minh projection pin và lexical match L1+L2; mặc định NOT_RUN.

16/16 core JS tests thực chạy trên exact final draft, prior, snapshot và mutations; thêm 17 Node tests (16 core +1 loader/slot/ID test) và CLI vào CI. Test blob `b5c1633d7e955c3fa66cf397b27290bd1f5035f948f1ac70b1b578b035b1fd4d`. Container.exec ClientError; Python local đọc nguồn được, nhưng không dựng full checkout để chạy Node loader/runner mới. CI exact commit L2 pending.

```sh
node --test tests/hsk1-listening-l2-test.mjs
node scripts/check-hsk1-listening-l2.mjs
node scripts/check-hsk1-listening-l2.mjs --reference /private/hsk3_all.json
```

## Blockers và bước tiếp theo
Local mounted HSK3.0.zip: 195985408 bytes vs expected 395322335, thiếu 199336927; Python zipfile.is_zipfile false. Không giải nén/repair/CRC, không kết luận bản gốc hỏng, không thay pin. Cần bản đầy đủ private. 7 L2 gates language/pinyin/accessibility/audio/fullSample/rights/owner pending; L1 8 và reading gates giữ nguyên. Dev.20.19 candidate/runtime/catalog/schema/learner data/Blueprint/deps/main/production không đổi; các ledger A/B/C và 21 reference mismatch/5 blockers+176 flags giữ riêng. Physical/audio/timing/owner/PR1 native pending; migration BLOCKED, 0đ. Không merge/deploy/import.
Tiếp theo exact CI L2, nếu xanh phản biện riêng L2 6×3 lựa chọn, collocation/sense/feedback; xây L3 original script-only dialogue matching shared picture bank theo minh họa và kiểm asset provenance. Chưa tự đặt số lần nghe hoặc timing. Audio cần quyền và nghiệm thu giọng/thiết bị thật. Không phát hành/scoring.

### Phản biện sau CI
#298/#299 exact SHA completed/success, 4/4 jobs; xem [L2 review](HSK1_LISTENING_L2_REVIEW.md) và [L3](HSK1_LISTENING_PILOT_03.md). Giữ exact manifest/keys, các gate pending.
