# HSK1 L2 final candidate layout QA

## Baseline và phạm vi

- Baseline `04ed9ef7a372d181769ea9686395f1554e8cf5afca268c9c892e6eb68bdddf65`: [push #332](https://github.com/phavathag/phanvanthang/actions/runs/47449798044), [PR #333](https://github.com/phavathag/phanvanthang/actions/runs/47449804306), completed/success 4/4 jobs. Referent + Pinyin balance CLI và các bước layout Chromium/WebKit bản cũ PASS. Không chuyển kết quả này sang bản mới.
- Test blob: `3b032bb56d6121e1f073cd27ca9cc3118a46d23fcfd25d2cfae1a3b52c0af7b3` (tests/hsk1-l2-l4-layout-browser.py).
- Chỉ mở rộng fixture layout QA cho slots 7/8/9 sau khi compose length balance và candidate referent/Pinyin đã pin; không sửa source items, answer key, runtime, catalog hoặc ledger. Không đưa feedback/key/audio vào projection.

## Kiểm tra đã thực hiện

Đọc lại source pilot 02 và 5 candidate JSON tại baseline. Đối chiếu sourcePins theo chuỗi; thực thi phép compose in-memory bằng JS (không phải chạy Python), kiểm ID, answer key, option ID, phạm vi thay thế, non-noop, 3 option Hanzi khác nhau. Kết quả 3/3 fixture:

| Slot | Key giữ nguyên | Option A | Option B | Option C |
|---|---|---|---|---|
| 7 | A | 不认识这个人。 | 这个人在学校。 | 这个人有书。 |
| 8 | C | 我想去书店。 | 那本书三十块。 | 我想买两本。 |
| 9 | A | 晚上八点回家。 | 爸爸今天在医院。 | 他坐车回家。 |

## Kế hoạch CI

| Phạm vi mỗi engine | Baseline | Mới (dự kiến) |
|---|---:|---:|
| Items | 18 | 18 |
| Variants | 30 | 33 |
| Views | 90 | 99 |
| Choices | 324 | 351 |
| Image decodes | 108 | 108 |
| Negative controls | 49 | 73 |

24 controls mới kiểm wrong key, item ID, slot, option, leakage, duplicate, no-op và audio. Python static/browser chưa chạy do local container ClientError. Phải kiểm exact SHA trong CI, không công nhận counts dự kiến là PASS; nếu đỏ, sửa và chạy lại. 3/3 JS fixture projection không thay browser run.

## Gate

40/40 draft slots + 7 demos; 0 audio/0 listening accepted; NOT IMPORTED / NOT APPROVED. ZIP, migration BLOCKED; quyền sử dụng, full sample, semantic, timing, AT, thiết bị/audio thật, owner approval và PR1 native chưa đủ. Giữ MASTER BLUEPRINT V1.0 FINAL, Dev.20.19, schema, dependencies, learner data, catalog/IDs, ledger, main và production nguyên vẹn. Ngân sách 0đ.

Tiếp theo: xác minh CI exact SHA; nếu xanh, review L3 recognition/remaining cues. Không merge/deploy/import.
