# Đối chiếu ngược chức năng ngữ pháp HSK2 — kế hoạch biên tập
2026-12-04 · TEXT PLAN / NOT IMPORTED / NOT APPROVED.

## Phạm vi
Đọc lại text đề cương Project `新版HSK考试大纲1219.pdf` PDF389–391 (in386–388), nguồn `hsk3_0_grammar_curriculum_hsk2_v1.json` đủ 2398 dòng, và các mục liên quan trong nguồn HSK1 v2.0.0. Đối chiếu hai bảng scope đã lưu. Mã R2-page-nn là đơn vị nội bộ do biên tập chia, không phải official ordinal hoặc ID learner. Chưa kiểm hình trang (container lỗi; Files trả pointer, chưa xem được ảnh) và chưa xác minh nghĩa các chỉ số bằng ảnh. Không sao chép bài giảng/đáp án hoặc file private.
- direct: có mục dạy chính trong nguồn HSK2, vẫn cần kiểm ví dụ/ý nghĩa.
- partial: có nội dung liên quan HSK2 nhưng cần tách, bổ sung hoặc xác minh; có thể liên kết thêm nguồn HSK1.
- transfer: có mục nguồn HSK1 đã phân split/extension với căn cứ ở HSK2, chưa thấy mục tương ứng riêng ở nguồn HSK2; chỉ chuyển chức năng sau review, không chuyển nguyên bài, không đổi ID học tập.
- gap: chưa thấy mục dạy riêng hoặc đủ căn cứ liên kết trong hai nguồn, có thể xuất hiện gián tiếp trong ví dụ. Cần soạn gốc hoặc xác minh trước.
Mọi unit là kế hoạch chưa duyệt. Không dùng số đếm làm tỷ lệ hoàn thành giáo trình.

## Bảng theo trang
### PDF 389 (in 386)

