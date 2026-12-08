# HSK1 — Phân bổ phạm vi và trình tự giáo trình V1

2026-12-08 · AUTHOR-SIDE EDITORIAL PLAN / NOT IMPORTED / NOT APPROVED / NO SCORE.

## Căn cứ và phạm vi

- Đọc trực tiếp Project PDF 新版HSK考试大纲1219.pdf (406 trang, 4.943.759 byte, SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`), HSK3.0考试能力描述.pdf (1 trang, 73.253 byte, SHA-256 `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`) và CC-CEDICT (SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`). Cả ba khớp pin; bìa đề cương 2025-11 发布 / 2026-07 实施. Không xác minh bytes/thẩm quyền ưu tiên bản public.
- PyMuPDF: PDF5–8 (in 2–5) 15 nhóm/59 gạch; PDF59–60 (in 56–57) 5/15/30 cấp chủ đề; PDF80–87 (in 77–84) 300 mục từ HSK1, dừng trước 301; PDF356–357 (in 353–354) 246 nhận đọc; PDF377 (in 374) 100 viết **chung HSK1–2**; PDF386–388 (in 383–385) ngữ pháp. Render và xem overview 16 trang (8 vocab + 8 topic/Hanzi/grammar), không audit từng ô hình. Không commit PDF, ảnh hoặc bảng từ nguồn.
- Vocab theo tọa độ tâm hàng/cột, 40 anchor/trang, 7×40+20, 300 số liên tục và 300 headword duy nhất sau bỏ số nghĩa cuối. 15 mục cấp phụ, 6 chỉ số nghĩa, 6 POS trống theo extraction (14/24/120/147/230/300). Public visual snapshot có 227 thay 230; giữ [xung đột revision](HSK_SOURCE_REVISION_CONFLICT.md), [crosswalk](HSK1_VOCAB_CROSSWALK.md) và [coordinate](HSK_PROJECT_VOCAB_COORDINATE.md) nguyên. Không đọc lại private hsk3_all.json; không tuyên bố giải quyết 35 ngoại lệ.
- CC-CEDICT local có 300/300 simplified headword tương ứng, chỉ **existence**, chưa kiểm đủ Pinyin/POS/nghĩa/collocation. 喂 có wei2/wei4, Project 218 wèi; 学生 Project 248 xuéshēng, CC-CEDICT xue2 sheng5. Tách cách đọc từ điển và âm ngữ cảnh. Chưa tra Trung–Trung mới ở milestone phân bổ; bắt buộc khi soạn nghĩa/chức năng.
- 248 chữ thành tố trong 300 từ; 246 nhận đọc đều xuất hiện. 店/饺 không có số nhận đọc riêng, vẫn gặp qua từ chứa chúng. 100 chữ viết chung: 95 trùng nhận đọc HSK1, 5 (比/地/过/为/长; writing IDs 6/12/25/75/94) thuộc nhận đọc HSK2 PDF358. Không suy 95 chữ bắt buộc viết HSK1. Không tự sửa đề cương hoặc đổi ID.
- [JSON](HSK1_CURRICULUM_SEQUENCE.json) dùng số locator Project, không raw vocabulary/dictionary, không learner IDs mới, điểm hoặc bài tập. Thứ tự do AI đề xuất, chưa phản biện/duyệt.

## Bài hiện có

Đọc actual 6 Foundation/36 word records + 4 draft/24 word records; 59/59 mục độc lập khớp chữ nguồn, 1 tổ hợp 十一 (f04-shiyi, 十 184 + 一 254) không cấp official number mới. 59 là first-introduction anchors, không phải đã học hay duyệt. Các khác biệt Pinyin NFC (giữ nguyên pin):

- f01-bukeqi (Project 14): catalog bù kèqi / Project bú kèqi.
- f01-meiguanxi (Project 120): catalog méiguānxi / Project méi guānxi.
- f06-nver (Project 153): catalog nǚ'ér / Project nǚ’ér.

