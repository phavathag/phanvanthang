# HSK1 R1 — khắc phục kiểm thử SVG giữa Chromium và WebKit
2026-12-04 · Draft-only QA · NOT IMPORTED / NOT APPROVED.

## Regression đã quan sát
Exact DEV baseline `b254c8ee69e525869f0db9a6ee086eb736c9b222c7f5884c3f0a333681298ff1`, PR #2 draft. [Push #292](https://github.com/phavathag/phanvanthang/actions/runs/47363671861) và [PR #293](https://github.com/phavathag/phanvanthang/actions/runs/47363684377): REST head_sha đúng baseline, completed/failure. Test jobs 145147605639/145147653364 success; browser jobs 145147606246/145147652895 failure. R1 Node test và CLI success cả hai test jobs, Chromium R1 step success cả hai browser jobs; WebKit R1 step failure cả hai. Đọc log hai browser jobs: AssertionError tại line 103, `i.complete && i.naturalWidth === 240 && i.naturalHeight === 200`. Log cũ không in các giá trị thực tế; chưa phân biệt được race decode hay engine báo kích thước nội tại khác. Những step sau lỗi không được coi là đã chạy. [WebKit issue 284341](https://bugs.webkit.org/show_bug.cgi?id=284341) là bằng chứng có vấn đề sizing SVG khác từng được ghi nhận, không chứng minh nguyên nhân chính xác của regression này.

## Thay đổi có kiểm chứng
Chỉ sửa [tests/hsk1-reading-r1-browser.py](../tests/hsk1-reading-r1-browser.py), blob `f36f9e94f579cd30e42968c59e04ffd692da9fc28c3e83d4dcd79166f2573b35`, không sửa workflow hoặc bypass WebKit, không sửa 6 SVG / draft / keys.
- Tách kiểm kích thước nguồn khỏi kiểm decode/render. Sau exact Git SHA-256 và size check, parse XML của từng SVG đã ghim: root namespace SVG, width 240, height 200, viewBox 0 0 240 200, khớp manifest.
- Browser kiểm `img.decode()` với timeout 5 giây, complete và positive naturalWidth/Height; không bắt buộc naturalWidth/Height chính xác 240×200 vì đây là API reporting của engine. Vẫn bắt buộc ảnh hiển thị rộng >=100 CSS px, chiều cao dương, tỷ lệ 240:200 sai lệch <=1 CSS px chiều cao. Khi lỗi, log engine, viewport, item, option, decode state, reported natural dimensions và rendered geometry. Khi thành công in tập natural dimensions đã quan sát.
- Giữ kiểm 6 accessible radio names/alt, initial unselected, 6 screenshot hashes khác nhau, 44px label height, 320/768 reflow, bàn phím Space/ArrowRight, 200% root font size, no HTTP(S)/page errors.
- Hai negative controls dùng HTML fixture tạm: SVG data URI không hợp lệ phải fail decode; SVG hợp lệ với chiều cao bị ép 25px phải fail rendered ratio. Không nới lỏng bằng skip, xfail, continue-on-error hoặc retry job để che lỗi. Không tuyên bố sửa lỗi bản thân WebKit.

## Kết quả thực chạy
Container.exec ClientError; dùng Python local temp checkout từ 7 inputs đã ghim ở milestone trước. Old script exact blob 74e414fd823f420cd06903da58a00c9067dd756bc6f483deb588a9046371f7ef khớp. py_compile bản sửa PASS. Chạy exact script blob mới bằng Python 3.13.5, Playwright local, /usr/bin/chromium: exit code 0.
```
Observed chromium SVG natural dimensions: [(240, 200)]; negative controls PASS
PASS chromium: 6 prompts x 2 widths, 6 image decodes and distinct screenshots per width, keyboard and 200% text reflow; draft fixture only
```
12 fixture views, 72 positive decodes, 2 negative controls reject đúng lý do. stderr warmup spreadsheet library unrelated, subprocess exit 0. GitHub blob readback khớp hash của script thực chạy. WebKit local NOT RUN (không có browser bundle Playwright trong cache); chưa tái hiện giá trị cụ thể của lỗi, chưa xác nhận sửa xong WebKit/CI. CI của commit mới phải chạy cả Chromium và WebKit, không lấy local PASS thay thế. Nếu đỏ: đọc log mới, kiểm exact SHA, xử lý có chứng cứ; không làm giảm gate. Không bắt đầu L1 khi regression CI này chưa được giải quyết.

## Gate
Giữ 20/20 reading draft slots +3 demo, 0/20 listening; 7 R1 gates và các gate prior pending. Full sample ZIP mounted thiếu bytes (192937984 vs 395322335) theo review trước, chưa xác minh full sample/audio/rights. Dev.20.19 candidate/runtime/catalog/schema/learner data/Blueprint/deps/main/production không đổi; các ledger trước giữ nguyên. Physical/audio/timing/owner/PR1 native pending; migration BLOCKED; 0đ. Không merge/deploy/import. Tiếp theo exact CI của bản sửa; chỉ khi cả hai job browser và test PASS mới soạn L1 script-only 5 câu + demo, 3 ảnh/câu và provenance/checker.

### Kết quả exact CI sau bản sửa
HEAD `b4bc5f915709a616a46a75b1807b078b3a24523d1579622842ab3d46a21977be`: #294/#295 completed/success, 4/4 jobs; hai browser logs ghi Chromium (240,200), WebKit (120,100), negative controls PASS. R1 regression không tái hiện; không tự phê duyệt visual/accessibility/runtime. Xem [milestone L1](HSK1_LISTENING_PILOT_01.md).
