# HSK1 — phản biện R3 và kiểm định chữ Hán/Pinyin theo nguồn
2026-12-04 · AI review draft · NOT IMPORTED / NOT APPROVED.

## Baseline đã xác minh
DEV `255c5d13688ebcc3eb18de90ff557f6c6270ecdd7c26e475d3edb23c8dc47c63`, PR #2 draft, [push #286](https://github.com/phavathag/phanvanthang/actions/runs/47354548411) và [PR #287](https://github.com/phavathag/phanvanthang/actions/runs/47354562144) completed/success, REST head_sha đúng exact SHA. 4/4 jobs success: test 145115488176/145115544143, browser 145115488641/145115544808. R3 Node test và CLI step success cả hai test jobs. Không gán cho SHA mới hoặc coi browser CI là audio/physical acceptance.

Đọc lại exact [R3 JSON](HSK1_READING_PILOT_02.json) blob `8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468` và [R2/R4 JSON](HSK1_READING_PILOT_01.json) blob `65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173`. Giữ cả hai pin, không sửa khóa hoặc dữ liệu chưa duyệt. Đây là phản biện AI trong phiên tiếp nối, không xác nhận độc lập hoặc chuyên gia.

## Phản biện R3 theo từng ô
Bank A 贵, B 买, C 冷, D 喝, E 本, F 点; điểm ✓ là lựa chọn tự nhiên nhất trong ngữ cảnh. Các nghĩa rộng ngoài chức năng cấp độ không bị coi là sai tiếng Trung chỉ vì không được chọn. Đánh giá lại 36 cặp:

| ID suffix | A 贵 | B 买 | C 冷 | D 喝 | E 本 | F 点 |
|---|---|---|---|---|---|---|
| example | Sai chức năng | Mua một ngụm không tự nhiên | Sai chức năng | ✓ Uống một ngụm nước | Sai chức năng | Gọi một ngụm nước không tự nhiên, động từ ngoài scope 点1 |
| 31 | ✓ Đánh giá giá | Không phù hợp ý giá tiền | Có thể dùng với 太…了 nhưng chuyển sang nhiệt độ, trái ngữ cảnh | Không phù hợp ý giá tiền | Sai chức năng | Nghĩa giờ không phù hợp |
| 32 | Không có vật định giá | Không phù hợp 很 và mệnh đề sau | ✓ Lạnh, lý do mặc thêm quần áo | Không phù hợp | Sai chức năng | Nghĩa giờ không phù hợp |
| 33 | Không phải lượng từ sách | Không phải lượng từ sách | Không phải lượng từ sách | Không phải lượng từ sách | ✓ Hai quyển | Không phải lượng từ sách |
| 34 | Không phải động từ giao dịch | ✓ Mua sách | Không phải động từ giao dịch | Không uống sách | Lượng từ đứng trong cụm 一本, không ở ô động từ | Nghĩa chọn/gọi có thể có trong ngữ cảnh khác; không phải chức năng 点1 cấp 1 và không tự nhiên ở câu này |
| 35 | Không biểu đạt giờ | Không biểu đạt giờ | Không biểu đạt giờ | Không biểu đạt giờ | Không biểu đạt giờ | ✓ Ba giờ rưỡi |

5/5 scored keys và demo vẫn là lựa chọn tốt nhất qua AI review. Chưa có bằng chứng phải đổi khóa; không khẳng định mọi chuỗi bị loại đều phi ngữ pháp. Các cải tiến biên tập đề xuất khi tạo revision được duyệt: ở 31 nhấn mạnh đây là đánh giá chủ quan trong lời nói, không dạy rằng 300 tệ luôn đắt; ở 32 nói mặc hai món quần áo, không suy chắc chắn hai lớp; ở 34 nêu rõ 一本 có danh từ 书 được tỉnh lược và phạm vi nghĩa 点1. Các câu khá dễ, phụ thuộc loại từ và loại trừ bank; chưa calibration hoặc thử người học. Không cập nhật draft pin chỉ để thay câu diễn đạt; giữ các gate pending.

