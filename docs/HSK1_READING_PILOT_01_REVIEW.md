# HSK1 reading pilot 01 — phản biện ngôn ngữ và Pinyin
2026-12-04 · AI review draft · NOT IMPORTED / NOT APPROVED.

## Exact input và bằng chứng
- DEV HEAD `0750a55a0d973e6880b08e6436342d778398e46dc6f75aab2f4fbe058316adf0`, PR #2 draft, base feature/alpha-offline-qa. [Push #282](https://github.com/phavathag/phanvanthang/actions/runs/47349593269) và [PR #283](https://github.com/phavathag/phanvanthang/actions/runs/47349607352) completed/success; REST run head_sha khớp exact HEAD. 4/4 jobs: test 145098194242/145098240898 và browser 145098194559/145098241605. Step Node reading-pilot test và CLI đều success ở cả hai test jobs. Không suy kết quả CI cho commit review mới, không xác nhận audio hoặc thiết bị thật.
- Exact [draft JSON](HSK1_READING_PILOT_01.json), Git blob `65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173`; phạm vi R2/R4. Đọc lại toàn bộ 10 scored items, demo, lựa chọn, Pinyin và feedback. Phản biện AI trong phiên tiếp nối, không phải thẩm định chuyên gia hoặc bằng chứng độc lập về quyền.
- Đọc trực tiếp 300 rows HSK1 từ hsk3_all.json, dòng 4–303, Project HSK. JS thực chạy trên text rows parse được: 300/300; 66/66 reference IDs có mặt; 122 lượt token, 37/37 fields tái tạo đúng mặt chữ sau bỏ dấu câu. Pinyin so NFC, lowercase, bỏ punctuation/spacing (không bỏ dấu thanh): 36/37 khớp nguyên chuỗi nối, 1 khác do nguồn liệt kê shéi/shuí. Tách từng lựa chọn đọc tại dấu / theo token rồi so lại: 37/37 khớp một chuỗi cho phép. Không suy kết quả đó là kiểm định khoảng cách từ, âm thanh, mọi biến điệu hoặc nghĩa từ điển. Không chạy lại Node repository CLI tại local trong lượt này.
- Tra mục CC-CEDICT (bản Project 2026-11-30, CC BY-SA 4.0, [MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict)) và extracted text chính thức tại các locator dưới; đối chiếu [汉典 谁](https://zdic.net/hans/%E8%B0%81) ngày 2026-12-04. Không render lại PDF riêng hay mở full sample ZIP. Không đưa private source vào repo, không sao chép định nghĩa dài.

## Đối chiếu ngữ nghĩa theo ID
Mọi ID dưới có prefix `pvt-hsk1-reading-pilot01-`. Đánh giá một đáp án tốt nhất trong tập lựa chọn đã cho, không suy câu nói chỉ có một đáp lời khả dĩ ngoài ngữ cảnh. Bảng là kết luận AI thủ công, không phải kết quả chấm tự động.

| ID suffix | Khóa hiện tại | Căn cứ và phản biện |
|---|---|---|
| r2-example | A | Hỏi điện thoại của ai; lời đáp xác định sở hữu. Giữ demo không điểm, không cho A tái sử dụng trong 5 câu scored. |
| r2-26 | D | Câu hỏi 是…吗 xác nhận nghề/vai trò; lời đáp phủ định và nêu học sinh. Các đáp án thời gian, giá, địa điểm, món ăn không trả lời câu hỏi này. Học sinh có thể là sinh viên tùy ngữ cảnh; feedback hiện tại không sai nhưng không giới hạn nghĩa của 学生. |
| r2-27 | F | 几点 hỏi giờ, 下午五点 xác định thời điểm. Không nhầm số tiền hai mươi với giờ. |
| r2-28 | C | 多少钱 hỏi giá; 二十块 là 20 tệ trong ngữ cảnh giá, không phải 20 miếng. |
| r2-29 | B | 在哪儿工作 hỏi địa điểm làm việc, 在医院 là lời đáp rút gọn hợp lệ. Không suy mẹ làm bác sĩ. |
| r2-30 | E | 喜欢吃什么 hỏi món thích ăn; 饺子 là câu đáp rút gọn hợp lệ. |
| r4-36 | A | 下午回家 nêu đích đến; 家 đúng, hai địa điểm còn lại không có bằng chứng. |
| r4-37 | C | 不喝茶 đối lập 喝牛奶; 牛奶 là đáp án được xác nhận trực tiếp. Nước không được đề cập; không suy người bố không bao giờ uống nước. Feedback có thể diễn đạt cụ thể là sữa bò. |
| r4-38 | B | 在家看书 cho biết địa điểm đọc; 学校/饭店 không có bằng chứng. |
| r4-39 | C | 两只猫 là hai con mèo; 没有狗 chỉ phủ định có chó. Không cộng số động vật. |
| r4-40 | B | 下午休息 khớp câu hỏi 什么时候; 上午 có tiết học, 中午 không có thông tin. |

10/10 scored keys và demo được AI xác nhận hợp lý theo nội dung; không thấy khóa sai hoặc lựa chọn thứ hai có bằng chứng tương đương. Không đổi khóa, ngữ liệu, feedback hoặc blob. R2 phân biệt loại thông tin rất rõ, có thể giải bằng loại đáp án; R4 đều dựa trên thông tin trực tiếp. Đây là giới hạn độ phân hóa của pilot, chưa có dữ liệu người học hoặc calibration. Khi biên soạn tiếp, đa dạng hóa ngữ cảnh và distractors nhưng chỉ dùng từ/ngữ pháp đúng phạm vi; không tăng độ khó giả bằng câu mơ hồ.

## Pinyin: các điểm cần lưu khi review
| Mục | Locator | Quyết định trong phạm vi bản thảo |
|---|---|---|
| 谁 | Reference ID 181; PDF84, dòng 6878, official 181; CC-CEDICT dòng 101738; 汉典 ở trên | shéi là cách đọc hợp lệ trong demo; shuí cũng có căn cứ. Không đòi hiển thị cả hai trong một câu, không coi biến thể là lỗi. |
| 学生 | Reference ID 248; PDF86, dòng 7071, official 248; CC-CEDICT dòng 31837 | Đề cương ghi xuéshēng, từ điển ghi xue2 sheng5. Giữ xuéshēng trong draft theo nguồn ưu tiên; cách đọc thanh nhẹ được ghi nhận riêng, không kết luận audio nào đã đạt. |
| 下雨 | Reference ID 227; PDF85, dòng 7025, official 230; CC-CEDICT dòng 2104 | xià yǔ theo đề cương; số thứ tự official khác ID nguồn. Không tự đổi ID. |
| 多少 | Reference ID 47; CC-CEDICT dòng 27435–27436 | duōshao đúng chức năng hỏi giá trong R2-28; không bắt mọi nghĩa của 多少 đọc thanh nhẹ. |
| 哪儿 / 这个 / 时候 / 休息 / 下班 | CC-CEDICT dòng 21863 / 107968 / 53578 / 6903 / 2030 | nǎr, zhège, shíhou, xiūxi, xiàbān phù hợp ngữ cảnh; 儿 hóa không là âm tiết riêng. |
| 不, 五点, 两只 | Đọc text hsk3_all.json và draft | Bù là thanh gốc, thực nói trước shì có biến điệu bú; wǔ diǎn hai thanh 3 có biến điệu tùy cụm, liǎng trước zhī không đổi sang thanh 2 theo quy tắc 3+3. Không ghi đè lexical Pinyin bằng biến điệu; audio chưa kiểm. |

Kết luận so sánh Pinyin theo nguồn không xác nhận toàn bộ chính tả/word spacing hoặc ngữ âm thực tế. Cần review đối chiếu đầy đủ PDF/đề mẫu, đánh giá ngữ nghĩa cấp độ và quyền phân phối riêng.

## Gate và bước tiếp theo
Giữ nguyên năm gate languageReview, pinyinReview, fullSample, rights, owner = pending trong JSON. Báo cáo này bổ sung bằng chứng review, không tự phê duyệt. Không coi 10 câu là đề đủ HSK1 hay điểm HSK. R1/R3 và bốn phần nghe chưa soạn; ưu tiên R3 draft gốc (5 câu điền từ), kiểm uniqueness theo từng option và từ vựng/grammar; R1/listening cần hình/audio có quyền rõ, không chép minh họa. Xác minh full sample thật trước khi phát hành. 21 reference exams mismatch, 5 ordering blockers +176 review flags và các ledger HSK1 giữ nguyên. Candidate Dev.20.19, runtime, catalog/IDs, schema/learner data, dependency, Blueprint, main/production giữ nguyên. Chi phí tăng 0đ; physical/audio/timing/owner/PR1 native pending; migration BLOCKED. Không merge/deploy/import.
