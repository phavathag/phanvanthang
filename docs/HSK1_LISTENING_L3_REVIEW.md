# HSK1 L3 — phản biện hội thoại và ngân hàng hình
2026-12-04 · AI review draft · SCRIPT ONLY · NOT IMPORTED / NOT APPROVED.

## Baseline
Exact DEV HEAD `f724700e5d250dec94a40ccfd4b5d3be550eb9346f3b68ae0dbf6be1d490ebf3`, PR #2 draft. [Push #300](https://github.com/phavathag/phanvanthang/actions/runs/47371770507)/[PR #301](https://github.com/phavathag/phanvanthang/actions/runs/47371783222): REST head_sha đúng SHA, completed/success, 4/4 jobs (test 145176239692/145176287470; browser 145176240414/145176286927). L3 Node test và CLI steps success cả hai test jobs. Không suy browser QA cũ là nghiệm thu L3, không gán kết quả baseline cho commit mới.

## Phản biện riêng 6 hội thoại × 6 hình
Đọc lại exact [L3 JSON](HSK1_LISTENING_PILOT_03.json) blob `6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75` và sáu SVG tại exact baseline; GitHub blob metadata, ASCII bytes, geometry và altVi khớp 6/6 manifest. Không render lại trong lượt này; không thay pin/ảnh/key. Ma trận sau xét đối tượng hoặc hoạt động minh họa nổi bật, không khẳng định ảnh thể hiện tất cả thông tin hội thoại.

| Mục | A: chó | B: sách | C: mưa | D: điện thoại | E: cơm | F: máy bay |
|---|---|---|---|---|---|---|
| Demo | Không phải món ăn | Không phải món ăn | Thời tiết | Thiết bị | ✓ món muốn ăn | Phương tiện |
| 11 | Động vật | Đồ vật khác | Thời tiết | ✓ đồ vật được hỏi | Món ăn | Phương tiện |
| 12 | ✓ hai con chó | Không đúng vật đếm | Thời tiết | Không đúng vật đếm | Món ăn | Phương tiện |
| 13 | Động vật | ✓ biểu tượng đọc sách | Thời tiết | Thiết bị khác | Món ăn | Phương tiện |
| 14 | Động vật | Sách | Thời tiết | Thiết bị | Món ăn | ✓ phương tiện đi |
| 15 | Động vật | Sách | ✓ trời mưa | Thiết bị | Món ăn | Phương tiện |

5/5 scored keys +demo hợp lý nhất qua AI review. L3-11 ảnh chỉ biểu thị điện thoại, không chứng minh sở hữu; L3-13 sách mở là biểu tượng hoạt động 看书, không chứng minh hành động đã diễn ra; L3-15 下雨了 không cho biết mức độ/thời lượng. Các phương án thuộc nhóm sự vật rất khác nhau, có thể đo nhận diện từ khóa thay vì toàn bộ hội thoại; cần thử người học, phản biện phương án nhiễu, accessibility và nhận diện trước phát hành. Chưa expert review/calibration. Không tự đổi schema hoặc mở gate.

Đối chiếu CC-CEDICT bản Project (CC BY-SA 4.0, [MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict)): 米饭 dòng 84125, 手机 44541, 狗 72411, 看书 78449, 飞机 119973, 下雨 2104. Hai con chó dùng 两只狗; 看书 phù hợp nghĩa đọc sách, không chỉ nhìn vật thể; 下雨 là động từ li hợp trong nguồn, Pinyin lexical khớp sau chuẩn hóa spacing. Giữ ranh giới pronunciation/sense scope; chưa voice review. AltVi đúng mô tả biên tập nhưng không chứng minh tương đương bài thi với AT.

Giữ 8 L3 gates pending, 0 audio files, không nghiệm thu nghe. Xem [L4 và aggregate QA](HSK1_LISTENING_PILOT_04.md).
