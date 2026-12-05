# Tiếp nhận nguồn ngữ pháp HSK 3.0 — HSK1 v2.0.0

2026-12-04 · REFERENCE ONLY / NOT IMPORTED / NOT APPROVED

## 1. Nguồn và giới hạn

- Tệp private của Project HSK: `hsk3_0_grammar_curriculum_hsk1_v2.json`, version 2.0.0; đọc đủ 2199 dòng text qua 3 khoảng liên tục (1–1000,1001–2000,2001–2199), parse JSON và kiểm JS. Không đưa bản gốc, câu bài tập hàng loạt hoặc dữ liệu private lên GitHub. Đây không phải SHA-256 bytes gốc hoặc chạy regression Python.
- Đề cương private `新版HSK考试大纲1219.pdf`, bìa PDF 1 ghi phát hành 2025-11, thực thi đề cương 2026-07; trang in 383–385 (PDF 386–388) HSK1; trang in 386–388 (PDF 389–391) HSK2; PDF 392 đầu HSK3. Đọc text, không render ảnh. Không suy luận mốc đề cương = ngày thi toàn cầu. [Thông báo CTI](https://admin.chinesetest.cn/gonewcontent.do?id=51336724) xác nhận kỳ thi HSK 3.0 chính thức toàn cầu 13/12/2026 (tra 04/12/2026); metadata về ngày thi phù hợp thông báo này.
- Tệp ghi 585 điểm lộ trình và 11000 từ tích lũy 7–9. Tổng 66+75+96+94+70+50+134=585 đúng số học, nhưng cách chia 66 mục là của tài liệu, không đồng nghĩa danh mục chính thức 66 ID; tệp `hsk3_all.json` ghi 10920 mục. Chênh 80 cần đối chiếu đầy đủ danh mục chính thức; không đổi ID hoặc hardcode chỉ tiêu.
- Tài liệu AI biên soạn chỉ là reference, không phải giáo trình đã duyệt. Không lấy audit_report tự khai làm kết quả test. Kiểm định ngôn ngữ và nguồn độc lập vẫn bắt buộc.

## 2. Kết quả cấu trúc thực tế

8 module (5/9/6/19/9/10/4/4), 66 ID ngữ pháp unique, tất cả level_tag HSK1_Core, 117 ví dụ ngữ pháp; 5 quy tắc phát âm/17 ví dụ; 10 lỗi phổ biến. 20 ID bài tập unique gồm 5 word_ordering, 8 multiple_choice, 4 error_correction, 3 translation. grammar_ref hợp lệ 20/20, tham chiếu 29/66 ID; 37/66 chưa được gắn bài tập trực tiếp (không kết luận không được luyện gián tiếp). 5/5 đáp án A phân đoạn được thành đúng multiset token sau bỏ dấu câu/khoảng trắng, bằng tìm kiếm hữu hạn; không xác minh chỉ một trật tự đúng. 8/8 MCQ có khóa xuất hiện đúng một lần trong options và options khác nhau; vị trí khóa 1/2/3/4 lần lượt 0/6/2/0. Đây là kiểm hình thức, không đánh giá uniqueness ngữ nghĩa. Không dùng phần B làm ngân hàng chấm điểm độc lập.

## 3. Phân cấp: các điểm cần tách hoặc khóa

Căn cứ số trang in/PDF nêu ở mục 1, chỉ đối chiếu các nhóm dưới đây; không tuyên bố đã mapping đủ 66. Cần phân biệt từ có trong danh mục từ vựng và chức năng ngữ pháp nằm ở cấp nào. Các ID dưới đây chỉ là ID của tệp tham khảo, không tạo runtime ID.

| ID nguồn | Vấn đề phân cấp | Quyết định biên soạn |
|---|---|---|
| G04 | 子 không liệt kê riêng ở nhóm hậu tố HSK1 trang 383 | Có thể giải thích từ vựng, không tự tính là mục ngữ pháp chính thức |
| G05 | —边 và 上/下/里/外/前/后 ở HSK1; 面, 左/右 ở HSK2 trang 386; 旁 cần đối chiếu riêng | Tách phần HSK1 khỏi mở rộng |
| G14 | 次 liệt kê động lượng từ HSK2 trang 386; HSK1 có bổ ngữ số lượng ở trang 384 | Không gộp 次 thành core HSK1; đối chiếu 一下 riêng |
| G23 | 非常/很/太/真 HSK1, 最 HSK2; HSK1 còn 有（一）点儿 | Tách 最, bổ sung chức năng còn thiếu khi biên soạn |
| G26 | 再1, 还1 HSK1; 常/经常, 再2, 还2 HSK2 | Tách theo chức năng, 常常 cần đối chiếu thêm |
| G27 | 一起 ở HSK2 trang 386 | HSK2 extension |
| G29/G30/G31 | 给 (giới từ), 跟, 从 ở HSK2 trang 386 | Không coi các chức năng này là core HSK1; khác với 给 động từ ở mẫu hai tân ngữ |
| G33 | 还是 nối câu hỏi lựa chọn HSK2 trang 387; 或/或者 HSK3 trang 389 (PDF392) | Tách cấp 2/3, không chấm bắt buộc HSK1 |
| G34/G35 | 因为/所以, 但是 ở HSK2 trang 386 | HSK2 extension |
| G36 | 的1 HSK1; “的”字短语 ở HSK2 trang 387 | Tách sở hữu/định ngữ và cụm tỉnh lược |
| G57 | 祈使句 và 不要 HSK1, 别 HSK2 trang 386 | Tách 别 |
| G61 | 在/正在 và 呢 HSK1; 正 HSK2 | Tách 正 |
| G62 | HSK2 có 要/快要/就要……了 trang 387 | Không gắn core HSK1 |
| G66 | Điện thoại/địa chỉ liên quan nhiệm vụ giao tiếp; không có mục riêng trong bảng ngữ pháp HSK1 trang 383–385 | Dạy theo nhiệm vụ, không tự tính một điểm chính thức |
| G64/G65 | Đã ghi mở rộng trong nội dung nhưng vẫn chỉ một tag HSK1_Core | Phân cấp từng đơn vị/biến thể, xác minh 差/刻/毛/角/分 theo chức năng; không chép tag nguyên trạng |

Những mục chính thức cần mapping bổ sung: thán từ 喂, giới từ 对, đại từ chỉ thị và nhân xưng còn thiếu, lượng từ 件/只/杯, 有（一）点儿, phân biệt nhiều chức năng 呢, cấu trúc cụm từ và thành phần câu, 非主谓句, 存现句 mẫu nơi chốn + 是 + danh từ, câu phức không dùng liên từ và câu ghép với 也/还. Không kết luận tài liệu hoàn toàn không đề cập chúng; chưa có crosswalk theo từng hàng chính thức.

## 4. Cảnh báo ngôn ngữ và thiết kế bài tập (AI review lần đầu)

- G54/PIT-03/EX-C02: ưu tiên mẫu nơi chốn + 有 + danh từ theo đề cương; không khẳng định mọi câu bắt đầu bằng 在 + nơi chốn + 有 đều vô ngữ pháp. Cần phân biệt cấu trúc câu, ngữ cảnh và câu không có chủ-vị. Tham khảo [bài giảng 存现句](https://mooc1.chaoxing.com/mooc-ans/ztnodedetailcontroller/visitnodedetail?_fromV2_=&_from_=&courseId=88724528&knowledgeId=88724573&nohead=1&rtag=) (tra 04/12/2026) phân biệt cụm nơi chốn làm chủ ngữ và cụm giới từ ở đầu câu phi chủ-vị; đây là căn cứ sửa khẳng định tuyệt đối, chưa duyệt mọi ví dụ.
- ERR-03/G59: 了1 đánh dấu thể hoàn thành, không đồng nhất quá khứ, mẫu tân ngữ có số lượng phù hợp cho sơ cấp; không quy định bắt buộc mọi trường hợp. Ví dụ có mệnh đề tiếp theo như mua sách xong rồi về trường có thể dùng 了 trước tân ngữ trần. Cần soát ngữ cảnh, không chấm sai tự động chỉ vì thiếu lượng từ.
- G11/G64: ưu tiên 两 trước lượng từ trong ngữ cảnh cơ bản; không chấm mọi biến thể 二 + lượng từ là sai. EX-B03 thiếu ràng buộc số lượng đích, cần sửa stem và phương án nhiễu. Lô02 đã chọn câu hỏi diễn đạt đúng số hai với các phương án số khác nhau.
- G25/G44: 学生 trong một số ví dụ ghi xuésheng; đề cương mục 248 PDF86 ghi xuéshēng; ghi chú khác biệt nguồn, chọn cách ghi mục từ theo đề cương. Không tuyên bố cách đọc nhẹ là sai mọi ngữ cảnh. PRON và cặp Pinyin chuẩn/biến điệu là hướng tốt, nhưng các chuỗi nhiều thanh 3 cần kiểm theo nhịp/cụm và audio thật, không thay dấu máy móc.
- G49/EX-A01: vị trí cùng ai và nơi chốn được thể hiện khác thứ tự trong công thức và đáp án. Dạy một trật tự thông dụng, chấp nhận biến thể phù hợp ngữ cảnh; không dùng exact string làm bằng chứng duy nhất.
- G19: 不要 có thể phủ định mong muốn/ý định trong ngữ cảnh, không chỉ cấm đoán. G29: cấu trúc mua vật cho người nhận không nên gán mọi biến thể hậu置 给 là sai. G44: 几人 có thể xuất hiện trong ngữ cảnh phù hợp, không bắt buộc 几 + lượng từ ở mọi văn thể. G51/G58/G62: tránh các khẳng định luôn/bắt buộc ngoài phạm vi mẫu dạy.
- EX-B02: cần nói rõ chức năng xin phép trong stem; không chỉ dựa vào khóa. EX-B05: 和/给 dẫn đến nghĩa khác đều có thể có câu hợp lệ; xác định rõ người nhận điện thoại. EX-B03 như trên. Đáp án D là mẫu tham khảo; không chấm exact-match bản dịch. Chưa sửa private source hay chuyển bài vào runtime.

## 5. Áp dụng vào giáo trình dự thảo

| Bản thảo hiện có | Nội dung ngữ pháp đề xuất (ID tham khảo) | Căn cứ chính thức |
|---|---|---|
| HSK1 lô01 phiên 01 | G21, G37, G41, G53 | Trang in 383–384: 不, 吗, 什么, 是 |
| HSK1 lô01 phiên 02 | G07 (mẫu độc lập 这/那), G50 | Trang 383–384: đại từ chỉ thị, câu vị ngữ động từ |
| HSK1 lô02 phiên 03 | G11, G12, G22 (nghĩa không có), G44 (几), G54 (sở hữu) | Trang 383–384: 二/两, 个, 几, 没（有）, 有 |
| HSK1 lô02 phiên 04 | G52, G63 | Trang 384–385: câu vị ngữ danh từ, ngày tháng/thứ |

Chỉ dùng mẫu và giải thích do dự án tự biên soạn, giữ từ hỗ trợ đã học. Không thay đổi lô01/02 hoặc ledger đã ghim tại milestone này; không thay runtime/catalog/FSRS/backup/candidate. Tiếp theo lập crosswalk từng hàng HSK1 official, tách core/extension, rà từng ví dụ và viết bài tập gốc có mục tiêu/đáp án rõ; bổ sung gate ngữ pháp độc lập, rights/audio/device và owner approval trước import. Không merge/deploy/migrate.

## 6. Kiểm tự động và kiểm trên bytes gốc

Bổ sung vào hồ sơ HSK1_GRAMMAR_REFERENCE_INTAKE.md hiện có (commit a3690c302239de4d2d4b4eaebc05e38cd6e54db94e259e1948044131d599a31a được bảo toàn): đọc bytes gốc SHA-256 909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5 bằng Python notebook, chạy exact JS hàm mới trên text đủ 2199 dòng: 8 modules/66 điểm/134 ví dụ/20 bài, 0 blocking shape, 22 review, 29/66 phủ, MCQ 0/6/2/0, 5/5 ordering đúng nguyên token. Thêm scripts/audit-hsk-grammar.mjs, tests/hsk-grammar-intake-test.mjs, alpha-ci.yml (Node 22); shape/ID/ref/key/coverage/segment <=12 tokens, report privacy và câu mở/alternative review. 11 ca synthetic chạy thực tế cùng hàm JS trong Code Mode; Node runner/CLI chưa chạy. Crosswalk 300 records HSK1 vs text PDF80–87: 206 hàng đủ cột, 206 khớp Hanzi duy nhất, 205 khớp Pinyin NFC, 26 ID khác số mục; 喂 official wèi vs ref wèi/wéi. 94 hàng chưa xác nhận do tách cột/watermark; shell ClientError, chưa render PDF. Thêm phương án biên tập cụ thể, mẫu câu/câu hỏi gốc, không chỉnh source. Giữ evidence phân cấp HSK2/3, CTI global date của commit trước; phiên này không mở lại được link CTI, bìa syllabus chỉ xác nhận 2025-11/2026-07. Không coi 66/585 official. Baseline b0709b86e5141cd08582488e5dd9e46bc6bca2a5dd235e1bdaabc47d37ec6c01 #168 test job 144744852855 log 36/36 PASS (0.132s), browser đang chạy; #169 đang chạy lúc kiểm. Không gán kết quả đó cho HEAD mới. Không đổi draft01/02/ledger/catalog/runtime/Blueprint/IDs/schema learner/deps/main/production/candidate; không merge/deploy/migrate, 0đ. Tiếp theo xác minh CI, hoàn thiện 94 mục, ledger lô02, independent review/rights/audio/device/owner.

Chạy cục bộ Node 22: `node scripts/audit-hsk-grammar.mjs "<private-json-path>"`. Exit 2 shape/parse sai, 1 review, 0 không finding vẫn NOT APPROVED; chỉ xuất số đếm/code/ordinal/SHA, không nội dung nguồn. `node --test tests/hsk-grammar-intake-test.mjs`. Không tự tải file nguồn lên CI. Test chỉ dùng fixture tổng hợp.

## 7. Đối chiếu danh mục HSK1 (bước 1)
Đọc 300 records HSK1 dòng 1–303 của hsk3_all.json và text PDF 80–87; chỉ ghép 206 hàng có số mục/cấp/Hanzi/Pinyin/POS cùng một dòng đủ rõ bằng regex, bỏ qua 94 hàng bị tách cột/watermark. 206/206 có đúng 1 Hanzi tương ứng trong nguồn, 205/206 khớp nguyên Pinyin NFC, 26/206 khác số mục với ID nguồn. Mục 218 喂: official wèi, ref wèi/wéi; chọn wèi khi gắn nhãn đề cương, ghi biến thể ở mục từ điển sau kiểm chứng, không tự thay ID/dữ liệu. Không suy ra 300/300 hoặc 26 là tổng số sai khác. Full PDF render shell ClientError; 94 chưa xác nhận.

Các cặp ID tham khảo → số mục chính thức đã phát hiện (chỉ số, không sao chép bảng từ):
32→31; 31→32; 36→35; 37→36; 38→37; 39→38; 34→39; 54→53; 59→58; 58→59; 63→62; 130→128; 129→130; 201→202; 204→203; 202→204; 228→227; 229→228; 230→229; 259→257; 262→258; 255→259; 257→261; 260→262; 272→271; 271→272.
Crosswalk cần key Hanzi+Pinyin+level/POS, không ghép ID cứng; các trường đa nghĩa/đồng âm/homograph phải review.

## 8. Đề xuất sửa nội dung và câu hỏi (chưa nhập)
- G59/ERR-03: giới thiệu 了 sau động từ là dấu hiệu thể hoàn thành/thực hiện, không phải dấu thì quá khứ. Cụm tân ngữ có định ngữ/số lượng thường làm mệnh đề độc lập tự nhiên hơn, nhưng không biến thành điều kiện ngữ pháp bắt buộc; mệnh đề nối tiếp và ngữ cảnh có thể cho phép danh từ trần. Ví dụ gốc đề xuất: 我吃了饭就去学校。 (Wǒ chī le fàn jiù qù xuéxiào. — Ăn cơm xong tôi sẽ đến trường); 就 dùng như phần mở rộng, không đưa vào bài chấm HSK1. Tham khảo HSK标准教程1, ghi chú về 了 (https://admin.ci.cn/profile/upload/2024/11/12/65917988_20241112093930A776.pdf, trang in 106; chỉ dùng trích xuất tìm kiếm, chưa kiểm ảnh). Không dùng nguồn cũ để xác định cấp mới.
- G54/PIT-03/EX-C02: dạy mẫu tồn tại chuẩn cấp1 “nơi chốn + 有 + cụm số lượng + danh từ”, và “vật đã xác định + 在 + nơi chốn”; không suy ra mọi câu bắt đầu 在 đều sai vì thiếu chủ ngữ. Nghiên cứu dạy 存现句 của 何雪莲 (2010, https://m.fx361.com/news/2010/1027/17440459.html) mô tả không dùng 在 là quy tắc thông thường của mẫu này; phân biệt câu tồn hiện theo cấu trúc và câu khác cùng nghĩa. Thay EX-C02 bằng nhiệm vụ tạo câu theo mẫu cụ thể từ tình huống: “Trên ghế có một quyển sách”; mẫu 椅子上有一本书。 Không chấm mọi cách diễn đạt khác sai.
- G11/G44/G64: 两 thường dùng trước lượng từ (两个人、两点), 二 dùng đọc số/thứ tự/tháng. Không gọi mọi trường hợp 二 trước lượng từ hoặc 几人 là sai; 几 thường hỏi số lượng nhỏ, không giới hạn tuyệt đối 1–9 hoặc tuổi dưới 10. Khi dạy HSK1, yêu cầu mẫu cụ thể có ngữ cảnh. Tham khảo CC-CEDICT dòng 8581, 11503, 38273 (đã tra ở milestone lô 02); 汉典 个/两 và bài 两/二 được dẫn tại HSK1_DRAFT_BATCH_02.md.
- G28/G49/PIT-02: quy tắc trạng ngữ địa điểm trong mẫu này thường trước động từ, không khái quát thành mọi thành phần vị trí luôn trước động từ. EX-A01 tự dùng thứ tự cùng ai rồi địa điểm, khác công thức G49. Đổi công thức sang vị trí phổ biến, chấp nhận nhiều thứ tự tự nhiên theo ngữ cảnh; EX-A01 chấm token và giải nghĩa, không exact-grade mọi trật tự khác.
- G37/G48: hỏi trực tiếp thông tin chưa biết hoặc chính phản không thêm 吗 như trong mẫu luyện; bỏ diễn đạt “không bao giờ” vì còn các kiểu nghi vấn/ngữ cảnh khác. G39: bỏ tỷ lệ phỏng đoán 70–80% vì không có căn cứ lượng hóa.
- EX-B02: đề hỏi xin phép bằng tiếng Việt, yêu cầu chọn từ năng nguyện có nghĩa “được phép”; không dựa vào độc nhất ngữ pháp của câu mơ hồ. Với bài lõi, không đưa 已经 (HSK2) vào phương án nhiễu; thay bằng 是. Ví dụ mới: “Chọn từ mang nghĩa được phép: 我___看书吗？” A. 是 B. 可以 C. 什么 D. 昨天. Key B, rationale rõ chức năng; cần review độc lập.
- EX-B03: thêm số lượng hai trong câu tiếng Việt, dùng A. 三 B. 几 C. 两 D. 五. Key C; câu mới 我有___个同学。 Không dùng 二 làm distractor tuyệt đối. EX-B05: 给 và 和 tạo hai ý nghĩa khác nhau; nêu đích “gọi cho mẹ” và chọn cấu trúc tương ứng ở HSK2 extension, không dùng làm MCQ lõi. Ví dụ hướng dẫn 我给爸爸打电话。 Giữ đáp án mở nếu không có ngữ cảnh.
- PRON-01/02/03/04/05: giữ hai trường standard/spoken, ghi phạm vi áp dụng; biến điệu thanh 3 theo cụm ngữ điệu, 不 có thể thanh nhẹ trong chính phản, 幺 là cách đọc số 1 phổ biến trong dãy số cần phân biệt (không phải bắt buộc mọi số phòng/xe/nhà), hậu tố thanh nhẹ không phải mọi chữ 子/边 đều nhẹ. Không xác nhận biến thể bằng TTS. 学生 ghi xuéshēng theo đề cương (lô01); gắn note CC-CEDICT xue2 sheng5, rà tất cả câu source đang ghi xuésheng. Không tự sửa source; khi biên soạn giữ quy ước từ điển và phát âm nói tách biệt.
- Câu viết/sắp xếp/sửa lỗi/dịch: gắn sample, giải thích hoặc rubric; không chấm duy nhất chuỗi mẫu nếu nhiều câu đúng. Bổ sung bài theo từng mục chưa có grammar_ref; cân bằng vị trí khóa ở lô mới, không thay key tùy tiện. Không tuyên bố 20 bài đủ phủ 66 điểm.

## 9. Crosswalk từ vựng — bước 2 (2026-12-04)
Đọc lại text PDF chính thức 80–87 (trang in 77–84) và hsk3_all.json dòng 1–303; khôi phục đủ 300/300 mục HSK1 theo thứ tự số mục và các cột bị tách. So NFC/trim, chỉ bỏ chỉ số nghĩa ở cuối Hanzi official: 300/300 Hanzi unique, cấp cơ bản 1, 299/300 Pinyin khớp; 35 ID tham khảo khác số mục (265 giữ identity), ánh xạ hai chiều 300/300. 290 mục có POS rõ trong text: 287 khớp, 3 khác phạm vi dấu ngoặc (official 44/46/55); 10 POS chưa xác định (14–16/23–25 nhóm tách cột, 120/147/230/300 không có ô đọc được). 15 mục có cấp phụ, 6 có chỉ số nghĩa; 喂1 mục 218 wèi vs wèi/wéi. Không sửa ID/nguồn/catalog. [HSK1_VOCAB_CROSSWALK](HSK1_VOCAB_CROSSWALK.md) và JSON chỉ chứa số mục/flags và digest projection, không chứa bảng từ hoặc bản dịch. Checker Node `scripts/check-hsk1-crosswalk.mjs` tái lập phép so trên private JSON + text đúng định dạng, fail closed khi lệch; mặc định chỉ kiểm toàn vẹn bản đồ, không approval. JS chạy exact core trên text 8 trang + 300 records, 13 synthetic assertions PASS, Node runner/CLI mới chưa chạy. PDF page images unavailable qua Files; container ClientError; chưa kiểm render/bytes PDF hoặc nghĩa/độc lập. Baseline `0bb1b3c18d0e075af0024a989f7fbd63c43870bd77b1bfefb83d351469b4e820` [push #174](https://github.com/phavathag/phanvanthang/actions/runs/47247303225)/[PR #175](https://github.com/phavathag/phanvanthang/actions/runs/47247310608) completed/success; test jobs 144753728342/144753753621 log 15/15 draft-review PASS mỗi job, batch02 isolation PASS nhưng BLOCKED 26+5, NOT IMPORTED / NOT APPROVED. Giữ ledger01/02, draft, runtime/candidate/Blueprint/IDs/schema/learner/FSRS/deps/main/production. Không merge/deploy/migrate, 0đ. Tiếp theo xác minh CI exact SHA, rà 13 POS + 1 Pinyin, kiểm hình trang khi khả dụng, crosswalk grammar HSK1 theo chức năng và intake HSK2, phản biện độc lập/rights/audio/physical/owner trước import.
Phần §7 là lịch sử phương pháp cũ (206/300). Kết quả text mới thay thế số đếm cũ, không thay thế kiểm ảnh/rights hoặc crosswalk ngữ pháp theo chức năng.

## 10. Tiếp nhận HSK2 (2026-12-04)
Xem [HSK2_GRAMMAR_REFERENCE_INTAKE](HSK2_GRAMMAR_REFERENCE_INTAKE.md). Checker giữ profile HSK1 v1 mặc định; chạy exact core JS trên toàn bộ text HSK1 gốc: 66 điểm/134 ví dụ, 0 blocking/22 review, 29/66 có grammar_ref như baseline. Không đổi draft, ledger hay dữ liệu. HSK2 profile riêng, không coi ID khác là chức năng không trùng hoặc các tag core là official. Node runner mới chưa xác minh. Crosswalk từ vựng HSK1 300/300 text ở §9, 13 POS + 1 Pinyin và kiểm ảnh vẫn pending.

## 11. Scope từng ID nguồn HSK1 (2026-12-04)
[HSK1_GRAMMAR_SCOPE](HSK1_GRAMMAR_SCOPE.md) và JSON: 44 core-candidate, 12 split-required, 9 extension-only, 1 support-only. Thay thế phạm vi đối chiếu sơ bộ §3 ở mức ID, không thay thế review ngữ nghĩa/ảnh trang hoặc reverse coverage. G04 hậu tố 子 được nêu ở HSK3 PDF392, các từ nguyên khối HSK1 vẫn dùng được sau review; G64 刻 và G65 角/毛 ở HSK3. 20 bài có 4 outside-core-link, 3 split-link, 13 core-candidate-links. Không có approval. Chưa sửa draft/ledger.
