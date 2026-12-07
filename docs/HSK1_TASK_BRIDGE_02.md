# HSK1 — cầu nối giao tiếp 02: thời khóa biểu và địa điểm

2026-12-07 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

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

## 3. Hoạt động và thẻ có thể thực hành

Mỗi cặp dùng dữ kiện hư cấu, không cần đăng ký hoặc thông tin cá nhân. Đọc thẻ không đồng nghĩa nghe hiểu. Người học có thể tự đóng hai vai, che thẻ và mẫu rồi thử lại; không gọi đó là giao tiếp hai người. Luyện nghe chỉ khi có giọng đọc phù hợp được nghiệm thu; không ghi âm, tự phát TTS, chấm nói hay đòi đáp nguyên văn. Tự ghi "đã thử / cần trợ giúp / chưa thử" cho đọc, hỏi và đáp; không tạo điểm hoặc trạng thái đạt HSK.

### CT03B — Đọc thời khóa biểu và hỏi giờ học

**Tiên quyết:** foundation-03, foundation-04, hsk1-draft-01, hsk1-draft-02, hsk1-draft-03, hsk1-draft-04; thêm 上午、下午、点、课、上课. Không phải bài đang chạy trong app.

Đọc lịch của một lớp giả định chỉ học tiếng Trung, không suy ra giờ kết thúc hay môn học khác. A giữ bốn câu hỏi, B giữ một thẻ lịch A hoặc B. A chưa xem thẻ của B, hỏi giờ học hai ngày, kiểm tra có tiết sáng thứ Ba không và hỏi môn học. B đọc đúng hàng rồi đáp. Chuyển thẻ/vai; chỉ thay dữ kiện, không đổi nội dung CT03 trước đó.

**Thẻ riêng cho người cung cấp thông tin:**

Thẻ A:

- 星期一｜上午九点｜汉语课 — Xīngqīyī | shàngwǔ jiǔ diǎn | Hànyǔ kè — Thứ Hai, 9 giờ sáng, tiết tiếng Trung.
- 星期二｜下午三点｜汉语课 — Xīngqī'èr | xiàwǔ sān diǎn | Hànyǔ kè — Thứ Ba, 3 giờ chiều, tiết tiếng Trung.

Thẻ B:

- 星期一｜下午三点｜汉语课 — Xīngqīyī | xiàwǔ sān diǎn | Hànyǔ kè — Thứ Hai, 3 giờ chiều, tiết tiếng Trung.
- 星期二｜上午九点｜汉语课 — Xīngqī'èr | shàngwǔ jiǔ diǎn | Hànyǔ kè — Thứ Ba, 9 giờ sáng, tiết tiếng Trung.

**Câu hỏi (chỉ đưa cho người hỏi trước lượt thực hành):**

- CT03B-Q1: 星期一几点上课？ — Xīngqīyī jǐ diǎn shàngkè? — Thứ Hai học lúc mấy giờ?
- CT03B-Q2: 星期二几点上课？ — Xīngqī'èr jǐ diǎn shàngkè? — Thứ Ba học lúc mấy giờ?
- CT03B-Q3: 星期二上午有课吗？ — Xīngqī'èr shàngwǔ yǒu kè ma? — Sáng thứ Ba có tiết học không?
- CT03B-Q4: 星期一有什么课？ — Xīngqīyī yǒu shénme kè? — Thứ Hai có môn học gì?

**Gợi ý sau khi thử, không phải đáp án duy nhất:**

| Câu | Thẻ A | Thẻ B |
|---|---|---|
| CT03B-Q1 | 星期一上午九点上课。 — Xīngqīyī shàngwǔ jiǔ diǎn shàngkè. — Thứ Hai học lúc 9 giờ sáng. | 星期一下午三点上课。 — Xīngqīyī xiàwǔ sān diǎn shàngkè. — Thứ Hai học lúc 3 giờ chiều. |
| CT03B-Q2 | 星期二下午三点上课。 — Xīngqī'èr xiàwǔ sān diǎn shàngkè. — Thứ Ba học lúc 3 giờ chiều. | 星期二上午九点上课。 — Xīngqī'èr shàngwǔ jiǔ diǎn shàngkè. — Thứ Ba học lúc 9 giờ sáng. |
| CT03B-Q3 | 星期二上午没有课。 — Xīngqī'èr shàngwǔ méiyǒu kè. — Sáng thứ Ba không có tiết học. | 星期二上午有课。 — Xīngqī'èr shàngwǔ yǒu kè. — Sáng thứ Ba có tiết học. |
| CT03B-Q4 | 汉语课。 — Hànyǔ kè. — Tiết tiếng Trung. | 汉语课。 — Hànyǔ kè. — Tiết tiếng Trung. |

Tự kiểm: lấy đúng ngày/giờ/buổi, phân biệt có và không có tiết sáng, đọc đúng môn. Không bắt buộc trả lời cả câu; có thể nói riêng thời gian nếu đủ thông tin.

### CT04 — Hỏi vị trí và kích thước nơi chốn

**Tiên quyết:** hsk1-draft-01, hsk1-draft-02; thêm 书店、在、哪儿、这儿、那儿、大、小、很. Không phải bài đang chạy trong app.

