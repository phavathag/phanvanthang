# Changelog

## 0.1.1-alpha (đề xuất)
- Bổ sung manifest và Service Worker còn thiếu trong bản GitHub Pages.
- Giữ nguyên nội dung giáo trình, schema v1 và nhận diện pastel.
- Thêm 9 bài regression test, chạy đạt 9/9 trên Node.js tại môi trường cục bộ; chưa nghiệm thu PWA thực tế.
- Thêm kiểm thử giao diện Playwright: 8/8 luồng chế độ bộ nhớ đạt trên Chromium; cấu hình CI HTTP/IndexedDB/offline/backup, chưa xác nhận job chạy thành công.
- GitHub Pages đã deploy bản 0.1.0 thành công (run 46924391548). Bản 0.1.1 chưa merge/deploy.

## 0.1.0-alpha
- Áp dụng tên và bộ màu pastel mới.
- Thêm starter thuần web không dependency và bài chào hỏi 6 mẫu từ.
- Thêm SRS đơn giản, lưu cục bộ, sao lưu, manifest, SW, CI Pages, tài liệu.
- 6 unit test đạt; chưa xác minh chạy trình duyệt/deploy; chưa tích hợp React/TS/Vite/FSRS.