### Bằng chứng từ vựng
Đọc lại 300 record HSK1 từ hsk3_all.json dòng 4–303. Đối chiếu extracted text đề cương và bản CC-CEDICT riêng của Project (CC BY-SA 4.0, [MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict)):
- 点1: PDF80 dòng 6437, official 33, level 1（3）, loại 量、（名）. Không suy động từ 点菜/点选 từ dòng này. CC-CEDICT dòng 124758 và [汉典 点](https://zdic.net/hans/%E7%82%B9), truy xuất index 2026-12-04, ghi nhận nhiều nghĩa, gồm đơn vị giờ và động từ chọn/gọi; vì vậy phân biệt đúng chức năng thay vì phủ nhận nghĩa động từ. PDF88 dòng 7334 có 点2 cấp 2（4） khác dòng; không suy toàn bộ phân chia nghĩa chỉ từ ordinal.
- 口: PDF82 dòng 6650 loại 名、量; CC-CEDICT dòng 18775 có lượng từ cho ngụm/miếng. Một ngụm nước trong demo hợp tiếng Trung; reference tiếng Việt của ID104 không liệt kê đầy đủ nghĩa này. Đề cương liệt kê từ loại, không xác định chính xác phạm vi mọi nghĩa lượng từ; giữ sense-scope pending, không tự sửa dữ liệu nguồn.
- 本1: PDF80 dòng 6362 loại 量, CC-CEDICT dòng 55849 có lượng từ cho sách; phù hợp 33 và 一本.
- 贵, 喝: PDF81 dòng 6530/6568; CC-CEDICT 103638/22699, chọn nghĩa đắt/uống đúng ngữ cảnh, không suy mọi nghĩa cùng cấp. 买/冷 tra CC-CEDICT 103705/12768.

## Khắc phục khoảng trống kiểm định
Checker R3 cũ kiểm shape chữ/Pinyin và vị trí □ nhưng không đối chiếu thanh điệu với source rows. File blob pin vẫn bảo vệ exact draft, nên không phải lỗi nhập runtime đã xảy ra. Thêm [checker lexical](../scripts/check-hsk1-reading-lexical.mjs) đọc cả R2/R3/R4 qua loader ghim hiện có; giữ validator cũ. Chế độ không đối số chỉ kiểm các draft đã ghim và báo sourceCheck NOT_RUN. Với --reference, nhận file cục bộ, giới hạn 8 MB, UTF-8 strict, dùng referenceProjection hiện có; kiểm SHA-256 projection 300 rows khớp pin `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466` từ HSK1_SOURCE_PROVENANCE. Không lưu/chuyển source hoặc in dữ liệu. Không coi projection hash là raw-byte identity.

So chữ Hán theo ID và Pinyin NFC/lowercase/bỏ dấu câu/spacing nhưng giữ dấu thanh. Dấu / trong Pinyin nguồn là tập cách đọc hợp lệ, không được đưa cả hai cách đọc vào cùng trường hiển thị. Dùng tập offset khả dĩ thay vì nhân tổ hợp. Đối với cloze, kiểm riêng chuỗi token và Pinyin hai bên □, phát hiện dời □ dù tổng Pinyin sau bỏ khoảng trắng vẫn giống. Không chấm phát âm, không kiểm chính tả khoảng cách từ, biến điệu thực nói, collocation hoặc đúng nghĩa bằng chương trình. Một số biến thể hợp lệ không có trong nguồn sẽ bị reject có chủ đích để reviewer xử lý, không tự sửa.

Actual text source audit: 300 rows parse được, JS thực chạy trên cả hai exact draft blobs và projection từ text hiển thị: 49/49 fields chữ Hán/Pinyin MATCH, 6 cloze fields, 169 token occurrences, 85 unique reference IDs (union, không cộng 66+35), 1 field có reading alternatives 谁. Không tính lại hash projection trong JS isolate (crypto unavailable), không khẳng định chế độ CLI --reference đã chạy hay bytes nguồn đã xác minh lượt này. Không đọc lại ZIP hoặc render PDF riêng; chỉ text.

18/18 core JS tests thực chạy, sau đó đọc lại exact checker/test blobs và chạy lại 18/18 function bodies, gồm same-total Pinyin shifted blank regression, NFC, alternate reading, tone/syllable, Hanzi, range, source shape, no output text. Bổ sung test thứ 19 cho Node hash mismatch, chưa chạy Node test runner/CLI local (container.exec ClientError); CI mới pending. Exact checker blob `055fd1b9263a54f916a6c418a5057b46180790f497802a610460813323841b72`, tests `d6cc026e860d3fc8e0c7e9f3cc4b33cf932942604a253613a291f91fbf50c941`. Không gọi synthetic cases là dữ liệu thật.

```sh
node --test tests/hsk1-reading-lexical-test.mjs
node scripts/check-hsk1-reading-lexical.mjs
node scripts/check-hsk1-reading-lexical.mjs --reference /private/hsk3_all.json
```

## Gate
Giữ 15/20 reading draft slots +2 demo, 5 language/Pinyin/fullSample/rights/owner pending ở từng draft, 21 reference mismatch, 5 ordering blockers +176 review flags và ledger A/B/C riêng. Dev.20.19 candidate/runtime, catalog/IDs, schema/learner data, deps/Blueprint/main/production giữ nguyên, 0đ; migration BLOCKED. Physical/audio/timing/owner/PR1 native pending. Tiếp theo exact CI, rồi R1 original draft với hình gốc có quyền rõ, kiểm nhận diện và accessibility; không dùng audio/ảnh đề mẫu chưa rõ quyền. Không merge/deploy/import.
