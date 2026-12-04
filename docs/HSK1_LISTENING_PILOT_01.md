# HSK1 — nghe hiểu L1, lô dự thảo 01
2026-12-04 · AI biên soạn kịch bản và vector gốc · SCRIPT ONLY · NOT IMPORTED / NOT APPROVED.

## Baseline và giải quyết regression R1
Exact DEV HEAD `b4bc5f915709a616a46a75b1807b078b3a24523d1579622842ab3d46a21977be`, PR #2 draft. [Push #294](https://github.com/phavathag/phanvanthang/actions/runs/47365913543) và [PR #295](https://github.com/phavathag/phanvanthang/actions/runs/47365922707): REST head_sha đúng SHA, completed/success; 4/4 jobs. Node test jobs 145155512436/145155542898, browser 145155511796/145155542279. Đọc log cả hai browser jobs: Chromium natural dimensions 240×200; WebKit 120×100, cả hai negative controls PASS. 12 views/72 decodes, keyboard/reflow checks PASS mỗi engine. Đây là khác biệt reporting quan sát được trên test đã sửa; không khẳng định nguyên nhân lịch sử duy nhất. Không nới gate, không tuyên bố đạt thiết bị thật hoặc screen reader. Không gán CI này cho L1 commit mới.

## Căn cứ cấu trúc
Mở lại [bản minh họa HSK1](https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf), ảnh PDF3 (trang in 2): nghe L1 slots1–5, ví dụ một cụm nghe và ba ảnh A/B/C. Đối chiếu thêm [trang tài liệu Viện Khổng Tử Groningen](https://www.confuciusgroningen.nl/hskhskk-test/sample-test-papers) và [PDF 44 trang minh họa HSK1–6](https://confuciusinstituut.sites.kirra.nl/uploads/fckconnector/177baf27-d7e6-5e86-a013-452224356c53) (extracted text L1 khớp cấu trúc); không suy đây là full paper/audio. Tìm được index đề mẫu HSK1 ở [Viện Khổng Tử Chile](https://www.confucioust.cl/web/wp-content/uploads/sites/3/2026/11/HSK%EF%BC%88%E4%B8%80%E7%BA%A7%EF%BC%89%E6%A0%B7%E5%8D%B7.pdf) và [Pandarin](https://pandarin.net/wp-content/uploads/2026/09/HSK%EF%BC%88%E4%B8%80%E7%BA%A7%EF%BC%89%E6%A0%B7%E5%8D%B7.pdf), nhưng direct PDF open không truy cập được. Không suy full sample, voice, số lần nghe, timing hoặc quy tắc chấm. Chỉ soạn dạng quan sát; không sao chép câu, ảnh hay audio mẫu.

## Dữ liệu mới
[JSON draft](HSK1_LISTENING_PILOT_01.json), blob `5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb`; 5 câu dự thảo có khóa +1 demo, 3 lựa chọn mỗi câu, 18 SVG riêng (240×200, tổng 13280 byte). Đề mục: số lượng cốc, nhận diện thiết bị, đếm trứng, giờ, vị trí cốc, thực phẩm. ID độc lập, demo không tính điểm. 20/20 reading draft slots và 5/20 listening script slots, tổng 25/40 dự thảo, 4 demo không điểm; 0 audio file và 0 listening item được nghiệm thu nghe thực tế. Chưa phải đề đầy đủ HSK1.

Vector tự viết, monochrome, phân biệt hình/số lượng/vị trí; tên file theo item/option, không theo đáp án. Không dùng script, ảnh, font hay tài nguyên ngoài. Python/CairoSVG render đủ 18 hình 240×200, xem contact sheet; SHA-256 Git blobs Python tái tạo khớp cả 18 pins cuối, 13280 bytes. Sửa cốc cạnh bàn x222→214 trước khi chốt pin để tránh clipping. Ảnh cốc bên cạnh nhỏ hơn hai ảnh còn lại, hình thiết bị/thức ăn mang tính sơ đồ; cần phản biện độc lập về độ nhận diện, độ phân hóa và độ công bằng. Không coi AI visual review là nghiệm thu thiết bị/người học. Origin original-ai-vector-code; quyền pending-owner-review. altVi là mô tả biên tập, chưa có phương thức tiếp cận tương đương đã xác minh.

Đọc lại 300 rows nguồn HSK1, extracted PDF80–87: 14 reference IDs, 6 script fields, 17 lượt token; 14/14 từ và locator (面包 PDF83 dòng 6710 có watermark dính chữ); 6/6 Hanzi/Pinyin khớp source qua JS lexical core đã có, giữ thanh từ điển không phải biến điệu. Python đọc file local hsk3_all.json và tính 300-row projection SHA-256: MATCH pin 7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466. So 6 prompts với 1028 string values của 3 đề tham khảo: 0 exact normalized full-string matches, không phải kiểm tra mọi substring hoặc chứng minh quyền/tính độc lập.

## Kiểm định và ranh giới
[scripts/check-hsk1-listening-l1.mjs](../scripts/check-hsk1-listening-l1.mjs) pin manifest/18 SVG, gọi prior reading loader+validator để giữ coverage. Kiểm nguồn, unique IDs/paths, slot, token reconstruction, option shape, key trong bank, pending gates, audio null và script-only, không remote fallback, playbackCount null/timing false. Dùng optional --reference và lexical checker cũ với projection pin; default NOT_RUN. Hàm previewProjection là projection QA (chưa có runtime UI), chỉ ID/option path/nhãn trung tính, playable/scoringAllowed false; không đưa transcript/Pinyin/answer/feedback/alt mô tả vào projection. Đây không phải bảo mật đề thi hay accessibility đã nghiệm thu: JSON draft là tài liệu biên tập công khai; phải giữ ngoài runtime. Không phát âm, không tạo điểm, không tải nguồn riêng lên GitHub.
14/14 core JS cases thực chạy trên final manifest/prior/snapshot với metadata pins và mutations; actual lexical core source check PASS. Thêm 15 Node tests (14 core +1 loader/path/hash) và CLI vào CI. File loader Node mới chưa thực chạy cục bộ; container.exec ClientError, chưa chạy CI của commit mới. Script blob `2f6ba252cdb7b91eea3c4d53a5fd099853b66c5fdfda326ece70535ee4ef1e3c`, tests `74200f171265f2e9ce74f09ed366fc5d33ef2b8a062ea15cb166f541042b7f07`.

```sh
node --test tests/hsk1-listening-l1-test.mjs
node scripts/check-hsk1-listening-l1.mjs
node scripts/check-hsk1-listening-l1.mjs --reference /private/hsk3_all.json
```

## Blocker ZIP và gate
Local mounted HSK3.0.zip lần này 188743680 bytes, expected pin 395322335 (thiếu 206578655); zipfile.is_zipfile=false, không EOCD/ZIP64 locator ở tail; đọc metadata 8 local headers đầu, dừng ở entry chưa đủ compressed bytes, không giải nén hay xác nhận CRC/full sample. Kích thước mount khác lần trước; không kết luận bản gốc hỏng. Giữ provenance pin, fullSampleVerified=false; cần bản đầy đủ private, không upload.
8 L1 gates language/pinyin/visual/accessibility/audio/fullSample/rights/owner pending; prior gates giữ nguyên. Dev.20.19 runtime/candidate/catalog/schema/learner data/Blueprint/deps/main/production không đổi; các ledger A/B/C và 21 reference mismatch/5 blockers+176 flags giữ riêng. Physical/audio/timing/owner/PR1 native pending, migration BLOCKED, 0đ. Không merge/deploy/import.
Tiếp theo exact CI, phản biện L1 6 scripts ×3 hình và alt/semantic/lexical; sau đó L2 script-only (5+demo, 3 lời đáp chữ/Pinyin theo minh họa) nếu CI xanh. Audio cần quyền/giọng Quan thoại cục bộ và nghiệm thu thực tế; không tự chọn số lần nghe.

### Phản biện sau CI
#296/#297 exact SHA completed/success, 4/4 jobs; xem [L1 review](HSK1_LISTENING_L1_REVIEW.md) và [L2](HSK1_LISTENING_PILOT_02.md). Giữ exact assets/manifest/keys, các gate pending.
