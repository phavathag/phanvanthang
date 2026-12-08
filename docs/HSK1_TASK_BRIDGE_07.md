# CT09 — Hỏi đáp và đọc thông tin thời tiết

2026-12-08 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Nguồn và phạm vi

Đã đọc và xem ảnh render hai trang vật lý 5–6 (in 2–3) của **新版HSK考试大纲1219.pdf**, mục IV 问答天气. Bốn gạch nêu nghe, hỏi đáp, giới thiệu đơn giản về thời tiết một nơi và sở thích, đọc thông tin thời tiết. CT09 luyện một phần các mục này: thời tiết ở nơi người đáp đang ở, nóng/lạnh và mưa tại thời điểm đang nói, sở thích chung với trời mưa, đọc một bản tin ngắn. Chưa bao phủ tuyết, đánh giá thời tiết tốt/xấu, giới thiệu độc lập hoặc xác minh nghe/nói. Không phải dự báo thời tiết thật.

[Bản đồ 59 mục](HSK1_COMMUNICATIVE_COVERAGE.md) ghi T04.1 và T04.3 có thiết kế trực tiếp từng phần, T04.2 và T04.4 hỗ trợ. Đọc lại L3 slot 15 có 今天下雨了吗？ / 下雨了。, R32 lạnh, R38 mưa/ở nhà đọc sách, GP02 nói 今天有点儿热。/今天有点儿冷。. CT09 dùng lại vốn từ trong hoạt động hai vai và đọc báo cáo ngắn, không đếm toàn bộ là mới hoặc sửa ngược baseline.

## 2. Vốn từ và cấu trúc

[JSON](HSK1_TASK_BRIDGE_07.json) ghi đủ 16 mục từ/cách đọc, serial/trang PDF, CC-CEDICT line/reading và nghĩa tiếng Việt theo ngữ cảnh; dạy/ôn các từ còn thiếu trước khi luyện, không mặc định 16 từ mới trong một buổi.

| Từ/cụm | Pinyin mục từ | Nghĩa theo bài |
|---|---|---|
| 天气 | tiānqì | thời tiết |
| 现在 | xiànzài | bây giờ |
| 这儿 / 那儿 | zhèr / nàr | ở đây / ở đó |
| 怎么样 | zěnmeyàng | thế nào |
| 冷 / 热 | lěng / rè | lạnh / nóng |
| 下雨 | xià yǔ | trời mưa |
| 在 | zài | đang (trước động từ) |
| 没有 | méiyǒu | không (phủ định sự việc trong ngữ cảnh) |
| 喜欢 / 不喜欢 | xǐhuan / bù xǐhuan | thích / không thích |

