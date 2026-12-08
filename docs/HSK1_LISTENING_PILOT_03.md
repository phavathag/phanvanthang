# HSK1 — nghe hiểu L3, lô dự thảo 03
2026-12-04 · AI biên soạn hội thoại và vector gốc · SCRIPT ONLY · NOT IMPORTED / NOT APPROVED.

## Baseline
Exact DEV HEAD `89a4717bb45681d51017372fea3b0503c1d5a7ecaabb172e3414e39e0e65e5f0`, PR #2 draft. [Push #298](https://github.com/phavathag/phanvanthang/actions/runs/47369894886)/[PR #299](https://github.com/phavathag/phanvanthang/actions/runs/47369906714): REST head_sha đúng SHA, completed/success, 4/4 jobs (test 145169633242/145169670788, browser 145169633857/145169670017). L2 Node tests và CLI PASS cả hai test jobs. [L2 review](HSK1_LISTENING_L2_REVIEW.md) bổ sung phản biện riêng 18 cặp, không đổi draft pin. Không gán baseline CI cho commit mới.

## Căn cứ cấu trúc
Mở trực tiếp [bản minh họa HSK1](https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf), xem ảnh PDF3–4 (trang in 2–3): L3 slots11–15, một ví dụ hội thoại hai người và ngân hàng sáu ảnh A–F (chỉ ảnh C minh họa được hiển thị). Không sao chép lời/ảnh nguồn, không suy đầy đủ số lần nghe, timing, giọng, scoring hay quy tắc dùng lại ảnh từ một ví dụ. Thiết kế draft chọn mỗi hình dùng một lần, demo không điểm, speaker1/speaker2 là vai đọc, chưa gán giọng thực.

## Dữ liệu và hình gốc
[JSON draft](HSK1_LISTENING_PILOT_03.json), exact Git blob `6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75`. 5 scored draft dialogues +1 demo, 12 turn fields (2 lượt mỗi hội thoại), shared bank 6 SVG 240×200 tổng 3715 bytes. Chủ điểm món ăn, điện thoại, số lượng chó, đọc sách, phương tiện máy bay, thời tiết. 20/20 reading draft slots +15/20 listening script slots, tổng 35/40 dự thảo, 6 demos không điểm. 0 audio files, 0 listening item nghiệm thu. Chưa phải đề đầy đủ HSK1.

| Mục | Lựa chọn phù hợp nhất | Lý do |
|---|---|---|
| Demo | E | Bát cơm; nói về món muốn ăn. |
| 11 | D | Điện thoại; hình không chứng minh quyền sở hữu. |
| 12 | A | Hai con chó, khớp 两只狗. |
| 13 | B | Sách mở minh họa 看书, không khẳng định người nói đang thực hiện. |
| 14 | F | Máy bay, khớp 坐飞机; không suy nơi đến. |
| 15 | C | Mây và mưa, khớp 下雨了; không suy thời lượng hoặc lượng mưa. |

6/6 keys là lựa chọn phù hợp nhất qua AI review cùng phiên. Các hình theo loại sự vật khá dễ phân biệt; không có dữ liệu độ phân hóa, độ công bằng hoặc thẩm định chuyên gia. Giữ 8 gates pending, cần phản biện riêng. Không dùng hình từ đề mẫu. Vẽ vector gốc bằng mã, không script, text đáp án, font ngoài, external asset hoặc network; hình dùng shape/số lượng không chỉ màu. Origin original-ai-vector-code, rights pending-owner-review. Python 3.13.5/CairoSVG render 6 hình 192×160, xem contact sheet; tái tạo exact SVG bytes và SHA-256 Git blob: 6/6 match các blobs vừa tạo, 3715 bytes. Hình biểu tượng sơ đồ, chưa kiểm nhận diện người học/thiết bị, AT hay browser L3. AltVi là mô tả biên tập; preview chỉ nhãn trung tính, không phải accommodation chuẩn hóa.

