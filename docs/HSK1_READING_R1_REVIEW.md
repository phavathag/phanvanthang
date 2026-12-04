# HSK1 — phản biện R1 và kiểm thử trình duyệt cho bộ hình
2026-12-04 · Draft-only QA · NOT IMPORTED / NOT APPROVED.

## Baseline exact SHA
DEV `735d72c9f8d219dfaf4192782ab2f3968ff464a44ad604fb2ec525d6cb0aa2a4`, PR #2 draft. [Push #290](https://github.com/phavathag/phanvanthang/actions/runs/47361971218), [PR #291](https://github.com/phavathag/phanvanthang/actions/runs/47361987242): REST head_sha đúng SHA, completed/success; 4/4 jobs success (test 145141621558/145141679053, browser 145141620898/145141678520). R1 Node test và CLI steps success ở cả hai test jobs. Không gán kết quả này cho commit mới.

## Phản biện hình/câu
Đọc lại [R1 JSON](HSK1_READING_PILOT_03.json), blob `4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be`, và sáu SVG từ exact baseline. Tạo lại local temp files, hash Git SHA-256 của cả manifest và 6/6 SVG khớp pins trước khi render/test. Python 3.13.5/CairoSVG 2.8.2 render contact sheet 240×200; AI xem trực quan 6 hình. Không dùng nguồn ảnh ngoài, không thay bytes.

| Mục | Hình phù hợp | Nhận xét |
|---|---|---|
| Demo | D | Hai sách trên mặt bàn, khác E có ba. Sách nhận diện qua bìa/gáy và cạnh trang. |
| 21 | B | Một mèo dưới mặt ghế, giữa chân ghế; F ở trên mặt ghế. |
| 22 | E | Ba sách trên bàn, khác D. Demo đã dùng D làm phương án nhiễu yếu hơn; giữ vì đang là bản thảo. |
| 23 | A | Bốn quả có cuống/lá, hình táo, không dựa riêng vào màu. |
| 24 | F | Mèo ngồi trên mặt ghế, khác B. |
| 25 | C | Kim dài hướng số 6, kim ngắn giữa 9 và 10; phù hợp 9:30. Không xác định sáng/chiều, câu không yêu cầu. |

Xét đủ 6 câu × 6 hình theo ngữ cảnh minh họa: 6 lựa chọn tốt nhất khớp keys; không thấy lỗi buộc đổi ảnh/khóa. Chưa thử nhận diện với người học; không xác nhận độ phân hóa, điểm HSK hoặc equivalence. Cả 6 altVi mô tả đúng nội dung, ngôn ngữ Việt; alt mô tả số lượng/vị trí có thể hỗ trợ trả lời, nên chỉ dùng như phương án thực hành tiếp cận chưa chuẩn hóa, không gọi là accommodation tương đương kỳ thi chính thức.

Đối chiếu lại bản CC-CEDICT riêng: 上 shang4 dòng 1579, 下 xia4 dòng 1899; 桌子/椅子 dòng 57880/58503; 本 lượng từ sách dòng 55849; 隻/只 zhi1 dòng 116024 và 猫 dòng 103209; 苹果 dòng 96854; 点/半 dòng 124758/16847. Đề cương extracted text PDF84 dòng 6857, PDF85 dòng 7014 về 上/下. Không suy mọi nghĩa hoặc mọi chức năng cùng cấp; phát âm biến điệu chưa kiểm.

Đọc thực tế file local hsk3_all.json (1,510,941 bytes), parse 300 rows cấp 1 có ID liên tục, Python tính SHA-256 projection [id,hanzi,pinyin,pos,level,meaning_vi] với UTF-8 JSON compact: MATCH pin 7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466 hiện có. 6/6 R1 Hanzi và 6/6 Pinyin match nguồn, 32 token occurrences. Không kiểm raw SHA-256 file hoặc chạy Node --reference trong lượt này; đây là kiểm projection Python riêng. Không upload source. Combined reading 20/20 draft slots, 55 fields/201 token occurrences/92 unique IDs là số đã xác minh ở milestone trước, không cộng số từ theo lô.