| ID local | Chức năng | Trạng thái | ID nguồn | Hướng biên tập |
|---|---|---|---|---|
| R2-389-01 | Hậu tố phương vị 面 | transfer | HSK1-G05 | Tách khỏi —边 cấp 1. |
| R2-389-02 | Danh từ phương vị 左/右 | transfer | HSK1-G05 | Tách nhóm phương vị, bổ sung cách dùng. |
| R2-389-03 | Lặp động từ AA/A一A/A了A | direct | HSK2-G03 | Không gọi A了A là thì quá khứ. |
| R2-389-04 | Lặp động từ ABAB | direct | HSK2-G04 | Rà quy tắc thanh nhẹ. |
| R2-389-05 | Năng nguyện 可能 | direct | HSK2-G16 | Rà nghĩa dự đoán và phủ định. |
| R2-389-06 | Từ ly hợp | partial | HSK2-G19 | Giữ 帮忙/游泳/跳舞/跑步; tách 见面 HSK3. |
| R2-389-07 | Hỏi nguyên nhân 为什么 | direct | HSK2-G08 | Phân biệt hỏi và trả lời. |
| R2-389-08 | Đại từ 自己 | gap | — | Xuất hiện trong ví dụ G04 nhưng chưa có mục dạy phản thân riêng. |
| R2-389-09 | Chỉ thị 那么/这么 | partial | HSK2-G62 | Bổ sung dùng chỉ mức độ ngoài so sánh. |
| R2-389-10 | Chỉ thị 那样/这样 | gap | — | Bổ sung chỉ cách thức và phân biệt mức độ. |
| R2-389-11 | Đại từ 每 | direct | HSK2-G07 | Không coi 都 luôn bắt buộc. |
| R2-389-12 | Lặp tính từ AA | direct | HSK2-G05 | Rà điều kiện lặp và 的/地. |
| R2-389-13 | Lặp tính từ AABB | direct | HSK2-G05 | Rà loại tính từ và thanh điệu. |
| R2-389-14 | Số từ 万 | gap | — | Bổ sung hàng vạn và cách đọc 零. |
| R2-389-15 | Số từ 好多 | gap | — | Dạy lượng, phân biệt 好 phó từ. |
| R2-389-16 | Số từ 多 | partial | HSK2-G10 | Tách hai số liền kề và 左右. |
| R2-389-17 | Danh lượng từ 条/位 | partial | HSK2-G09 | Tách các lượng từ cấp 1/3. |
| R2-389-18 | Danh lượng từ 间/名 | gap | — | Dạy kết hợp danh từ tương thích. |
| R2-389-19 | Danh lượng từ 包 | gap | — | Phân biệt lượng từ và danh từ. |
| R2-389-20 | Động lượng từ 次 | partial | HSK1-G14, HSK2-G09, HSK2-G56 | Tách 遍 HSK3; kiểm vị trí tân ngữ. |
| R2-389-21 | Phó từ mức độ 多/好 | gap | — | Không lấy 多 nghi vấn hoặc bổ ngữ thay cho phó từ mức độ. |
| R2-389-22 | Phó từ mức độ 最 | transfer | HSK1-G23 | Chuyển khỏi nguồn cấp 1. |
| R2-389-23 | Phó từ phạm vi 一起 | transfer | HSK1-G27 | Chuyển mẫu cùng hành động. |
| R2-389-24 | Phó từ thời gian 还2 | partial | HSK2-G21, HSK2-G25 | Phân biệt 还1/还3. |
| R2-389-25 | Phó từ thời gian 已经 | partial | HSK2-G21 | Không yêu cầu luôn dùng hai 了. |
| R2-389-26 | Phó từ thời gian 有时（候） | partial | HSK2-G29 | Tách 总是 HSK3. |
| R2-389-27 | Phó từ 快/快要 | transfer | HSK1-G62 | Chuyển mẫu sắp xảy ra. |
| R2-389-28 | Phó từ 正 | transfer | HSK1-G61 | Tách khỏi 在/正在 cấp 1. |
| R2-389-29 | Phó từ tần suất 常/经常 | partial | HSK1-G26, HSK2-G29 | Tách 常常 cấp 3, bổ sung 常. |
| R2-389-30 | Phó từ phủ định 别 | transfer | HSK1-G57 | Tách khỏi 不要. |
| R2-389-31 | Phó từ liên kết 再2 | partial | HSK1-G26, HSK2-G20 | Đối chiếu nghĩa 再1/再2 và 又. |
| R2-389-32 | Phó từ liên kết 就1 | partial | HSK2-G23 | Chưa đủ căn cứ chức năng theo chỉ số. |
| R2-389-33 | Phó từ ngữ khí 都2 | gap | — | Không lấy 都1 làm căn cứ đã dạy. |
| R2-389-34 | Phó từ ngữ khí 就2 | partial | HSK2-G23 | Cần xác minh riêng nghĩa và ví dụ. |
| R2-389-35 | Phó từ ngữ khí 还是1 | gap | — | Không đồng nhất với 还是 nối vế. |
| R2-389-36 | Giới từ 从1 | direct | HSK2-G38 | Mốc thời gian/nơi chốn. |
| R2-389-37 | Giới từ 往 | direct | HSK2-G36 | Chỉ hướng; thay ví dụ chứa 然后. |
| R2-389-38 | Giới từ 从2 | direct | HSK2-G38 | Đường đi/điểm xuất phát; đối chiếu chỉ số. |
| R2-389-39 | Giới từ 给 | transfer | HSK1-G29 | Phân biệt động từ 给. |
| R2-389-40 | Giới từ 比 | partial | HSK2-G59 | Tách 不比 cấp 3. |
| R2-389-41 | Giới từ 跟1 | transfer | HSK1-G30 | Phân biệt 跟2 nối thành phần. |
| R2-389-42 | Giới từ 因为1 | gap | — | Cần dạy chức năng dẫn nguyên nhân, khác liên từ. |
| R2-389-43 | Liên từ 跟2 | gap | — | Không đồng nhất với giới từ 跟1. |
| R2-389-44 | Liên từ 但/但是 | transfer | HSK1-G35 | Chuyển 但是 và bổ sung 但. |
| R2-389-45 | Liên từ 那 | gap | — | Phân biệt với đại từ chỉ thị 那. |
| R2-389-46 | Liên từ 虽然 | partial | HSK2-G68 | Tách 可是 cấp 3. |
| R2-389-47 | Liên từ 还是2 | transfer | HSK1-G33 | Tách 或者 cấp 3. |
| R2-389-48 | Liên từ 因为2/所以 | transfer | HSK1-G34 | Không bắt buộc cả hai trong mọi câu. |
| R2-389-49 | Trợ từ kết cấu 得 | direct | HSK2-G13, HSK2-G52 | Phân biệt de/děi. |
| R2-389-50 | Trợ từ kết cấu 地 | direct | HSK2-G12 | Không khẳng định mọi trạng ngữ bắt buộc có 地. |
| R2-389-51 | Trợ từ động thái 过 | direct | HSK2-G43 | Nghĩa trải nghiệm. |
| R2-389-52 | Trợ từ động thái 着 | direct | HSK2-G45 | Phân biệt zhe với âm khác theo chức năng. |
| R2-389-53 | Trợ từ ngữ khí 呢4 | partial | HSK2-G21 | Xác minh riêng nghĩa theo chỉ số. |
| R2-389-54 | Trợ từ ngữ khí 吧2 | transfer | HSK1-G39 | Tách suy đoán/đề nghị, xác minh chỉ số. |
| R2-389-55 | Trợ từ ngữ khí 的2 | gap | — | Không đồng nhất với 的1 hay mọi mẫu 是…的. |
| R2-389-56 | Trợ từ ngữ khí 啊1 | gap | — | Bổ sung ngữ cảnh và biến thể phát âm. |
| R2-389-57 | Cụm động–bổ 1 | partial | HSK2-G49, HSK2-G50, HSK2-G51, HSK2-G52, HSK2-G57 | Hệ thống hóa kiểu cụm, tách chức năng ngoài cấp. |

