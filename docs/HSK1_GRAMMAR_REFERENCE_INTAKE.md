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
