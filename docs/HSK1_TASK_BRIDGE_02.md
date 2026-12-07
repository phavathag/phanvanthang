# HSK1 — cầu nối giao tiếp 02: thời khóa biểu và địa điểm

2026-12-07 · Revision 3 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

Phần 1–2 ghi bằng chứng nguồn từ revision 1, không phải lần đọc lại PDF/CC-CEDICT ở revision 2–3. Revision 3 chỉ kiểm thêm một số mục CC-CEDICT và nguồn ngôn ngữ ở mục 5. [Bản gốc đã lưu theo commit](https://github.com/phavathag/phanvanthang/blob/0185a945bba5d5a5bf60a6ae70e1c6fde183fbcab17d6d80e5abe0526dd523dc/docs/HSK1_TASK_BRIDGE_02.md).

## 1. Phạm vi nguồn và mục tiêu

Đọc lại **新版HSK考试大纲1219.pdf** của Project, SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`; trích text và xem ảnh render trang vật lý 6, 7, 8 (in 3–5), 386–388 (in 383–385), 13 dải hàng từ trên pp80–87 (in 77–84). Nhóm V nêu việc hỏi/đáp, giới thiệu và nhận diện thông tin tên, vị trí, đặc điểm nơi chốn; nhóm XII nêu hiểu/trao đổi thông tin học tập và đọc thông tin môn/giờ từ thời khóa biểu. Hai hoạt động bên dưới chỉ chọn một phần các hành vi đó, không tuyên bố hoàn thành nhóm V/XII hoặc XIII, không phải đề thi chính thức. Không sao chép bảng nguồn hoặc ảnh PDF. Chưa xác minh phiên bản công khai mới nhất hay quyền phân phối nguồn.

Kế thừa [CT03](HSK1_ENTRY_COMMUNICATIVE_TASK_MAP.md) và [bản đồ 40 slot nghe/đọc](HSK1_PILOT_TASK_MAP.md) đang ghim. CT03B mở rộng từ ngày/thứ sang đọc môn/giờ; CT04 bổ sung thông tin địa điểm, không lặp bài nhận diện đồ vật. Không đổi CT03, 40 slot/7 demo, gói blind Q/S/L3 hoặc trạng thái 0 accepted listening. Chỉ dùng 13 từ chưa có trong 6 Foundation + 4 draft đầu; có thể đã xuất hiện ở các kho dự thảo khác, **không gọi là 13 từ mới toàn dự án**. Dự kiến 5 từ ở CT03B và 8 ở CT04; mỗi hoạt động nhỏ, dùng sau khi nội dung tiền đề được xem xét đủ gate.

## 2. Từ vựng: nghĩa trong ngữ cảnh

Đọc exact CC-CEDICT Project 9.884.470 bytes, SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`; kiểm thực 13/13 dòng (đếm từ 1 gồm header) bằng Python, exact giản thể/cách đọc số chọn. Đối chiếu 13 hàng ảnh với đề cương: cấp cơ bản 1, giữ số hàng vật lý, POS và ghi chú đa cấp. 点1 ở mục 33 dùng lượng từ chỉ giờ; nghĩa danh từ có cấp 3, không mở rộng. 小 và 在 đa chức năng nhưng chỉ dùng nghĩa ghi trong bảng. Không coi ID số là learner ID hay suy diễn từ loại theo từ điển Anh.

| Từ · Pinyin theo đề cương | Số mục / PDF | POS nguồn | CC-CEDICT dòng / cách đọc chọn | Nghĩa dùng trong bài (AI diễn giải) |
|---|---|---|---|---|
| 上午 · shàngwǔ | 178 / 84 | 名 | 1621: `shang4 wu3` | Buổi sáng, phần trước trưa trong lịch học. |
| 下午 · xiàwǔ | 229 / 85 | 名 | 1930: `xia4 wu3` | Buổi chiều, dùng với giờ trong lịch học. |
| 点 · diǎn | 33 (点1) / 80 | 量（名 ở cấp 3） | 124758: `dian3` | Giờ trên đồng hồ, sau số; không dạy nghĩa điểm/chấm. |
| 课 · kè | 103 / 82 | 名 | 101746: `ke4` | Tiết/buổi học hoặc môn học; trong 汉语课 là giờ học tiếng Trung. |
| 上课 · shàngkè | 177 / 84 | 动 | 1840: `shang4 ke4` | Vào học/học trên lớp; có thể chỉ giáo viên dạy trong ngữ cảnh khác. Đề cương liệt kê là từ ly hợp. |
| 书店 · shūdiàn | 191 / 84 | 名 | 54599: `shu1 dian4` | Hiệu sách. |
| 在 · zài | 272 / 86 | 动、介、副 | 24966: `zai4` | Trong bài này là động từ chỉ vị trí của người/vật/nơi; không đồng nhất với giới từ hay phó từ tiếp diễn. |
| 哪儿 · nǎr | 134 / 83 | 代 | 21863: `na3 r5` | Ở đâu; hỏi vị trí, không thêm 吗 chỉ để tạo câu hỏi. |
| 这儿 · zhèr | 283 / 87 | 代 | 107969: `zhe4 r5` | Chỗ này, vị trí gần điểm quy chiếu chung. |
| 那儿 · nàr | 140 / 83 | 代 | 109863: `na4 r5` | Chỗ kia, vị trí xa điểm quy chiếu chung trong tình huống. |
| 大 · dà | 25 / 80 | 形 | 27728: `da4` | Lớn, về kích thước nơi chốn trong bài. |
| 小 · xiǎo | 234 / 85 | 形、前缀 | 34457: `xiao3` | Nhỏ, về kích thước nơi chốn; không dạy chức năng tiền tố. |
| 很 · hěn | 79 / 81 | 副 | 40074: `hen3` | Phó từ mức độ; trong lời mô tả trung tính có thể không nhấn mạnh 'rất'. Không phải hệ từ. |

Đối chiếu bổ sung ngày 2026-12-07 qua nội dung từ điển Trung–Trung đã truy xuất: [Hán Điển 上课](https://zdic.net/hans/%E4%B8%8A%E8%AF%BE), [课](https://zdic.net/hans/%E8%AF%BE), [哪儿](https://zdic.net/hans/%E5%93%AA%E5%84%BF), [这儿](https://zdic.net/hans/%E8%BF%99%E5%84%BF), [那儿](https://zdic.net/hans/%E9%82%A3%E5%84%BF), [MOE 上午](https://dict.concised.moe.edu.tw/dictView.jsp?ID=34967&la=0&powerMode=0), [很](https://dict.concised.moe.edu.tw/dictView.jsp?ID=19755). Không sao chép định nghĩa/ví dụ. Hán Điển hiển thị hơn một cách ghi âm cho vài mục có 儿; giữ nǎr/zhèr/nàr theo PDF, CC-CEDICT na3 r5/zhe4 r5/na4 r5 là biểu diễn kỹ thuật, không coi r5 là âm tiết nhẹ riêng. MOE 很 nhấn mạnh mức độ; CC-CEDICT ghi cả cách dùng ít nhấn mạnh, phù hợp giải thích ngữ pháp dạy học tại [SenMandarin](https://www.senmandarin.com/articles/how-to-use-hen/) và [ChineseGrammar](https://chinesegrammar.app/grammar/adjective-predicates). Đây là căn cứ hỗ trợ, không phải 13/13 mục từ Trung–Trung được tra mới hoặc chuẩn đại lục độc lập. Không nghe audio.

Ngữ pháp: PDF 386 liệt kê 上课 là từ ly hợp, 几/哪儿 là đại từ nghi vấn, 这儿/那儿 là chỉ thị, 点 chỉ thời gian, 很 chỉ mức độ; p387 có trạng ngữ thời gian/nơi chốn, câu hỏi có/không và hỏi đặc chỉ, vị ngữ động từ/tính từ; p388 có cách nói ngày/thứ và giờ. Dùng mô hình đơn giản: [thứ + buổi + giờ] + 上课; [nơi] + 在 + [điểm chỉ]; [nơi] + 很 + [tính từ], và câu hỏi [nơi] + 大 + 吗. 在 ở đây là động từ vị trí, được hỗ trợ bởi POS động từ tại hàng 272 và nghĩa chọn CC-CEDICT; không gán nó thành giới từ chỉ vì xuất hiện trong hàng giới từ p386. Câu hỏi 哪儿 không cần thêm 吗. Pinyin từ điển, tách khỏi biến điệu; giữ apostrophe trong xīngqī'èr và ghi chú erhua. Không tuyên bố đã rà toàn bộ chính tả theo GB/T hoặc phát âm thực.

## 3. Hoạt động và thẻ revision 3

Mỗi cặp dùng dữ kiện giả lập, không cần thông tin thật, tài khoản, ghi âm hoặc tự phát TTS. Chỉ cho người học xem đúng thẻ/câu hỏi của vai; ẩn bảng gợi ý và câu mẫu trước lượt thử, mở khi cần hỗ trợ. Tự đóng hai vai không phải giao tiếp hai người hay đánh giá nghe độc lập. Tự kiểm riêng đọc/hỏi/đáp theo “đã thử / cần trợ giúp / chưa thử”; không chấm điểm, không ép nói đúng nguyên văn.

### CT03B — Đọc thời khóa biểu và hỏi giờ học

**Tiên quyết:** foundation-03, foundation-04, hsk1-draft-01, hsk1-draft-02, hsk1-draft-03, hsk1-draft-04; thêm 上午、下午、点、课、上课. Không phải bài đang chạy trong app.

**Quy ước tình huống:** Thẻ là toàn bộ lịch của lớp giả định trong hai ngày thứ Hai và thứ Ba; mỗi ngày đúng một tiết tiếng Trung vào giờ ghi trên thẻ, không có tiết khác trong hai ngày này. Không suy ra giờ kết thúc hoặc lịch ngày khác.

Người hỏi giữ bốn câu hỏi, người cung cấp thông tin giữ một trong bốn thẻ kín. Người hỏi không được xem thẻ của đối phương. Hỏi giờ học hai ngày, sáng thứ Ba có tiết không và môn học; người đáp đọc đúng hàng rồi trả lời. Sau lượt đầu, đổi thẻ và vai, không dự đoán giờ chỉ từ buổi.

**Thẻ — chỉ hiện Hán tự trước khi thử đọc:**

| Thẻ | Hàng 1 | Hàng 2 |
|---|---|---|
| A | 星期一｜上午九点｜汉语课 | 星期二｜下午三点｜汉语课 |
| B | 星期一｜下午三点｜汉语课 | 星期二｜上午九点｜汉语课 |
| C | 星期一｜上午八点｜汉语课 | 星期二｜下午两点｜汉语课 |
| D | 星期一｜下午两点｜汉语课 | 星期二｜上午八点｜汉语课 |

**Câu hỏi (chỉ đưa cho người hỏi; Pinyin và nghĩa là gợi ý tùy chọn):**

- CT03B-Q1: 星期一几点上课？ — Xīngqīyī jǐ diǎn shàngkè? — Thứ Hai học lúc mấy giờ?
- CT03B-Q2: 星期二几点上课？ — Xīngqī'èr jǐ diǎn shàngkè? — Thứ Ba học lúc mấy giờ?
- CT03B-Q3: 星期二上午有课吗？ — Xīngqī'èr shàngwǔ yǒu kè ma? — Sáng thứ Ba có tiết học không?
- CT03B-Q4: 星期一有什么课？ — Xīngqīyī yǒu shénme kè? — Thứ Hai có môn học gì?

**Gợi ý đọc thẻ — mở sau lượt thử hoặc khi cần trợ giúp:**

Thẻ A:

- 星期一｜上午九点｜汉语课 — Xīngqīyī | shàngwǔ jiǔ diǎn | Hànyǔ kè — Thứ Hai, 9 giờ sáng, tiết tiếng Trung.
- 星期二｜下午三点｜汉语课 — Xīngqī'èr | xiàwǔ sān diǎn | Hànyǔ kè — Thứ Ba, 3 giờ chiều, tiết tiếng Trung.

Thẻ B:

- 星期一｜下午三点｜汉语课 — Xīngqīyī | xiàwǔ sān diǎn | Hànyǔ kè — Thứ Hai, 3 giờ chiều, tiết tiếng Trung.
- 星期二｜上午九点｜汉语课 — Xīngqī'èr | shàngwǔ jiǔ diǎn | Hànyǔ kè — Thứ Ba, 9 giờ sáng, tiết tiếng Trung.

Thẻ C:

- 星期一｜上午八点｜汉语课 — Xīngqīyī | shàngwǔ bā diǎn | Hànyǔ kè — Thứ Hai, 8 giờ sáng, tiết tiếng Trung.
- 星期二｜下午两点｜汉语课 — Xīngqī'èr | xiàwǔ liǎng diǎn | Hànyǔ kè — Thứ Ba, 2 giờ chiều, tiết tiếng Trung.

Thẻ D:

- 星期一｜下午两点｜汉语课 — Xīngqīyī | xiàwǔ liǎng diǎn | Hànyǔ kè — Thứ Hai, 2 giờ chiều, tiết tiếng Trung.
- 星期二｜上午八点｜汉语课 — Xīngqī'èr | shàngwǔ bā diǎn | Hànyǔ kè — Thứ Ba, 8 giờ sáng, tiết tiếng Trung.

**Câu trả lời mẫu — chỉ mở sau khi đã thử, không phải khóa duy nhất:**

Thẻ A:

- CT03B-Q1: 星期一上午九点上课。 — Xīngqīyī shàngwǔ jiǔ diǎn shàngkè. — Thứ Hai học lúc 9 giờ sáng.
- CT03B-Q2: 星期二下午三点上课。 — Xīngqī'èr xiàwǔ sān diǎn shàngkè. — Thứ Ba học lúc 3 giờ chiều.
- CT03B-Q3: 星期二上午没有课。 — Xīngqī'èr shàngwǔ méiyǒu kè. — Sáng thứ Ba không có tiết học.
- CT03B-Q4: 汉语课。 — Hànyǔ kè. — Tiết tiếng Trung.

Thẻ B:

- CT03B-Q1: 星期一下午三点上课。 — Xīngqīyī xiàwǔ sān diǎn shàngkè. — Thứ Hai học lúc 3 giờ chiều.
- CT03B-Q2: 星期二上午九点上课。 — Xīngqī'èr shàngwǔ jiǔ diǎn shàngkè. — Thứ Ba học lúc 9 giờ sáng.
- CT03B-Q3: 星期二上午有课。 — Xīngqī'èr shàngwǔ yǒu kè. — Sáng thứ Ba có tiết học.
- CT03B-Q4: 汉语课。 — Hànyǔ kè. — Tiết tiếng Trung.

Thẻ C:

- CT03B-Q1: 星期一上午八点上课。 — Xīngqīyī shàngwǔ bā diǎn shàngkè. — Thứ Hai học lúc 8 giờ sáng.
- CT03B-Q2: 星期二下午两点上课。 — Xīngqī'èr xiàwǔ liǎng diǎn shàngkè. — Thứ Ba học lúc 2 giờ chiều.
- CT03B-Q3: 星期二上午没有课。 — Xīngqī'èr shàngwǔ méiyǒu kè. — Sáng thứ Ba không có tiết học.
- CT03B-Q4: 汉语课。 — Hànyǔ kè. — Tiết tiếng Trung.

Thẻ D:

- CT03B-Q1: 星期一下午两点上课。 — Xīngqīyī xiàwǔ liǎng diǎn shàngkè. — Thứ Hai học lúc 2 giờ chiều.
- CT03B-Q2: 星期二上午八点上课。 — Xīngqī'èr shàngwǔ bā diǎn shàngkè. — Thứ Ba học lúc 8 giờ sáng.
- CT03B-Q3: 星期二上午有课。 — Xīngqī'èr shàngwǔ yǒu kè. — Sáng thứ Ba có tiết học.
- CT03B-Q4: 汉语课。 — Hànyǔ kè. — Tiết tiếng Trung.

Tự kiểm: đúng ngày, buổi, giờ và môn học; phân biệt có/không có tiết sáng theo quy ước lịch đầy đủ. Không bắt buộc câu dài, nếu nêu đủ thông tin. Câu hỏi môn học giữ đáp án tiếng Trung ở mọi thẻ, chỉ để luyện cấu trúc/đọc nhãn; không dùng như thử thách phân biệt thẻ.

### CT04 — Hỏi vị trí và kích thước nơi chốn

**Tiên quyết:** hsk1-draft-01, hsk1-draft-02; thêm 书店、在、哪儿、这儿、那儿、大、小、很. Không phải bài đang chạy trong app.

**Quy ước tình huống:** Hai ô gần/xa là điểm quy chiếu chung của hai vai; kích thước là thông tin riêng trên thẻ, không được suy từ vị trí gần/xa hoặc tên nơi.

Hai người dùng chung hai ô quy ước gần/xa. Người hỏi chưa biết tên và kích thước trong hai ô; người cung cấp thông tin giữ một thẻ kín. Người hỏi hỏi vị trí và kích thước mỗi nơi, điền hai ô theo câu đáp. Người đáp có thể chỉ vào ô để làm rõ 这儿/那儿. Sau đó đổi thẻ và vai; không mô phỏng chỉ đường đầy đủ.

**Thẻ — chỉ hiện Hán tự trước khi thử đọc:**

| Thẻ | Hàng 1 | Hàng 2 |
|---|---|---|
| A | 这儿｜学校｜大 | 那儿｜书店｜小 |
| B | 这儿｜书店｜大 | 那儿｜学校｜小 |
| C | 这儿｜学校｜小 | 那儿｜书店｜大 |
| D | 这儿｜书店｜小 | 那儿｜学校｜大 |

**Câu hỏi (chỉ đưa cho người hỏi; Pinyin và nghĩa là gợi ý tùy chọn):**

- CT04-Q1: 学校在哪儿？ — Xuéxiào zài nǎr? — Trường học ở đâu?
- CT04-Q2: 书店在哪儿？ — Shūdiàn zài nǎr? — Hiệu sách ở đâu?
- CT04-Q3: 学校大吗？ — Xuéxiào dà ma? — Trường học có lớn không?
- CT04-Q4: 书店大吗？ — Shūdiàn dà ma? — Hiệu sách có lớn không?

**Gợi ý đọc thẻ — mở sau lượt thử hoặc khi cần trợ giúp:**

Thẻ A:

- 这儿｜学校｜大 — Zhèr | xuéxiào | dà — Chỗ này — trường học — lớn.
- 那儿｜书店｜小 — Nàr | shūdiàn | xiǎo — Chỗ kia — hiệu sách — nhỏ.

Thẻ B:

- 这儿｜书店｜大 — Zhèr | shūdiàn | dà — Chỗ này — hiệu sách — lớn.
- 那儿｜学校｜小 — Nàr | xuéxiào | xiǎo — Chỗ kia — trường học — nhỏ.

Thẻ C:

- 这儿｜学校｜小 — Zhèr | xuéxiào | xiǎo — Chỗ này — trường học — nhỏ.
- 那儿｜书店｜大 — Nàr | shūdiàn | dà — Chỗ kia — hiệu sách — lớn.

Thẻ D:

- 这儿｜书店｜小 — Zhèr | shūdiàn | xiǎo — Chỗ này — hiệu sách — nhỏ.
- 那儿｜学校｜大 — Nàr | xuéxiào | dà — Chỗ kia — trường học — lớn.

**Câu trả lời mẫu — chỉ mở sau khi đã thử, không phải khóa duy nhất:**

Thẻ A:

- CT04-Q1: 学校在这儿。 — Xuéxiào zài zhèr. — Trường học ở đây.
- CT04-Q2: 书店在那儿。 — Shūdiàn zài nàr. — Hiệu sách ở kia.
- CT04-Q3: 学校很大。 — Xuéxiào hěn dà. — Trường học lớn.
- CT04-Q4: 书店很小。 — Shūdiàn hěn xiǎo. — Hiệu sách nhỏ.

Thẻ B:

- CT04-Q1: 学校在那儿。 — Xuéxiào zài nàr. — Trường học ở kia.
- CT04-Q2: 书店在这儿。 — Shūdiàn zài zhèr. — Hiệu sách ở đây.
- CT04-Q3: 学校很小。 — Xuéxiào hěn xiǎo. — Trường học nhỏ.
- CT04-Q4: 书店很大。 — Shūdiàn hěn dà. — Hiệu sách lớn.

Thẻ C:

- CT04-Q1: 学校在这儿。 — Xuéxiào zài zhèr. — Trường học ở đây.
- CT04-Q2: 书店在那儿。 — Shūdiàn zài nàr. — Hiệu sách ở kia.
- CT04-Q3: 学校很小。 — Xuéxiào hěn xiǎo. — Trường học nhỏ.
- CT04-Q4: 书店很大。 — Shūdiàn hěn dà. — Hiệu sách lớn.

Thẻ D:

- CT04-Q1: 学校在那儿。 — Xuéxiào zài nàr. — Trường học ở kia.
- CT04-Q2: 书店在这儿。 — Shūdiàn zài zhèr. — Hiệu sách ở đây.
- CT04-Q3: 学校很大。 — Xuéxiào hěn dà. — Trường học lớn.
- CT04-Q4: 书店很小。 — Shūdiàn hěn xiǎo. — Hiệu sách nhỏ.

Tự kiểm: đúng tên, vị trí, kích thước của hai nơi theo thẻ. Trả lời dạng 大/小 hoặc câu hoàn chỉnh tùy ngữ cảnh; không bắt buộc 很 hay dùng 是 trước tính từ. Với câu hỏi 大吗, câu mẫu 很小 diễn đạt kích thước theo dữ kiện nhị phân của thẻ, không hàm ý mọi vật không lớn đều nhỏ.

## 4. Rà soát thiết kế và kiểm định revision 2

- Revision 1 có giờ sáng luôn 9, giờ chiều luôn 3; CT04 có vị trí gần luôn lớn, xa luôn nhỏ. Đây là đường tắt suy đoán có thể xảy ra, không phải kết quả đo trên người học. Bổ sung C/D để mỗi thứ có đủ bốn cặp buổi/giờ (sáng 8/9, chiều 2/3), mỗi địa điểm có đủ bốn cặp vị trí/kích thước. Giữ nguyên A/B và 8 câu hỏi; không thêm từ ngoài phạm vi cũ. 八 · bā (f04-ba) và 二 · èr (f03-er) đã nằm trong Foundation đã ghim. Số giờ chọn có tính giả lập, không suy ra lịch thật. Không coi đủ tổ hợp là bằng chứng không thể đoán hoặc độ khó chuẩn hóa.
- Quy ước rõ lịch đầy đủ trong hai ngày, một tiết mỗi ngày, làm rõ cơ sở trả lời không có tiết sáng. CT04 kích thước độc lập vị trí; tách thông tin thẻ và hướng dẫn, không dùng chữ 这儿/那儿 khi chưa có điểm quy chiếu chung. Mẫu Pinyin sử dụng cách ghi đã có, không làm mới audit GB/T hoặc phát âm.
- Kiểm thử thực: đọc exact JSON revision 1 blob `c0d80af9f9e94eb999daf2757200428a49590b1500389282124af8ceb05ef20e`, checker blob `5e8c9f1df2e9809491b716daa083ba85fad9ed0f3c70bf4c80a5d325615e7616` và năm source pin; chạy chính JS core cũ trong V8 (không phải Node CLI), 12/12 controls PASS. Counterexample tạo lại dữ liệu/câu mẫu nhất quán với 上午三点/下午九点: core cũ vẫn nhận, dù lệch thiết kế lớp học giả lập. Core mới giới hạn giờ phù hợp chính bộ thẻ này, không tuyên bố đây là quy tắc giờ trong mọi ngữ cảnh; từ chối counterexample đồng bộ. Thêm kiểm metadata title và scope, đủ tổ hợp, đúng một buổi sáng/chiều hoặc lớn/nhỏ mỗi thẻ. Không đổi chính sách runtime.

| Hạng mục | Revision 1 | Revision 2 |
|---|---:|---:|
| Hoạt động | 2 | 2 |
| Biến thể thẻ | 4 | 8 |
| Hàng thẻ | 8 | 16 |
| Câu hỏi riêng | 8 | 8 |
| Trường hợp mẫu đáp | 16 | 32 |
| Dòng text (gồm thẻ/câu hỏi/mẫu) | 32 | 56 |
| Lượt token | 135 | 237 |
| Từ bổ sung tương đối với 10 bài đầu | 13 | 13 |
| Negative controls JS | 12 | 18 |

Actual exact modified core executed in V8 with the fetched inputs, 18/18 reject controls (6 new: inappropriate hour with regenerated lines, deterministic period-hour shortcut, near-size shortcut, ambiguous schedule rule, changed title, two mornings), deterministic report. Each weekday and each place has 4/4 designed combinations; no vocabulary outside declared prerequisites/13 additions. Existing A/B objects and questions deep-equal; original vocabulary evidence and all five pins unchanged. Schema `pvt-hsk1-task-bridge-02-v2` is editorial draft JSON only; no learner data/schema migration. [JSON](HSK1_TASK_BRIDGE_02.json) · [Checker](../scripts/check-hsk1-task-bridge-02.mjs). Existing CI self-test command unchanged; Node byte-pinned CLI and full browser/app not executed locally for new revision.

```sh
node scripts/check-hsk1-task-bridge-02.mjs --self-test
node scripts/check-hsk1-task-bridge-02.mjs --report
```

No independent review, actual audio or device evidence, source rights clearance, new official PDF/dictionary check, score, import or approval. Do not expose author evidence to prior blind Q/S/L3 reviewers. All pending release gates remain. Prioritize real separate review and device acceptance before integration.

## 5. Revision 3 — nói giờ với 二/两 và kiểm Pinyin theo đầu mục

Bản revision 2 được giữ tại [exact commit](https://github.com/phavathag/phanvanthang/blob/90a773ab5d9f5939eac48a9f2c16d054db4fcfb4df9164b83d3a1ab1191bc6ff/docs/HSK1_TASK_BRIDGE_02.md), JSON blob `2170a5c80e3c8fcabdb95c0594eceea3f5f290d0dfeb852faeaaf091770143d7`, checker blob `27618c99bb9c03959dceff1cd326f62f52afb2a18ef89a5fe51fe6711942b764`. Đọc lại toàn bộ 56 dòng thẻ/câu hỏi/mẫu. Phát hiện lựa chọn biên soạn chưa tối ưu: dùng 二 trước 点 trong hai thẻ C/D và hai mẫu đáp. Đối chiếu các nguồn truy cập ngày 2026-12-07:

- [HSK 标准教程 1, bài 11 qua bản HTML AiboChinese](https://aibochinese.com/zh/article/640) và [Elementary Mandarin II, LibreTexts](https://human.libretexts.org/Bookshelves/Languages/Chinese/CHN102_Elementary_Mandarin_II_Textbook/05%3A_Ordering_Food_and_Drink/5.10%3A_Lesson_4_Grammar_-_Structure_of_times) hướng dẫn dùng 两 khi nói 2 giờ. Không coi HSK Standard Course 1 cũ là căn cứ cấp độ HSK 3.0 hiện tại.
- [Oxford CTCFL, grammar database, Telling the time (20)](https://www.ctcfl.ox.ac.uk/materials_lang-work_grammar-database_grammar-database/) chấp nhận cả 二点 và 两点. Không suy diễn rằng mọi trường hợp 二点 sai hoặc bắt buộc chấm sai người học. Chọn 两点 làm cách trình bày nhất quán cho người mới học Phổ thông; không thay đổi chính sách chấm (không chấm nói).
- [Bản HTML GB/T 16159-2012 tại Đại học Sư phạm Hà Nam](https://www.htu.edu.cn/yw/2018/1008/c14029a129573/page.htm), mục 1.5.6 (đối chiếu mục 6.1.5.6 trong [BabelStone](https://www.babelstone.co.uk/CJK/GBT16159-2012.html)), số từ và lượng từ viết tách; cách viết Pinyin của giáo trình giữ thanh từ điển. Hai trang là hai bản trình bày cùng tiêu chuẩn, không phải hai tiêu chuẩn độc lập; không xác minh lại PDF chính thức. Giữ 星期二 / xīngqī'èr, không áp dụng 两 cho thứ tự ngày; hai thanh 3 trong liǎng diǎn không phải lời khẳng định cả hai luôn phát âm thanh 3 đầy đủ trong lời nói. Trong cách đọc liên tục thông thường, liǎng có thể biến điệu gần thanh 2 trước diǎn; không trộn vào trường lexical Pinyin, chưa kiểm âm thanh.

Python thực đọc CC-CEDICT Project 9.884.470 bytes, SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`: các dòng 4714 二 [er4], 11503 两 [liang3], 53325 星期 [xing1 qi1], 53328 星期二 [Xing1 qi1 er4], 124758 点 [dian3] khớp. Đọc lại đầu mục 两 trong D03, `hsk1-draft-03-liang`, liǎng đã có; không thêm từ hoặc ID, không đọc lại PDF HSK ở lượt này. Không dùng cách ghi tách âm tiết kỹ thuật CC-CEDICT để quyết định mọi ranh giới chính tả.

Sửa chính xác 4/56 đối tượng line trong JSON (2 hàng thẻ C/D +2 mẫu giờ tương ứng); thay token giờ 二 thành 两, Pinyin èr thành liǎng; nghĩa tiếng Việt, dữ kiện số giờ 2, 8 câu hỏi, A/B, toàn bộ CT04, 13 mục evidence, 5 source pins giữ nguyên. Trong Markdown, hàng thẻ Hanzi-only xuất hiện thêm lần nữa nên sửa 6 lần chuỗi Hán tự, 4 lần Pinyin. Không thay 星期二. Không thay format schema v2 của JSON (revision nội dung 3); không phát sinh learner schema/ID.

Tách hàm tạo giờ (`clockNumber`) khỏi số thứ. Thêm kiểm Pinyin theo 60 đầu mục đã ghim +13 evidence entries: tra token, ghép riêng cụm 星期一/星期二, phục hồi ranh giới trường thẻ, dấu câu/chữ đầu; so với Pinyin trên từng dòng độc lập với bộ tạo câu mẫu. Đây là phép chiếu từ dữ liệu đầu mục và hai quy tắc cố định, **không** phải đánh giá toàn bộ chính tả hoặc phát âm tiếng Trung. Actual V8 core chạy lại trên 5 nguồn connector đúng pin: 56/56 lexical Pinyin projections, 237 token, 27 token types, 8 thẻ/16 hàng, 8 câu hỏi/32 mẫu; 23/23 negative controls bị chặn (5 mới: rendering cũ nhất quán nhưng không đúng quy ước hiện tại, thiếu apostrophe, trộn thanh bề mặt vào lexical Pinyin, bỏ khoảng trắng trước 点, thay 二 của ngày bằng 两). Dữ kiện trước/sau deep-equal. Baseline revision 2 core cũng chạy thực 18/18. Node byte loader/CLI và browser mới chưa chạy local; CI exact mới chờ kết quả.

Giữ DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Không có phản hồi reviewer tách phiên, không nghiệm thu thiết bị/audio, không quyền nguồn mới. Không sao chép bài mẫu từ nguồn, không mở rộng ngân hàng chỉ để tăng số lượng. Mục 4 ghi kết quả lịch sử revision 2; mục 5 là trạng thái hiện hành.

## 6. Phiếu thực hành tách vai — Revision 3

2026-12-07 · DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Không sửa JSON hay các câu hỏi, không thêm một bank mới. Dùng đúng JSON blob `0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253` từ commit `ee0eb888d592b993ec64fcdfa62299ec718350d4333472a9d5fd3b7c57a6a331`; exporter [read-only](../scripts/export-hsk1-task-bridge-02-sheets.mjs) `403798c4bde761147b92e7efc17d46763cb359aa1b38a9f55f4b0181dd0b141d`. Tách file vật lý để không vô tình hiện Pinyin, nghĩa hoặc câu mẫu trong lượt thử. Đây là ranh giới sư phạm, **không phải kiểm soát truy cập**; người nhận cả ZIP vẫn có thể đọc mẫu.

### Cách sử dụng bộ ZIP đã giao trong chat

Giải nén rồi chọn CT03B hoặc CT04. Chỉ đưa `01-nguoi-hoi` của hoạt động tương ứng cho người hỏi. Người đáp nhận **một** thẻ A–D trong `02-the-nguoi-dap`. Hai người thống nhất quy ước tình huống; CT04 thống nhất hai ô gần/xa. Hỏi theo chữ Hán, đọc thông tin trên thẻ và tự trả lời. Gợi ý mở khi cần ở `03-goi-y`, mẫu đúng thẻ ở `04-mau-sau-luot-thu` chỉ mở sau lượt thử. Sau đó đổi vai/thẻ. Không gửi cả ZIP cho người hỏi. Tự đóng hai vai có thể luyện truy hồi, không gọi là đánh giá nghe độc lập. Không yêu cầu thiết bị thu âm, đăng nhập, mạng hoặc thông tin cá nhân.

| Loại | Số tệp | Nội dung |
|---|---:|---|
| ask | 2 | 4 câu hỏi Hán tự mỗi hoạt động và chỗ ghi dữ kiện |
| card | 8 | 2 hàng Hán tự đúng thẻ đang dùng |
| ask-hint | 2 | Pinyin/nghĩa của câu hỏi, không có dữ kiện thẻ |
| card-hint | 8 | Pinyin/nghĩa đúng thẻ đang dùng |
| model | 8 | 4 mẫu tham khảo đúng thẻ, không phải khóa chấm |

Tổng 28 phiếu UTF-8, mỗi phiếu có cảnh báo draft, quy ước chung, hướng dẫn vai và dữ kiện giả lập. Tự kiểm đọc/hỏi/đáp, không chấm điểm hoặc buộc trả lời nguyên văn.

### Tạo lại từ checkout tin cậy

```sh
node scripts/export-hsk1-task-bridge-02-sheets.mjs --self-test
node scripts/export-hsk1-task-bridge-02-sheets.mjs --list
node scripts/export-hsk1-task-bridge-02-sheets.mjs --sheet CT03B ask
node scripts/export-hsk1-task-bridge-02-sheets.mjs --sheet CT03B card C
node scripts/export-hsk1-task-bridge-02-sheets.mjs --sheet CT03B card-hint C
node scripts/export-hsk1-task-bridge-02-sheets.mjs --sheet CT03B model C
```

`ask` và `ask-hint` không có tham số thẻ; `card`, `card-hint`, `model` yêu cầu A/B/C/D. Có thể chuyển stdout UTF-8 vào tệp riêng ngoài repository; Windows dùng cmd.exe/PowerShell 7.4+ native redirection. `--bundle` chỉ dành cho người tổ chức, xuất toàn bộ phiếu dạng JSON trên stdout, không giao cho người hỏi. Exporter không gọi mạng, không ghi vào đĩa, không chấm/nhập/phê duyệt; pin byte nguồn phải khớp, exit 2 khi nguồn/đối số sai. Không tự repin nếu nội dung đổi, phải rà và cập nhật evidence.

### Kiểm thử thực tế

- Chạy V8 core từ exact source connector: 28/28 projection checks (Hanzi theo đúng vai/thẻ, gợi ý tách riêng); 12/12 invalid args +10/10 source mutations bị từ chối; deterministic. Tạo bundle 26387 bytes UTF-8, Git SHA-256 `f2a418a8e6360729ccb4105b8b72fcd77dd5ed832a3fd06cebea805c4d3ad1a3`. Script CLI byte loader mới chưa chạy cục bộ; DNS raw.githubusercontent.com lỗi exit6, không có full checkout. CI mới sẽ chạy `--self-test` trên bytes đã commit, không tự gán PASS.
- Python dựng lại bundle từ các giá trị projection đọc từ connector, kiểm khớp exact Git blob; tạo `PVT-HSK1-CT03B-CT04-revision3-practice.zip`, 22568 bytes, SHA-256 `448be973208465a146c35e43ded1fdbf236a95ce7c25b72f37761ca01ae3624c`. 30 entries (28 phiếu, README-VI, SHA256SUMS), CRC/byte readback 30/30, SHA256SUMS 29/29, giải nén 28 phiếu tái tạo bundle byte-identical, hai lần pack khớp byte. Không commit ZIP hoặc dữ liệu người học; bàn giao qua chat, chưa xác nhận người dùng lưu dài hạn.
- Exact revision 3 CI #802/#803 4/4 jobs PASS (actual logs: 56 lexical Pinyin lines, 237 tokens, 23 controls; browsers incl PWA update and seal/readback). Đây là kiểm thuật toán và tệp, không phải nghiệm thu học tập/thiết bị hoặc phê duyệt nội dung. Không tra lại PDF/CC-CEDICT trong lượt này, không mở gate quyền nguồn, phát âm, độc lập, audio, thiết bị. Không đưa bản mẫu/evidence vào gói blind Q/S/L3 trước capture.


## 7. Gói phản biện văn bản tách phiên — Revision 3

2026-12-07 · REVIEW INPUT ONLY / NOT APPROVED. Không sửa JSON, phiếu, bài học hay mô hình đáp. Công cụ [export-hsk1-task-bridge-02-review.mjs](../scripts/export-hsk1-task-bridge-02-review.mjs) chỉ chiếu tên hoạt động, quy ước tình huống, mã/câu hỏi Hán tự, mã/thẻ Hán tự từ đúng source pin. 2 hoạt động, 8 câu hỏi, 8 thẻ/16 dòng, 32 trường hợp; không xuất Pinyin, nghĩa, token, fact, câu mẫu hoặc kết luận của người soạn. Quy ước chung là dữ liệu nhìn thấy thật, không cắt bỏ để tạo ấn tượng khoảng trống thông tin giả. CT03B-Q4 hỏi môn học dù quy ước đã nêu tiếng Trung; Q3 có thể suy ra từ Q2 với quy ước đủ lịch. CT04 có tương quan đối bổ trong bộ thẻ. Đây là quan sát của bên biên soạn, chưa phải phản hồi tách phiên; không đưa đoạn này cho reviewer. Không tăng số mục, không chấm nói hoặc chấm mức HSK.

```sh
node scripts/export-hsk1-task-bridge-02-review.mjs --self-test
node scripts/export-hsk1-task-bridge-02-review.mjs --packet > neutral-task-review.json
```

Chuyển stdout UTF-8 của --packet sang tệp riêng ngoài repository (đường dẫn ví dụ trên phải được thay bằng đường dẫn ngoài repo). Gửi **chỉ** tệp JSON trong cuộc trò chuyện AI mới ngoài project, không gửi HANDOFF, tài liệu này, repository, gợi ý, lời giải hoặc cả ZIP. Nếu reviewer đã xem đáp án hoặc source author, ghi nhận exposure; không gắn nhãn blind. Yêu cầu phản hồi theo đúng hướng dẫn trong gói, lưu nguyên văn ngoài repo. Không dùng phản hồi tự tạo từ cùng phiên như phản biện độc lập. Đây chưa phải thủ tục receipt validator, không tự nhận/phê duyệt kết quả; giữ các gói Q/S/L3 đã ghim tách biệt.

New read-only neutral Hanzi/context projection from exact source Git blob 0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253, 8 questions, 8 cards/16 rows, 32 question-card cases. V8 actual exact connector source: 8/8 question, 8/8 card projections, six invalid args and twelve invalid source mutations rejected; model/Pinyin/gloss/token field isolation and deterministic output PASS. Shared scenario rule intentionally preserved (including supplied course information); ask reviewer to distinguish information-gap, already shared and inferable facts rather than silently hide a design limitation. No actual reviewer receipt, no Node CLI or new browser locally, no new PDF/dictionary/rights/phonetic/device checks, no approval/import/score/migration/merge/deploy. Dev.20.96, original draft and sheets, learner IDs/data/schema, FSRS/dependencies, archive pins and production unchanged; 0 VND additional.

Exact parent b68ab2c90bc89886cb1b0796765c6b9bb8a02ee8d35b0dc6621c0512a39ac6bb: [#804](https://github.com/phavathag/phanvanthang/actions/runs/47852447158) / [#805](https://github.com/phavathag/phanvanthang/actions/runs/47852454877), 4/4 jobs completed/success (test 146744414560/146744439448; browser 146744415041/146744439839). Actual job log: 28 sheets, 28 role projections, 12 argument and 10 source negative controls, 312/312 core and 19/19 FSRS; browser steps accessibility, learning, PWA update, seal and downloaded artifact verification success. New exact CI pending; no cross-SHA PASS.

Next: verify exact new CI; use --packet only in a fresh separate AI conversation without author evidence or models; retain actual raw response outside the repo, then compare and triage without automatic approval. Obtain physical/device/audio/IME/native accessibility and rights evidence before integration; do not expand for count.


## 8. Tiếp nhận phản biện riêng

2026-12-07 · TOOLING ONLY / NO ACTUAL RESPONSE / NOT APPROVED. Tệp trung lập 4406 bytes SHA-256 `0c82bed18c1277726cf53e73254bb7b3b5c61f5ccc0acb16e80f2cac5217204d` đã được bàn giao trong chat và khớp projection exporter. Chỉ chuyển tệp trung lập sang phiên AI tách biệt; không chuyển receipt, tài liệu này, HANDOFF, kết quả test, model hoặc liên kết repo. Không tuyên bố đã có phản biện độc lập.

### Dành cho người vận hành, sau khi nhận phản hồi thật

Lưu tệp gốc và phản hồi nguyên văn UTF-8 trong thư mục riêng ngoài checkout; ví dụ `/tmp/pvt-review` chỉ là minh họa, tạo thư mục thực phù hợp trước khi chạy. Không chỉnh raw response để ép khớp biểu mẫu. Từ checkout tin cậy:

```sh
python3 -I -B -S scripts/check-hsk1-task-bridge-02-receipt.py --template /tmp/pvt-review/packet.json > /tmp/pvt-review/receipt.json
python3 -I -B -S scripts/check-hsk1-task-bridge-02-receipt.py --check /tmp/pvt-review/packet.json /tmp/pvt-review/response.txt /tmp/pvt-review/receipt.json
```

Template có `status:TEMPLATE_NOT_SUBMITTED`, các trường null; không gửi reviewer hay coi đây là phản hồi. Chỉ sau khi có raw thật, điền `status:SUBMITTED`, `rawResponseSha256` (SHA-256 toàn bộ bytes response.txt), `separateConversation` (true/false/unknown), `exposure` (none/partial/full/unknown) và `exposureNote`. Giữ nguyên thứ tự/mã 8 thẻ và 8 câu hỏi; mỗi thẻ điền hai `rowInterpretationsVi`, 4 câu trả lời gồm `outcome` (answered/insufficient/ambiguous), `answerZh` (bắt buộc khi answered; có thể null khi thiếu/mơ hồ), `basisVi` không rỗng. Mỗi câu hỏi điền `naturalness`, `context`, `beginnerFit` (ok/concern/uncertain), `information` (needed/shared/inferable/mixed/uncertain), `commentVi`, `proposalVi` (null nếu không có đề xuất). Ghi đúng nội dung thực, kể cả phản hồi bất lợi; không điền giả hoặc ép kết luận. Nếu raw thiếu một phần, giữ trạng thái chưa hoàn chỉnh và yêu cầu bổ sung ở phiên gốc; không gán nhận xét suy đoán của người vận hành cho reviewer.

`--check` chỉ xuất tổng số và các khai báo exposure, `independenceVerified:false`, `semanticAgreementVerified:false`, `approved:false`. Không đọc được cấu trúc hoặc hash sai, alias, tệp trong repo, mẫu trống: exit 2; không ghi dữ liệu. Giới hạn 2 MiB/tệp, UTF-8 và từ chối khóa JSON trùng. Hash chỉ gắn receipt với raw bytes, không kiểm receipt có diễn đạt đúng raw, không xác thực reviewer, không chứng minh tách phiên hoặc chất lượng ngữ nghĩa. Cần so sánh thủ công trước khi adjudicate, không phát hành từ PASS. Không đưa hồ sơ riêng vào GitHub.

Exact connector source and exporter bytes independently recomputed Git SHA-256 matching pins 0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253 / 9f670de29319a75917d729acb4454ea4188831118e9895de9c92b3d76df7fe9c. Actual V8 exporter --packet projection 4406 bytes, SHA-256 0c82bed18c1277726cf53e73254bb7b3b5c61f5ccc0acb16e80f2cac5217204d; independently reconstructed UTF-8 JSON in local Python, exact length/hash match, readback PASS. Neutral file HSK1_CT03B_CT04_neutral_review.json delivered in chat; no user storage/transfer verified. Read-only Python receipt intake scripts/check-hsk1-task-bridge-02-receipt.py, exact locally tested/created Git blob 27f9239188c17a7d31f75ec0a699103ee167eb2b1bc09d0190378759f6a36b5e, fixed packet hash, raw response SHA-256, private outside-repo files, exact IDs/order, 16 row interpretations, 32 case responses and 8 question observations, explicit exposure and separate-session declarations, no approval or score. Actual Python 3.13.5 -I -B -S: 2 synthetic positive/25 negative in-memory controls, 1 synthetic CLI positive/7 negative CLI cases, blank template (7560 bytes SHA-256 a475516a4e38315d706d866edd093f9ab8fa6147af52ac03e85625e52a503160) readback and rejection PASS; no synthetic receipt retained. Template delivered separately for operator, not reviewer input. CI now exercises exact Node export and Python receipt self-test/template/blank rejection. Checks verify structure and byte binding only; do not establish independence or fidelity to raw response, or linguistic/assessment quality. No actual reviewer response, no new PDF/dictionary/phonetic/rights/device checks, no full local checkout/browser, no approval/import/score/migrate/merge/deploy. Dev.20.96, original source/sheets/exporter/neutral review packet, other pinned review stages, learner IDs/data/schema, FSRS/deps, archive pins, main/production unchanged; 0 VND additional.

Exact parent 355b5f563deb1c46de712448e8b8f8c02699b9d1925bd8a46ddcf3655c0141ce: [#806](https://github.com/phavathag/phanvanthang/actions/runs/47855914561) / [#807](https://github.com/phavathag/phanvanthang/actions/runs/47855935411), test jobs 146756702212/146756768707 completed/success, actual logs 312/312 core and 19/19 FSRS each; neutral exporter 8 questions/8 cards/16 rows/32 cases, 6+12 controls, isolation and deterministic success. Browser jobs 146756701599/146756769238 in_progress at observation, #807 accessibility success, learning in progress; PWA/readback pending. 2/4 jobs PASS at observation, not full CI. New exact CI pending.

Next: verify #806/#807 remaining browser jobs and exact new CI; user transfers only the neutral packet to a fresh separate AI conversation outside project and returns actual verbatim response with exposure declaration. Capture raw bytes and receipt privately, compare manually before triage; no auto-approval, no expansion for count. Physical/audio/IME/native accessibility/rights evidence still required.