D04 明天 ghi locator 129 trong draft, Project là 130; no.129 明年. Giữ draft nguyên, plan dùng đúng Project; sửa locator với provenance ở lô review, không tự đổi reference/learner ID. Học cụm chào hỏi trước khi phân tích thành tố; một first anchor không xác nhận đủ nghĩa từ đa chức năng.

## 41 buổi có từ mới

| Chặng | Buổi | Mục độc lập | Trọng tâm |
|---|---|---:|---|
| Foundation | F01–F06 | 35 + 1 tổ hợp | Chào, tên, số, gia đình |
| Chuyển tiếp | D01–D04 | 24 | Danh tính, trường, sở hữu, lịch |
| Nền mở rộng | P01–P09 | 75 | Đại từ, mô tả, vật, số, nơi |
| Thời gian, học và tương tác | P10–P19 | 78 | Lịch, thói quen, môn học, hỏi, cảm xúc, điện thoại, thể |
| Đời sống | P20–P27 | 62 | Ăn uống, mua hàng, quần áo, đi lại |
| Vận dụng | P28–P31 | 26 | Thời tiết, bệnh, giải trí, công việc |

31 P mới/241 mục, 5–9 mục mỗi buổi; F/D giữ thứ tự và ID. 41 chỉ là số buổi **giới thiệu từ**, không tổng thời lượng đảm bảo năng lực. Thêm buổi ôn không từ mới sau P04/P09/P13/P19/P24/P27/P31 hoặc khi tải cao, ôn đến hạn trước từ mới, chia nhỏ một buổi nếu cần. F01 tiếp xúc 13 chữ qua cụm, không ép luyện độc lập cả 13; P09 không chữ mới nhưng luyện ghép và vị trí. 246/246 nhận đọc đặt lần tiếp xúc đầu, 95/100 chữ viết chung tiếp xúc sớm, 5 để HSK2; không thay glyph assets hiện có.

74 ID R1 trong [reverse map](HSK1_GRAMMAR_REVERSE.md) (lịch sử 30 direct/35 partial/9 gap) đặt đúng một checkpoint; không phải 74 điểm official riêng. [Scope 66](HSK1_GRAMMAR_SCOPE.md) và [sense-index audit](HSK1_GRAMMAR_SENSE_INDEX_AUDIT.md) giữ nguyên, 0 định nghĩa chỉ số xác minh. Checkpoint có thể ôn rải trước/sau, không dạy tất cả cùng buổi: P04 的/和; P10 giờ/thứ tự; P17 modal/phủ định; P19 了/tiếp diễn (chia lượt); P24 lượng từ/tiền. 杯 là thành tố grammar không phải mục từ độc lập mới. Tách sense/chức năng, không gán 吧/呢/的/再/还 theo thứ tự nghĩa từ điển. Rà token và prerequisite từng chức năng trước khi soạn bài.

## Tích hợp 59 mục và tái dùng CT

JSON lưu initialAfter và integratedAfter cho 15 nhóm/59 mục, giữ 11 A của [residual audit](HSK1_COMMUNICATIVE_RESIDUAL_AUDIT.md); chỉ mốc đề xuất, không là đủ năng lực. Kiểm 235 hàng lexical declared trong 13 JSON bridge: serial/chữ khớp transcription Project; không đếm từ trùng thành từ mới, chưa rà token, R4, derivedForms, grammar, ngữ nghĩa/audio. CT03B/04 dùng bảng từ chung nên mốc bảo thủ.

| CT | Mốc lexical sớm nhất | Tích hợp dự kiến |
|---|---|---|
| CT03B/CT04 | P23 | P23 |
| CT05 | P29 | P29 |
| CT06 | P21 | P22 |
| CT07 | P30 | P30 |
| CT08 | P18 | P18 |
| CT09 | P28 | P28 |
| CT10 | P24 | P25 |
| CT11 | P29 | P29 |
| CT12 | P30 | P30 |
| CT13 | P30 | P30 |
| CT14 | P31 | P31 |
| CT15 | P22 | P22 |
| CT16 | P30 | P30 |

