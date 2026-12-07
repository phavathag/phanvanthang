# HSK1 — ghi chú đối chiếu từ điển bổ sung cho ngữ pháp có hướng dẫn, lô 01

2026-12-07 · AUTHOR-SIDE SOURCE CHECK / SAME EXPOSED AI SESSION / NOT INDEPENDENT / NOT IMPORTED / NOT APPROVED / NO SCORE.

**Không gửi tài liệu này cho người phản biện trước khi lưu phản hồi thật.** Tài liệu chứa phân tích khóa đề xuất và ngữ cảnh. Chỉ dùng gói Q01–Q10 trung lập đã bàn giao trong phiên phản biện riêng. Không sửa bản nháp, gói trung lập, receipt checker hoặc khóa câu hỏi. Tách nhận định biên tập khỏi bằng chứng nguồn.

## 1. Nguồn thực sự kiểm trong đợt này

- Đọc [JSON bản nháp](HSK1_GUIDED_GRAMMAR_01.json) tại commit `d350869863c7ba2772290fc6895db33579a297e3227e39e39f560a58a28d2e0a`, Git blob `77613ac5465ab0b97c13577f03cafdf09383e4aa10a43acf42aa47ace200e919`. Bản nháp đã ghim; không tuyên bố chạy lại byte-level draft checker trong đợt này.
- CC-CEDICT riêng trong Project: `cedict_1_0_ts_utf-8_mdbg.txt`, 9.884.470 bytes; Python đọc toàn bộ bytes, SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. Đối chiếu 36/36 cặp dòng đếm từ 1 và chữ giản thể trong lexicalEvidence bằng regex đầu mục; không chỉ so khớp gần đúng. Đã đọc thêm nghĩa và âm của 12 dòng trọng tâm. Không in nguyên định nghĩa trong hồ sơ công khai.
- Hai từ điển Trung–Trung MOE Đài Loan: 《國語辭典簡編本》 và 《重編國語辭典修訂本》. Đọc nội dung trang mục từ được lập chỉ mục qua tìm kiếm ngày 2026-12-07; không tuyên bố nghe audio hay tải database. Nguồn thứ hai chứa cả cổ ngữ; chọn đúng nghĩa hiện đại. Chỉ diễn giải kết luận giới hạn và dẫn đường dẫn, không sao chép định nghĩa/ví dụ của từ điển. Chuẩn phát âm và thói quen từ vựng Đài Loan không mặc nhiên đồng nhất với tiếng Phổ thông đại lục. Không xác định cấp HSK bằng từ điển này.
- Phạm vi lần này: bảy chức năng mục tiêu còn lại so với ba chức năng (都, 正在, 本) được báo cáo ở [hồ sơ trước](HSK1_GUIDED_GRAMMAR_01.md). Đọc thêm ba mục hỗ trợ (吧, 誰, 學生). Không đọc lại PDF đề cương hoặc xác minh phiên bản mới trong lần này; các locator trang đề cương và số cấp chỉ là lịch sử của draft.

## 2. Đối chiếu chức năng và ghi chú biên tập

