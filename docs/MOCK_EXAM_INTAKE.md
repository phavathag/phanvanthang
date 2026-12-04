# Tiếp nhận bộ đề tham khảo HSK — chưa nhập ngân hàng đề
2026-12-03 · Rà soát sơ bộ do AI, không phải thẩm định độc lập/chuyên gia hay xác nhận cấu trúc thi chính thức.

## 1. Phạm vi
- Nguồn private Project HSK: hsk3_hsk1_mock_exams.json (đã ghi trong HANDOFF); hsk3_hsk2_mock_exams.json (đọc nội dung thực tế phiên tiếp nhận, v1.0.0). Chỉ dùng để định hướng biên soạn và phát hiện rủi ro. Không sao chép đề, kịch bản, phương án, đáp án hoặc file nguồn vào repo public.
- HSK 2: metadata khai 3 đề, 40 câu/đề, 120 câu, 50 phút/đề; phạm vi tự khai 500 từ lũy kế, 100 điểm, ngưỡng 60. Đọc cấu trúc của cả ba đề: mỗi đề 15 nghe + 15 đọc + 5 viết + 5 nói; thời gian 15 + 15 + 10 + 10; trọng số khai trong đề 35 + 35 + 15 + 15. Các nhóm điểm khớp phép tính nội bộ (nghe 5×2 + 5×3 + 5×2 = 35, đọc 5×2 + 5×2 + 5×3 = 35, viết 5×3 = 15, nói 5×3 = 15). Đây chỉ là nội bộ nguồn tham khảo; không phải thông số kỳ thi HSK chính thức. Chưa chạy parser đếm toàn bộ/kiểm ID, chưa kiểm phạm vi 500 từ thực tế, chưa xác nhận quyền sử dụng.
- HSK 1: chưa rà soát toàn bộ trong milestone này. Không suy ra format chính thức từ metadata của hai bộ đề. Nguồn chính thức cần đối chiếu: 新版HSK考试大纲1219.pdf, HSK3.0考试能力描述.pdf, HSK3.0.zip; từ vựng/âm đọc: hsk3_all.json và CC-CEDICT theo license. Không sử dụng tệp tham khảo để thay thế nguồn chính thức. Container ClientError nên chưa kiểm ZIP official bằng chương trình/so khớp cấu trúc trong phiên này.

## 2. Những vấn đề đã nhận diện khi đọc nguồn HSK 2
Line ranges là dòng của bản hiển thị JSON trong phiên tiếp nhận, để tìm lại bằng ID; không phải trang đề cương. Trạng thái OPEN, đề xuất xử lý ở lô biên soạn sau, không sửa file nguồn hoặc catalog hiện hành.

