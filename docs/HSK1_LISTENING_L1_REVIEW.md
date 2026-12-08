# HSK1 L1 — phản biện ngôn ngữ và hình
2026-12-04 · AI review draft · SCRIPT ONLY · NOT IMPORTED / NOT APPROVED.

## Baseline
Exact DEV HEAD `aa219c6cf4d811b7dde12b7003afa7f066805799a76efd97e431408c65a12872`, PR #2 draft. [Push #296](https://github.com/phavathag/phanvanthang/actions/runs/47368129926) và [PR #297](https://github.com/phavathag/phanvanthang/actions/runs/47368144321): REST head_sha đúng SHA, completed/success, 4/4 jobs. Test jobs 145163417116/145163471493: L1 Node tests và CLI PASS; browser jobs 145163417602/145163470863 PASS. Không suy CI runtime cũ là L1 browser/accessibility/audio acceptance.

## Phản biện 6 kịch bản × 3 hình
Đọc lại exact [manifest](HSK1_LISTENING_PILOT_01.json), blob `5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb`, 18 SVG trực tiếp từ GitHub tại exact baseline. 18/18 GitHub blob metadata và ASCII length khớp manifest; đọc SVG geometry và alt. Không render/pixel hash lại trong lượt này; contact sheet và Python recompute Git hashes của milestone trước được ghi ở [báo cáo gốc](HSK1_LISTENING_PILOT_01.md).

| Mục | A | B | C | Kết luận |
|---|---|---|---|---|
| Demo | 1 cốc | 2 cốc | 3 cốc | B; 两 đứng trước lượng từ, 个 dùng được với 杯子. |
| 1 | TV | điện thoại | máy tính kèm bàn phím | C; nhận diện dựa thêm vào bàn phím, không chỉ màn hình. |
| 2 | 4 trứng | 3 trứng | 5 trứng | A; số lượng đúng, hình trứng chưa phân biệt loài, không suy giá trị ảnh như bằng chứng sinh học. |
| 3 | 6:00 | 6:30 | 7:30 | B; kiểm tọa độ kim ngắn và dài, kim giờ dịch giữa hai vạch khi phút=30. |
| 4 | cốc trên mặt bàn | cốc bên phải ngoài chân bàn | cốc dưới mặt bàn giữa hai chân | C; đúng quan hệ vị trí. B dùng scale .49, A/C .88, có cue kích thước ngoài quan hệ vị trí. Đề xuất chỉnh đồng nhất scale và bố cục trong revision sau khi có review nhận diện; không tự đổi pin trong lượt này. |
| 5 | bánh mì có vết rạch | bát cơm | ba bánh chẻo có nếp | A; sơ đồ có thể khó nhận diện với người dùng thật; chưa đo nhận diện. |

6/6 keys là lựa chọn phù hợp nhất theo hình/alt và script. Không phát hiện khóa sai cần sửa ngay; không khẳng định hình luôn dễ hiểu. Hình và alt cùng nội dung nhưng alt có thể đổi bản chất kỹ năng thị giác. Cần phương án practice accessibility được owner quyết định, không coi nhãn trung tính của previewProjection là nghiệm thu AT. Không tự đổi quyền hay gate.

Đối chiếu CC-CEDICT bản Project (CC BY-SA 4.0, [MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict)): 两 dòng 11503, 半 16847, 杯子 56379 (classifier 个), 鸡蛋 116713 (classifier 个), 电脑 117437, 面包 123930, 点 124758. Đọc lại 300 rows nguồn; JS lexical core trên L1+L2 khớp 30/30 Hanzi/Pinyin fields, 95 token occurrences, 59 unique IDs. Local Python tính 300-row projection SHA256 khớp pin; không phải raw source identity. Ở L1-04, yī gè là lexical Pinyin theo nguồn; khi nói tự nhiên 一 trước thanh 4 có biến điệu yí, 个 cũng có cách nói nhẹ. Chưa audio/speaker review; không tự thay Pinyin lexical bằng sandhi.

## Gate
Giữ exact L1 manifest, 18 assets, keys và 8 pending gates. 0 audio files, 0 câu nghe được nghiệm thu. Tiếp tục L2 script-only, không import/scoring/deploy. Full sample ZIP chưa xác minh, xem [milestone L2](HSK1_LISTENING_PILOT_02.md).
