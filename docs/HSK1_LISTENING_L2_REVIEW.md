# HSK1 L2 — phản biện ngữ nghĩa, lời đáp và Pinyin
2026-12-04 · AI review draft · SCRIPT ONLY · NOT IMPORTED / NOT APPROVED.

## Baseline
Exact DEV HEAD `89a4717bb45681d51017372fea3b0503c1d5a7ecaabb172e3414e39e0e65e5f0`, PR #2 draft. [Push #298](https://github.com/phavathag/phanvanthang/actions/runs/47369894886)/[PR #299](https://github.com/phavathag/phanvanthang/actions/runs/47369906714): REST head_sha đúng SHA, completed/success; 4/4 jobs. Node test jobs 145169633242/145169670788, browser jobs 145169633857/145169670017. L2 test+CLI steps PASS cả hai test jobs. Không suy browser runtime là L2 accessibility/audio acceptance.

## Phản biện 6 kịch bản × 3 lựa chọn
Đọc lại exact [L2 JSON](HSK1_LISTENING_PILOT_02.json), blob `8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385`. Xét đáp lời trực tiếp tốt nhất trong bank, không coi distractor là câu sai ngữ pháp ngoài ngữ cảnh.

| Mục | A | B | C | Kết luận |
|---|---|---|---|---|
| Demo | Thứ Sáu | Giờ | Địa điểm | A; 星期几 hỏi thứ. |
| 6 | Vị trí | Đi bằng xe | Thứ | B; 怎么去 hỏi phương tiện; 坐车 không nhất thiết ô tô riêng. |
| 7 | Không quen | Vị trí bản thân | Sở hữu sách | A; câu hỏi 吗, phủ định phù hợp; không suy người này là ai. |
| 8 | Nơi mua | Giá tiền | Hai quyển | C; 几本 hỏi lượng sách, 三十块 nói giá. |
| 9 | Tám giờ tối | Vị trí người cha | Phương tiện | A; 什么时候 hỏi giờ về, B/C có thể bổ sung bối cảnh nhưng không trả lời thời điểm. |
| 10 | Vị trí áo | Của chị gái tôi | Hai chiếc | B; 谁的 hỏi sở hữu; 是我姐姐的 lược danh từ trong ngữ cảnh. |

5/5 scored keys +demo phù hợp nhất qua AI review, không có lỗi buộc đổi pin. Distractor dễ phân biệt qua loại thông tin; câu 7 có thể đáp có hoặc không trong thực tế, nhưng chỉ một lời đáp trực tiếp trong bank. Chưa calibration/đánh giá người học hay chuyên gia. Giữ nguyên toàn bộ JSON và gate.

Đối chiếu CC-CEDICT bản Project (CC BY-SA 4.0, [MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict)): 怎么 dòng 41484, 坐车 25437, 车 106031, 认识 101454, 星期 53325, 时候 53578, 谁 101738, 姐姐 30568, 本 55849, 回家 23978. Xét alternate shéi/shuí; bù trước rèn thanh 4 thường nói bú, yī trước běn thanh 3 thường nói yì; giữ Pinyin lexical theo nguồn, không khẳng định audio hoặc spacing. Không thay thế source hoặc sao chép định nghĩa dài.

Kiểm lexical core trên L1–L3: 42/42 fields Hanzi/Pinyin match, 147 lượt token, 72 unique IDs; L2 riêng đã kiểm 24 fields. Local Python 300-row projection SHA-256 match pin, không raw identity. Không nhập draft hoặc nghiệm thu audio/AT. Xem [L3](HSK1_LISTENING_PILOT_03.md).