| ID / nhóm | Dòng nguồn | Vấn đề và tác động | Hướng xử lý đề xuất |
|---|---:|---|---|
| H2E1-L3-11…15; H2E2-L3-11…15; H2E3-L3-11…15 | 186–258; 821–893; 1456–1528 | Toàn bộ 15/15 câu hồi đáp thuộc ba nhóm đều có khóa A. Có thể đoán theo vị trí thay vì năng lực nghe; không phải lỗi nghĩa của từng đáp án. | Khi biên soạn bộ đề gốc, phân bố đáp án hợp lý; kiểm khóa sau mọi thay đổi thứ tự. Không sửa đáp án ngẫu nhiên độc lập với phương án. |
| H2E1-W1-31 | 509–521 | Hai token giống nhau và có hơn một thứ tự đúng ngữ pháp mang hai nghĩa trái nhau; đề chỉ yêu cầu thành câu đúng. Catalog hiện tại (src/core/learning.ts) yêu cầu token duy nhất và practiceSentences có nghĩa tiếng Việt, nên không thể nhập trực tiếp. | Tạo ngữ cảnh/ý nghĩa đích rõ, có token instance ID riêng khi phát triển engine thi thử; so sánh chuỗi/đáp án được thẩm định, không dùng Set để làm mất token lặp. Không nới validator hiện hành để nhập nguồn chưa duyệt. |
| H2E3-R1-19 | 1586–1596 | Đáp án bổ ngữ xu hướng phụ thuộc vị trí người nói; giải thích giả định hướng về người nói nhưng ngữ cảnh câu không nói rõ vị trí. | Thêm tình huống xác định điểm quy chiếu hoặc chấp nhận đáp án hợp lệ sau review; không chấm sai cách diễn đạt phù hợp ngữ cảnh. |
| H2E3-S-36 | 1860–1871 | Pinyin câu hỏi rút gọn phần cuối so với chữ Hán; không đồng nhất khi dùng cho người mới. | Đồng bộ toàn bộ câu hỏi/pinyin với cùng text nguồn; kiểm thủ công trước dùng TTS/hiển thị. |
| H2E3-S-37 | 1874–1885 | Pinyin mẫu thiếu một âm tiết tương ứng chữ 全 trong câu Hán. | Đồng bộ âm tiết, kiểm biến điệu theo quy ước, không tự coi phát âm của TTS là bằng chứng chuẩn. |
| H2E1-W2-34/35; H2E1-S-36…40 (các dạng tương tự ở đề 2/3) | 562–575; 590–651 | Viết/nói mở có sample và tiêu chí, không có khóa duy nhất. Điểm tối đa không đủ để chấm tự động hợp lệ. | Tách bài tự luyện với mẫu/tiêu chí tự đối chiếu khỏi trắc nghiệm chấm máy. Chưa có cơ chế chấm kỹ năng mở được xác minh; không tính pass/score HSK giả. |

Không coi đây là danh sách lỗi đầy đủ. Chưa kiểm hết nghĩa, Pinyin, ngữ pháp, mức từ, thông tin văn hóa hoặc đáp án. Không sửa nội dung để ngầm khớp lời giải nguồn.

## 3. Quyết định tích hợp
- Giữ gói đề thi thử độc lập ngân hàng học theo Blueprint; không đưa vào Foundation, FSRS, attempts hoặc checkpoint V3. Không đổi IDs/schema/production vì nguồn tham khảo. Dùng mẫu tự biên soạn, quyền sử dụng rõ ràng và source/version/status riêng.
- Trước thiết kế engine đề thi: đối chiếu cấu trúc theo từng cấp với đề mẫu chính thức (số câu, kỹ năng, thời lượng, quy tắc điểm, audio, cách trình bày); ghi nguồn/trang/tệp và ngày truy xuất thật, không hardcode thông số tham khảo.
- Trước nhập nội dung: review riêng theo CONTENT_RULES; lập mapping ID nguồn → ID nội bộ, phát hiện xung đột và phạm vi ngoài cấp. Bảo toàn nguồn riêng; chỉ commit nội dung gốc được phép công bố. Kiểm schema/ID/đáp án và tính duy nhất của khóa, số đếm điểm/thời lượng, đa đáp án/instance token lặp, đồng bộ Hanzi/Pinyin/audio script. Chỉ dùng fixtures tổng hợp trong CI; không upload nguồn private hoặc dữ liệu học. Tách kiểm tra cấu trúc khỏi review ngữ nghĩa.
- Kỹ năng nghe: không lộ transcript/đáp án trước nộp hoặc reveal phù hợp chế độ; audio có license hoặc TTS local được gắn nhãn tổng hợp; thiếu voice local phải báo rõ và không giả tạo điểm nghe. Nói/viết mở: tự đối chiếu, chưa tự động chấm. Chưa xác định công thức điểm chính thức.
- Hiện trạng: NOT IMPORTED / NOT APPROVED. Tài liệu này là danh sách rủi ro sơ bộ, không phải gate mới thay thế RC, không phải báo cáo expert-reviewed. Việc kế tiếp: QA Dev.20.16, sau đó review nguồn chính thức và phản biện đề/bài theo từng lô trong chat riêng. Không merge/deploy/migrate trước phê duyệt.

