# HSK1 — rà soát biên tập 38 mẫu bổ sung
2026-12-04 · SAME-CONVERSATION AI EDITORIAL / NOT IMPORTED / NOT APPROVED.

## Phạm vi và căn cứ
Baseline c972afd82b67afbab36d5f354a781c1a08a78f149a83efa9c46bf47e061a8f27, đọc trực tiếp 4 JSON supplement đã pin, sense-index audit pin. #246/#247 test jobs 18 sense-index tests + CLI PASS; browser chưa hoàn tất lúc kiểm đầu. Không ghi đè 4 supplement hoặc hồ sơ bằng chứng đã ghim. Rà từng câu, ngữ cảnh, nghĩa, đáp án và nhiễu: 38/38 khóa hiện tại phù hợp ngữ nghĩa theo ngữ cảnh của bài (đánh giá AI, không phải chuyên gia hoặc independent review). 178/178 token và 87 ID khớp text 300 record level1 trong nguồn dự án; kiểm cục bộ CC-CEDICT: 哪里 na3 li3, 这里 zhe4 li3, 那里 na4 li5, 谁 shei2 (cũng shuí), 学生 xue2 sheng5, 这个 zhe4 ge5, 个 ge4, 块 và 面包. Không tự đổi source reading; các khác biệt 学生/那里 vẫn pending phát âm. [GB/T 16159-2012](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5645BD8DB9D8D73053AD3A2397E15E74), [văn bản mục 5.2](https://www.htu.edu.cn/yw/2018/1008/c14029a129573/page.htm): giữ thanh gốc 一/不 trong bản ghi chuẩn, chú thích biến điệu khi dạy phát âm. Đọc [trang HSK của đơn vị tổ chức](https://www.chinesetest.cn/hsk?lang=cn) và tìm nguồn giải thích chỉ số; chưa có bảng giải nghĩa cùng hệ chỉ số được xác minh mới, giữ sense-index pending. Không tuyên bố đọc lại toàn PDF hay tính lại projection hash lượt này. Không sao chép nguồn private.

9 đề xuất chỉnh sửa trên 9 mẫu: ngữ cảnh tuổi, hai nhóm nhiễu nghi vấn, hai phương án đại từ, ba chú thích dùng từ/Pinyin, một câu dịch. 29 giữ draft; không có thay đổi khóa, Hanzi, token, ID, span, trạng thái. JSON ghi before/after đầy đủ, CLI dựng preview trên bản sao trong bộ nhớ, không ghi nguồn. Đây là ứng viên sửa lỗi biên tập/độ rõ, không khẳng định tất cả bản gốc sai ngữ pháp.

