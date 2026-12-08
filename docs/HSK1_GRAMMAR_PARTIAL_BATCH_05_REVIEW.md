# HSK1 — hồ sơ rà soát partial05
2026-12-04 · AI EDITORIAL REVIEW / NOT IMPORTED / NOT APPROVED.

## Nguồn và giới hạn
Baseline 3013bdc307b94c74fec904a4107bcfb1b1bb3dabe7d63d6d3743185af146e617. Dùng chứng cứ ảnh private PDF387/trang in384 từ milestone trước, không render lại, chưa xác minh byte identity public/private. Đọc lại grammar private G06/07/12/23/25/28/36/49/50/51/52/56, SHA-256 909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5; tránh tuyệt đối hóa quy tắc lượng từ, 很, 是, vị trí trạng ngữ và 的. Đọc lại [中国文化研究院 — 完整的句子由什么成分构成？](https://chiculture.org.hk/index.php/sc/china-five-thousand-years/2067) ngày 2026-12-04: chủ ngữ là đối tượng trần thuật, vị ngữ miêu tả/giải thích chủ ngữ. Phân biệt chức năng cú pháp, từ loại, cả cụm và trung tâm; không suy nguồn này là đề cương HSK.

Python đọc private hsk3_all.json: 300 mục level 1, 55 bộ ba [ID,Hanzi,Pinyin] theo ID SHA-256 737082125f05b64057223bc3544680238a6f790a18e1570d9f18a8619e047806, khớp digest draft; 71 token. CC-CEDICT private: 55/55 headword giản thể có mục tương ứng; 早 52863, 星期天 53332, 岁 60963, 的 77293, 了 4607, 认识 101454, 饭店 120171. 早 được nguồn Việt xếp tính từ, dùng làm trạng ngữ trong lời dặn; từ điển không xác định duy nhất từ loại mọi ngữ cảnh. 饭店 có cả nghĩa nhà hàng/khách sạn, bản dịch chọn ngữ cảnh nhà hàng. Không tuyên bố mọi nghĩa/cách đọc đã kiểm; chưa nghiệm thu biến điệu, audio và chính tả Pinyin cấp câu. Không upload private source.

## Rà từng nhóm
| Unit | Nhận xét |
|---|---|
| 21 | Chủ ngữ khác chủ đề giao tiếp và tác thể; hỏi chức năng thay vì gợi đáp án từ loại. |
| 22 | Phân tích cả vị ngữ, không chỉ trung tâm. Ngày thứ/tuổi theo ngữ cảnh; còn thiếu đại từ/số từ độc lập và động từ/tính từ đơn. |
| 23 | Tách tân ngữ đầy đủ khỏi trung tâm; đổi phương án 苹果了 thành 苹果 (hợp lệ nhưng chỉ là trung tâm). |
| 24 | Quy ước span trước 的; không coi quy ước biên tập là cách phân tích duy nhất. |
| 25 | Phân biệt nhiều trạng ngữ và cả vị ngữ; làm rõ 早 và 明天. |

## Rà từng cặp example/question
Prefix hsk1-grammar-partial-. 21-1 tương ứng 21-ex-1/21-q-1. AI editorial cùng workflow, không phải evidence độc lập.

| Cặp | Nhận xét |
|---|---|
| 21-1 | 医生 là chủ ngữ, 很忙 là vị ngữ, B. |
| 21-2 | 你们 là chủ ngữ; sửa câu hỏi không gợi bằng từ loại, C. |
| 21-3 | 两只狗 là toàn chủ ngữ, A. |
| 22-1 | 星期天 là vị ngữ danh từ trong ngữ cảnh lịch, sửa prompt, B. |
| 22-2 | 八岁 là cụm lượng nêu tuổi, C. |
| 22-3 | 买水果 là cả vị ngữ, A. |
| 22-4 | 很大 là cả vị ngữ, làm rõ 很 và sửa prompt, B. |
| 23-1 | 饺子 là tân ngữ, sửa prompt, C. |
| 23-2 | 他 là tân ngữ của 认识, A. |
| 23-3 | 三个苹果 là toàn tân ngữ; sửa nhiễu và giải thích, B. |
| 23-4 | 这本书 là toàn tân ngữ, C. |
| 24-1 | 爸爸 là danh từ bổ nghĩa qua 的; sửa câu hỏi theo quy ước span, A. |
| 24-2 | 很漂亮 là cụm tính từ bổ nghĩa cho 衣服, B. |
| 24-3 | 两只 là định ngữ số lượng, C. |
| 25-1 | 不 phủ định 喝牛奶, A. |
| 25-2 | 明天 và 早 đều làm trạng ngữ; hỏi đúng 早, B. |
| 25-3 | 晚上 nêu thời gian xem TV, C. |
| 25-4 | 在饭店 là trạng ngữ, toàn 在饭店工作 là vị ngữ, A. |

## Kiểm định và ledger
Bổ sung điều kiện cho dạng bài nhận diện span: mọi lựa chọn là đoạn token liền nhau, đáp án đúng bằng span.hanzi. Không áp dụng cho bài dịch nghĩa hoặc loại MCQ khác. Bốn regression mới: hoán đổi khóa giữ cân bằng A/B/C, đáp án chọn sai span, phương án cắt giữa token, phương án không liên tiếp. Giữ nguyên source/Hanzi/Pinyin/token/role/span/ID/khóa 6/6/6. Không phải parser hoặc nghiệm thu ngữ nghĩa.

[Ledger](HSK1_GRAMMAR_PARTIAL_BATCH_05.review.json): 41 record (5 unit/18 example/18 question) + 5 gate (syllabus-provenance, rights, audio, device-qa, owner), 46 pending. Revision 683236a24def2ee33f1428f87405e15e30d6d9caab38bb6bc5510c59dac17439, 12 pin: draft, Markdown, 6 context JSON, 4 prior partial draft. Canonical JSON sort keys, giữ thứ tự array; Markdown UTF-8. Đổi input phải lập revision mới và reset evidence, không repin giữ chứng cứ cũ. pending evidence=[]/revision=null; recorded/needs-fix cần evidence đúng revision. Checker không xác thực nội dung evidence, duplicate raw JSON keys, PDF bytes, âm thanh hoặc quyền. Recorded không phải approval.

```sh
node scripts/check-hsk1-grammar-partial05.mjs
node scripts/check-hsk1-grammar-partial05-review.mjs
node scripts/check-hsk1-grammar-partial05-review.mjs --check-isolation
node --test tests/hsk1-grammar-partial05-review-test.mjs
```
Default exit1 BLOCKED, exit0 RECORDS COMPLETE / NOT APPROVAL, exit2 invalid/stale. Isolation exit0 kỹ thuật, sourceCheck NOT_RUN. Cần phản biện độc lập, provenance, rights, audio, device, owner. 25/35 partial có draft, 10 chưa có; reverse 30/35/9 và migration BLOCKED giữ nguyên. NOT IMPORTED / NOT APPROVED.
