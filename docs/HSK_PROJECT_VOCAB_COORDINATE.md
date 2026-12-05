# Project PDF — đối chiếu nguồn HSK 1–2 (2026-12-05)

**COORDINATE SOURCE CHECK / NOT IMPORTED / NOT APPROVED.** Không thay thế source pin lịch sử, ID learner, ledger hoặc candidate.

## Nguồn thực tế và phạm vi

- `新版HSK考试大纲1219.pdf`: 406 trang, 4.943.759 byte; SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`. Đây là bytes của file Project lần này, chưa xác minh đồng nhất bytes với PDF công khai của kỳ thi.
- `hsk3_all.json`: SHA-256 `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`.
- `hsk3_0_grammar_curriculum_hsk2_v1.json`: SHA-256 `36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622`; `cedict_1_0_ts_utf-8_mdbg.txt`: SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. Đã tra nhóm từ trọng tâm nhưng chưa rà toàn bộ nghĩa/usage của 500 mục.
- PDF 80–92 (in 77–89): dùng Poppler 25.06.0 `pdftotext -bbox`, ghép theo tọa độ hàng/cột, loại chữ watermark theo chiều cao bbox, kiểm 40 anchor/trang, lấy đúng số 1–500. Ghép theo cấp và Hanzi bỏ chỉ số nghĩa cuối, riêng hai nhóm trùng chữ cấp 2 (过, 花) phân biệt theo Pinyin và POS; không lấy ID làm khóa ghép. NFC/trim cho Pinyin; POS giữ phạm vi ngoặc, so nhãn sau dịch thuật. Số thứ tự, POS, nghĩa và ID learner là các trường khác nhau.
- Đã trực tiếp xem ảnh render PNG 155 dpi của 5 trang: PDF 80, 96, 389–391. Không tuyên bố đã rà ảnh từng hàng trên cả 13 trang từ vựng. Không upload PDF, CEDICT, ảnh trang, bbox hoặc toàn bộ từ/nghĩa.

## Kết quả máy đọc

| Chỉ tiêu | HSK1 | HSK2 |
|---|---:|---:|
| Ghép một-một theo chữ/cấp (xử lý đa mục) | 300/300 | 200/200 |
| ID tham khảo khác số mục PDF | 35 | 15 |
| Pinyin khác NFC/trim | 1 | 0 |
| POS khớp (ô không trống) | 291 | 193 |
| POS khác nhóm dấu ngoặc | 3 | 3 |
| Ô POS trống theo bbox | 6 | 4 |
| Mục có cấp phụ | 15 | 22 |
| Mục có chỉ số nghĩa | 6 | 9 |

[Snapshot số/flags](HSK_PROJECT_VOCAB_COORDINATE.json) gồm cặp [referenceId, officialNumber] không trùng, còn lại identity trong đúng snapshot; các mảng review là **số mục PDF Project**, không phải ID learner. Không suy ra POS trống là không có chức năng ngữ pháp. Khác nhóm ngoặc HSK2 tại 336/345/403; Pinyin HSK1 mục 218 cần tách nhãn đề cương và biến thể từ điển. Chưa xác nhận từng nghĩa và từng chỉ số phụ.

## Hai phát hiện chặn nhập liệu

1. **Khác phiên bản/ánh xạ HSK1:** ảnh trang Project 80 hiển thị 31 弟弟, 32 第; mục 34 电话, 35 电脑, 36 电视, 37 电影, 38 电影院, 39 店. Điều này khớp 8 ngoại lệ lịch sử, không khớp kết luận identity của hồ sơ ảnh public [HSK1_VOCAB_VISUAL_AUDIT](HSK1_VOCAB_VISUAL_AUDIT.md). Kết quả tọa độ toàn cấp 1 tái lập đủ 35 ngoại lệ của [HSK1_VOCAB_CROSSWALK](HSK1_VOCAB_CROSSWALK.md). Không kết luận nguyên nhân phiên bản hoặc độ tin cậy của ảnh public khi chưa thu thập và đối chiếu bytes thực tế của bản public. Không tự chuyển qua candidate identity, không đổi dữ liệu đã pin. Cần kiểm ảnh toàn bộ các trang mâu thuẫn và đối chiếu bản phát hành chính thức hiện hành trước khi quyết định revision nguồn.
2. **Phạm vi grammar/vocab HSK2:** ảnh PDF 389 (in 386) liệt kê 好多 trong nhóm số từ của ngữ pháp HSK2; ảnh PDF 96 (in 93) ghi mục từ 663 cấp 3. JSON tham khảo cũng cấp 3. Đây là hai danh mục khác nhau, không tự sửa cấp hoặc gọi là lỗi đề cương. Ghi ngoại lệ cho đơn vị kế hoạch R2-389-15: dạy nhận biết nếu phù hợp, gắn nhãn grammar HSK2 / vocab HSK3; không chấm như từ vựng lõi bắt buộc HSK2 khi chưa có quyết định biên tập. Các trang grammar 389–391 đã được xem trực quan, nhưng chưa hoàn tất mapping lại toàn bộ 101 đơn vị, không đổi trạng thái plan. Không soạn/nhập batch mới lần này.

## Tái lập offline

Chạy với Python 3 và Poppler có sẵn (không thêm dependency runtime/chi phí):
```sh
python -I -B -S scripts/check-hsk-project-vocab.py /path/to/private-syllabus.pdf /path/to/private-hsk3_all.json
```
Checker chỉ đọc đúng hai input theo SHA-256, dùng cùng bytes đã hash qua stdin, in số mục/flags (không in từ/nghĩa hay đường dẫn). Exit 0 là coordinate source check, **không phê duyệt**; exit 2 nếu đầu vào/extractor/crosswalk không đạt. Đây là extractor cho layout và revision đã pin, không phải parser PDF tổng quát. Không tự cập nhật pin.

Đã chạy chính xác script Python cục bộ hai lần với hai file thật, báo cáo byte-identical (SHA-256 `67acb4885d4112d1a670a67106f6000528f0a95d76c6f424119f3c72ed41758c`), script SHA-256 `5c6c92683cba4d35df4b7b484db4ef5861029bebd2f70ca9d6a13e9c36b593ca`. 3/3 kiểm CLI sai đầu vào exit2 (nhầm PDF, nhầm JSON, thiếu file). 5/5 kiểm structural gọi hàm trực tiếp: XML sai, thiếu trang, ID nguồn trùng, thiếu hàng, nhóm đa mục không xác định; đều reject. Không chạy checker private trong CI, không thêm CI dependency. Không phải kiểm định chuyên gia, không xác nhận quyền phân phối.

## Baseline và bước tiếp

Exact parent `c55f99c022284dec416888b85ea8a64c18b4d11ac1954584b83e61ce97f2c412`: [push #382](https://github.com/phavathag/phanvanthang/actions/runs/47521038252) và [PR #383](https://github.com/phavathag/phanvanthang/actions/runs/47521041373) completed/success, 4/4 test/browser jobs; accessibility/learning và PWA seal/readback success. Không tuyên bố tải hoặc kiểm bytes artifact mới. CI của commit kế tiếp chưa xác minh tại thời điểm ghi.

Dev.20.19 pinned desktop candidate, Dev.20.20 kit riêng; không repin. Foundation 05/06 và L3 independent review vẫn chờ; HSK sample ZIP review BLOCKED (không retry ZIP trong milestone này), 40/40 draft slots + 7 demos, 0 audio / 0 accepted listening, 10 gates pending, migration BLOCKED, 111 rehearsal records. Không đổi runtime, Blueprint, ID, schema, learner data, deps, main, production, ledger; không merge/deploy/import; 0đ.

Next: verify new CI exact SHA; xác minh bytes/ảnh public so với Project trước khi quyết định revision nguồn, review toàn bộ các trang mâu thuẫn, sau đó mới xây batch grammar HSK2 theo scope và xử lý ngoại lệ lexical; thu independent review và desktop/audio evidence.