### PDF 390 (in 387)

| ID local | Chức năng | Trạng thái | ID nguồn | Hướng biên tập |
|---|---|---|---|---|
| R2-390-01 | Cụm chữ 的 | transfer | HSK1-G36 | Chuyển chức năng tỉnh lược. |
| R2-390-02 | Cụm liên vị | gap | — | Phân biệt cụm với câu liên động cấp 1. |
| R2-390-03 | Cụm kiêm ngữ | partial | HSK2-G66 | Có câu kiêm ngữ, cần dạy nhận diện cụm. |
| R2-390-04 | Cụm danh từ theo chức năng | gap | — | Bổ sung khả năng làm thành phần câu. |
| R2-390-05 | Cụm động từ theo chức năng | gap | — | Bổ sung chức năng cú pháp. |
| R2-390-06 | Cụm tính từ theo chức năng | gap | — | Bổ sung chức năng cú pháp. |
| R2-390-07 | Cụm cố định 什么的 | gap | — | Bổ sung cách nêu ví dụ không liệt kê hết. |
| R2-390-08 | Mẫu 还是……吧 | gap | — | Khuyên/chọn phương án, khác câu hỏi lựa chọn. |
| R2-390-09 | Mẫu 要/快要/就要……了 | transfer | HSK1-G62 | Bổ sung 就要 và rà thời điểm. |
| R2-390-10 | Mẫu 都……了 | gap | — | Ngữ khí nhấn mạnh, khác 都1. |
| R2-390-11 | Chủ ngữ chịu tác động | gap | — | Phân biệt đề ngữ và tân ngữ đưa lên đầu. |
| R2-390-12 | Cụm danh từ làm vị ngữ | gap | — | Bổ sung chức năng cấp 2 riêng. |
| R2-390-13 | Định ngữ mở rộng | direct | HSK2-G11 | Động từ/cụm động từ/cụm chủ–vị. |
| R2-390-14 | Bổ ngữ kết quả 1 | partial | HSK2-G49, HSK2-G50, HSK2-G51 | Giữ 错/懂/好/完, bổ sung 会; tách 到. |
| R2-390-15 | Xu hướng đơn 来/去 | partial | HSK2-G57, HSK2-G58 | Giữ nghĩa hướng thật, kiểm trật tự tân ngữ. |
| R2-390-16 | Xu hướng đơn 上/下/进/出/过/回 | partial | HSK2-G57 | Bổ sung từng mẫu độc lập. |
| R2-390-17 | Xu hướng phức hợp | partial | HSK2-G57, HSK2-G58 | Bổ sung đủ nhóm hướng thật, không gán nghĩa mở rộng. |
| R2-390-18 | Bổ ngữ trạng thái 1 | direct | HSK2-G13, HSK2-G52 | V得+cụm tính từ; tách trọng động. |
| R2-390-19 | Bổ ngữ số lượng — thời gian kéo dài | partial | HSK2-G54, HSK2-G55 | Tách trọng động, kiểm từ ly hợp. |
| R2-390-20 | Bổ ngữ số lượng sau tính từ | partial | HSK1-G13, HSK2-G28, HSK2-G60 | Làm rõ mẫu ngoài so sánh. |
| R2-390-21 | Câu chủ–vị làm vị ngữ | gap | — | Phân biệt chủ ngữ chịu tác động. |
| R2-390-22 | Câu hỏi lựa chọn 还是 | transfer | HSK1-G33 | Chuyển đúng chức năng. |
| R2-390-23 | Câu cầu khiến với 别 | transfer | HSK1-G57 | Tách khỏi 不要. |
| R2-390-24 | Câu 是2 | gap | — | Thuyết minh/đặc trưng, phân biệt 是1. |
| R2-390-25 | Câu 有2 | gap | — | Nghĩa đạt đến lượng/mức độ, khác sở hữu/tồn tại. |
| R2-390-26 | Câu tồn hiện với 着 | direct | HSK2-G46 | Lượng từ tùy trường hợp. |
| R2-390-27 | So sánh hơn cơ bản | partial | HSK2-G59 | Tách 不比. |
| R2-390-28 | So sánh với bổ ngữ | direct | HSK2-G60 | Rà chênh lệch số lượng/mức độ. |
| R2-390-29 | So sánh 有/没有 | partial | HSK2-G62 | Bổ sung dạng 有; tách 不比. |
| R2-390-30 | So sánh kết hợp trạng thái | partial | HSK2-G61 | Hai trật tự 比/得; tách trọng động. |
| R2-390-31 | Mẫu 是……的 nhấn mạnh | direct | HSK2-G64 | Thời gian/nơi chốn/cách thức/người thực hiện. |