## Rà soát theo ID
| ID | Khóa hiện tại | Nhận xét | Đề xuất |
|---|---|---|---|
| PREDICATE-01 | B: 怎么样 | 怎么样 trực tiếp hỏi đánh giá về toàn bộ trường; 你们 nằm trong định ngữ, 学校 là trung tâm chủ ngữ. Không cần 是. | retain-draft |
| PREDICATE-02 | A: 九 | Chỉ trong lời đáp đã xác lập đơn vị tuổi, 九 là phần vị ngữ theo cách phân tích đang dạy. Không coi số trần là mẫu sản sinh tự do; làm rõ ngữ cảnh người thân trả lời. | revise-draft |
| PREDICATE-03 | C: 来 | 来 là vị ngữ động từ, hướng tới điểm gặp do người tổ chức xác lập; nghĩa sẽ đến dựa vào ngữ cảnh. Không thay bằng nghĩa nhận làm việc. | retain-draft |
| PREDICATE-04 | B: 热 | 热 là vị ngữ của vế đối chiếu; 今天 là mốc thời gian. Không ép mọi cách phân tích chủ đề thời gian thành một nhãn duy nhất hoặc coi 很 bắt buộc. | retain-draft |
| INTERROGATIVE-01 | B: Tuổi của em gái | 多大 hỏi tuổi trong bối cảnh gia đình; kích thước là cách hiểu có thể có ở bối cảnh khác, không dùng nó làm đáp án mặc định. | retain-draft |
| INTERROGATIVE-02 | A: Giá của món quần áo kia | 多少钱 hỏi giá của chiếc áo đang chỉ; dịch áo phù hợp ngữ cảnh mặc dù 衣服 có phạm vi rộng hơn. | retain-draft |
| INTERROGATIVE-03 | C: Số giáo viên | 多少老师 hỏi số giáo viên. Phương án giờ học và học phí không cùng loại thông tin; thay bằng các số lượng trong trường. | revise-draft |
| INTERROGATIVE-04 | C: Số quả táo muốn mua | 几个苹果 hỏi số quả, không hỏi loại hoặc giá; giữ jǐ gè theo nguồn và chấp nhận biến thể nhẹ khi kiểm audio riêng. | retain-draft |
| INTERROGATIVE-05 | B: Quyển sách được chọn | 哪本书 chọn một quyển sách; số lượng, giá là thông tin khác. Giữ đối lập 哪/那 và không tổng quát hóa cấu trúc lượng từ. | retain-draft |
| INTERROGATIVE-06 | A: Nơi anh trai làm việc | 在哪儿上班 xác định nơi làm việc, không giờ bắt đầu hoặc tên người; giữ nǎr, không tách 儿 thành âm tiết riêng. | retain-draft |
| INTERROGATIVE-07 | B: Nơi người bạn cư trú | 住在哪里 hỏi nơi ở; nǎlǐ khớp nguồn và CC-CEDICT. Vị trí cụm nơi chốn khác với 在哪儿上班. | retain-draft |
| INTERROGATIVE-08 | C: Món muốn ăn | 什么 là tân ngữ của 吃, yêu cầu món ăn; không suy từ chức năng nghi vấn này ra mọi nghĩa của 什么. | retain-draft |
| INTERROGATIVE-09 | A: Người nào là giáo viên | 谁 đứng ở chủ ngữ, hỏi người; giữ shéi/shuí trong token, dùng shéi trong câu. Hai cách đọc của cùng một chữ 谁 không tạo thành hai mục từ độc lập trong bài này. | retain-draft |
| INTERROGATIVE-10 | A: Cách di chuyển đến trường | Ngữ cảnh đi học xác định hỏi phương tiện/cách thức. Sửa phương án lý do nghỉ học thành lý do đi học để đối chiếu đúng hai nghĩa 怎么. | revise-draft |
| INTERROGATIVE-11 | C: Lý do người nghe không uống trà | 不喝茶 và ngữ cảnh từ chối chỉ nguyên nhân; đáp án cách pha trà không đúng đối tượng. Không biến mọi 怎么不 thành quy tắc duy nhất. | retain-draft |
| INTERROGATIVE-12 | B: Nhận xét về quyển sách | 怎么样 hỏi đánh giá quyển sách trong bối cảnh đã đọc; không mặc định hỏi giá hoặc số trang. | retain-draft |
| PRONOUN-01 | B: Người giáo viên đang nói | 我 quy chiếu giáo viên đang tự giới thiệu; không phải người nghe hoặc giáo viên thứ ba. | retain-draft |
| PRONOUN-02 | A: Người bạn đang nghe | 你 quy chiếu một người nghe; câu với 吗 là câu hỏi có/không. Không quy mọi 你 là bất lịch sự. | retain-draft |
| PRONOUN-03 | C: Để xưng hô lịch sự với khách | 您 xưng hô lịch sự với khách; không chỉ nhiều người. Quy tắc 您们 giới hạn ở mẫu chuẩn cơ bản, không phủ nhận biến thể hiếm. | retain-draft |
| PRONOUN-04 | B: Người được nhắc đến, làm tân ngữ | 他 là tân ngữ của 认识. Câu viết và ngữ cảnh xác định người được nhắc; âm tā đơn độc không xác định được chữ. | retain-draft |
| PRONOUN-05 | A: Chị gái của người nói | 她 chỉ chị gái trong lời giới thiệu. Không dùng âm tā để ép chọn chữ 她 thay vì 他 hoặc 它. | retain-draft |
| PRONOUN-06 | C: Người nói và những người trong gia đình đi cùng | 我们 bao gồm người nói và gia đình đi cùng, loại người nghe theo ngữ cảnh. Bỏ từ báo hiệu nhiễu nhất thiết để lựa chọn tự nhiên hơn. | revise-draft |
| PRONOUN-07 | A: Nhóm đang được nói chuyện trực tiếp với | 你们 chỉ nhóm người nghe trực tiếp; 都 bao quát nhóm trong câu này. Sửa diễn đạt tiếng Việt ở phương án đúng cho rõ. | revise-draft |
| PRONOUN-08 | B: Nhóm học sinh khác được nhắc tới | 他们 chỉ nhóm học sinh khác gồm cả nam và nữ; không giới hạn toàn nam, không kiểm chữ bằng âm tāmen. | retain-draft |
| PRONOUN-09 | C: Chiếc điện thoại người nói đang cầm | 这 đứng độc lập trước 是, chỉ chiếc điện thoại đang cầm; không cần lượng từ trong cấu trúc này. | retain-draft |
| PRONOUN-10 | A: Người bố đang ở phía kia | 那 xác định bố ở phía kia; không phải 哪 hỏi lựa chọn. Khoảng cách chỉ là căn cứ của ngữ cảnh cụ thể. | retain-draft |
| PRONOUN-11 | B: Khu vực quanh người nói | 这儿 chỉ khu vực gần người nói. Giữ yī jiā trong bản ghi; bổ sung biến điệu yì jiā cho học phát âm, không thay token. | revise-draft |
| PRONOUN-12 | C: Nơi người bạn sống đã được chỉ ra | 那儿 chỉ nơi cư trú sau 住在. Làm rõ việc lược 的 trong 我朋友 là khả năng theo quan hệ/ngữ cảnh, không phải quy tắc mọi danh từ. | revise-draft |
| PRONOUN-13 | A: Phòng đọc nơi người nói đang đứng | 这里 chỉ phòng đọc; 多 trong 很多 chỉ lượng, không hỏi mức độ. Không nhập nghĩa nghi vấn vào mẫu này. | retain-draft |
| PRONOUN-14 | B: Nơi bố làm việc | 那里 chỉ nơi làm việc. Dữ liệu tham chiếu ghi nàlǐ, CC-CEDICT na4 li5; cần nói đúng nguồn và giữ biến thể chờ audio. | revise-draft |
| PRONOUN-15 | C: Nhóm táo đang được chỉ ở gần | 这些苹果 chỉ tập hợp táo gần người nói; 些 không cho số chính xác, không thêm 个 vào mẫu. | retain-draft |
| PRONOUN-16 | A: Nhóm quần áo ở phía kia đã được chỉ | 那些衣服 chỉ nhóm đã xác định; khác 哪些. Câu này không hỏi người nghe lựa chọn một nhóm chưa xác định. | retain-draft |
| CLASSIFIER-01 | B: Số quyển sách | 本 đếm sách trong 三本书; đáp án số người và số tiền không phù hợp danh từ trung tâm. | retain-draft |
| CLASSIFIER-02 | A: Từng quả táo | 个 đếm từng quả táo nguyên; không đếm miếng táo. 了 chỉ hành động đã xảy ra trong ngữ cảnh, không phải quy tắc thì. | retain-draft |
| CLASSIFIER-03 | C: Năm thành viên gia đình | 口 đếm thành viên gia đình trong 五口人; 家 là danh từ. Không khẳng định 口 là lượng từ duy nhất để nói số người. | retain-draft |
| CLASSIFIER-04 | A: Một miếng bánh mì | 块 đếm miếng bánh mì đã chia, khác giá tiền; CC-CEDICT ghi 面包 có thể đi với 块. Giữ yī kuài, giải thích yí kuài riêng. | retain-draft |
| CLASSIFIER-05 | C: Giá sáu tệ | 六块钱 là giá sáu tệ; tiền và miếng là hai chức năng. Chỉnh câu dịch tiếng Việt tự nhiên hơn, không đổi Hanzi. | revise-draft |
| CLASSIFIER-06 | B: Giá mười tệ | 十元 biểu đạt giá, không phải mười quyển sách hay mười giờ. 元 dùng cả nói và viết; 本 ở cụm 那本书 đếm sách. | retain-draft |