Hai người đứng cùng phía một sơ đồ giả lập hoặc thống nhất một điểm đứng chung. A có hai ô gần/xa chưa điền, B có thẻ với tên nơi và kích thước. B chỉ vào ô tương ứng khi trả lời 这儿/那儿 hoặc nói vị trí theo quy ước đã thống nhất; không dùng địa điểm thật. A ghi tên/kích thước vào ô; đổi thẻ/vai. Không mô phỏng chỉ đường đầy đủ, không dùng khoảng cách tuyệt đối.

**Thẻ riêng cho người cung cấp thông tin:**

Thẻ A:

- 这儿｜学校｜大 — Zhèr | xuéxiào | dà — Chỗ này — trường học — lớn.
- 那儿｜书店｜小 — Nàr | shūdiàn | xiǎo — Chỗ kia — hiệu sách — nhỏ.

Thẻ B:

- 这儿｜书店｜大 — Zhèr | shūdiàn | dà — Chỗ này — hiệu sách — lớn.
- 那儿｜学校｜小 — Nàr | xuéxiào | xiǎo — Chỗ kia — trường học — nhỏ.

**Câu hỏi (chỉ đưa cho người hỏi trước lượt thực hành):**

- CT04-Q1: 学校在哪儿？ — Xuéxiào zài nǎr? — Trường học ở đâu?
- CT04-Q2: 书店在哪儿？ — Shūdiàn zài nǎr? — Hiệu sách ở đâu?
- CT04-Q3: 学校大吗？ — Xuéxiào dà ma? — Trường học có lớn không?
- CT04-Q4: 书店大吗？ — Shūdiàn dà ma? — Hiệu sách có lớn không?

**Gợi ý sau khi thử, không phải đáp án duy nhất:**

| Câu | Thẻ A | Thẻ B |
|---|---|---|
| CT04-Q1 | 学校在这儿。 — Xuéxiào zài zhèr. — Trường học ở đây. | 学校在那儿。 — Xuéxiào zài nàr. — Trường học ở kia. |
| CT04-Q2 | 书店在那儿。 — Shūdiàn zài nàr. — Hiệu sách ở kia. | 书店在这儿。 — Shūdiàn zài zhèr. — Hiệu sách ở đây. |
| CT04-Q3 | 学校很大。 — Xuéxiào hěn dà. — Trường học lớn. | 学校很小。 — Xuéxiào hěn xiǎo. — Trường học nhỏ. |
| CT04-Q4 | 书店很小。 — Shūdiàn hěn xiǎo. — Hiệu sách nhỏ. | 书店很大。 — Shūdiàn hěn dà. — Hiệu sách lớn. |

Tự kiểm: hai tên nơi, vị trí và kích thước đều phù hợp thẻ đang dùng. Không bắt buộc dùng 很 để trả lời mọi câu; từ/cụm ngắn hoặc cách diễn đạt tương đương có thể đủ nghĩa. Không coi rất/không rất là đáp án nhị phân khi ngữ cảnh không xác định cường độ.

## 4. Kiểm định và kế hoạch

Dữ liệu machine-readable: [HSK1_TASK_BRIDGE_02.json](HSK1_TASK_BRIDGE_02.json). Exact 5 source pins ở JSON (Foundation, draft 01/02, hai bản đồ). Python actual private CEDICT 13/13 selected raw headword/readings match, byte unchanged; PDF SHA đúng và ảnh hàng thật đã xem. JS validator actual chạy trên các nội dung connector ghim, baseline 60 từ; 2 activity, 4 biến thể thẻ/8 hàng, 8 câu hỏi và 16 trường hợp mẫu đáp, 32 dòng text, 135 lượt token, 13 từ bổ sung đúng phạm vi, 0 token ngoài bài tiên quyết/13 từ, 7/8 cặp câu hỏi có dữ kiện mẫu thay đổi khi đổi thẻ (CT03B 3/4, CT04 4/4). Môn học cố ý giữ nguyên trong hai thẻ. Mẫu đáp đối chiếu cấu trúc dữ kiện, không đo mọi câu trả lời ngôn ngữ có thể chấp nhận. 12/12 mutation controls bị chặn: approval/score, sai pin, sai locator, token ngoài phạm vi, mismatch dữ kiện, thiếu hàng, trùng câu/thẻ, sai câu mẫu, thiếu từ và trùng địa điểm. Report deterministic.

[Checker](../scripts/check-hsk1-task-bridge-02.mjs) là read-only, không ghi learner state, không đánh giá nghĩa/phát âm và không gọi nguồn private trong CI. Cùng core đã chạy JS in-memory; exact Node loader/CLI mới chưa chạy local. Từ checkout tin cậy sau CI:

```sh
node scripts/check-hsk1-task-bridge-02.mjs --self-test
node scripts/check-hsk1-task-bridge-02.mjs --report
```

Không đưa thẻ/mẫu vào gói phản biện blind cũ, không gọi đây là phản biện độc lập. Hai hoạt động cần phản biện riêng về nghĩa/độ tự nhiên, phát âm, chính tả, nguồn/rights và khả năng sử dụng trên thiết bị trước khi cân nhắc tích hợp. Không thêm vào catalog, runtime, bài thi hoặc SRS. Tiếp theo xác minh CI mới, thực sự lấy phản hồi riêng, và ưu tiên nghiệm thu/chất lượng hơn mở thêm ngân hàng.
