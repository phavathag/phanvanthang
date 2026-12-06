# Phản biện A — 11 mục từ tham khảo cấp 3

2026-12-06 · PHIẾU A / CHƯA CÓ PHẢN HỒI / KHÔNG PHẢI PHÊ DUYỆT

Đọc trong một phiên riêng, không xem nhận xét, bản sửa, đáp án hoặc lịch sử biên tập trước khi hoàn thành A. Chỉ dùng nguồn mà bạn được phép truy cập. Nếu đã xem trước nội dung liên quan, hãy ghi rõ mức độ phơi nhiễm; nếu không đọc được nguồn, ghi UNAVAILABLE, không suy đoán hoặc ghi đã kiểm.

## Mục cần kiểm

ID là ID của nguồn tham khảo, không mặc định là số thứ tự đề cương hay ID người học. Hãy tự tìm đúng ID trong hsk3_all.json và đối chiếu chữ Hán với bản đề cương Project 新版HSK考试大纲1219.pdf. Không dựa vào ID để chọn hàng trong PDF; phân biệt các hàng đồng hình, cách đọc, từ loại, cấp cơ bản và cấp bổ sung trong ngoặc.

| ID tham khảo | Chữ Hán |
|---:|---|
| 506 | 把 |
| 551 | 差 |
| 589 | 地 |
| 591 | 地方 |
| 704 | 角 |
| 722 | 句 |
| 731 | 可 |
| 844 | 刷 |
| 875 | 为 |
| 981 | 中 |
| 992 | 子 |

## Kết quả cần trả về

Một record cho mỗi ID, đúng 11 ID, không gộp các hàng đồng hình. Viết bằng tiếng Việt, ghi nguồn thực tế, ngày truy cập và phạm vi đã kiểm. Mỗi record gồm:

- ID, chữ Hán; Pinyin theo từng nguồn, nghĩa tiếng Việt tự đề xuất, từ loại và phạm vi nghĩa cần dạy.
- Đề cương: phiên bản/digest nếu có thể kiểm, số mục, trang PDF 1-based, trang in, cấp cơ bản, mọi từ loại/cấp bổ sung trong ngoặc. Nếu không tìm được một hàng duy nhất, ghi rõ các ứng viên và HOLD.
- CC-CEDICT: phiên bản/digest hoặc URL đã truy cập, dòng hoặc định danh mục từ nếu xác định được; đối chiếu cách đọc, thanh nhẹ, nghĩa, từ loại. Đối chiếu thêm ít nhất một từ điển Trung–Trung được truy cập thực tế; phân biệt nghĩa đồng âm/đồng hình, không lấy nghĩa bất kỳ làm nghĩa của hàng đang xét.
- Một ví dụ tự soạn nếu đủ căn cứ, bản dịch, giải thích ngắn; nếu chưa kiểm phạm vi từ vựng/ngữ pháp, ghi ví dụ DRAFT. Nêu một nguy cơ nhập nhằng khi đặt câu hỏi/chấm điểm và cách tránh.
- Mâu thuẫn/điểm chưa chắc, audio đã nghe hay chưa, quyền sử dụng đã xác minh hay chưa; kết luận REVIEWED_DRAFT hoặc HOLD, lý do. Không dùng nhãn chuyên gia duyệt.

Đầu báo cáo ghi loại phản biện (AI riêng / người / cùng phiên hoặc đã xem trước), các nguồn thực sự đọc được và giới hạn. Không đưa thông tin cá nhân hoặc bản sao nguồn riêng vào báo cáo. Lưu nguyên văn A trước khi nhận phiếu tiếp theo. Không đánh điểm và không tự sửa nguồn.
