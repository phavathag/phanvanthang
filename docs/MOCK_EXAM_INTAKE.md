# Tiếp nhận bộ đề tham khảo HSK 1–2 — chưa nhập ngân hàng đề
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