### Thay đổi đề xuất (chưa áp dụng vào nguồn)

- PREDICATE-02 · contextVi: Một phụ huynh đang trả lời câu hỏi về tuổi của hai người con; đơn vị tuổi đã được nêu rõ trước đó. → Một người hỏi tuổi của hai chị em trong gia đình; người trả lời nói về chị gái và em trai của mình. Câu hỏi trước đã xác lập đơn vị tuổi; đây là lời đáp rút gọn.
- INTERROGATIVE-03 · question.options: time: Số giờ học / price: Học phí / quantity: Số giáo viên → student-count: Số học sinh / class-count: Số lớp học / quantity: Số giáo viên
- INTERROGATIVE-10 · question.options: manner: Cách di chuyển đến trường / reason: Lý do nghỉ học / place: Tên trường → manner: Cách di chuyển đến trường / reason: Lý do người nghe đi đến trường / place: Tên trường
- PRONOUN-06 · question.options: Chỉ người bạn đang nghe / Người nói và người bạn đang nghe, nhất thiết phải có cả hai / Người nói và những người trong gia đình đi cùng → Chỉ người bạn đang nghe / Người nói và người bạn đang nghe / Người nói và những người trong gia đình đi cùng
- PRONOUN-07 · question.options: Nhóm đang được nói chuyện trực tiếp với / Nhóm có người nói nhưng không có người nghe / Một người đang nghe → Nhóm người đang nghe người nói / Nhóm có người nói nhưng không có người nghe / Một người đang nghe
- PRONOUN-11 · explanationVi: 这儿 chỉ nơi chốn đang được nói tới, làm thành phần nơi chốn trước 有; zhèr có âm cuốn lưỡi. Trong mẫu này có thể dùng 这里, nhưng không khẳng định mọi cách dùng thay thế hoàn toàn. → 这儿 chỉ nơi chốn đang được nói tới, làm thành phần nơi chốn trước 有; zhèr có âm cuốn lưỡi. Trong mẫu này có thể dùng 这里, nhưng không khẳng định mọi cách dùng thay thế hoàn toàn. Giữ yī jiā theo thanh gốc trong bản ghi; khi nói, 一 trước jiā thanh một thường đọc yì.
- PRONOUN-12 · explanationVi: 那儿 là nơi cư trú trong cụm 住在那儿. Dạng này minh họa vị trí sau động từ; nàr có âm cuốn lưỡi. 我朋友 là cách nói thân thuộc, có thể nói 我的朋友. → 那儿 là nơi cư trú trong cụm 住在那儿, minh họa cụm nơi chốn sau động từ; nàr có âm cuốn lưỡi. Trong khẩu ngữ, với quan hệ cá nhân như bạn bè, 的 có thể được lược trong 我朋友; 我的朋友 cũng dùng được. Không khái quát cho mọi danh từ.
- PRONOUN-14 · explanationVi: 那里 chỉ nơi làm việc đã xác định trong cụm 在那里 trước 工作. Nguồn HSK ghi nàlǐ; CC-CEDICT ghi na4 li5, giữ dạng nguồn trong bản nháp, không chấm biến thể trước khi duyệt audio. → 那里 chỉ nơi làm việc đã xác định trong cụm 在那里 trước 工作. Danh sách từ vựng tham chiếu của dự án ghi nàlǐ; CC-CEDICT ghi na4 li5. Giữ dạng nguồn trong bản nháp, không coi đây là xác nhận cách đọc chính thức của đề cương và không chấm biến thể trước khi duyệt audio.
- CLASSIFIER-05 · meaningVi: Cái bánh mì này giá sáu tệ. → Chiếc bánh mì này giá sáu tệ.