### PDF 391 (in 388)

| ID local | Chức năng | Trạng thái | ID nguồn | Hướng biên tập |
|---|---|---|---|---|
| R2-391-01 | Câu kiêm ngữ 1 | direct | HSK2-G66 | Chức năng sai khiến 请/叫/让. |
| R2-391-02 | Câu hai tân ngữ 2 | gap | — | V给 + người + vật; khác giới từ 给. |
| R2-391-03 | Câu phức lựa chọn | transfer | HSK1-G33 | Mở rộng mẫu hỏi lựa chọn sang hai vế. |
| R2-391-04 | Câu phức chuyển ngoặt | partial | HSK2-G68 | Giữ 虽然……但是……, tách 可是. |
| R2-391-05 | Câu phức nhân quả | transfer | HSK1-G34 | Chuyển 因为……所以……; sửa quy tắc tuyệt đối. |
| R2-391-06 | Câu rút gọn 一……就…… | gap | — | Không lấy V1了就V2 ở HSK3 thay thế. |
| R2-391-07 | Thể duy trì trạng thái với 着 | partial | HSK2-G45, HSK2-G46 | Tách rõ trạng thái và hành động. |
| R2-391-08 | Thể duy trì hành động với 着 | partial | HSK2-G45 | Bổ sung ví dụ, không nhập V1着V2 HSK3. |
| R2-391-09 | Thể trải nghiệm với 过 | direct | HSK2-G43 | Tách khỏi 了. |
| R2-391-10 | Số thứ tự 2 — số từ + lượng từ | gap | — | Xác minh ngữ cảnh đánh số; khác 第+ số. |
| R2-391-11 | Số ước lượng với 几 | partial | HSK2-G10 | Nguồn G10 chưa dạy riêng 几; liên kết nhóm để bổ sung, không coi đã có. |
| R2-391-12 | Số ước lượng — số + 多 + lượng từ | partial | HSK2-G10 | Tách các mẫu ngoài cấp. |
| R2-391-13 | Số ước lượng — số + lượng từ + 多 | partial | HSK2-G10 | Kiểm điều kiện và ngữ cảnh. |

## Kết quả
| Trang PDF | Direct | Partial | Transfer | Gap |
|---|---:|---:|---:|---:|
| 389 | 14 | 16 | 13 | 14 |
| 390 | 5 | 10 | 4 | 12 |
| 391 | 2 | 6 | 2 | 3 |
| Tổng | 21 | 32 | 19 | 29 |

