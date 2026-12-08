# HSK1 — Bổ sung bản đồ mục tiêu sau CT12

2026-12-08 · EDITORIAL AUDIT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Phạm vi

Đối chiếu trực tiếp text đề cương 新版HSK考试大纲1219.pdf trang vật lý 6–7 (in 3–4): nhóm V gạch 3–4 và VIII gạch 4. Giữ [baseline 59 mục](HSK1_COMMUNICATIVE_COVERAGE.json) và [overlay CT08–11](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT08_11.json) nguyên byte. Bản bổ sung này ghim riêng sáu tệp, gồm [CT12](HSK1_TASK_BRIDGE_10.json), [tài liệu xử lý phản biện và bộ thực hành](HSK1_TASK_BRIDGE_10.md#8-tiếp-nhận-phản-biện-và-bộ-thực-hành-ct12), checker và exporter. Không xem lại raw/receipt riêng trong lượt này. Không kiểm lại toàn bộ corpus, nguồn byte PDF, audio hoặc quyền phân phối.

P chỉ là thiết kế thao tác trực tiếp ít nhất một phần gạch, S hỗ trợ, G chưa thấy trong tập nguồn giới hạn. Đây là audit biên tập phía tác giả, không phải đánh giá người học, độc lập hoặc nghiệm thu.

## 2. Ba thay đổi

| Mã | Mức trước → sau | Căn cứ trực tiếp từng phần | Giới hạn |
|---|---|---|---|
| T05.3 | S → P | Lượt giới thiệu nơi chốn riêng từ một trong tám thẻ, có tên, mốc/phương vị trước–sau và kích thước. | Dữ kiện cho sẵn, có thể đã tiếp xúc ở lượt hỏi; không đo nói tự phát hoặc sở thích, không đủ mọi đặc điểm nơi chốn. |
| T05.4 | G → P | Đọc riêng tám biển thông tin hai dòng, ba trường: nơi đích, mốc, phương vị; hai lựa chọn cho mỗi trường. | Mẫu giả lập cần quy ước, không xác thực biển thật; bố cục, mã và tiếp xúc trước có thể gợi đáp; không có đa dạng hình thức hoặc lộ trình. |
| T08.4 | S → P | Hỏi mở hoặc xác nhận vị trí trong bối cảnh tìm nơi; khi dự đoán sai, đáp và sửa vị trí theo thẻ kín. | Chỉ bốn cấu hình vị trí; nơi cần tìm và mốc trường học cung cấp sẵn; một dạng hỏi/lượt, không ba dữ kiện độc lập; không đường nhiều bước, audio hoặc thử người học. |

| Mốc | P | S | G | Tổng |
|---|---:|---:|---:|---:|
| Baseline | 41 | 14 | 4 | 59 |
| CT08–11 | 49 | 9 | 1 | 59 |
| CT12 overlay | 52 | 7 | 0 | 59 |

Nhóm V: 2/1/1 → 4/0/0. Nhóm VIII: 4/1/0 → 5/0/0. 56 mục còn lại không đổi mức. Tổng 19 bản ghi bổ sung qua hai overlay (16 + 3), 11 chuyển mức từ baseline (7 S→P, 4 G→P), không đếm thành số bài hoặc câu thi. Không có G chỉ trong phạm vi tập nguồn đã khảo sát, không có nghĩa đã hoàn thiện HSK1. Cả 52 P đều có thể còn thiếu phần quan trọng.

## 3. Bảy mục chỉ có hỗ trợ

| Mã | Mức | Mục tiêu | Giới hạn theo baseline |
|---|---|---|---|
| T02.3 | S | Giới thiệu thông tin sự kiện | Mẫu ngày/kế hoạch; thiếu nhiệm vụ thông báo sự kiện. |
| T02.4 | S | Đọc thông tin sự kiện nơi công cộng | Lịch đơn giản, giờ rời; thiếu thông báo công cộng. |
| T07.3 | S | Giới thiệu sở thích ăn uống và nấu ăn | Câu đáp/nói muốn uống; thiếu giới thiệu bữa ăn/nấu ăn. |
| T13.3 | S | Giới thiệu trường và hoạt động sau giờ | Câu đáp và nói học; thiếu lượt giới thiệu riêng. |
| T14.1 | S | Nghe hỏi/giới thiệu nghề, giờ, nơi làm, thích hay không | Demo nghề và bài đọc; chưa có slot nghe chính hay hai vai công việc. |
| T14.2 | S | Hỏi đáp công việc/nghề | Ghép đáp đọc giờ/nơi làm và danh tính; thiếu hỏi đáp riêng. |
| T14.3 | S | Giới thiệu nghề hoặc nội dung công việc | Thân phận giáo viên/viết hoạt động; thiếu giới thiệu công việc. |

## 4. CT13 — Đối chiếu trước khi biên soạn

Đọc lại nhóm II 问答事件信息 trang PDF vật lý 5 (in 2): hỏi/hiểu/giới thiệu thông tin sự kiện đơn giản như ngày, giờ, nơi, phương vị, người tham gia, số điện thoại và đọc thông tin sự kiện ở nơi công cộng. Ưu tiên T02.3 và T02.4; không tự coi đã hoàn tất T02.1–2.

| Căn cứ cũ | Đã có | Không thay thế nhiệm vụ mới |
|---|---|---|
| [CT03](HSK1_ENTRY_COMMUNICATIVE_TASK_MAP.md#ct03--đọc-thông-tin-ngày-học-và-hỏi-ngàythứ) | Lịch giả định hôm nay/ngày mai, hỏi ngày/thứ | Giới thiệu sự kiện và thông báo công cộng |
| [D04](HSK1_DRAFT_BATCH_02.md) | Ngày/tháng/thứ và mốc thời gian | Thông báo nhiều trường |
| [GP03](HSK1_GRAMMAR_PRODUCTION.json) | Nói kế hoạch cùng một người với 和 | Giới thiệu thông tin sự kiện từ dữ kiện |
| [S25](HSK1_READING_PILOT_03.json) | 现在九点半。 và nhận diện giờ | Đọc thông báo sự kiện |
| [S40](HSK1_READING_PILOT_01.json) | Đọc lịch học/nghỉ của em trai | Đọc thông báo nơi công cộng |
| [CT03B](HSK1_TASK_BRIDGE_02.json) | Thời khóa biểu học tiếng Trung, hỏi giờ/môn | Không nhân bản thời khóa biểu thành thông báo sự kiện |

CT03 nằm trong bản đồ concept, không có tệp TASK_BRIDGE_01.json. Đề xuất CT13: hai nhiệm vụ riêng, người giới thiệu dùng thẻ kín có loại hoạt động/ngày/giờ/nơi, người nghe ghi trường nghĩa và nguồn nghe/suy ra/chưa rõ; người đọc chọn một thông báo công cộng giả lập riêng, ghi dữ kiện trước nghĩa. Phạm vi tối thiểu có thể chỉ chọn ngày, giờ, nơi và hoạt động; không đưa số điện thoại thật, tên người thật, lịch thật hoặc ép thêm tất cả trường ví dụ của đề cương. Không tự coi nhãn ngắn là thông báo tự giải thích nếu thiếu ngữ cảnh; ghi rõ quy ước và hạn chế bố cục. Tách các roster, ghi tiếp xúc trước, không bắt buộc nguyên văn hay tuyên bố nói tự phát. Đây là đề xuất thiết kế, chưa có dữ liệu Hán/Pinyin, roster cụ thể hoặc neutral packet CT13; trước soạn phải đối chiếu từ/cách đọc/chức năng và ngữ pháp chính thức, CC-CEDICT và nguồn Trung–Trung. Không gán số mục từ từ ID lịch sử. Giữ các gate cũ.

## 5. Kiểm thử và bằng chứng

```sh
node scripts/check-hsk1-coverage-delta-ct12.mjs --self-test
node scripts/check-hsk1-coverage-delta-ct12.mjs --report
```

EDITORIAL AUDIT ONLY / NOT IMPORTED / NOT APPROVED / NO SCORE. Reopened actual Project 新版HSK考试大纲1219.pdf physical pages 5–7 (printed 2–4) text, groups II/V/VIII; no new source byte hash/visual/lexical audit. Exact baseline 2f34d676689ddfe92685170fde843ba23d6a625900010182e3919b5bafc412e6 (41P/14S/4G) and prior delta f079e2a2c5028c5560d12a63d242350eeddddb0df3f614c0d5c425b568880abd (49P/9S/1G) preserved byte-exact. Six connector file blob pins matched at parent: baseline, prior delta, CT12 source, adjudication/kit documentation, checker and exporter. CT12 bounded overlay three direct-partial transitions T05.3 S→P (separate place/location/size intro, not preferences/spontaneous production), T05.4 G→P (eight mock two-line signs, explicit convention, not real signage), T08.4 S→P (alternate open/confirmation/correction in wayfinding context, only four location configurations, given anchor/place, not multistep routing). 52P/7S/0G in combined bounded corpus, no completeness or proficiency claim, 56 other levels unchanged, no new learner/audio evidence. Remaining S T02.3/T02.4/T07.3/T13.3/T14.1/T14.2/T14.3. New delta JSON d9a9fedeeca143390fab91b65790d7075208a8a0a07b7dd213e26607324140b2, checker fe6710fd260e3e8e04ae8f2002e673c0273dcea8cb5ce341d5f60968526328f6; actual V8 core on fetched exact connector values verified 59 IDs/15 groups, 16 prior +3 new entries, 4 section references, all counts/residual, unchanged source in memory; 20 negative mutations rejected. Exact Node filesystem CLI and source-byte checks not run locally this turn; CI adds self-test. Exact parent c81bc2f6b5219c4b8247cc5ec664d07e3c2c19537c9b4d8465304e7b74b55601 [#852](https://github.com/phavathag/phanvanthang/actions/runs/47965209656)/[#853](https://github.com/phavathag/phanvanthang/actions/runs/47965216789) 4/4 whole jobs completed/success, actual selected steps CT12 exporter/ZIP/neutral packet and accessibility/learning/PWA normal/update/sealed artifact readback PASS. Prior d2217f40657ee91f493aa24c9cd183c46d70963c0afc42c229c08d19479dd116 #850/#851 completed/success at workflow level. CT13 preflight reopened official group II page5 and CT03 entry concept a8600ce20bee1a8ea7bb51fbe2561ea97864655568696915c235f855fe61ed40, D04 draft 2bfa79217c70ffc7451d8c58afbe59166671bbafd34f5e183df9555be1f1febd, GP03 c3a9efd5355a99e021e7a621e876e6f138f91a2ebe16fc841cc22e2e4d2e2194, S25 4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be, S40 65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173 and CT03B original 0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253; CT03 is entry concept in task-map MD, not nonexistent TASK_BRIDGE_01.json (404 resolved via baseline evidence path). Prior date/day, clock reading, class timetable and personal plan do not replace public-event announcement/introduction. CT13 design preflight only: separate event fact cards and reading displays, explicit date/time/place/activity context, different combinations, no actual event/date/phone data, no forced spontaneous speech or independent audio; choose bounded scope and exact official/CC-CEDICT/Chinese dictionary audit before composing; no CT13 Chinese text/packet or review yet. New exact CI pending. Next verify exact CI, author CT13 T02.3/4 draft from sources, then separate neutral review and field kit; preserve old review cycles, pending learner/audio/device/IME/native accessibility/rights/owner gates. MASTER BLUEPRINT, Dev.20.97, all prior pinned sources, learner data/schema/FSRS/deps/main/production unchanged. No import/approval/scoring/migration/merge/deploy, 0 VND added.