CT01–03 concept, GP/guided grammar, 40+7 pilot chưa xếp từng token. Không tự tạo CT17. Khi xử lý A, ưu tiên tái dùng, kiểm tiền đề, tạo lượt chuyển giao ít hỗ trợ, ghi nhận phản biện thực; không gửi evidence tác giả cùng gói blind.

## Mẫu bài và chứng cứ kỹ năng (chưa soạn)

- Ôn đến hạn/nhớ chủ động; 5–10 từ, chữ giản thể, Pinyin từ điển vs âm ngữ cảnh, âm Hán Việt khi hữu ích, từ loại/chức năng, nghĩa Việt đối chiếu CC-CEDICT + Trung–Trung, locator, ví dụ mới tự soạn và lỗi thường gặp. Tách tổ hợp, grammar-only, tên riêng, từ hỗ trợ và vượt cấp.
- Phát âm từ Foundation: thanh mẫu/vận mẫu, bật hơi, thanh điệu, thanh nhẹ, thanh 3 liên tiếp, 一/不, nhịp/儿化 khi phù hợp. Dạy theo nguồn tiêu chuẩn và voice hợp lệ; Pinyin không phải audio, không tự chấm phát âm.
- Ngữ pháp một chức năng đích/lượt, mẫu thuận/nghịch, nhận biết đến tạo câu, ôn theo checkpoint; không buộc một đáp án khi nói/viết mở.
- Nghe đầu vào chưa thấy chữ, TTS local/voice có quyền, ghi thiết bị/tốc độ/lần nghe và nghe/suy ra. Không audio = kịch bản. Nói luyện mẫu rồi đổi dữ kiện/vai, giảm nhãn, ghi hỗ trợ. Đọc từ đến văn bản mới, thẻ/biển/tin/lịch/thực đơn. Viết tách nhận đọc, chép, nhớ lại, gõ IME, viết tay; không suy có phần thi viết HSK1 từ nhóm viết chung.
- Kiểm riêng skill, ôn xen kẽ, nhiệm vụ tích hợp; 20 nghe/20 đọc +7 demo vẫn draft cách ly, không điểm/timing khi sample/rights chưa xác minh.

## Kiểm thử và bước tiếp

Exact parent `cbd1510901f60989a143852db41c1e41891a7d5b5d1117c93da7f469b92b3517`: [#874](https://github.com/phavathag/phanvanthang/actions/runs/47980396133) push / [#875](https://github.com/phavathag/phanvanthang/actions/runs/47980402008) PR exact SHA, 4/4 jobs completed/success (test 147188023015/147188042698, browser 147188022533/147188042180; 286 test và 67 browser steps mỗi job, không non-success), chain/CT16/retired guard/PWA normal/update/seal readback. Không tải artifact/log, không chạy browser local; CI mới pending.

Actual local Python: PDF/dict rehash, 300 coordinate rows, 246/100 character IDs, 300 headword existence, 248 chữ/set difference, partition 300 vocab/246 recognition/95 shared +5 deferred. Actual V8: exact repo F/D 60 records/59 standalone, 13 CT JSON/235 lexical rows checked separately, 74 R1, 59 mục/15 nhóm, 11 A, round-trip JSON và 9/9 mutation rejects (vocab trùng, tải, thiếu Hanzi, viết sai, grammar trùng, thiếu objective, priority, CT quá sớm, order). Không thêm checker/CI workflow; không kiểm ngữ nghĩa toàn bộ.

Next: P01–P02 lô nhỏ author-side, kiểm nguồn/rights, tiền đề và chức năng đại từ/tuổi/danh tính; thu review thực hiện có trước khi thêm packet; sau đó nguồn nghĩa/Pinyin/grammar/Hanzi/transfer theo từng bài. Giữ 59P/0S/0G partial design, 0 accepted listening, mọi independent/audio/device/IME/rights/timing/owner gate. MASTER BLUEPRINT V1.0 FINAL, Dev.20.97, candidate Dev.20.19, schema/IDs/FSRS/runtime/learner data/main/production không đổi. Không import/approve/score/migrate/merge/deploy; 0đ.