101 unit biên tập; 16/66 ID nguồn HSK1 và 39/75 ID nguồn HSK2 được liên kết, không phải độ phủ đã xác minh. Các ID không liên kết có thể là mở rộng, ôn lại hoặc chưa rõ. Gap ưu tiên: đại từ/phó từ/trợ từ theo chức năng, cụm từ, chủ ngữ/vị ngữ, câu hai tân ngữ và mẫu rút gọn. Lập lô mới sau khi xử lý gap HSK1, dùng ví dụ gốc, tách standard/sandhi, từ vựng đã học, rubric và độc lập phản biện. Không tự chuyển hoặc nhập nội dung.

## Kiểm định
```sh
node scripts/check-hsk2-grammar-reverse.mjs
node --test tests/hsk2-grammar-reverse-test.mjs
```
Read-only: kiểm đủ 101 local ID theo 57/31/13, hai scope đã có, pin SHA nguồn HSK1 bytes theo hồ sơ trước và HSK2 canonical JSON theo hồ sơ trước, cấm liên kết ID không có căn cứ HSK2. Direct chỉ core HSK2; transfer chỉ ID HSK1 split/extension có trang HSK2; partial có ít nhất một link HSK2 core/split; gap không link. Không tự kiểm chứng ý nghĩa từng link, số điểm official, nguồn private hoặc ảnh trang. Exit 2 sai; exit 0 chỉ integrity. sourceCheck NOT_RUN, luôn NOT IMPORTED / NOT APPROVED.

## Checkpoint
Đối chiếu ngược HSK2 theo text PDF389–391 (in386–388), đã đọc riêng đủ 2398 dòng HSK2 v1.0.0, khắc phục lỗi ghép JSON trước; đọc riêng HSK1 để rà nguồn chuyển cấp. Hồ sơ này + JSON có 101 unit biên tập (57/31/13), 21 direct / 32 partial / 19 transfer / 29 gap; 16 ID nguồn HSK1 và 39 ID nguồn HSK2 được liên kết. Transfer chỉ là ứng viên tái biên tập từ HSK1 đã gắn split/extension có căn cứ trang HSK2, không chuyển nguyên bài hoặc đổi ID; gap là chưa thấy mục dạy riêng, không phải khẳng định thiếu trong mọi tài liệu. Không suy unit thành số điểm official hay độ phủ đã nghiệm thu. Checker kiểm đủ ID, page, pin nguồn hai scope và cấm link sai cấp; CLI gọi cả hai scope validators. 18/18 synthetic assertions JS thực chạy; Node runner/CLI mới chưa chạy. Baseline `7a410f96925867522334a108574594eba83455a80a5c787df5594487b1b2f632` #184/#185 test jobs 144773826797/144773848965 completed/success, log reverse HSK1 Node 2/2 mỗi job và integrity PASS (74 unit, 30/35/9, sourceCheck NOT_RUN); browser còn chạy lúc kiểm. #183 completed/success, #182 chưa hoàn tất lúc kiểm. Container ClientError; Files trả image_asset_pointer nhưng chưa kiểm hình trang. Chưa rehash bytes nguồn; 13 POS + 1 Pinyin HSK1 còn pending. Không upload private source, không đổi draft/ledger/catalog/runtime/candidate/Blueprint/IDs/schema learner/deps/main/production; không merge/deploy/migrate, 0đ. Tiếp theo exact CI và ưu tiên soạn lô nhỏ gap HSK1, cross-check từ vựng/Pinyin/CC-CEDICT, xử lý POS/Pinyin và phản biện riêng; HSK2 transfer/gap tiếp sau HSK1, rights/audio/device/owner trước import. NOT IMPORTED / NOT APPROVED.

### CI cập nhật (2026-12-04)
Exact source f25ff80a127606bdf9e7a55b81be7a7e0993335948b62b083913bec7b3f9d9ed, #186/#187 test jobs 144776185043/144776196010 completed/success; log reverse HSK2 Node 2/2 mỗi job và integrity PASS, sourceCheck NOT_RUN; browser còn chạy lúc kiểm. #184/#185 completed/success. Không coi đây là review nội dung. Ưu tiên gap HSK1 trước HSK2 transfer/gap.
