# Phản biện B — so sánh sau khi lưu A

2026-12-06 · PHIẾU B / CHỈ MỞ SAU KHI KHÓA A / NOT APPROVED

Phiếu này tiết lộ các đề xuất AI cũ và tọa độ đã ghi trong ba lô biên tập. Đây không phải đáp án, dữ liệu chính thức mới nhất hoặc kết quả phản biện độc lập. Không mở nếu A chưa được lưu nguyên văn ngoài repository. Giữ A bất biến, ghi mâu thuẫn trong báo cáo B; không sửa lại A để khớp các đề xuất.

## Tọa độ lịch sử cần đối chiếu

Số trang là PDF 1-based, dòng CC-CEDICT 1-based gồm header. Các số chỉ áp dụng với đúng snapshot Project đã dùng trong các lô trước. ID tham khảo khác số mục PDF; 875→876 và 992→990 không phải thay đổi ID người học, không phải tranh chấp public-versus-Project mới.

| ID tham khảo | Số mục Project | Trang PDF | Dòng CC-CEDICT | Lô |
|---:|---:|---:|---:|---:|
| 506 | 506 | 92 | 45502 | 1 |
| 551 | 551 | 93 | 36776 | 1 |
| 589 | 589 | 94 | 25047 | 1 |
| 591 | 591 | 94 | 25141 | 1 |
| 704 | 704 | 97 | 100340 | 2 |
| 722 | 722 | 98 | 19042 | 2 |
| 731 | 731 | 98 | 19187 | 2 |
| 844 | 844 | 101 | 14266 | 3 |
| 875 | 876 | 101 | 69574 | 3 |
| 981 | 981 | 104 | 3266 | 3 |
| 992 | 990 | 104 | 31298 | 3 |

## Đề xuất nguyên văn từ hồ sơ biên tập

Các dòng dưới giữ nguyên nội dung đề xuất AI của ba lô; chỉ đánh lại số thứ tự 1–11. Các ví dụ trong đó chưa được phê duyệt để dạy/chấm điểm.

1. **506 把 bǎ — 量、介**: “Lượng từ cho một số vật có cán/tay cầm hoặc lượng cầm được bằng tay; giới từ dẫn đối tượng được xử lý trong câu chữ 把.” The dictionary also lists a grasping verb, but Project row specifies only classifier/preposition. Don't teach the verb as the assessed sense of this row. Distinguish bà where relevant.
2. **551 差 chà — 形、动**: “Kém, không đạt chuẩn; còn thiếu, chưa đủ so với mốc.” A comparison may quantify a shortfall; do not categorically prohibit verbal comparison. Avoid unqualified Vietnamese noun “chênh lệch” here, because chā is also used for a difference. Keep the two readings/senses explicit in examples and answer keys.
3. **589 地 dì — 名**: “Đất, mặt đất; nơi/chỗ (trong ngữ cảnh phù hợp).” Move the adverbial structural-particle explanation to a separate grammar/sense record for de; do not retain it as a gloss of dì. No merge of records or changes to earlier-level particle teaching.
4. **591 地方 dìfang — 名**: “Nơi, chỗ, địa điểm; phần/chỗ cụ thể.” Distinguish the regional/local-administration sense in a separate note on dìfāng. CC-CEDICT lines 25140 and 25141 distinguish readings. 汉典 presents overlapping place/region senses under a full-tone heading; therefore the proposal is a pedagogical narrowing to the pinned Project reading, not a universal pronunciation rule or assertion that other dictionaries are wrong.
5. **704 角 jiǎo (量)** — “Hào: đơn vị tiền tệ bằng một phần mười nhân dân tệ.” E.g. 五角钱. Keep “góc” as an explicitly separate noun sense if later supported by the appropriate scope; do not grade it under this classifier row.
6. **722 句 jù (量)** — “Lượng từ dùng để đếm câu nói/câu văn.” E.g. 一句话. Avoid a generic noun-only gloss; distinguish the independent word 句子.
7. **731 可 kě (连)** — “Nhưng, tuy nhiên (liên từ biểu thị chuyển ý đối lập).” Draft example 我想去，可今天没时间。 The source reference currently gives an ability/permission meaning; that does not match the targeted conjunction. Treat it as a separate usage, not a replacement of all meanings of 可. Parenthesized 副 at level 5: emphasis usage not a required base-level target. Do not infer that every usage in a dictionary entry is at level 3.
8. **844 刷 shuā — 动:** “Chải, cọ, chà; quẹt (thẻ, trong tổ hợp phù hợp).” Teach “đánh răng” through 刷牙, not as the standalone meaning of every instance of 刷. Distinguish the noun for a brush, and the alternate shuà entry, from the current verb target.
9. **875 为 wèi — 介:** “Vì, cho, thay mặt/giúp cho; dẫn nguyên nhân, đối tượng hưởng lợi hoặc mục đích của hành động.” Remove an unqualified “làm” gloss from the target; explain wéi separately when teaching the corresponding sense. A Vietnamese expression such as “làm cho ai” must be analyzed as a whole construction rather than making wèi mean “do”.
10. **981 中 zhōng — 名:** “Giữa, ở giữa; bên trong một phạm vi.” Do not assess “trúng” under zhōng. Distinguish zhòng in trúng đích/trúng thưởng; keep source-specific reading and POS.
11. **992 子 zi — 后缀:** “Hậu tố cấu tạo từ, thường tạo danh từ; không có nghĩa độc lập cố định trong cách dùng này.” Distinguish zǐ for son/child; do not assume every occurrence of 子 is neutral. Use familiar examples such as 桌子/椅子 only after lesson scope and answer-key review.

## Kết quả cần trả về

Một record cho mỗi ID, đúng 11 ID. Đối chiếu A và đề xuất, nêu bằng chứng ủng hộ/phản bác, cách đọc, từ loại, cấp cơ bản/bổ sung, nghĩa tiếng Việt, phạm vi không nên chấm, ví dụ và nguy cơ mơ hồ. Chọn KEEP_AS_DRAFT, REVISE_DRAFT hoặc HOLD, kèm lý do và cách sửa tối thiểu nếu cần. Ghi nguồn thực sự đọc, ngày truy cập, giới hạn, trường hợp chưa nghe audio/chưa rõ quyền hoặc thẩm quyền phiên bản; không dùng nguồn cũ thay cho chứng cứ mới. Nếu không kiểm được nguồn hoặc chưa có A, HOLD. Không coi đồng thuận AI là phê duyệt và không sửa tài liệu nguồn.

Ghi lại bất đồng kể cả khi kết luận cuối giống đề xuất; không loại bỏ phản hồi trái chiều. Lưu B nguyên văn ngoài repo. Người vận hành xử lý đối chiếu riêng sau đó.
