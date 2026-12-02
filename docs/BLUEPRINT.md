# PHAN VĂN THẮNG – MASTER BLUEPRINT V1.0 FINAL

## Ràng buộc đã chốt
- Người Việt, tiếng Phổ thông, chữ giản thể, từ số 0 đến HSK 1–9 (tầm nhìn).
- Một người vận hành, ChatGPT hỗ trợ toàn bộ lập trình, biên soạn và rà soát. Không có chuyên gia tiếng Trung.
- Chi phí tăng thêm 0đ, phi thương mại, GitHub public repository + GitHub Pages + GitHub Actions. Không backend, không AI API runtime, không yêu cầu đăng ký tài khoản.
- Mobile-first, local-first, offline-first: lưu tiến độ trên thiết bị; người học sao lưu/phục hồi bằng JSON.
- Bản thiết kế V1.0 FINAL khác phiên bản phần mềm Alpha v0.1.0.

## Nhận diện mới
- Tên: PHAN VĂN THẮNG. Tên tắt PVT. Repo đề xuất: phanvanthang.
- Logo sách, chữ 中 và mũ tốt nghiệp theo concept pastel đã được chọn. Tài nguyên PNG/WebP cắt từ ảnh concept do AI tạo.
- Sky Blue #BEE6FF, Palm Green #7FB77E, Sage Green #CDE4B5, Warm Cream #FFF3E2, Blush Pink #FFD5D8, Blue Gray #9DB0C6. Màu chữ #392B29; nút chính xanh đậm #285C43 để dễ đọc. Nền sáng #FAF7F2.
- 5 màn hình: Hôm nay, Lộ trình, Ôn tập, Kiểm tra/Thi thử, Cá nhân. Font hệ thống, chữ Hán lớn, tùy chọn Pinyin, vùng chạm đủ lớn, không ảnh nặng.

## Phương pháp học
Học theo chủ đề, ôn đến hạn trước kiến thức mới, nhớ chủ động, luyện xen kẽ và phản hồi có giải thích. Giai đoạn nhập môn kết hợp Pinyin, thanh điệu, chữ Hán và giao tiếp từ đầu. Từ mới mặc định 5–10/buổi. Các kỹ năng đánh giá riêng, không chấm nói bằng trắc nghiệm. Mục tiêu HSK theo phiên bản đề cương chính thức, không hardcode số từ/điểm thi. Đề thi thử độc lập với ngân hàng học, chỉ phát hành khi xác minh cấu trúc.

## Kiến trúc mục tiêu
React + TypeScript + Vite, CSS Variables, HashRouter, Dexie/IndexedDB, Zod, ts-fsrs, vite-plugin-pwa, Hanzi Writer theo nhu cầu, Vitest/Playwright, GitHub Actions. Nội dung JSON có ID ổn định, gói theo cấp, nguồn và trạng thái kiểm tra. Một Learning Engine hiển thị bài học từ dữ liệu. Không xây backend hoặc CMS. Audio hợp lệ có nguồn hoặc TTS cục bộ, không giả chấm phát âm.

## Ngoại lệ Alpha
Môi trường tạo starter không truy cập được npm. Bản Alpha dùng ES module HTML/CSS/JS không dependency, IndexedDB thuần với localStorage dự phòng, SRS 5 mức đơn giản (chưa có FSRS), một Service Worker cơ bản. Đây là quyết định tạm thời để có mã chạy thử; chưa xác nhận chuyển stack chính thức. Các chức năng chưa xây dựng phải ghi rõ, không dùng số liệu giả.

## Chất lượng
Nguồn chính thức xác định phạm vi HSK; từ điển và nguồn ngữ pháp xác minh dữ liệu; AI soạn và rà soát riêng, script kiểm tra schema, ID, đáp án, tham chiếu và độ bao phủ. AI không thay thế kiểm duyệt chuyên gia. Phát hành theo lô, minh bạch tình trạng; bài lỗi hoặc mâu thuẫn phải cách ly. Không phân phối tài liệu có bản quyền khi chưa rõ giấy phép.

## Mở rộng
Alpha một bài → nhập môn → HSK 1 beta → PWA/FSRS/đề thi thử và nghiệm thu → HSK 2–3 → HSK 4–6 → HSK 7–9. Không cam kết thời điểm hoặc khả năng thi đỗ. Ưu tiên chất lượng nội dung, tính ổn định và khả năng ghi nhớ.