# HSK2 — Bảng đối chiếu 4 đề xuất làm rõ ngữ cảnh

2026-12-06 · POST-LOCK COMPARISON / SAME-SESSION AI / NOT IMPORTED / NOT APPROVED / NO SCORE.

Chỉ sử dụng **sau khi lưu nguyên trạng phản hồi A và B của gói gốc**, để hỗ trợ đối chiếu ở giai đoạn C hoặc rà soát bản sửa riêng. Không gửi tài liệu này trước A/B; đây không phải gói phản biện độc lập mới, không phải bài kiểm tra hay đề thi HSK. Các đáp án đều là dự kiến của bản gốc hoặc bản đề xuất, chưa xác nhận đúng về ngữ nghĩa.

Nguồn: [đề xuất JSON](HSK2_GAP_CONTEXT_REFINEMENT.json), [ghi chú biên tập](HSK2_GAP_CONTEXT_REFINEMENT.md), [lô 01](HSK2_GRAMMAR_GAP_BATCH_01.json), [lô 02](HSK2_GRAMMAR_GAP_BATCH_02.json), [lô 03](HSK2_GRAMMAR_GAP_BATCH_03.json), [gói A/B/C gốc](HSK2_GAP_INDEPENDENT_REVIEW.md). Không đổi nguồn, ID, khóa gốc hoặc gói đã ghim. Trong 29 mục gap, bốn mục có đề xuất, 25 mục không đổi. Năm câu nguồn liên quan, bốn giữ nguyên và một đề xuất thay thế E2 cùng ID; không tăng số lượng ví dụ. 好多 vẫn recognition-only. Không có phản hồi độc lập mới.

## R2-389-10 — 这样 / 那样

Cặp cũ thay đổi cả đại từ chỉ cách thức và việc có 别, khiến hai chức năng bị trộn. Giữ cùng hành vi hướng dẫn trong hai tình huống riêng; câu cũ vẫn hợp ngữ pháp.

**R2-389-10-E1**

- Gốc: 你这样写。 — Nǐ zhèyàng xiě. — Bạn viết như thế này. (ref: 146, 489, 240)
- Đề xuất: Giữ nguyên câu gốc, Pinyin và nghĩa.
- Ngữ cảnh đề xuất: E1: Giáo viên đang làm mẫu cách viết và yêu cầu học sinh làm theo mẫu này.

**R2-389-10-E2**

- Gốc: 你别那样写。 — Nǐ bié nàyàng xiě. — Bạn đừng viết như thế kia. (ref: 146, 311, 407, 240)
- Đề xuất: 你那样写。 — Nǐ nàyàng xiě. — Bạn viết như thế kia. (ref: 146, 407, 240)
- Ngữ cảnh đề xuất: E2: Giáo viên chỉ vào một mẫu khác đã nhắc tới và yêu cầu học sinh viết theo mẫu đó.

**Câu hỏi gốc**

Hai ví dụ khác nhau chủ yếu ở đâu?

A. Số lượng người viết
B. Cách thức được chỉ ra và lời yêu cầu
C. Thời gian viết

Khóa dự kiến: B. 这样/那样 quy chiếu cách thức; 别 tạo lời ngăn cấm ở ví dụ thứ hai.

**Câu hỏi đề xuất**

Trong hai tình huống hướng dẫn trên, 这样 và 那样 khác nhau ở điểm nào?

A. Cách viết mà người nói đang chỉ ra
B. Câu thứ hai có lời cấm
C. Số lượng người viết

Khóa dự kiến: A. 这样 chỉ cách đang làm mẫu; 那样 chỉ cách ở mẫu khác đã được nhắc tới. Cả hai câu đều dùng như lời hướng dẫn trong ngữ cảnh đã cho. Không suy rằng 这样/那样 luôn phân biệt khoảng cách vật lý.

**Cần phản biện:** cả câu gốc và câu đề xuất, tất cả lựa chọn hợp lý (hoặc không có), ngữ cảnh, cách diễn giải, phạm vi nguồn và khả năng có phương án khác. Ghi nhận vấn đề theo ID; không chấm điểm hoặc tự duyệt.

## R2-389-45 — 那

Câu trả lời có 好 và 那 nhưng thiếu lời trước. Bổ sung tình huống không thay chữ Hán hoặc ID.

**R2-389-45-E1**

- Gốc: 好，那我们去吃饭。 — Hǎo, nà wǒmen qù chī fàn. — Được, vậy thì chúng ta đi ăn cơm. (ref: 71, 136, 222, 167, 21, 50)
- Đề xuất: Giữ nguyên câu gốc, Pinyin và nghĩa.
- Ngữ cảnh đề xuất: Một người vừa đề nghị hai người đi ăn cơm vì đã đến giờ ăn. Người nói đồng ý và đáp bằng câu đã cho.

**Câu hỏi gốc**

那 trong lời đáp có chức năng gì?

A. Chỉ một người ở xa
B. Nối với tình huống trước để đề xuất phương án
C. Hỏi địa điểm

Khóa dự kiến: B. 那 chuyển ý từ lời trước sang quyết định; ví dụ là lời đáp giả định.

**Câu hỏi đề xuất**

Trong lời đáp sau đề nghị đi ăn, 那 có chức năng gì?

A. Chỉ một người ở xa
B. Tiếp nối ý của lời trước để đưa ra quyết định
C. Hỏi địa điểm