| ID | Mục từ CC-CEDICT (dòng, cách đọc số) | Căn cứ Trung–Trung | Đánh giá cùng phiên (không phải chứng cứ độc lập) |
|---|---|---|---|
| G01 | 是 — 53521, shi4 | [是, phần động từ](https://dict.revised.moe.edu.tw/dictView.jsp?ID=8779&la=0&powerMode=0) | Phù hợp cách giới thiệu thân phận. 我有学生 có thể dùng khi người nói có học trò, không diễn đạt mình là học sinh. Tránh dạy rằng mọi 是 đều chỉ thân phận hoặc mọi lựa chọn khác đều sai ngữ pháp. |
| G02 | 有 — 55013, you3 | [有, nghĩa động từ của yǒu](https://dict.revised.moe.edu.tw/dictView.jsp?ID=10929&la=0&powerMode=0) | 我有电脑 phù hợp nghĩa có máy tính; không bắt buộc hàm ý quyền sở hữu pháp lý. Có thể đề xuất đổi hướng dẫn thành “Nói mình có máy tính.” Không tự áp dụng. |
| G03 | 吗 — 23039, ma5; 吧 — 20560, ba5 | [嗎](https://dict.concised.moe.edu.tw/dictView.jsp?ID=3600&la=0&powerMode=0), [吧](https://dict.concised.moe.edu.tw/dictView.jsp?ID=103&la=0&powerMode=0) | Hỗ trợ phân biệt hỏi có/không với hỏi xác nhận dự đoán. 吗 vẫn có thể đi với hàm ý trong ngữ cảnh thật; không hứa “luôn trung tính”. 你是老师的？ có thể được hiểu trong một tình huống tỉnh lược hoặc xác nhận; cần người phản biện đánh giá ngữ cảnh thay vì kết luận mọi cách dùng 的 ở cuối câu đều sai. |
| G04 | 什么 — 6044, shen2 me5; 谁 — 101738, shei2; 哪儿 — 21863, na3 r5 | [什麼](https://dict.concised.moe.edu.tw/dictView.jsp?ID=34679&la=0), [誰](https://dict.concised.moe.edu.tw/dictView.jsp?ID=34016&la=0&powerMode=0) | Với 喝, 什么 hỏi thứ uống; phạm vi của 什么 ngoài câu này rộng hơn đồ vật. Không có mục Trung–Trung exact 哪儿 được đọc trong đợt này, chỉ CC-CEDICT. Nếu hỏi nơi uống trong câu tự nhiên, thường thêm 在 và đặt từ hỏi đúng vị trí; không biến đáp án nhiễu thành mẫu câu chuẩn. |
| G06 | 在 — 24966, zai4 | [在, nghĩa giới từ](https://dict.concised.moe.edu.tw/dictView.jsp?ID=37068&la=0&powerMode=0) | Địa điểm đứng sau 在, trước 看书. Giữ khác biệt giữa 在 chỉ vị trí, 在 đứng trước động từ biểu thị tiến trình và 在 làm giới từ. 和/对 không diễn đạt địa điểm hành động cần hỏi trong câu này; không suy rộng sang mọi cấu trúc với trường học. |
| G08 | 的 — 77293, de5 | [的, âm de, mục sở thuộc](https://dict.concised.moe.edu.tw/dictView.jsp?ID=7457&q=1) | Cấu trúc người sở hữu + 的 + danh từ phù hợp câu. Giữ de thanh nhẹ, không gộp các cách đọc hoặc chức năng khác của 的 vào bài sở hữu. |
| G10 | 不 — 2130, bu4 | [不, âm bù, nghĩa phủ định và ghi chú biến điệu](https://dict.concised.moe.edu.tw/dictView.jsp?ID=1911&la=0&powerMode=0) | Hỗ trợ phủ định trong 我今天不去学校. Ghi thanh gốc bù trong Pinyin của draft và ghi riêng bú khi đứng trước qù thanh 4. Câu hướng đến hành động/ý định hiện tại hoặc sắp tới, không dạy dùng 不 thay 没 cho mọi trường hợp quá khứ. |

Các hàng trên không thay thế phân tích đủ 30 phương án. Không có số đo độ tự nhiên, độ khó, xác suất phân loại hoặc sự xác nhận của người bản ngữ. Các câu trong cột phân tích là câu của bản nháp hoặc ví dụ diễn giải của AI, không phải trích ví dụ từ điển. Không nâng trạng thái draft.

## 3. Phát âm cần giữ khác biệt

- G01/G05: CC-CEDICT dòng 31837 ghi `xue2 sheng5` cho 学生. [MOE 學生](https://dict.concised.moe.edu.tw/dictView.jsp?ID=28513) ghi cả hai âm tiết theo cách đọc đầy đủ, tương ứng xuéshēng. Báo cáo PDF trước cũng ghi xuéshēng. Giữ khác biệt theo nguồn, không quyết định audio chuẩn hoặc coi xuésheng sai.
- G02: chuỗi thanh 3 của 我 + 有 là vị trí cần ghi chú biến điệu theo cụm nói. G09 có nhiều thanh 3 liền nhau; cần đánh giá phân nhóm và nhịp điệu, không áp dụng một phép thay thanh máy móc cho toàn câu. Các nhận định này là lưu ý biên tập, chưa được đối chiếu nguồn ngữ âm trong đợt này.
- G03/G04/G08: tiếp tục tách ma, me, de thanh nhẹ khỏi thanh từ điển của chữ đọc ở chức năng khác.
- Chưa nghe audio thật hoặc kiểm tra giọng TTS, chưa có native IME/thiết bị và chưa nghiệm thu chính tả Pinyin toàn bộ câu.

## 4. Bảo toàn phản biện và kiểm thử

Hai bản gói neutral hiện có trong môi trường làm việc đều có 4287 bytes, SHA-256 `5d46c35be79956b2ae423f8679f0d69bc9985e30e6ca3fe2f7b72a667f194551`. Đã đọc byte kiểm mã băm, không sửa file. Không commit gói hoặc nội dung phản hồi riêng. Tài liệu này không phải receipt, không có tư cách phản biện mù. Đợi phản hồi riêng được bảo toàn, sau đó so từng lựa chọn và chứng cứ; ghi nhận bất đồng thay vì sửa báo cáo để hết cảnh báo. Không thay thế cổng kiểm định quyền sử dụng, nguồn chính thức, thiết bị và quyết định phát hành của chủ dự án.

HSK1 guided grammar additional dictionary evidence — source-check same exposed author session, NOT independent review/approval. Read current draft JSON from exact parent Git blob 77613ac5465ab0b97c13577f03cafdf09383e4aa10a43acf42aa47ace200e919. Actual mounted CC-CEDICT 9884470 bytes SHA-256 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c; Python rechecked all 36 declared line-number/simplified-headword pairs with exact match and inspected selected numbered readings and meanings; 36/36 locator checks, not 36 independently approved senses. Additional indexed entry evidence from Taiwan MOE dictionaries for seven target functions 是/有/吗/什么/在/的/不, also 吧/谁/学生. Existing 都/正在/本 checks are historical, not newly rechecked. Distinguish candidate intent from grammatical possibility, context-dependent distractors, lexical Pinyin from spoken realization and regional dictionary differences. Added separate author-side evidence and repair proposals only, no revised question/answer keys. 学生 remains xue2 sheng5 in CC-CEDICT vs full second syllable in MOE and prior syllabus mapping. Actual two local packet copies both 4287 bytes SHA-256 5d46c35be79956b2ae423f8679f0d69bc9985e30e6ca3fe2f7b72a667f194551, unchanged; do not send author-side note to separate reviewer. No PDF reread or new level mapping this milestone; no raw source definitions, private dictionary, packet, receipt or reviewer response committed. Actual independent response still absent. Exact parent d350869863c7ba2772290fc6895db33579a297e3227e39e39f560a58a28d2e0a [#762](https://github.com/phavathag/phanvanthang/actions/runs/47795668007)/[#763](https://github.com/phavathag/phanvanthang/actions/runs/47795678530): test jobs 146548685268/146548717773 completed/success; actual logs each 301/301 core, 19/19 FSRS, four backup dismissal tests, zero Vitest audit vulnerabilities. Browser jobs 146548684644/146548718173 architecture success, #762 accessibility success and learning in progress, #763 accessibility in progress, remaining PWA/readback pending at observation. Dev.20.92 exact 7077e48759c041b1f162dbd1ba1cb8fc66a4bad3c92a991fadbf0d4fda3270fe [#760](https://github.com/phavathag/phanvanthang/actions/runs/47794862973)/[#761](https://github.com/phavathag/phanvanthang/actions/runs/47794872557) all 4/4 jobs completed/success, actual browser logs 146545959782/146546007238 both Chromium/WebKit manual update focus marker (mocked update result) and PWA upload readback PASS. New docs-only exact CI pending; no cross-SHA PASS. Actual local git ls-remote failed DNS exit128; no full checkout/build/browser/PWA/device/audio/IME/native accessibility run locally. Runtime Dev.20.93, MASTER BLUEPRINT, owner-pinned Dev.20.19 candidate, draft bytes, learner/catalog IDs, FSRS, schema, deps/lockfiles, main/production unchanged; no approval/import/migrate/merge/deploy, 0 VND additional. Next verify exact parent and new CI, receive separate AI feedback, compare with original after capture and adjudicate actual linguistic uncertainty; retain rights and physical device gates. [Prior exact HANDOFF](https://github.com/phavathag/phanvanthang/blob/d350869863c7ba2772290fc6895db33579a297e3227e39e39f560a58a28d2e0a/docs/HANDOFF.md).

## 5. Kiểm tra Pinyin ứng viên có thể tái lập — 2026-12-07

Công cụ mới [check-hsk1-guided-grammar-pinyin.py](../scripts/check-hsk1-guided-grammar-pinyin.py) chỉ đọc bản nháp ghim và CC-CEDICT ghim. Đây là kiểm tra phía tác giả sau khi đã thấy khóa, không phải kiểm định độc lập. Không gửi ghi chú hoặc công cụ này cùng gói trung lập cho người phản biện trước khi lưu phản hồi.

Từ checkout tin cậy, giữ đúng UTF-8/line endings, chạy:

```sh
python3 -I -B -S scripts/check-hsk1-guided-grammar-pinyin.py --self-test
python3 -I -B -S scripts/check-hsk1-guided-grammar-pinyin.py
python3 -I -B -S scripts/check-hsk1-guided-grammar-pinyin.py --private-dir /path/to/private-hsk
```

Thư mục nguồn phải ở ngoài checkout, chứa đúng tên tệp `cedict_1_0_ts_utf-8_mdbg.txt`. Không tự đổi pin khi nguồn khác; đánh giá lại trước khi cập nhật. Lệnh không tham số chỉ xác nhận pin bản nháp và trạng thái chưa phê duyệt, `private_source_checks:null`; đó là chế độ CI. Chỉ chế độ private mới đọc và kiểm mã băm nguồn, sau đó so từng vị trí từ và Pinyin của câu ứng viên. Exit 0 là hoàn thành phép kiểm có phạm vi giới hạn, không phải duyệt nội dung; exit 2 BLOCKED, không in đường dẫn hay định nghĩa nguồn. Không ghi tệp.

| Hạng mục thực kiểm trên đúng byte nguồn | Kết quả |
|---|---:|
| Locator dòng + giản thể | 36/36 |
| Câu hoàn chỉnh ứng viên | 10 |
| Lượt từ trong câu hoàn chỉnh | 41 |
| ID khác nhau trong câu hoàn chỉnh | 26 |
| Lượt khớp cách đọc đã chọn | 39 |
| Lượt khác biệt đã biết (G01, G05) | 2 |
| Câu không có khác biệt so với cách đọc đã chọn | 8 |
| ID chỉ nằm trong phương án nhiễu, chưa so Pinyin câu | 10 |

So khớp token sau NFC và chữ thường, chuyển thanh số sang dấu thanh theo quy tắc trong phạm vi này; yêu cầu ranh giới token và dấu câu đúng dữ liệu ứng viên. Không xóa hoặc thay thanh điệu để tăng số khớp. Riêng 学生 bắt buộc giữ đúng khác biệt đã biết (CC-CEDICT xue2 sheng5 / Pinyin ứng viên xuéshēng) tại G01/G05; thay đổi ngoài phạm vi này bị chặn. Không suy ra mọi cách đọc của một mục, không đánh giá 30 phương án đầy đủ, nghĩa, độ tự nhiên, chính tả Pinyin chuẩn trong mọi ngữ cảnh, biến điệu thực tế, âm thanh hay cấp chính thức. Không sửa bản nháp hay gói phản biện.

HSK1 guided grammar batch 01 reproducible candidate Pinyin audit — new read-only checker scripts/check-hsk1-guided-grammar-pinyin.py. Actual local Python 3.13.5: exact 8494-byte GitHub draft reconstructed and raw SHA-256 df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd verified; actual mounted CC-CEDICT 9884470 bytes SHA-256 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c. Reconstruct completed sentence via candidate token IDs, verify Hanzi and punctuation, align explicit Pinyin word boundaries, normalize case/NFC and convert selected dictionary numbered syllables to tone marks. Exact CLI private result: 36/36 headword locators, 10 candidate sentences, 41 candidate token occurrences/26 distinct IDs; 39 exact and 2 known differences (G01/G05, 学生 xue2 sheng5 vs xuéshēng); 8 sentences without selected-reading difference. Remaining 10 distinct IDs occur only in distractors; locator checked but no candidate sentence Pinyin to compare. Does not verify all readings, all options, semantic accuracy, normative segmentation, official level, sandhi or real audio. Exact checker blob 946d8fbf6b476893cafab6e28bda323b041036ce854d158c5bc65c2c7dff1b80 (8033 bytes) matches locally tested source. Self-test 4/4 PASS; real default CLI private_source_checks:null; actual private CLI repeated byte-identical, 7 negative controls blocked exit2/no stdout (missing, short, same-size mutated, symlink, invalid argument and two repository-local paths), input hashes unchanged. CI adds self-test and default draft pin only, no access to private dictionary. No raw definitions, private source or candidate packet committed; no new PDF reading or outside dictionary research this milestone. Author-side, same exposed session, no independent feedback/approval/import/score. Exact parent e8076294b1429beffb47e3f04198aa3f691d252ba70d7c424c4c90c3371a1f16 [#764](https://github.com/phavathag/phanvanthang/actions/runs/47796697888)/[#765](https://github.com/phavathag/phanvanthang/actions/runs/47796706864) all 4/4 jobs completed/success; actual test logs 146552129341/146552160345 each 301/301 core, 19/19 FSRS, guided receipt CLI marker and zero Vitest audit vulnerabilities; browser jobs 146552129779/146552160830 architecture/accessibility/learning/react-pwa and artifact readback completed/success. Exact preceding runtime d350869863c7ba2772290fc6895db33579a297e3227e39e39f560a58a28d2e0a [#762](https://github.com/phavathag/phanvanthang/actions/runs/47795668007)/[#763](https://github.com/phavathag/phanvanthang/actions/runs/47795678530) all 4/4 jobs success; actual browser logs 146548684644/146548718173 both dismissal focus markers twice, Chromium/WebKit manual update markers and PWA upload readback PASS. New exact CI pending; no cross-SHA PASS. No full local checkout/build/browser/PWA or physical device/audio/IME/native accessibility run; earlier local DNS limitation not retested. Runtime Dev.20.93, MASTER BLUEPRINT, owner-pinned Dev.20.19 candidate, original draft, blind packet exporter/receipt, catalog/learner IDs, FSRS, schema, deps/lockfiles and main/production unchanged; no approval/import/migrate/merge/deploy, 0 VND additional. Next verify exact CI; obtain real separate AI feedback and compare only after capture; retain source/rights/device gates. [Prior exact HANDOFF](https://github.com/phavathag/phanvanthang/blob/e8076294b1429beffb47e3f04198aa3f691d252ba70d7c424c4c90c3371a1f16/docs/HANDOFF.md).


## 6. Kiểm tra toàn bộ phương án và từ chỉ dùng làm nhiễu — 2026-12-07

AUTHOR-SIDE / SAME EXPOSED AI SESSION / NOT INDEPENDENT / NOT IMPORTED / NOT APPROVED. Không gửi phần này hoặc báo cáo có khóa cho người phản biện trước capture.

Đọc lại đúng 8494 bytes bản nháp (SHA-256 df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd, Git blob 77613ac5465ab0b97c13577f03cafdf09383e4aa10a43acf42aa47ace200e919) và 9884470 bytes CC-CEDICT Project (SHA-256 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c). Python 3.13.5 so lại 36 locator, thay từng chỗ trống bằng từng option ID, đối chiếu chữ Hán và dấu câu với lựa chọn, đếm đơn vị đọc số đã chọn. Không tạo phiên âm câu cho phương án nhiễu, không đọc lại PDF hoặc xác minh âm thanh.

```sh
python3 -I -B -S scripts/check-hsk1-guided-grammar-pinyin.py --self-test
python3 -I -B -S scripts/check-hsk1-guided-grammar-pinyin.py --private-dir /path/to/private-hsk --all-options
```

| Phạm vi | Câu ứng viên | Phương án nhiễu | Tổng |
|---|---:|---:|---:|
| Lượt điền đầy đủ | 10 | 20 | 30 |
| Lượt token sau điền | 41 | 82 | 123 |
| Đơn vị đọc số trong entry CC-CEDICT đã chọn | 52 | 101 | 153 |

36 ID khác nhau, trong đó 10 chỉ xuất hiện trong nhiễu. Các đếm này lặp lại thân câu theo mỗi lựa chọn (khác 61 token stem + options trong hồ sơ ban đầu); 153 là số đơn vị cách nhau bằng khoảng trắng trong entry số, **không phải số âm tiết nói thực tế**, vì na3 r5 biểu diễn âm cuốn lưỡi. 39/41 candidate tokens khớp cách đọc chọn, hai khác biệt 学生 G01/G05 vẫn giữ; không có Pinyin tác giả cho 20 câu nhiễu để so khớp.

### 6.1. Mười ID chỉ dùng làm nhiễu

| ID từ vựng / chữ | Entry chọn (dòng, đọc số) | Lượt điền nhiễu | Ghi chú tác giả |
|---|---|---:|---|
| 4 吧 | 20560, ba5 | 1 | Trợ từ; không lấy ba1 hoặc bia1 của entry khác. [MOE 吧](https://dict.concised.moe.edu.tw/dictView.jsp?ID=103&la=0&powerMode=0) hỗ trợ cách đọc nhẹ và sắc thái suy đoán; không coi câu hỏi xác nhận là sai ngữ pháp. |
| 44 对 | 34223, dui4 | 1 | Đa nghĩa; nghĩa hướng/đối tượng không mặc nhiên chỉ địa điểm xảy ra hành động. Chỉ kiểm CC-CEDICT đợt này, chưa mở được mục MOE exact. |
| 60 个 | 8581, ge4 | 1 | Lượng từ chung, không dạy thay mọi lượng từ chuyên biệt. [MOE 個](https://dict.concised.moe.edu.tw/dictView.jsp?ID=15960&la=0&powerMode=0) hỗ trợ gè và chức năng lượng từ; không quyết định thanh nhẹ thực tế. |
| 78 和 | 21262, he2 | 1 | Nghĩa nối/cùng; giữ phân biệt âm khác và cách đọc vùng miền. [MOE 和](https://dict.concised.moe.edu.tw/dictView.jsp?ID=19016&la=0&powerMode=0) hỗ trợ hé và nhiều chức năng khác. |
| 89 件 | 6608, jian4 | 1 | Lượng từ cho một số sự vật/sự việc; [MOE 件](https://dict.concised.moe.edu.tw/dictView.jsp?ID=22965&q=1) hỗ trợ jiàn; không phải bằng chứng rằng mọi tổ hợp với 书 đều bất khả. |
| 108 了 | 4607, le5 | 1 | Trợ từ, phân biệt với liǎo; [MOE 了](https://dict.concised.moe.edu.tw/dictView.jsp?ID=13268&la=0&powerMode=0) hỗ trợ le và chức năng trợ từ. Không rút gọn toàn bộ ngữ pháp 了 thành một quy tắc. |
| 134 哪儿 | 21863, na3 r5 | 1 | Hỏi nơi; hậu tố 儿 không phải âm tiết nhẹ độc lập trong cách ghi nǎr. [MOE cụm 哪兒的話](https://dict.revised.moe.edu.tw/dictView.jsp?ID=56176&la=0&powerMode=0) chỉ là bằng chứng cách ghi nǎr trong cụm khác, không phải entry exact về nghĩa hỏi nơi. |
| 181 谁 | 101738, shei2 | 1 | CC-CEDICT ghi cả biến thể shui2 trong chú thích; giữ cả shéi/shuí, không tự chọn âm TTS. Trang MOE 誰 đã dùng trước đây không truy cập được trong đợt này. |
| 253 也 | 4378, ye3 | 2 | Bổ sung/tương đồng; [MOE 也](https://dict.concised.moe.edu.tw/dictView.jsp?ID=40885&la=0&powerMode=0) hỗ trợ yě và nghĩa hiện đại, không dùng nghĩa cổ trong bài nhập môn. |
| 270 再 | 12366, zai4 | 2 | Lặp lại hoặc tiếp nối; [MOE 再](https://dict.concised.moe.edu.tw/dictView.jsp?ID=37053&la=0&powerMode=0) hỗ trợ zài. Không đồng nhất với đang diễn ra. |

Đã kiểm nội dung entry qua kết quả truy xuất ngày 2026-12-07 cho bảy mục exact MOE (吧, 个, 和, 件, 了, 也, 再), thêm cụm liên quan 哪兒的話; không coi MOE Đài Loan là chuẩn duy nhất cho đại lục. Không sao chép định nghĩa hoặc ví dụ nguồn. 对/谁/哪儿 vẫn thiếu đối chiếu exact Trung–Trung mới ở phạm vi này.

### 6.2. Rủi ro khi giải thích lựa chọn nhiễu

Nhận định biên tập dự kiến, không phải phản biện độc lập: G01 有 có thể diễn đạt người nói có học trò; G02 是 có thể mang nghĩa nhận dạng trong bối cảnh đặc biệt, không nói sở hữu; G03 吧 phù hợp hỏi xác nhận, 的 cần ngữ cảnh tỉnh lược; G04 谁/哪儿 không đạt nghĩa hỏi đồ uống, tránh nói mọi kết hợp đều không thể dùng trong ngữ cảnh khác; G05 也 diễn đạt bổ sung chứ không tự xác lập toàn bộ nhóm, 再 cần bối cảnh tiếp nối; G06 和/对 không dẫn địa điểm theo ý định đã ghi; G07 都/再 cần bối cảnh và không tự biểu thị tiến trình hiện tại; G08 吗/了 không nối sở hữu ở vị trí đó; G09 个/件 không phải lượng từ chuyên dùng cho sách trong mục tiêu câu; G10 也/都 không tự tạo phủ định, 也 có thể cho câu tự nhiên nhưng nghĩa khác. Không xếp hạng mức độ tự nhiên hoặc xác nhận uniqueness; đối chiếu đủ 20 lựa chọn với phản hồi thật trước khi quyết định chỉnh sửa.

### 6.3. Kiểm thử

Công cụ hiện có thêm tùy chọn `--all-options` (không thay mặc định hoặc `--speech-context`); chỉ xuất số đếm, không in câu/entry/định nghĩa. Actual local Python 3.13.5: 9/9 unittest PASS, gồm tám mutation của all-options test; hai báo cáo mới byte-identical, mặc định và speech-context byte-identical so với trước. Exact 16506-byte script Git SHA-256 blob c2833310c848b680a876806672c6b66fe622ee10f7441da0904d044b60ff80a0. Private source pin verified. CI hiện có tự chạy self-test và draft pin mặc định; không đọc dictionary private. Không đổi draft, gói phản biện, khóa đáp án, learner IDs hoặc runtime, không phê duyệt, nhập hay chấm. Chưa có phản hồi AI riêng thật hoặc nghiệm thu nguồn/rights/thiết bị/âm thanh.


## 7. Bổ sung ba mục từ còn thiếu — 2026-12-07

AUTHOR-SIDE / SAME EXPOSED AI SESSION / NOT INDEPENDENT / NOT IMPORTED / NOT APPROVED. Kết quả mới bổ sung, không sửa lịch sử mục 6.1. Không chuyển tài liệu có khóa cho reviewer trước capture.

Đã đọc lại exact CC-CEDICT Project 9884470 bytes SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`, đúng ba entry chọn. Đã truy xuất nội dung mục từ Trung–Trung sau đây qua web ngày 2026-12-07; ghi kết luận giới hạn, không sao chép định nghĩa/ví dụ.

| Mục | Locator CC-CEDICT | Đối chiếu Trung–Trung và giới hạn |
|---|---|---|
| 对 (44) | 34223, dui4 | [MOE 對, mục giới từ và các nghĩa khác](https://dict.revised.moe.edu.tw/dictView.jsp?ID=2366&word=%3D%E5%B0%8D): duì, có nghĩa liên quan tới đối tượng tác động và các nghĩa hướng/đúng khác. Phân biệt với 在 chỉ địa điểm sự kiện; không suy rộng mọi chức năng thành một cấp HSK. |
| 谁 (181) | 101738, shei2, ghi thêm shui2 | [MOE 誰, giản biên](https://dict.concised.moe.edu.tw/dictView.jsp?ID=34016&la=0&powerMode=0) ghi shéi; [MOE 誰, tu đính](https://dict.revised.moe.edu.tw/dictView.jsp?ID=9162&la=0&powerMode=0) ghi shéi (語音) và shuí (讀音). Hai mục hỗ trợ chức năng hỏi người; có chức năng phi nghi vấn khác. Đề xuất shéi cho mẫu hội thoại, chấp nhận ghi chú biến thể shuí, không áp quy ước Đài Loan thành quy tắc bắt buộc trên đại lục. |
| 哪儿 (134) | 21863, na3 r5 | [Hán Điển, mục 哪儿](https://zdic.net/hans/%E5%93%AA%E5%84%BF): phần giải thích từ ngữ chính ghi nǎr và chức năng hỏi nơi; phần tổng hợp bách khoa cùng trang lại ghi nǎ ér. Ghi rõ sự khác biệt nội bộ, không dùng phần tổng hợp làm chuẩn phát âm. Giữ raw locator na3 r5 và trình bày nǎr cho dạng cuốn lưỡi; không tính r5 là âm tiết nói riêng. [MOE cụm 哪兒的話](https://dict.revised.moe.edu.tw/dictView.jsp?ID=56176&la=0&powerMode=0) chỉ hỗ trợ cách ghi nǎr trong cụm khác; không tìm được exact headword 哪兒 của MOE trong đợt này. |

Như vậy cả 10 mục chỉ xuất hiện trong nhiễu đều có ít nhất một mục từ Trung–Trung exact headword đã truy xuất ở mục 6.1/7 (9 có MOE, 哪儿 có Hán Điển). Đây là độ bao phủ tra cứu, không phải 10 mục đã được duyệt. Nguồn đại lục chính thức về cách đọc theo từng nghĩa vẫn cần xác minh nếu có bất đồng.

### 7.1. Đề xuất biên tập G04/G06 (không áp dụng vào JSON)

- G04, hỏi **thứ uống**: giữ mục tiêu phân biệt 什么 với 谁/哪儿. Câu đề xuất 你喝什么？ Nǐ hē shénme? có ý định hỏi đồ uống. Hai ví dụ AI tự viết để minh họa chức năng khác (không thêm vào ngân hàng): 你和谁喝茶？ Nǐ hé shéi hē chá? hỏi người uống cùng; 你在哪儿喝茶？ Nǐ zài nǎr hē chá? hỏi nơi uống. Không biến các ví dụ này thành đáp án cho cùng chỗ trống hoặc tuyên bố mọi cách dùng 谁/哪儿 khác đều sai. Chưa đối chiếu cấp từng ví dụ mới.
- G06, nói nơi đọc sách: 在 trường học dẫn nơi diễn ra sự kiện; 对 có thể dẫn đối tượng/thái độ trong câu khác, 和 có thể nối hoặc dẫn người cùng thực hiện. Ví dụ AI tự viết: 我对汉语感兴趣。 Wǒ duì Hànyǔ gǎn xìngqù. (Tôi quan tâm đến tiếng Trung.) Đây là minh họa chức năng khác, không gắn cấp HSK 1, không đưa vào bài nháp. Không lấy tính đa nghĩa từ điển làm bằng chứng uniqueness của câu trắc nghiệm.

Hai mục giữ nguyên khóa và câu trong bản nháp đã ghim. Cần phản biện riêng từng lựa chọn, nghĩa, mức tự nhiên, cách đọc và nguồn; giữ cả bất đồng trước khi quyết định sửa.

### 7.2. Xác minh lại công cụ và phạm vi

Actual local Python 3.13.5: exact checker Git blob `c2833310c848b680a876806672c6b66fe622ee10f7441da0904d044b60ff80a0` (16506 bytes), 9/9 unittest PASS; actual `--private-dir /mnt/data --all-options` output byte-identical to prior 695-byte report SHA-256 `f45afa5f2f095d2f9e772b00ae84fb16d1d4ee3aedb954d237e3e9ddc046bfcf`. Exact draft SHA-256 `df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd`; 36/36 locators, 30 fills, 123 token occurrences, 153 selected numbered dictionary units, 39/41 candidate token readings match; two known 学生 differences retained. No new PDF read, no audio or physical device test. No independent response received in this session; this is same-exposed author-side work. No draft, tool, catalog or runtime changes; do not publish private sources/packets/response or raw definitions.

Exact parent `d942f0c6669a7d024162979f1851a8605b708adba72b07595920c8ed26b13887` [#778](https://github.com/phavathag/phanvanthang/actions/runs/47808966614)/[#779](https://github.com/phavathag/phanvanthang/actions/runs/47808978301) 4/4 jobs completed/success (test 146594140309/146594180851, browser 146594139443/146594181399), Pinyin self-test/default, receipt self-test/template smoke, accessibility, learning, PWA normal/update and artifact readback steps PASS. Exact preceding #776/#777 likewise 4/4 jobs PASS. New exact CI pending. Runtime Dev.20.94 unchanged. No approval/import/score/merge/deploy/migration or additional cost. See [HANDOFF](HANDOFF.md).

## 8. Chính tả Pinyin theo GB/T 16159-2012 — 2026-12-07

AUTHOR-SIDE / SAME EXPOSED AI SESSION / NOT INDEPENDENT / NOT IMPORTED / NOT APPROVED / NO SCORE. Có nội dung khóa và phương án sửa, không gửi cho reviewer Q/S trước khi capture phản hồi.

### 8.1. Nguồn truy xuất và giới hạn

- [Cơ sở dữ liệu tiêu chuẩn SAMR](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5645BD8DB9D8D73053AD3A2397E15E74) ghi GB/T 16159-2012 《汉语拼音正词法基本规则》 hiện hành (发布日期 2012-06-29, 实施日期 2012-10-01). [Hồ sơ tiêu chuẩn quốc gia](https://std.samr.gov.cn/gb/search/gbDetailedCNF?id=71F772D7E196D3A7E05397BE0A0AB82A) xác nhận loại tiêu chuẩn khuyến nghị. [Thông báo Bộ Giáo dục Trung Quốc 2012-07-17](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/201207/t20120717_139437.html) xác nhận phạm vi chính tả và bản thay thế 1996.
- Đọc nội dung điều khoản qua [bản chép HTML BabelStone](https://www.babelstone.co.uk/CJK/GBT16159-2012.html) và đối chiếu [trang Đại học Sư phạm Hà Nam](https://www.htu.edu.cn/yw/2018/1008/c14252a129573/page.htm). Các số điều dưới đây theo bản chép thứ nhất; trang trường đánh số riêng (ví dụ 6.1.9.1 tương ứng mục 1.9.1). Cả hai truy xuất ngày 2026-12-07. Đây là hai bản trình bày cùng tiêu chuẩn, không phải hai chuẩn độc lập; chưa xác minh byte hoặc hình ảnh bản PDF tiêu chuẩn chính thức. Không phân phối bản sao tiêu chuẩn.
- Phân biệt chính tả theo từ với phân đoạn locator kỹ thuật, thanh từ điển với thanh trong lời nói, và chuẩn chính tả với chuẩn cấp độ HSK. Không dùng tiêu chuẩn này để quyết định nghĩa, cách đọc ưu tiên theo vùng, phát âm âm thanh, độ khó, tính duy nhất của đáp án hoặc quyền sử dụng đề cương. Không đọc lại PDF HSK trong lượt này.

### 8.2. Đối chiếu mười câu ứng viên

| ID | Điều khoản trọng tâm | Nhận định biên tập có giới hạn |
|---|---|---|
| G01 | 5.1–5.2, 6.1.4.1 | Tách đại từ, hệ từ và danh từ; giữ cách viết liền từ chỉ học sinh. Khác biệt thanh thứ hai của 学生 giữa nguồn vẫn mở. |
| G02 | 6.1.4.1, 6.1.2.3 | Tách đại từ và động từ; tách động từ với danh từ máy tính. Không đổi dấu thanh 3 theo một quy tắc máy móc. |
| G03 | 6.1.4.1, 6.1.9.2, 6.5.1 | Trợ từ hỏi viết tách, không đánh dấu thanh nhẹ. |
| G04 | 6.1.2.3, 6.1.4.1, 5.1, 6.5.1 | Đại từ nghi vấn đứng riêng với động từ; giữ hai âm tiết của 什么 trong cùng từ. |
| G05 | 5.5, 6.1.4.1, 6.1.6 | Hậu tố 们 viết cùng đại từ; phó từ phạm vi viết tách với hệ từ. Khác biệt 学生 chưa phân xử. |
| G06 | 6.1.7, 6.1.2.3 | Viết tách giới từ và địa điểm; viết tách 看 và 书 trong cách phân tích động từ–tân ngữ của câu này, không khẳng định mọi cách phân tích từ ghép đều sai. |
| G07 | 5.1–5.2, 6.1.6, 6.1.2.3, 6.5.1 | 妹妹 và 正在 giữ nguyên từng đơn vị từ; phó từ, động từ và tân ngữ tách nhau. |
| G08 | 6.1.9.1, 6.5.1 | Cách viết tách wǒ de phù hợp; cũng được phép viết wǒde sau đại từ một âm tiết. Phát hiện trùng câu minh họa tiêu chuẩn, xem 8.3. |
| G09 | 6.1.5.6, 6.1.2.3 | Tách số từ và lượng từ; danh từ riêng một đơn vị. Bốn thanh 3 liên tiếp trong chuỗi ghi từ điển không xác lập bốn thanh bề mặt khi nói. |
| G10 | 6.1.6, 6.5.2 | Giữ bù trong bản chính tả thanh gốc; bản phục vụ dạy phát âm có thể ghi biến điệu bú trước qù. Không ghi hai kiểu lẫn nhau trong một trường dữ liệu. |

Đọc lại cả 10 dòng Pinyin của JSON tại exact parent `b4af8eec0d3a53051bbd57a48bd8125a092287c8a0a81973c0f669152ff5930f`, Git blob `77613ac5465ab0b97c13577f03cafdf09383e4aa10a43acf42aa47ace200e919`. Đối chiếu tay các điều trên: chưa thấy điểm bắt buộc sửa ranh giới từ trong 10 ứng viên theo cách phân tích hiện tại; có một lựa chọn viết liền hợp lệ ở G08. Kiểm tra JavaScript thực trên nội dung connector: 10/10 số đơn vị tách bằng khoảng trắng khớp stemIds (41 đơn vị tổng), 10/10 chữ đầu viết hoa, 10/10 dấu kết câu khớp (theo 6.3.1 và 6.7), 10/10 điền khóa tái tạo câu. Đây là kiểm cấu trúc và đối chiếu biên tập có giới hạn, không phải chứng minh chính tả/ngữ âm tuyệt đối. Không tạo auto-score hoặc thêm quy tắc chấm lựa chọn viết liền/tách.

### 8.3. Trùng ví dụ và đề xuất sửa G08 — chưa áp dụng

Câu G08 hiện hành và Pinyin viết tách trùng ví dụ minh họa tại 6.1.9.1 trong bản chép BabelStone và mục 1.9.1 trên trang trường. Câu ngắn thông dụng có thể được viết trùng độc lập; phát hiện trùng không chứng minh sao chép hoặc vi phạm bản quyền. Tuy vậy, không gọi câu này độc nhất/nguyên gốc theo nghĩa chưa xuất hiện ở nguồn khác. Đề nghị giữ hồ sơ ghim để đối chiếu và dùng phương án khác khi có quyết định sửa, sau phản biện. Chưa thực hiện rà trùng toàn bộ kho nguồn hoặc tìm kiếm toàn văn cả 10 câu.

Đề xuất phía tác giả: giữ mục tiêu 结构助词 的1, thay danh từ 书 bằng 电脑 đã có sẵn trong lexicalEvidence (35). Chưa tạo phiên bản draft mới.

| Trường | Đề xuất |
|---|---|
| instructionVi | Nói đây là máy tính của mình, dùng trợ từ nối người sở hữu với danh từ. |
| cloze | 这是我_电脑。 |
| sentence | 这是我的电脑。 |
| pinyin | Zhè shì wǒ de diànnǎo. |
| meaningVi | Đây là máy tính của tôi. |
| explanationVi | 的 nối 我 với 电脑 thành cụm sở hữu; 吗 là trợ từ hỏi, 了 không diễn đạt quan hệ sở hữu ở vị trí này. |
| stemIds | [279,188,221,null,35] |
| optionIds, options, candidateAnswer | Giữ [115,108,30], thứ tự ba phương án và khóa cũ. |

Kiểm JavaScript proposal trong bộ nhớ: stemIds tái tạo cloze chính xác, khóa tái tạo sentence, tất cả optionIds khớp đầu mục, năm đơn vị Pinyin, không trùng câu với chín ứng viên khác của lô, 0 ID từ vựng tham chiếu mới. Không lưu proposal vào JSON ghim. Python 3.13.5 `-I -B -S` đọc đúng CC-CEDICT 9884470 bytes, SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c` trước/sau: 7/7 cặp locator/cách đọc chọn khớp (这 107959 zhe4; 是 53521 shi4; 我 43991 wo3; 的 77293 de5; 电脑 117437 dian4 nao3; 吗 23039 ma5; 了 4607 le5). Không sao chép nghĩa hoặc ví dụ từ điển. Các locator HSK của 电脑 (35, trang 80) và các từ khác giữ từ draft đã ghim; không tuyên bố kiểm lại trang nguồn chính thức. Phương án sửa vẫn cần kiểm tra nghĩa, nhiễu, độ tự nhiên, nguồn/rights và phản biện riêng; không bảo đảm câu mới chưa từng xuất hiện ở nơi khác.

Bảo toàn draft, Q/S neutral packets và receipt tooling, không sửa khóa/gói đang chờ phản hồi; không gửi ghi chú này cho phiên phản biện. Nếu sau này duyệt một phiên bản sửa, tạo revision mới, tái lập gói và evidence tương ứng, không tự repin receipt cũ. Chưa có phản hồi AI độc lập hoặc audio thực; không nhập/chấm/phê duyệt.