## Kiểm thử trình duyệt mới
[tests/hsk1-reading-r1-browser.py](../tests/hsk1-reading-r1-browser.py), blob `74e414fd823f420cd06903da58a00c9067dd756bc6f483deb588a9046371f7ef`. Chỉ dựng HTML tạm từ pinned manifest + 6 SVG dạng data URI, không thêm trang runtime, dữ liệu học, scoring, script học, answer/feedback trong fixture, storage hoặc service worker. CSP chặn nguồn ngoài; route HTTP(S) block. Native fieldset/legend, radio có label và altVi; lang zh-CN cho chữ Hán và zh-Latn cho Pinyin. Hình có kích thước nội tại, layout grid co giãn và focus outline; lựa chọn thể hiện bằng radio và nét viền, không chỉ màu.

Thực chạy exact script blob trong Python local temp checkout (khôi phục đúng bytes từ readback, xác minh hash cả 7 inputs), Python 3.13.5, Playwright 1.57.0, Chromium hệ thống 144.0.7559.96, exit code 0:
- 6 prompts (5 scored + demo) × 2 viewport widths 320/768 CSS px, 12 fixture views.
- 6 ảnh mỗi view: 72 lần kiểm decode natural 240×200 và kích thước hiển thị, altVi/accessible radio names; 6 screenshot hashes khác nhau mỗi width, không chứng minh nhận diện ngữ nghĩa.
- Không horizontal overflow ở 2 widths; label height >=44 CSS px; 200% root font-size tại 320 px không tràn ngang.
- Space và ArrowRight đổi focus/checked native radio tại 2 widths; initial unselected, không tính điểm.
- Không HTTP(S) request hoặc page error trong fixture.

Lúc Python subprocess khởi động có stderr warmup thư viện spreadsheet không liên quan; test exit 0 và PASS. Container.exec còn ClientError; dùng Python local diagnostic với /usr/bin/chromium, không phải full Git checkout/CI. Chưa chạy local WebKit. Thêm 2 browser steps Chromium/WebKit sau install tương ứng vào workflow hiện có, không thêm dependency; CI commit mới pending.
```sh
python tests/hsk1-reading-r1-browser.py --engine chromium
python tests/hsk1-reading-r1-browser.py --engine webkit
```
Không gọi kết quả là WCAG certification, screen-reader QA, mobile device QA hoặc runtime exam QA. Chưa kiểm TalkBack/VoiceOver/NVDA, browser zoom thật, forced colors, nhận diện người dùng, audio, hoặc approval. Các gates R1 giữ pending; không sửa manifest/assets.

## Blocker full sample archive
Thử mở local mounted `HSK3.0.zip` bằng Python zipfile: BadZipFile. File quan sát 192,937,984 bytes; prefix bắt đầu PK local file header, không có EOCD/ZIP64 locator trong 65,557 bytes cuối, is_zipfile false. [Source provenance manifest](HSK1_SOURCE_PROVENANCE.json) ghi expected 395,322,335 bytes: file đang cung cấp thiếu 202,384,351 bytes so với pin. Đây là quan sát bản mounted, không kết luận bản gốc của chủ dự án bị hỏng. Không trích nội dung, không phục hồi giả hoặc thay file, không upload raw source, không ghi fullSampleVerified=true. Cần bản đầy đủ local, verify source provenance theo docs, sau đó mới kiểm đề và audio trong ZIP. Chỉ dùng evidence bản minh họa đã ghi nhận nếu soạn listening draft; không tuyên bố match full sample.

## Gate và bước tiếp theo
20/20 câu đọc dự thảo +3 demo, 0/20 nghe. 7 R1 gates language/pinyin/visual/accessibility/fullSample/rights/owner pending, 5 gates draft trước giữ nguyên. Dev.20.19 runtime/candidate/catalog/schema/learner data/deps/Blueprint/main/production không đổi, các ledger A/B/C và 21 reference mismatch/5 blockers+176 flags giữ riêng. Physical/audio/timing/owner/PR1 native pending; migration BLOCKED; 0đ. Không merge/deploy/import.
Tiếp theo kiểm exact CI của browser QA, khởi tạo L1 5 câu + demo (ngữ liệu gốc và SVG mới, ba lựa chọn ảnh theo minh họa đã ghi nhận), tách transcript/answer khỏi UI, audio script-only và gate quyền/giọng cục bộ/thiết bị. Full sample ZIP còn blocker, không phát hành hoặc điểm thi; tiếp tục L2–L4 theo evidence thực.

### Regression trên CI và bản sửa
CI #292/#293 fail WebKit ở kiểm natural dimensions/complete; xem [R1 SVG CI fix](HSK1_R1_SVG_CI_FIX.md). Kết quả Chromium local bản sửa PASS, WebKit/CI mới pending. Không thay asset hoặc gate.