Đối chiếu [CC-CEDICT/MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) (CC BY-SA 4.0) và từ điển Trung–Trung Bộ Giáo dục Đài Loan [下雨](https://dict.concised.moe.edu.tw/dictView.jsp?ID=26669&la=0&powerMode=0), [那里/那儿](https://dict.revised.moe.edu.tw/dictView.jsp?ID=56269&la=0&powerMode=0) (nghĩa chỉ nơi ở đó, không nhầm với 哪儿 hỏi nơi nào). Dùng cách đọc nhi hóa zhèr/nàr theo PDF và CC-CEDICT; không coi khác biệt khu vực là lỗi. Chưa kiểm tất cả 16 nghĩa bằng Trung–Trung, chưa nghiệm thu âm thanh/quyền toàn bộ.

Ngữ pháp PDF386–388: 这儿/那儿, 怎么样, 很, 不, 没（有）, câu vị ngữ tính từ, trạng ngữ thời gian/địa điểm, câu hỏi đặc chỉ và có/không, 在 + động từ biểu thị đang diễn ra. 很 trong câu vị ngữ tính từ không luôn mang nghĩa nhấn mạnh rất; dịch theo ngữ cảnh. Không dùng 不喜欢 để phủ định việc đang mưa và không gán một quy tắc tuyệt đối cho 不/没有 ở mọi ngữ cảnh. 现在没有下雨 diễn tả hiện không mưa trong tình huống này, không khẳng định trước đó hay sau đó không mưa.

## 3. Hai câu hỏi

| ID | Chữ Hán | Pinyin | Nghĩa |
|---|---|---|---|
| Q1 | 你那儿现在天气怎么样？ | Nǐ nàr xiànzài tiānqì zěnmeyàng? | Chỗ bạn bây giờ thời tiết thế nào? |
| Q2 | 你喜欢下雨吗？ | Nǐ xǐhuan xià yǔ ma? | Bạn có thích trời mưa không? |

Hai bạn ở hai nơi khác nhau trong tình huống giả định. 那儿 trong Q1 là nơi người đáp ở; 这儿 trong câu đáp và bản tin là nơi người nói/viết ở. Không phải tọa độ hay nơi ở thật của người học. Q1 hỏi mở, cần nêu cả nhiệt cảm và mưa theo quy ước bài tập chứ không phải điều kiện ngữ pháp. Q2 hỏi sở thích chung đối với trời mưa, không hỏi người đáp có thích toàn bộ thời tiết hiện tại hay không.

## 4. Bản tin và thẻ tình huống

| ID | Bản tin giả định |
|---|---|
| R1 | 我这儿现在很冷。现在在下雨。 |
| R2 | 我这儿现在很冷。现在没有下雨。 |
| R3 | 我这儿现在很热。现在在下雨。 |
| R4 | 我这儿现在很热。现在没有下雨。 |

| Thẻ | Bản tin | Sở thích riêng |
|---|---|---|
| A | R1 | 我喜欢下雨。 |
| B | R1 | 我不喜欢下雨。 |
| C | R2 | 我喜欢下雨。 |
| D | R2 | 我不喜欢下雨。 |
| E | R3 | 我喜欢下雨。 |
| F | R3 | 我不喜欢下雨。 |
| G | R4 | 我喜欢下雨。 |
| H | R4 | 我不喜欢下雨。 |

Mỗi thẻ triển khai đầy đủ hai câu thời tiết và một câu sở thích. JSON lưu tham chiếu tới cùng đối tượng thay vì sao chép câu mẫu. Ví dụ thẻ B, Q1 我这儿现在很冷。现在在下雨。; Q2 我不喜欢下雨。. Tám thẻ đủ không gian 2×2×2, không phải xác suất thực tế. Nóng/lạnh là dữ kiện định tính, không có nhiệt độ đo, không suy không mưa là nắng. Không suy thích/không thích từ thời tiết. Câu đáp ngắn tương đương có thể phù hợp trong ngữ cảnh; không chấm khớp chuỗi.

## 5. Trình tự luyện

1. Dạy/ôn từ, âm và cấu trúc; chọn kín thẻ, chỉ người đáp xem, không phát bảng tổng hợp hay mẫu cho người hỏi. Đây là thẻ câu gợi ý, không phải kiểm tra tự tạo câu không trợ giúp.
2. Q1: người đáp nêu hai dữ kiện thời tiết, chưa nêu sở thích. Q2: nêu sở thích mưa theo thẻ. Người hỏi ghi nội dung và nguồn nghe/suy ra/chưa rõ, nơi quy chiếu, thời điểm, nóng/lạnh, mưa, sở thích, trợ giúp/tiếp xúc trước. Không xem thẻ trước khi ghi; ghi nhận nếu nói sớm dữ kiện khác.
3. Người tổ chức chọn riêng một bản tin chữ Hán, ưu tiên bản khác nếu người học đã nghe bản trước; ghi nơi/thời điểm/nóng lạnh/mưa trước khi mở nghĩa. Ghi đã biết hay tiếp xúc trước. Vì bốn bản tin dùng lại câu mẫu, đây là luyện nhận diện chứ chưa kiểm định đọc hiểu độc lập ngữ liệu mới.
4. Đối chiếu sau ghi nhận, giữ bản ghi ban đầu; đổi vai/thẻ, luyện giới thiệu lại và viết/gõ một câu sở thích. Viết/gõ là hỗ trợ học, không phải tuyên bố thi HSK1 có phần viết. Không chấm điểm, không thu dữ liệu cá nhân, không coi tự luyện là quan sát hai vai. Chưa có âm thanh nghiệm thu.

## 6. Phản biện và kiểm thử

Chỉ gửi riêng HSK1_CT09_neutral_review.json sang phiên AI khác; không gửi kèm bản này, source hoặc kết luận tác giả. Yêu cầu 2 diễn giải/nhận xét câu hỏi, 4 diễn giải/nhận xét bản tin, 24 diễn giải dòng thẻ, 16 hồi đáp/căn cứ, 1 nhận xét thiết kế, khai báo tiếp xúc trước. Packet không có Pinyin/nghĩa Việt hoặc mapping đáp án, nhưng câu trên thẻ và bản tin trùng câu mẫu vì là ngữ liệu cần nhận xét; đây là phản biện ngữ nghĩa/ngữ dụng chứ không phải thử nghiệm tạo đáp án mù. Chưa nhận phản hồi, chưa xuất phiếu tách vai.

```sh
node scripts/check-hsk1-task-bridge-07.mjs --self-test
node scripts/check-hsk1-task-bridge-07.mjs --report
node scripts/check-hsk1-task-bridge-07.mjs --packet
```

CT09 DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Actual Project 新版HSK考试大纲1219.pdf SHA-256 d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad verified, extracted and inspected rendered physical pages 5–6 (printed 2–3), four group IV 问答天气 bullets. Actual local Python checked 16/16 exact HSK1 serial/headword/Pinyin rows on PDF80–87 and 16/16 CC-CEDICT simplified headword/numbered reading/line locators (dictionary SHA-256 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c). Grammar PDF386–388: 这儿/那儿, 怎么样, 很, 不/没(有), adjectival predicate, time/place adjunct, questions, 在 progressive; MOE 下雨 and 那里 (explicit 那儿 variant) sense cross-check, not all 16 Chinese-Chinese reviewed. 很 not invariably strong intensifier; negative preference 不喜欢 vs absence of current rain 没有下雨; contextual Pinyin token readings only. Remote fictional two speakers; 那儿 refers to addressee location, 这儿 speaker/writer location. Current snapshot 现在, not forecast, named geography, real weather, or full-day claim. Q1 retrieves temperature + current rain, Q2 retrieves general rain preference, not preference for entire weather. Four two-sentence weather reports R1–R4 and two preference lines P1/P2 combine to eight private cards full 2×2×2, 16 model cases via exact references, 24 card line projections, 12 source line objects (8 distinct Hanzi strings), 48 source token occurrences. Each pair of other field values leaves both values of remaining field possible in this chosen roster. No inference of sun from no rain or preference from weather; not actual meteorological measurement. Q1 requires both weather facts by task rule, open question does not linguistically require both. Listener records heard/inferred/unclear for place/time/temperature/rain/preference before reveal, and assistance/exposure. Separately choose one report to read and record before gloss; same lines as Q1, so prior exposure/repetition cannot prove independent reading of new material. Card statements also supply example wording; neutral review can assess semantic fit but not blind autonomous answer production. 8 exact related pins reviewed incl historical coverage, GP02, listening slot15, reading slot32/38, guided grammar and CT07; prior rain and hot/cold material reused deliberately as knowledge, no full originality/rights claim. Targets T04.1–4 in part; no new baseline classification or full group IV completion; no snow, overall good/bad weather judgment, standalone introduction or accepted audio. V8 actual core on draft: 12/12 source lines, 24 projections, 16 cases, 8/8 triples, 21 invalid controls rejected, deterministic and neutral metadata isolation PASS. Draft blob 56d3cd7012653ac13fe523f9f2bf2bdc65ca149374552477f56e7148f158f25e, checker blob b520747b486d62b8bb7311002a9bf215c737c1885b7334b7fbbdfe7e90830cb2. Neutral packet HSK1_CT09_neutral_review.json 5771 bytes SHA-256 8289c72b421119916d213ca3328163654a9f290639e9b243fddd463e7f14bdb3, independently reconstructed locally in Python, Git blob 35226cb4ff3b5eb723ab007231b54fde6d541794c66ccc435c7edf2e59f6f02a matched, JSON readback PASS; delivered separately, not committed. Packet includes two questions, four reports and 24 card lines, no Pinyin/gloss/structured model mapping, but wording overlaps models by design. No actual CT09 review, full local Node CLI/checkout/browser, audio, learner, device/IME/native accessibility/rights evidence. Preserve Dev.20.97, MASTER BLUEPRINT, historical 41P/14S/4G coverage snapshot, prior source and receipt/kit pins, schema/FSRS/deps/learner data/main/production. No approval/import/score/migrate/merge/deploy, no added paid service.

Exact parent 0cefdf985c2c591d26b151d8484ae3b84089b990d0ce1dc07318dfad1485676e [#834](https://github.com/phavathag/phanvanthang/actions/runs/47952811548)/[#835](https://github.com/phavathag/phanvanthang/actions/runs/47952818618) 4/4 whole jobs completed/success: test 147095038429/147095062726 including CT08 checker, exporter and exact ZIP/packet byte steps; browser 147095037728/147095062298 incl accessibility, learning, PWA update and sealed build artifact readback. New exact CI pending.

Next: verify exact new CI; receive actual separate CT09 textual review if available, with exposure declaration. Assess equivalent natural responses, degree/deixis/aspect and reading-after-hearing limitations, no exact-match scoring. CT10 IX product labels/making purchases next, reopen source and existing pilot/guided grammar before new writing. Actual learner/audio/device/rights and owner gates remain unresolved.


## 7. Tiếp nhận phản biện và bộ thực hành CT09

2026-12-08 · REVIEW RECEIVED / NOT IMPORTED / NOT APPROVED / NO SCORE.

Actual user-supplied CT09 report, private UTF-8 file 16667 bytes/367 lines SHA-256 6979a52f41167afcda3324451b93224c604b90fa51010f4c5e6329926b39b744. Reviewer declares only the supplied JSON used in that conversation, no author materials, repo, external samples or earlier reviews; history outside that conversation not verified. Independence/session origin not authenticated. Actual neutral packet 5771 bytes SHA-256 8289c72b421119916d213ca3328163654a9f290639e9b243fddd463e7f14bdb3 verified. Local Python reconstructed complete source JSON 13325 bytes from exact source and packet; Git SHA-256 56d3cd7012653ac13fe523f9f2bf2bdc65ca149374552477f56e7148f158f25e matched, 2 questions/4 reports/24 card lines projected exactly. Parsed report table and answer/basis lines: 2/2 question reviews, 4/4 report interpretations/reviews, 24/24 row interpretations, 16/16 exact reply strings and basis facts compatible. Author-side manual/structural semantic assessment, not exact-match learner scoring. Eight structure comments and factorial/design review retained; private receipt HSK1_CT09_receipt_received.json 21993 bytes SHA-256 7825534902a9a693760d68d1c42c93612034c40bf33ce034ac85c91d9e5ae0ee, JSON readback PASS. Report and receipt private outside repo; user storage unverified. Cards and reports contain model wording; exact matches do not prove autonomous answer generation or blind review.

| Nhận xét thực nhận | Xử lý |
|---|---|
| Hai câu hỏi, bốn bản tin và 16 hồi đáp nhất quán | Giữ nguyên câu Hán tự/Pinyin và dữ kiện; chấp nhận cách nói tương đương theo ngữ cảnh, không chấm khớp văn bản. |
| 很 không luôn nhấn mạnh "rất"; 现在在下雨 có hai 在 liền nhau | Ghi chú sau lượt thử: 现在 (bây giờ) + 在 (đang) + 下雨 (mưa); không coi 很冷/很热 là mức nhiệt đo. |
| 没有下雨 khác 不喜欢下雨 | Tách mưa hiện tại khỏi sở thích chung; không suy nắng, thời tiết cả ngày, hoặc ghét. |
| Quy chiếu nhất quán khi đổi vai | Thống nhất hai nơi giả định A/B trước hỏi, không phải mã thẻ; khi đổi vai đổi quy chiếu, không dùng vị trí thật. |
| 8/8 tổ hợp cân bằng về thiết kế | Chọn kín, tránh trình tự dự đoán được; ghi lượt dự kiến/đã thử/dừng, không tuyên bố thực tế cân bằng hay bắt buộc đủ lượt. |
| Đọc sau nghe có thể nhớ mẫu, thẻ có sẵn lời nói, sở thích theo vai | Tách ghi nhận đọc và nghe trước đối chiếu, ghi thứ tự và tiếp xúc cùng bản/câu tương tự, chọn bản khác nếu có thể. Đọc trước ở lượt riêng cũng ghi tiếp xúc hai lượt. Không xác nhận đọc ngữ liệu mới, nói tự phát, sở thích thật hoặc giới thiệu độc lập. |

### Bộ thực hành ngoại tuyến

Chỉ người tổ chức giữ ZIP; phát đúng phiếu vai, thẻ và bản tin theo giai đoạn. Người hỏi ghi nơi, thời điểm, nóng/lạnh, mưa và sở thích, từng nguồn nghe được/suy ra/chưa rõ. Người đọc ghi riêng bốn trường thời tiết, thứ tự, trợ giúp và tiếp xúc trước. Giữ ghi nhận trước khi đối chiếu; ghi khác biệt riêng. Mẫu và ghi chú giải thích mở sau ghi nhận hoặc khi cần, ghi trợ giúp. Các phiếu chưa có quan sát thật; protocol bổ sung do bên soạn chọn từ phản biện, chưa có thử nghiệm người học. Không cần lặp phản biện nguyên văn chưa thay đổi.

Tái tạo từ checkout tin cậy:

```sh
python3 -I -B -S scripts/export-hsk1-ct09-field-kit.py --self-test
python3 -I -B -S scripts/export-hsk1-ct09-field-kit.py --zip > /tmp/PVT-HSK1-CT09-practice-field-kit.zip
```

Preserve source/checker/packet and all existing Chinese lines/Pinyin, 4 reports, 8 cards, 16 models. Contextual equivalence accepted; 很 may or may not emphasize very, no numerical temperature. 现在 + 在 + 下雨 explanatory note distinguishes lexical time word from progressive; 没有下雨 current absence vs 不喜欢下雨 preference, not necessarily hatred; no inference of sunshine. Establish two fictional locations A/B before exchange, not actual user location and not card IDs, switch deictic referents on role change. Q1 both weather fields by task rule; Q2 only assigned rain preference, not personal/full-weather preference. Full factorial roster balanced, not evidence of actual random distribution or learner ability. Separate pre-reveal heard/inferred/unclear fields for place/time/heat/rain/preference; reading record for place/time/heat/rain, order and prior exposure to same report/similar wording. Choose distinct report if possible when reading after hearing; optional reading-first in separate round with exposure recorded for both. Neither is independent novel text; no standalone introduction or unsupported speech claim. Organizer-only tracking, no forced completion. Read-only Python exporter scripts/export-hsk1-ct09-field-kit.py exact Git blob 32761abb23fd17df3d21d77ae28e7e96f8447d946822e742ca2a09c3998dca2e matches actual local bytes. Isolated Python CLI self-test and --zip: 35/35 role/report/card/model/hint projections incl respondent isolation, 11 invalid mutations rejected, 41 ZIP entries CRC/readback, 40 manifest hashes, deterministic repeated ZIP. PVT-HSK1-CT09-practice-field-kit.zip 29131 bytes SHA-256 87da0c2fe7e941abe7e6cf07ae62905e606bba5f2077959016e40d7ec94e7c94 delivered in chat: 2 role sheets,4 reports,8 cards,13 hints,8 models, guide, grammar note,3 blank records,manifest. CI adds exporter self-test and exact ZIP byte hash. New protocol not separately reviewed or tried with learners; no audio/pronunciation/device/IME/native accessibility/rights acceptance. No new mandatory Chinese line, no new full vocabulary/PDF audit or standalone introduction. CT09 unchanged-text review cycle closed; draft not approved/imported. Preserve historical 59-objective baseline 41P/14S/4G, prior source/kit pins, Dev.20.97, MASTER BLUEPRINT, learner schema/data/FSRS/deps/main/production. No import/approval/score/migrate/merge/deploy, no paid service.

Exact prior 0cefdf985c2c591d26b151d8484ae3b84089b990d0ce1dc07318dfad1485676e #834/#835 4/4 jobs completed/success as verified previously. Exact parent 1b1c66a9256a758dc840e8d694a41e336fda4c1bc646f67115f208f942e6c98b [#836](https://github.com/phavathag/phanvanthang/actions/runs/47955151511)/[#837](https://github.com/phavathag/phanvanthang/actions/runs/47955162864): tests 147103111660/147103148682 completed/success including CT09 checker and packet byte check; browser jobs 147103111285/147103148181 in progress at observation, accessibility/learning completed/success, PWA update and sealed readback pending. 2/4 whole jobs PASS. New exact CI pending.

Next: verify exact new CI; proceed CT10 group IX product labels and purchase interaction, reopen official task bullet and related slots/grammar before adding text. Keep private receipts outside repo; no redundant unchanged CT09 review. Actual learner/audio/device/rights and owner gates remain unresolved. Consider bounded coverage delta after subsequent bridges, preserve original audit pins.