Khóa dự kiến: B. 那 ở đầu lời đáp có nghĩa gần với 'vậy thì', nối tình huống vừa nêu với quyết định đi ăn. Không phải đại từ chỉ người trong câu này.

**Cần phản biện:** cả câu gốc và câu đề xuất, tất cả lựa chọn hợp lý (hoặc không có), ngữ cảnh, cách diễn giải, phạm vi nguồn và khả năng có phương án khác. Ghi nhận vấn đề theo ID; không chấm điểm hoặc tự duyệt.

## R2-389-35 — 还是¹

Prompt cũ nhắc đến ngữ cảnh nằm trong rule, không hiện trong bản B. Nghĩa duy trì ý định không tự nó xác minh chỉ số ¹.

**R2-389-35-E1**

- Gốc: 我还是想去。 — Wǒ háishi xiǎng qù. — Tôi vẫn muốn đi. (ref: 221, 352, 233, 167)
- Đề xuất: Giữ nguyên câu gốc, Pinyin và nghĩa.
- Ngữ cảnh đề xuất: Ban đầu người nói muốn đi. Bạn của người nói khuyên nên ở nhà. Sau khi cân nhắc, người nói đáp bằng câu đã cho.

**Câu hỏi gốc**

Với ngữ cảnh được nêu, người nói muốn gì?

A. Hỏi người nghe có đi hay không
B. Xác nhận đã đi xong
C. Vẫn giữ ý định đi dù có lời khuyên khác

Khóa dự kiến: C. 还是 ở đây làm phó từ trước 想去; không nối hai vế lựa chọn.

**Câu hỏi đề xuất**

Sau khi nghe lời khuyên ở nhà, người nói muốn gì?

A. Hỏi người nghe có đi hay không
B. Xác nhận đã đi xong
C. Vẫn muốn đi dù đã nghe lời khuyên ở nhà

Khóa dự kiến: C. Trong tình huống này, 还是 trước 想去 cho biết ý định vẫn được giữ. Không phải 还是 nối hai phương án trong câu hỏi. Cách dùng này chưa xác định toàn bộ phạm vi chỉ số ¹.

**Cần phản biện:** cả câu gốc và câu đề xuất, tất cả lựa chọn hợp lý (hoặc không có), ngữ cảnh, cách diễn giải, phạm vi nguồn và khả năng có phương án khác. Ghi nhận vấn đề theo ID; không chấm điểm hoặc tự duyệt.

## R2-390-07 — 什么的

Lời giải cũ nói danh sách chưa liệt kê hết. Cần tránh suy ra sự tồn tại chắc chắn của một món khác hoặc một số lượng cụ thể; đây là làm rõ lời giải, không khẳng định đáp án cũ sai.

**R2-390-07-E1**

- Gốc: 我买苹果、水什么的。 — Wǒ mǎi píngguǒ, shuǐ shénme de. — Tôi mua táo, nước và những thứ tương tự. (ref: 221, 116, 159, 192, 182, 30)
- Đề xuất: Giữ nguyên câu gốc, Pinyin và nghĩa.
- Ngữ cảnh đề xuất: Người nói kể vài ví dụ về những thứ mình mua, không đưa ra bảng kê đầy đủ.

**Câu hỏi gốc**

Danh sách đồ mua có nhất thiết đầy đủ không?

A. Chỉ mua nước
B. Chỉ mua táo
C. Không; còn có thể có những thứ tương tự

Khóa dự kiến: C. 什么的 cho biết danh sách chưa liệt kê hết; không suy cụ thể còn mua gì.

**Câu hỏi đề xuất**

Cách nói 什么的 có giới hạn danh sách chỉ ở táo và nước không?

A. Có, chắc chắn chỉ có táo và nước
B. Chỉ mua nước
C. Không; đây là cách nêu ví dụ, có thể còn đồ tương tự

Khóa dự kiến: C. 什么的 làm danh sách có tính mở, gần nghĩa 'vân vân, những thứ tương tự'. Câu không cho biết thêm món nào hoặc số lượng bao nhiêu; không khẳng định chắc chắn đã mua thêm món khác.

**Cần phản biện:** cả câu gốc và câu đề xuất, tất cả lựa chọn hợp lý (hoặc không có), ngữ cảnh, cách diễn giải, phạm vi nguồn và khả năng có phương án khác. Ghi nhận vấn đề theo ID; không chấm điểm hoặc tự duyệt.

## Kiểm định và giới hạn

Chạy `node scripts/check-hsk2-gap-context-refinement.mjs` để đối chiếu 12 JSON ghim, 29 mục gap, 101 mục lịch sử, 124 ví dụ gốc và 8 ví dụ evidence tại thời điểm đề xuất, bốn đề xuất/25 mục không đổi, câu hỏi và lựa chọn nguyên bản, và tái tạo bảng này byte-for-byte. Số liệu 8 chỉ là phạm vi evidence lịch sử dùng để kiểm trùng trong bản đề xuất, không phải tổng số ví dụ bổ sung hiện tại. Không đọc hoặc xuất nguồn riêng, không ghi tệp, không kết nối mạng. Kiểm định cấu trúc không xác nhận nghĩa, Pinyin, phạm vi chính thức, quyền sử dụng, tính độc lập hay quyền phát hành.