## Kiểm định và giới hạn
Bộ kiểm tra xác minh exact 38 row/38 MCQ, 5 Git blob SHA-256, ranh giới sense-index, khóa độc lập theo bảng biên tập, phạm vi patch allowlist, before exact, dạng phương án, khóa không đổi, 9 patch và 29 giữ draft. Preview chỉ trả Hanzi, context, prompt và options (cùng ID); không có bản dịch, giải thích, Pinyin hoặc khóa; context có thể gợi đáp án vì đây là luyện nhận diện có hướng dẫn, không phải đề thi HSK hoặc kiểm tra sản sinh/nói/nghe. Không tích hợp UI, không coi preview là kiểm nghiệm khả năng học. Core JS positive trên exact GitHub blobs, 19/19 mutation rejects, preview deterministic và không đổi input, source identity 178/178 PASS, 1 source mismatch reject. 23 Node tests dự kiến và CLI chờ CI mới; Node repo local chưa chạy do GitHub DNS. --reference kiểm projection SHA từ source private trước khi đối chiếu token. Không công bố dữ liệu private.

Giữ nguyên 288 pending audit v1 +14 predicate +30 interrogative +38 pronoun +18 classifier, reverse 30/35/9, 5 focus-gap/5 sense-index/25 sample-only. Không gộp inventory, không thêm bằng chứng nghiệm thu giả. Các patch đề xuất và mọi gate đều pending. 43/43 mục bốn nhóm có mẫu draft, không đóng coverage. Migration BLOCKED. Dev.20.19 candidate, Blueprint/catalog/schema/learner data/deps/main/production giữ nguyên, 0đ. Không merge/deploy/import.

```sh
node --test tests/hsk1-grammar-supplement-editorial-review-test.mjs
node scripts/check-hsk1-grammar-supplement-editorial-review.mjs
node scripts/check-hsk1-grammar-supplement-editorial-review.mjs --preview
node scripts/check-hsk1-grammar-supplement-editorial-review.mjs --reference /private/hsk3_all.json
```

Tiếp theo: kiểm CI exact HEAD, phản biện 9 patch và 29 mẫu giữ draft trong phiên riêng; nếu sửa thêm tạo successor revision có before/after và pin chính xác, không repin để giữ bằng chứng cũ. Chuẩn bị checklist provenance/rights/audio/device/owner; chưa tự phê duyệt.