## 4. HSK 5 — tiếp nhận sơ bộ, chưa nhập (2026-12-03)

Nguồn private Project HSK: hsk3_hsk5_mock_exams.json, metadata v1.0.0. Đã đọc bản hiển thị đầy đủ 2011 dòng, không chạy parser trên bytes nguồn do cả container và Python ClientError. Đối chiếu thủ công từ metadata và nhóm câu trong cả ba đề; mỗi đề có 15 nghe, 15 đọc, 7 viết (5 sắp xếp + 2 bài mở), 5 nói mở, tổng 42; 25+30+15+10 = 80 phút; 15×2 = 30 nghe, 5×2+5×2+5×3 = 35 đọc, 5×2+2×5 = 20 viết, 5×3 = 15 nói. Tổng 3 đề/126 câu, 100 điểm/đề, ngưỡng 60 do nguồn tự khai. Phạm vi 3.600 từ tự khai, chưa đo thực tế. Đây là cấu trúc nội bộ của tài liệu, không phải thông số HSK chính thức; chưa kiểm audio thật, source/rights hay độ khó. Không dùng điểm 60 hoặc 100 làm pass/score HSK.

| ID / nhóm | Dòng hiển thị nguồn | Phát hiện sơ bộ và việc cần làm |
|---|---:|---|
| H5E2-W1-31 | 1171–1183 | Khóa mẫu chèn phó từ vào giữa một cụm từ đã cho; không thể ghép các token nguyên vẹn để ra đúng khóa. BLOCKING nếu nhập dạng sắp xếp token. Chỉnh token/khóa khi biên soạn đề gốc, review các cách xếp hợp lệ; không sửa nguồn private. |
| H5E3-R1-16…20 | 1603–1665 | 5/5 khóa A trong nhóm điền từ. Rủi ro đoán theo vị trí. Review phân bố khóa và phương án sau khi biên soạn. |
| H5E1-L3-11 | 186–198 | Pinyin giản lược nhiều cụm và bỏ vế cuối so với Hanzi, không thể dùng như transcript tương ứng. Đồng bộ toàn văn, không bỏ vế để khớp Pinyin. |
| H5E2-L2-09 | 810–822 | Pinyin chỉ chứa lượt lời nữ, thiếu toàn bộ lượt hỏi nam; phải đồng bộ transcript/song ngữ trước dùng. |
| H5E3-S-38 | 1943–1954 | Pinyin prompt thiếu câu hỏi thứ hai; mẫu trả lời Pinyin cũng rút gọn. Không dùng làm transcript chính xác hoặc khóa chấm nói. |
| H5E2-R1-16 | 939–949 | Khóa được thiết kế để kiểm quan hệ dự báo–kết quả; phương án chỉ sự đột ngột vẫn có thể tạo câu tự nhiên trong ngữ cảnh. REVIEW tính duy nhất và wording, không khẳng định khóa gốc sai. |
| H5E1–3 W2-36/37 và S-38…42 | Nhóm viết/nói của cả ba đề | 7 bài mở mỗi đề (21 toàn bộ), không có khóa duy nhất. Chỉ self-review/rubric sau thẩm định, không chấm bằng so khớp mẫu. |

Chỉ commit bảng phát hiện theo ID, không commit text/câu trả lời, file nguồn hoặc sample đầy đủ. HSK3/4 chưa rà soát toàn bộ ở milestone này. Các nguồn HSK4/5 mới có trong Project không thay thế đề mẫu/đề cương chính thức.

## 5. Công cụ structural intake offline (CI PASS trên synthetic fixtures)

Để chạy từ root của exact tooling checkout đã PASS CI, với file nguồn ở ngoài repo:

```powershell
py -3 scripts/audit-hsk-mock.py --reference "C:\HSK-private\hsk3_hsk5_mock_exams.json"
```

macOS/Linux dùng python3 và đường dẫn phù hợp. Không cần npm, internet, API, backend hoặc upload. Script chỉ đọc JSON, xuất báo cáo vào stdout, không ghi hoặc import nội dung. Không redirect output vào repo public; giữ báo cáo cục bộ, chỉ công bố findings đã kiểm tra quyền riêng tư. Report dùng exam/section/part/question là thứ tự 1-based trong file, không chứa ID/keys/đề bài; đối chiếu ID thủ công ở nguồn. SHA-256 là byte nguồn thực sự khi chạy, chưa có digest của lần đọc hiển thị.

- Check nội bộ: metadata, duplicate JSON keys/ID, section/đếm, điểm/thời lượng, MCQ key/boolean, duplicate option text, phân bố khóa đồng nhất, khả năng ghép token nguyên vẹn, token lặp và câu mở. Giới hạn 8 MiB/10.000 câu, 12 token/512 ký tự cho permutation check; quá giới hạn ghi review, không đoán. Dạng ngoài tập type nhận biết bị flag hoặc input unsupported. Dữ liệu malformed trả code 2, không in lỗi chứa source text.
- Exit 0 chỉ nghĩa không phát hiện blocking trong phạm vi script; review vẫn bắt buộc. Exit 1 blocking; exit 2 không đọc được/shape chưa hỗ trợ. Không xác minh Pinyin, ngữ pháp, nghĩa, uniqueness của mọi cách sắp xếp, audio, phạm vi HSK, license, format/chấm thi chính thức. Không phải schema import và không tạo quyền publish.
- 14 test methods synthetic (5 mới) trong tests/hsk-mock-intake-test.py, CI gọi Python standard library, không cần private source. Exact source #124/#125 đã PASS; local ClientError, chưa chạy trên private source. Sau CI xanh, chạy riêng trên file private HSK5; báo kết quả thật, sau đó thử HSK1/2/4 khi có nguồn, không giả định schema đồng nhất. Dùng lỗi thực tế để ưu tiên biên soạn gốc, không tự đổi catalog/backup schema.
- Trạng thái tất cả đề: **NOT IMPORTED / NOT APPROVED**. Nghiệm thu runtime/device và review Foundation vẫn là gate ưu tiên.