## Đối chiếu nguồn
Đọc lại 300 rows HSK1 hsk3_all.json và extracted PDF80–87 của 新版HSK考试大纲1219.pdf. 27/27 mục từ có mặt tại đúng trang locator sau đọc lại dải trang trong một call (không coi ordinal nguồn là official ID). 12/12 turn fields Hanzi/Pinyin match lexical source, 52 token occurrences; L1–L3 combined 42/42 fields, 147 tokens, 72 unique IDs, 1 alternate field. So NFC/case/punctuation/spacing, giữ thanh; không kiểm word spacing tuyệt đối, mọi sense scope, sandhi hoặc pronunciation. Local Python đọc file hsk3_all.json 1510941 bytes, tính SHA-256 projection 300 rows [id,hanzi,pinyin,pos,level,meaning_vi]: MATCH pin `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466`; không xác nhận raw-byte identity hay Node --reference, không upload source.

So 6 hội thoại (nối hai lượt) với 1028 string values của 3 đề tham khảo HSK1 và 85 prior fields: 0 exact normalized full-string matches. Một lời đáp thông dụng 是我的。 trùng một string trong tập kết hợp; giữ vì phù hợp câu hỏi, không khẳng định mọi utterance mới hoàn toàn. Không dò mọi substring hoặc full dialogue structure của nguồn, không chứng minh quyền/tính độc lập.

## Checker
[scripts/check-hsk1-listening-l3.mjs](../scripts/check-hsk1-listening-l3.mjs), blob `6141a3cd3c5b4ee99fdcbc8863c7b2473118c6a53fbe5884c75a5e535682dde1`. Ghim manifest, 6 asset allowlist path/size/Git SHA-256, loadL2 và validateL2 (bao gồm prior L1/reading), slot 11–15, unique ID và key (demo không tái sử dụng), two-turn speaker1/2 order, vocab reconstruction, source/audio/rights gates. Preview projection QA chỉ options path/ID/nhãn và item ID/example, không turns/Pinyin/key/feedback/alt mô tả, playable/scoringAllowed=false. Không phải bảo mật đề thi: draft biên tập public, không được đưa vào runtime. Không tự tạo audio, không fallback remote, playbackCount null, timing false.
19/19 core JS cases thực chạy trên exact draft, prior, snapshot và mutations; actual lexical core L1–L3 PASS. Thêm 20 Node tests (19 core + 1 loader/path/hash) và CLI vào CI; container.exec ClientError, chưa chạy Node loader/test runner mới cục bộ. CI của commit mới pending. Test blob `2d2d8729e53792df3efc5947268f93d50398be155c9dd414b7e5079ae66bed78`. Optional --reference kiểm projection pin, mặc định sourceCheck NOT_RUN.

```sh
node --test tests/hsk1-listening-l3-test.mjs
node scripts/check-hsk1-listening-l3.mjs
node scripts/check-hsk1-listening-l3.mjs --reference /private/hsk3_all.json
```

## Blocker và kế tiếp
Mounted HSK3.0.zip lần này 213532672 bytes, expected pin 395322335, thiếu 181789663; Python zipfile.is_zipfile=false. Không extract/repair/CRC, không kết luận bản gốc hỏng, giữ pin. Full sample BLOCKED, cần bản đầy đủ private.
8 L3 gates language/pinyin/visual/accessibility/audio/fullSample/rights/owner pending, prior gates giữ nguyên. Dev.20.19 runtime/candidate/catalog/schema/learner data/Blueprint/deps/main/production không đổi. Ledger A/B/C, 21 reference mismatch/5 blockers+176 flags giữ riêng. Physical/audio/timing/owner/PR1 native pending; migration BLOCKED; 0đ. Không merge/deploy/import.
Tiếp theo exact CI L3, nếu xanh phản biện riêng L3 6 dialogues×6 bank, alt/lexical/sense, rồi soạn L4 script-only (5 câu+demo, đoạn nói/hội thoại theo evidence, câu hỏi nghe và 3 đáp án chữ/Pinyin theo minh họa PDF4). Không tự đặt số lần nghe/timing/score. Giữ audio/rights/full sample gates; không phát hành.

### Phản biện sau CI
#300/#301 exact SHA completed/success, 4/4 jobs; xem [L3 review](HSK1_LISTENING_L3_REVIEW.md) và [L4 + aggregate QA](HSK1_LISTENING_PILOT_04.md). Giữ exact manifest/assets/keys và gates pending.
