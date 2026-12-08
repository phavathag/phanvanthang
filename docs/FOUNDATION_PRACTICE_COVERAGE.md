# Foundation — độ bao phủ luyện tập (DEV.20.38)

Cập nhật 2026-12-06. **Technical sampled coverage, NOT CONTENT APPROVAL.** Không thay catalog hay ID/schema; không import/migrate.

## Nguồn và cách kiểm

- Parent commit `7f116a1f080100d462bf9e9dab342c2c4950fcc19aa856b7fb486b5a761cc841`; [catalog runtime](../content/foundation.json), Git SHA-256 blob `d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529`.
- [Learning Engine](../src/core/learning.ts) blob `95976cd5f0bfbc347b1763b7ddf5a3f1833afd6a5c54273b59fc1b9b28c3eb13`; [formative](../architecture-preview/src/formative-round.ts) và [listening](../architecture-preview/src/listening-round.ts) dùng cùng generator/grader.
- 256 seed/bài: `Math.imul(i,0x9e3779b9)>>>0` với i=0..255, tổng 1536 lượt. Các số dưới là số word ID đích/cặp quan sát được qua mẫu seed, không phải số câu độc lập, xác suất phân bố, hoặc đánh giá trình độ HSK.
- Local Node 22.16.0: lấy các trường id/hanzi/pinyin/meaning và practiceSentences từ exact parent catalog, dựng projection (SHA-256 JSON lessons array `85cfdd3cf1d07a53f12c9b2966c9fa39d63d7b08a2356315d9ad36172b6520ce`), không phải xác nhận byte đầy đủ hay schema. CI đọc trực tiếp catalog runtime.

| Bài | Ghép | Pinyin | Gõ | Đích nghe | Câu mẫu order |
| --- | ---: | ---: | ---: | ---: | --- |
| foundation-01 | 6 | 6 | 6 | 6 | Không |
| foundation-02 | 6 | 6 | 6 | 4 | self-intro |
| foundation-03 | 6 | 6 | 6 | 6 | Không |
| foundation-04 | 6 | 6 | 6 | 6 | Không |
| foundation-05 | 6 | 6 | 6 | 6 | Không |
| foundation-06 | 6 | 6 | 6 | 6 | Không |
| Tổng | 36 | 36 | 36 | 34 | 1/6 bài |

Foundation02 `f02-ta-m` 他 và `f02-ta-f` 她 cùng tā; không dùng làm đích nghe riêng lẻ. Không coi các phương án nhiễu là đã kiểm chứng ngữ nghĩa toàn diện. Order chỉ kiểm khớp câu mẫu có sẵn; không đánh giá tất cả cách diễn đạt đúng. Không mở rộng 5 bài còn thiếu câu mẫu khi chưa có review.

## Kiểm thử và giới hạn

- [practice-coverage.test.mjs](../tests/practice-coverage.test.mjs): 7 ca mới, 6 ca theo bài và 1 contract phạm vi. Kiểm tra đủ dạng, đáp án đúng/sai, đối chiếu model React và core, unique options, đích nghe không đồng âm, completion gate, duplicate grading và source immutability.
- Local 33/33 PASS gồm 7 coverage, 11 formative, 6 listening, 9 speech coordinator. TS strict model/core/engine và transpile TSX PASS. Không phải full build/DOM.
- [react-pwa-browser.py](../tests/react-pwa-browser.py) mở rộng kịch bản thật dừng origin sau SW install; luyện ghép/Pinyin/gõ, nghe mock remote refusal/skip/local completion, so revision/checkpoint/summary/JSON. CI mới chưa chạy/xác minh tại thời điểm commit. Audio thực, native IME, thiết bị vật lý, independent content review vẫn chưa nghiệm thu.
- Thay đổi phạm vi catalog cần rà lại test contract; không tự diễn giải test PASS là duyệt nội dung. Giữ candidate Dev.20.19 và mọi gate cũ.

Lệnh chạy trên repo:
```sh
node --experimental-strip-types --test tests/practice-coverage.test.mjs tests/formative-round.test.mjs tests/listening-round.test.mjs tests/local-speech-engine.test.mjs
```