### Evidence CI intake tool (2026-12-03)
Audit đề thử source `bd65934687793d3a06a60024dce758e669c6629184d805e527040939029d6c37`, [push #124](https://github.com/phavathag/phanvanthang/actions/runs/47114232112) và [PR #125](https://github.com/phavathag/phanvanthang/actions/runs/47114241999): log test jobs 144280786515/144280819997 xác nhận Ran 7 tests / OK (tests/hsk-mock-intake-test.py). Cả push #124 và PR #125 completed/success, 4/4 jobs (144280786515/144280786117/144280819997/144280820797). Chưa chạy trên private JSON.

## 6. HSK 6 — nửa điểm và dạng bài mở (2026-12-03; chưa nhập)
Nguồn private hsk3_hsk6_mock_exams.json v1.0.0: metadata tự khai 3 đề/41 câu mỗi đề, tổng 123, 100 điểm/ngưỡng 60. Đề 1 quan sát 15 nghe, 15 đọc, 6 viết (4 sắp xếp, 2 mở), 5 nói mở; 25+35+20+10=90 phút, điểm 30+35+20+15=100; nhóm viết 4×2.5+2×5=20. Chỉ đối chiếu mẫu đề 1 và đoạn đề 2; chưa chạy toàn bộ source, chưa xác minh cấu trúc/điểm thi chính thức, vocabulary, audio, rights. NOT IMPORTED / NOT APPROVED.

| Mục | Dòng hiển thị | Finding sơ bộ |
|---|---:|---|
| H6E2-W1-33 | 1189–1201 | Khóa chèn token vào giữa một cụm đã cho; không thể tái tạo khóa bằng hoán vị token nguyên vẹn. BLOCKING với dạng sắp xếp token. |
| H6E1-R2-21…25 | 350–412 | 5/5 khóa B, review phân bố và chất lượng distractor. |
| H6E2-L2-06…10 | 753–825 | 5/5 khóa B, review phân bố và distractor. |
| H6E2-L2-09/10 | 798–825 | Pinyin thiếu toàn bộ lượt hỏi nam/nữ tương ứng, không dùng transcript rút gọn như bản khớp audio. |
| H6E1-L1-01/04/05 | 45–92 | Pinyin thiếu hoặc thay cụm so với Hanzi. Cần đồng bộ nguyên văn, không suy diễn đây là lỗi phát âm thật. |
| H6E2-R1-17 | 940–950 | Khóa quy lỗi kết hợp doanh số với động từ tăng; cách dùng này có thể chấp nhận theo ngữ cảnh. REVIEW tính duy nhất, không khẳng định kết luận nguồn sai. |

Tooling fix: parse JSON weights bằng Decimal, chỉ chấp nhận whole/half points dương trong giới hạn, tính chính xác bằng integer half-units; max_score/total/passing vẫn nguyên theo cấu trúc nguồn. Dạng summary_writing và essay_150_chars là câu mở cần manual review, không chấm bằng mẫu. 2 test methods mới (9 tổng), gồm 2.5 và mismatch tổng 8.5, bool/quarter/negative/high precision invalid; chưa chạy code mới. Giữ schema runtime nguyên.

```powershell
py -3 scripts/audit-hsk-mock.py --reference "C:\HSK-private\hsk3_hsk6_mock_exams.json"
```

Chỉ chạy sau CI đúng SHA mới xanh, không upload file private/đáp án. Local container ClientError; chưa kiểm bytes nguồn. Không import/deploy/migrate.

## 7. Đề tham khảo HSK 7–9 — kiểm năm kỹ năng, không phân loại điểm HSK (2026-12-03)
Nguồn private hsk3_hsk7_9_mock_exams.json v1.0.0, level "7-9". Đã đọc đủ 1554 dòng hiển thị bằng 8 ranges liên tục, parse JSON của nội dung hiển thị và tính lại bằng JavaScript riêng: 3 đề, 90 câu, không trùng ID câu hỏi. Mỗi đề: nghe 10 câu/20 điểm, đọc 9/25, viết 3/20, dịch 3/20, nói 5/15; tổng 30 câu, 100 điểm; 25+30+25+25+15=120 phút. 9 câu mở/đề (1 essay, 3 dịch, 5 nói), tổng 27. Chưa chạy Python trên bytes nguồn, chưa có digest nguồn, chưa xác minh official format, bands, phạm vi từ vựng, audio hay rights. Không chuyển các khoảng điểm tự khai thành ngưỡng HSK hoặc hứa phân loại người học.

| Mục | Dòng hiển thị | Finding |
|---|---:|---|
| H79E3-W1-20/21 | 1384–1409 | Hai khóa không tái tạo được bằng hoán vị token nguyên vẹn, kể cả bỏ khoảng trắng và dấu câu thường. Token pattern có placeholder cần model riêng; câu còn lại chèn phó từ vào giữa token. BLOCKING với dạng sắp xếp hiện tại. Không tự tách token hoặc sửa nguồn. 4 câu ordering ở hai đề trước tái tạo được; không chứng minh uniqueness/ngữ nghĩa. |
| H79E1/2/3-R1-11…14 | 216–265, 725–774, 1233–1282 | Mỗi nhóm 4/4 cùng vị trí khóa, cả ba đề. Cảnh báo review; cần distractor và phân bố khóa hợp lý. |
| H79E1-L2-05…07; H79E2-L2-05…07 | 102–144, 611–653 | Pinyin bỏ lượt hỏi và rút gọn lượt đáp. Đồng bộ transcript Hanzi/Pinyin, không coi bản rút gọn là audio tương ứng. |
| H79E1-W2-22 | 403–408 | Pinyin mẫu rút gọn mạnh so với bài Hán. Không dùng làm transcript đầy đủ hoặc sample làm khóa chấm. |
| H79E1-S-26 | 469–480 | Pinyin prompt bỏ câu hỏi thứ hai. Review mục tiêu/rubric và nội dung đầy đủ. |
| H79E1/2/3-T1/T2 | 415–455, 923–963, 1432–1472 | Dịch Việt–Trung và chuyển ngữ Trung–Việt là câu mở; nhiều cách diễn đạt hợp lệ. Ngữ liệu có prompt chữ Hán, chưa có bằng chứng audio thật cho phiên dịch. Không dùng sample làm đáp án duy nhất hoặc tự chấm. |

Tooling: profile grouped chỉ nhận đúng năm skills và band shape đã quan sát, đọc khoảng nguyên dùng hyphen/en dash (có thể có hậu tố điểm), kiểm không overlap/gap giữa bands và upper bằng total, so với từng đề. Không yêu cầu band đầu bắt đầu từ 0. Không xuất ngưỡng, không phân loại, không chấm người học. Các loại academic_essay, vi_to_zh_translation, zh_to_vi_interpreting kiểm section và sample field, không chấp nhận fixed key; manual review luôn bắt buộc. Cảnh báo uniform từ 4 khóa ở profile grouped; giữ 5 ở profile cũ. Unsupported shapes fail closed. Grouped lesson / fractional mock source `37baa92f5677572feb754de46a139da15d05647da1fb78f880309b957b796d89`: [push #128](https://github.com/phavathag/phanvanthang/actions/runs/47116902038) / [PR #129](https://github.com/phavathag/phanvanthang/actions/runs/47116914421), test jobs 144290198396/144290238537 completed/success; log xác nhận mock 9/9 và lesson 11/11 mỗi job. Cả push #128 và PR #129 completed/success, 4/4 jobs (144290198396/144290198150/144290238537/144290237885). 5 test methods mới chưa chạy; giữ fixtures tổng hợp.

```powershell
py -3 scripts/audit-hsk-mock.py --reference "C:\HSK-private\hsk3_hsk7_9_mock_exams.json"
```

Chỉ chạy sau CI mới xanh, exact checkout, nguồn ngoài repo. Container thử lại ClientError, chưa chạy script trên private bytes. Không import/deploy/migrate. NOT IMPORTED / NOT APPROVED; Foundation/HSK1 và device gate vẫn ưu tiên.

### Evidence grouped mock
Grouped mock source `b871f1cafb774d6aeb21a7d5f5476f4b1a72e023016bc9ccc8682bd0789d3604`: [push #130](https://github.com/phavathag/phanvanthang/actions/runs/47118020142) / [PR #131](https://github.com/phavathag/phanvanthang/actions/runs/47118028706), test jobs 144294203423/144294231276 completed/success; log mock 14/14 và lesson 11/11 mỗi job. Cả push #130 và PR #131 completed/success, 4/4 jobs (144294203423/144294203058/144294231276/144294229541).
Private mock Python audit NOT RUN; không coi synthetic test là thẩm định đề thi.

## Kiểm định byte nguồn đầy đủ
2026-12-04 · AI structural audit only · NOT IMPORTED / NOT APPROVED.

### Baseline và sửa lỗi parser
Exact HEAD `63b75e991fbcce00626dcd537aeec499be798dbcecb5d37c8951133e6476a20b` ([#276](https://github.com/phavathag/phanvanthang/actions/runs/47344782072)/[#277](https://github.com/phavathag/phanvanthang/actions/runs/47344791538): test jobs success, browser in progress lúc kiểm; #274/#275 test/browser PASS). Python kernel 3.13.5 hoạt động, container.exec ClientError. Dùng exact Git blob audit cũ `6503405fd292c60d67fb99c60e611597ec58b25b0f973d9a780ef516e50ddada` (tính Git SHA-256 trên byte copy trước chạy). Chạy CLI `-I -B -S` trên 7 private JSON thật của Project, không đưa nguồn lên GitHub. HSK1 exit2 vì parser đòi writing/4 skills trong khi tệp HSK1 có listening/reading/speaking. Sáu bộ khác parse được. Đây là lỗi support source shape, không phải kết luận đề HSK1 sai.

Sửa [audit](../scripts/audit-hsk-mock.py): LEVEL1_SKILLS chỉ cho level 1, giữ 4 skills cho các nguồn HSK2–6 và GROUPED_SKILLS 5 cho 7–9. Không thêm writing giả, không nới metadata hoặc bỏ kiểm missing/duplicate/score. Kiểm explicit open-response types nói/viết: sai skill hoặc có field answer bị blocking (vẫn manual-review); short_answer chưa xác định skill/semantics nên vẫn manual-only. Chưa kiểm sample/rubric của mọi ordinary open type, không phát triển chấm máy. Giữ kiểm grouped open như trước. Không coi shape nguồn là official specification.

### Kết quả thực chạy trên nguồn private
Cả 7 nguồn chạy lại bằng mã mới; 7/7 báo cáo JSON hợp lệ, stderr rỗng, SHA-256 report khớp byte đọc và file nguồn không thay đổi. Mỗi nguồn có 3 đề, thống kê nhất quán giữa 3 đề cùng cấp. Dưới đây chỉ là cấu trúc tự khai và phép tính nội bộ; không phải thông số kỳ thi HSK chính thức.

| Nguồn cấp | Câu/đề | Phút/đề | Tổng câu | Open manual | Uniform MCQ groups | Token lặp | Blocking ordering | Exit |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 35 | 40 | 105 | 15 | 1 | 0 | 0 | 0 |
| 2 | 40 | 50 | 120 | 21 | 5 | 1 | 0 | 0 |
| 3 | 41 | 60 | 123 | 21 | 6 | 1 | 0 | 0 |
| 4 | 42 | 70 | 126 | 21 | 7 | 0 | 1 | 1 |
| 5 | 42 | 80 | 126 | 21 | 1 | 0 | 1 | 1 |
| 6 | 41 | 90 | 123 | 21 | 4 | 0 | 1 | 1 |
| 7–9 | 30 | 120 | 90 | 27 | 3 | 0 | 2 | 1 |
| **Tổng (21 đề)** | — | — | **813** | **147** | **27** | **2** | **5** | — |

21/21 đề có computed_points = 100, khớp cấu trúc khai trong từng nguồn; không xác minh điểm chính thức, không dùng 100 hay pass threshold để chấm HSK. 176 review flags = 147 câu mở + 27 nhóm uniform MCQ + 2 token lặp; không phải 176 câu sai, không cộng nhóm vào số câu. Không phát hiện thêm loại blocking khác trong scope checker. Exit0 chỉ không có blocking được phát hiện, không nghĩa content approved; 4 nguồn exit1 do ordering. Nguồn là 7 file hsk3_hsk1_mock_exams.json đến hsk3_hsk6_mock_exams.json và hsk3_hsk7_9_mock_exams.json trong Project, không commit file/digest nguồn riêng.

### Năm điểm cần cách ly
Locator 1-based: exam, writing, part, question (thứ tự trong phần, không phải số câu toàn đề hoặc ID). Đọc lại các mục và chạy kiểm tra multiset/substring trên token đã normalize theo checker, không in text hoặc đáp án. Không suy đoán đáp án đúng thay nguồn.

| Cấp | Đề | Phần viết | Câu trong phần | Phân loại kỹ thuật |
|---|---:|---:|---:|---|
| HSK4 | 3 | 1 | 5 | Multiset ký tự khớp, mọi token có mặt dưới dạng substring, nhưng không thể ghép toàn bộ token nguyên vẹn thành khóa. |
| HSK5 | 2 | 1 | 1 | Multiset ký tự khớp nhưng có token không xuất hiện nguyên vẹn trong khóa. |
| HSK6 | 2 | 1 | 3 | Multiset ký tự khớp nhưng có token không xuất hiện nguyên vẹn trong khóa. |
| HSK7–9 | 3 | 1 | 1 | Có token dạng placeholder; độ dài và multiset sau normalize không khớp. Cần model khác hoặc bài gốc không dùng placeholder. |
| HSK7–9 | 3 | 1 | 2 | Multiset ký tự khớp nhưng có token không xuất hiện nguyên vẹn trong khóa. |

Khi biên soạn đề gốc: tách token instance ID (không Set làm mất token lặp), thiết kế ngữ cảnh/ý nghĩa đích và tất cả cách sắp xếp hợp lệ, review khóa và distractors. Không tự cắt token/đổi đáp án nguồn. Uniform-key là rủi ro đoán vị trí, không tự xáo khóa độc lập. Câu mở phải tự đối chiếu mẫu/rubric sau review, không chấm bằng so khớp sample.

### Kiểm thử và việc còn thiếu
8/8 [regression tests](../tests/hsk-mock-level1-test.py) synthetic thực chạy Python 3.13.5 -I -B -S, gồm HSK1 3 skills, missing/extra/duplicate/score, HSK2 4 skills, open skill/fixed answer, short_answer boundary, CLI privacy/no-write. 14 tests cũ giữ nguyên; chưa chạy lại suite cũ local trên patch. Exact Git blobs mã đã chạy: audit `8ce46ea93f570b4542390c47a116f98b73ff14ef8114729daef0e70edd81ffcb`; tests `24cef3a6611be334f2ecc68c2f00e1913555cf1af26239a2948d9c34c275242b`. Thêm 8 tests vào CI hiện hữu, không tải private source trong CI, CI commit mới pending.

Chạy lại từ root checkout với file local riêng:
```sh
python3 tests/hsk-mock-intake-test.py
python3 tests/hsk-mock-level1-test.py
python3 scripts/audit-hsk-mock.py --reference /private/hsk3_hsk1_mock_exams.json
```
Chỉ giữ output chi tiết local. Chưa đọc lại official PDF/ZIP, chưa đối chiếu cấu trúc/điểm/độ khó/từ vựng, chưa kiểm toàn bộ ngữ nghĩa/Pinyin/audio/rights, không review độc lập. Không nhập ngân hàng đề, không đổi runtime/ID/schema/candidate/Blueprint/dữ liệu learner/main/production, 0đ. Migration BLOCKED. Tiếp theo đối chiếu đề mẫu/đề cương chính thức từng cấp và biên soạn gốc; kiểm CI đúng SHA, tiếp tục physical QA và review HSK1 theo gate hiện hành. Không merge/deploy/import.

## Đối chiếu với bảng cấu trúc HSK 3.0 — 2026-12-04
Xem [snapshot có ngày và so sánh](HSK3_EXAM_FORMAT_SNAPSHOT.md). Đọc lại toàn bộ 7 nguồn (21 đề/813 câu) qua Files, 21/21 lệch main count với bảng Test Structure website quan sát; không lấy điểm 100 và thời gian gộp nguồn làm official format. HSK1–2 nói luyện tập ngoài main, HSK3–6 nói riêng, HSK7–9 tích hợp 5 kỹ năng. 5 ordering blockers/176 review flags giữ nguyên; chưa mở lại ZIP đề mẫu, chưa xác minh scoring, audio, rights. NOT IMPORTED / NOT APPROVED, migration BLOCKED. Không sửa khóa hoặc runtime.
