# HSK1 — I5 đợt 3: Rà soát ngữ nghĩa P11–P14 và ứng viên cải tiến

2026-12-09 · PARTIAL AUTHOR AUDIT / NOT APPLIED / NOT IMPORTED / NOT APPROVED / NO SCORE. [JSON registry](HSK1_SEMANTIC_AUDIT_I5_P11_P14.json) · [P09–P10](HSK1_SEMANTIC_AUDIT_I5_P09_P10.md) · [P01–P08](HSK1_SEMANTIC_AUDIT_I5_P01_P08.md).

## Scope and method

Exact parent `dec8d63bab276539ff7a7e35c730215129bc1240566386d68eb472cd3bb8b5b1`. P11/P12 blob `a56ec36121b1d7c8a0ef509dc7dd9990d39dfed50cabcbeb5c89c386dace6d6c`; P13/P14 blob `5dc278f7f6ce3df8cd82701a2712e5c893b229d410ccec0a944ffde7f03dd01f`; both match I1 inventory and pinned sequence, source hash fields unchanged. Reuse I2 exact lexical locator reconciliation rather than rerun already verified source work. In this turn: actual selected source vocabulary text PDF81/84–87 (not all rows visual), PDF386–388 rendered/viewed, eight CC-CEDICT lines reopened (6903, 102659, 53334, 53332, 68106, 18127, 52865, 53727). Fresh selected public source checks below; not a full new source/hash audit. No source text dump.

| Batch | Words | Lines | Keys | Transfer | Reading checks | Grammar | Negative trials |
|---|---:|---:|---:|---:|---:|---:|---:|
| P11–P12 | 16 | 45 | 16 | 10 | 15 | 5 | 18/18 |
| P13–P14 | 17 | 45 | 17 | 12 | 17 | 7 | 18/18 |
| Total this tranche | 33 | 90 | 33 | 22 | 32 | 12 | 36/36 |
| I5 cumulative P01–P14 | 115 | 246 | 115 | 68 | 80 | 33 | 108/108 |

Cumulative counts are rechecked existing target words, not newly authored vocabulary, accepted learner evidence or approval. 29 calendar/year/period cases, 2 early/late cases, 2 clarification cards, 2 grammar contrasts in P11/P12; 9 routine-clock cases and 4 context contrasts in P13/P14. Explicitly 5 nulls in P11/P12 and 5 in P13/P14 (10 total); Sunday zero remains actual stated fact. All 90 Hanzi/Pinyin/meaning/context lines read in this author turn. Bounded parser/checks derive date/time/weekday, time labels and reading/role evidence from text and scene, not general semantic or pronunciation proof.

Parent #956/#957 were in progress at initial observation; [push](https://github.com/phavathag/phanvanthang/actions/runs/48172854162) / [PR](https://github.com/phavathag/phanvanthang/actions/runs/48172868362). User asked not to repeat completed tests or block independent content work waiting for CI. This docs-only audit can proceed; exact CI verification remains required before actual integration/release, no historical failure erased. New CI pending.

## Sources and language judgments

- Selected Chinese-Chinese entries (actually retrieved as page or search result): [星期日](https://dict.revised.moe.edu.tw/dictView.jsp?ID=107923&ver=4), [星期天](https://dict.revised.moe.edu.tw/dictView.jsp?ID=110420&la=0&powerMode=0), [去年](https://dict.revised.moe.edu.tw/dictView.jsp?ID=103226&q=1&word=45), [早上](https://zdic.net/hans/%E6%97%A9%E4%B8%8A), [起床](https://dict.concised.moe.edu.tw/dictView.jsp?ID=24597&la=0&powerMode=0), [休息](https://zdic.net/hans/%E4%BC%91%E6%81%AF), [休息](https://dict.concised.moe.edu.tw/dictView.jsp?ID=27163), [上学](https://www.zdic.net/hans/%E4%B8%8A%E5%AD%A6), [上课](https://www.zdic.net/hans/%E4%B8%8A%E8%AF%BE), [读书](https://www.zdic.net/hans/%E8%AF%BB%E4%B9%A6), [中文](https://zdic.net/hans/%E4%B8%AD%E6%96%87), [汉字](https://zdic.net/hans/%E6%B1%89%E5%AD%97). 休息 direct www open failed, search result and MOE retrieved; 起床 direct www open failed, MOE retrieved. Retain HSK/PDF qī, qùnián, wǎnshang, zǎoshang, xiūxi and name spellings; note other readings without grading as wrong. No blanket tone or dialect claim.
- Orthography: [GB/T 16159-2012](https://pinyin.info/rules/GBT16159-2012.html), [Xinhua spelling reference](https://pinyin.info/readings/xinhua_pinxie_cidian/b03_numbers_classifiers.html), [Chingram](https://chingram.upol.cz/da/grammar/datoer-og-tidspunkter), [split teaching example](https://pinyin.life/dictionary/days-of-the-week-in-chinese). Specific joined weekday candidates, not an automatic case/spacing rule for all dates or questions. HSK PDF81/87 capitalizes Hànzì/Zhōngwén; source layer preserved. 
- PDF387 marks adverb/adjective and temporal/local adverbials, nominal/pronoun/numeral/quantity predicate; no claim every function is closed. Existing source pins, coverage and rights evidence retained.

### P11/P12

| Target | Judgment |
|---|---|
| 年 (149) | Year as unit or calendar anchor. |
| 天 (207) | Day count; sky sense not extended. |
| 今年 (93) | Reference year. |
| 明年 (129) | Next calendar year, not 365 days. |
| 去年 (168) | Prior calendar year; retain source tone. |
| 日 (172) | Calendar day; POS secondary HSK4. |
| 星期日 (244) | Sunday; MOE qí, source qī. |
| 星期天 (245) | Sunday synonym, not guaranteed holiday. |
| 白天 (5) | Daylight, not morning only. |
| 上午 (178) | Before noon, overlaps 早上. |
| 下午 (229) | Afternoon, example 15:00. |
| 晚上 (217) | Evening/night source neutral tone. |
| 中午 (291) | Around midday, not exactly noon always. |
| 早 (273) | Early relative to expectation. |
| 晚 (215) | Late relative to expectation. |
| 早上 (275) | Morning, source neutral tone; full-tone variant. |

| Line IDs | Review |
|---|---|
| E01, E02 | Years/days as duration, not a calendar label. |
| E03, E04, E05, D05, D06, D25, R01 | Fictional reference year, age and role; no present identity from last year. |
| E06, E07, E08, D01, D02, D03, D04, D07, D08, D09, D10, D17, D18, D19, D20, D21, D22, D23, D28 | Calendar dates, weekdays and boundaries; 2028 leap year; no inferred year; D19 question clarification; name spellings candidates. |
| E09, E10, E11, E12, E13, E16, D11, D12, D13, D14, D15, D16, D24, D26, D27 | Period and clock, location/time 在, time available vs duration, clarification; no fixed period edges. |
| E14, E15 | Same clock, different reference expectation. |

Actual V8 results: keys 16/16; date 4/4; relative 11/11; year 6/6; period 8/8; earlyLate 2/2; clarify 2/2; transfer 10/10; grammarAnchor 5/5; grammarContrast 2/2; readingCards 5/5; reading 15/15; zero bounded baseline failures. Strict Gregorian dates and actual weekday arithmetic (Sunday=0) tested, including leap day and year/month boundary. All 18 selected mutation trials rejected; registry records rejection IDs. RC13 wording is a pragmatic overreach even though metadata/weekday projection passes; proposal below.

### P13/P14

| Target | Judgment |
|---|---|
| 起床 (161) | Leave bed; not just awaken. |
| 睡 (194) | Sleep/go to bed in schedule. |
| 睡觉 (195) | Sleep/go to bed; jiào. |
| 休息 (246) | Rest not necessarily sleep; xiūxi source, xī/xí variants. |
| 上课 (177) | Class attendance/teaching; start in given scene. |
| 下课 (228) | End class/session, not entire school day. |
| 上学 (179) | Attend/go to school; not class start. |
| 课 (103) | Lesson/course, no invented subject. |
| 读 (42) | Read; contextual object. |
| 读书 (43) | Reading books or study; both senses. |
| 学 (247) | Learn, not proficiency. |
| 汉字 (70) | Characters; Hànzì per PDF. |
| 字 (296) | Character, not necessarily a word. |
| 写 (240) | Write; no stroke proficiency. |
| 中文 (290) | Chinese language/writing; Zhōngwén per PDF. |
| 大学 (27) | University, not ancient title. |
| 大学生 (28) | University student, no named institution. |

| Line IDs | Review |
|---|---|
| E01, E02, E03, E04, E05, E06, E07, E08, D01, D02, D03, D04, D05, D06, D07, D08, D09, D10, D21, D22 | Daily routine and school/class boundary; no implied sleep duration or course; D03 translation candidate. |
| E09, E10, E11, E12, E13, E14, E15, D11, D12, D13, D20 | Read/write/study; character vs language; two senses 读书; object pointer separately observed. |
| E16, E17, D14, D15, D16, D17, D18, D19, D23 | Education/status, location and noun/pronoun object; negative identity not other identity. |
| R01, R02, R03, R04, R05 | Table headers/rows, no class-end inference; joined weekday candidate. |

Actual V8 results: keys 17/17; schedule 9/9; transferSpeechFact 12/12; readRefMetadataOnly 2/2; grammarAnchor 7/7; contrastAnchor 4/4; readingCards 5/5; reading 17/17; zero bounded baseline failures. All 18 selected mutations rejected, including table row swap, invented sleep duration/subject/speaking level/school name, wrong polarity. The two readRefMetadataOnly checks are not physical selection evidence. Actual renderer, gestures, audio and learner responses NOT RUN.

## Concrete proposed corrections and open questions

All candidates below recorded without changing source drafts or runtime.

### I5-P11-01 — question-clarification
D19 nói hôm nay là chủ nhật rồi nêu gặp ở trường; ngày diễn ra cuộc hẹn được suy theo mạch lời, không có trạng ngữ ngày gắn trực tiếp với 见. Hỏi đúng dữ kiện được nói, không chấm suy diễn như dữ kiện rõ.

- P11_P12 RC13 (promptVi) : Cuộc hẹn được nêu vào thứ mấy? → Theo tin nhắn, hôm nay là thứ mấy?

### I5-P11-02 — orthography-candidate
GB/T 16159-2012 quy tắc viết theo từ và dấu cách âm; Xinhua spelling reference và Chingram dùng tên ngày liền, nguồn dạy học khác tách hoặc không có dấu cách âm. Đề xuất dạng liền có apostrophe cho èr; dùng quy ước viết hoa nhất quán với 星期日/星期天 ở HSK PDF (viết hoa đầu câu/nhãn). Xinhua dùng viết hoa tất cả tên thứ, nên đây là ứng viên biên tập cần phản biện, không phải lỗi phát âm đã xác nhận. 星期几 là câu hỏi, chưa quyết định thay tách token.

- P11_P12 D04 (pinyinOrthographyCandidate/pinyinTeaching) : Jīntiān xīngqī èr. → Jīntiān xīngqī'èr.
- P11_P12 D18 (pinyinOrthographyCandidate/pinyinTeaching) : Míngtiān xīngqī yī. → Míngtiān xīngqīyī.
- P13_P14 R01 (pinyinOrthographyCandidate/pinyinTeaching) : Xīngqī yī → Xīngqīyī
- P13_P14 R02 (pinyinOrthographyCandidate/pinyinTeaching) : Xīngqī èr → Xīngqī'èr

### I5-P11-03 — bounded-scope
Giữ 年/天 名、量; 日1（4） lượng từ trong ngày lịch, POS phụ cấp 4. Giữ năm lịch khác số lượng năm, ngày/thứ khác nhau, không suy năm từ phiếu chỉ tháng/ngày. GC01 và GC02/03 là ví dụ trực tiếp chứ chưa đủ toàn bộ 时量词/vị ngữ danh từ, đại từ, số từ.


### I5-P12-01 — source-variant-and-context
Giữ qùnián, xīngqīrì/xīngqītiān và wǎnshang/zǎoshang theo HSK/CEDICT; MOE qù nian, xīng qí; 汉典 zǎo shàng và zǎo shang. Không dạy ranh giới cứng 早上/上午 hoặc đồng nhất 中午 với đúng 12h; 早/晚 dựa kỳ vọng. Với 八点 chưa rõ buổi thì hỏi lại, đáp sửa buổi thay vì buộc đoán.


### I5-P13-01 — translation-clarification
D03 'tan học' có thể khiến người Việt hiểu hết ngày học. Hán ngữ 下课 ở đây chỉ hết buổi/tiết đã nêu, không đồng nhất 放学 hoặc giờ về nhà.

- P13_P14 D03 (meaningVi) : Bạn tan học lúc mấy giờ sáng? → Buổi học của bạn kết thúc lúc mấy giờ sáng?

### I5-P13-02 — retain-semantic-boundary
起床 rời giường không đồng nhất tỉnh giấc, 睡/睡觉 có vùng nghĩa chung, 休息 không nhất thiết ngủ; 上学 không tự cho giờ 上课. 06:00 dậy và 22:00 đi ngủ không đủ suy thời lượng ngủ thực tế; không lấy môn từ E08 cho phiếu riêng E05/E06. 休息 xiūxi theo PDF/CEDICT, 汉典 xiū xī/MOE xiū xí là khác biệt nguồn.


### I5-P13-03 — open-grammar-evidence
PDF387 nêu trạng ngữ phó từ, tính từ, thời gian/nơi; P13 mới kiểm thời gian/nơi/也. Ứng viên thử vị trí 早 trước động từ, chưa kết luận đó là tính từ dùng trạng ngữ vì có phân tích 早 là phó từ tùy ngữ cảnh. Không thêm checkpoint hoặc tự coi đủ nhóm.

- Candidate CAND-I5-P13-A01: 我今天早睡。 · Wǒ jīntiān zǎo shuì. · Hôm nay tôi đi ngủ sớm. Vai giả định chọn đi ngủ sớm hơn giờ thường lệ. 早 đứng trước động từ nào, bổ sung ý gì? So sánh 八点太早。 早 bổ sung ý sớm cho 睡. Trong 八点太早, 早 là tính từ nêu đánh giá về giờ; phân loại từ loại của 早 ở mẫu đầu cần phản biện.

### I5-P14-01 — role-evidence-gap
Câu 我读汉字 có thể nói đọc chữ trong sách; tự câu không xác định đã chọn thẻ B. 这本书 cũng cần chỉ vật đã xác định. Metadata objectRef khớp thiết kế nhưng không chứng minh người học chỉ đúng vật. Tách nghĩa nói khỏi quan sát chỉ vật; khi không thấy hành động, objectRef chưa xác định.

- P13_P14 P14-X3/P14-X5 (sharedSceneVi) : Hai vai cùng thấy sách A và thẻ chữ Hán B. Người hỏi chưa biết người đáp chọn đọc vật nào. → Hai vai cùng thấy sách A và thẻ chữ Hán B. Vai hỏi chưa biết vai đáp chọn vật nào. Khi trả lời, vai đáp chỉ rõ vật đang chọn bằng thao tác/chỉ tay hoặc nêu vật; không lộ trước lựa chọn.

### I5-P14-02 — retain-contextual-senses
汉典/CEDICT xác nhận 读书 có cả nghĩa đọc sách và học hành; 中文 không chỉ chữ viết, 汉字 chỉ hệ chữ/ký tự. Hànzì và Zhōngwén theo PDF81/87; CC-CEDICT han4 zi4 không buộc hạ chữ hoa. Không chấm người học bằng cách buộc một nghĩa 读书 nếu thiếu cảnh, không suy trình độ từ 学/写.


Do not count proposed candidate as new HSK word, grammar mastery or approval. Prior open I5 P02 multi-field, contextual Pinyin, 多/边/上/下 POS, GC05 小— remain open. All original draft IDs and pinned blobs unchanged. Independent neutral review, licensing, actual audio, actual learner evidence, physical/IME/device and owner gates remain pending. No CT17/import/score/approval/migration/merge/deploy; MASTER BLUEPRINT, Dev.20.97, 300/300 initial vocabulary, 246/246 recognition evidence, 95/100 shared writing evidence, 66 R1 checks +8 candidates, 59P/0S/0G, desktop pin Dev.20.19 unchanged.

Next P15–P18 author work in bounded groups, then consolidate proposals and neutral packets. Record exact CI results once available and before any application/integration.
