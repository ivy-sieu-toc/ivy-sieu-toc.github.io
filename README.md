# IVY Siêu tốc

Web tĩnh (GitHub Pages) luyện IELTS: https://ivy-sieu-toc.github.io

| Phần | Đường dẫn |
|---|---|
| Trang chủ học viên (đăng nhập, bài được giao) | `index.html` |
| Trang giáo viên / quản trị | `giao-vien/` |
| Bài: Transport Survey · Job Details · Here today, gone tomorrow · Speaking Mock Test | `nghe-transport/` · `nghe-job-details/` · `doc-here-today/` · `noi-work-study/` |
| Chi tiết bài làm từng câu (trang giáo viên) | `bai-lam.js` (đọc cột `chi_tiet` của KetQua, ghép câu hỏi từ `data.js`) |
| Danh mục bài | `lessons.js` |
| Kết nối máy chủ, phiên đăng nhập, gửi điểm | `st.js`, `config.js` |
| Máy chủ Google Sheet + Apps Script | `server/Code.gs`, cài theo `server/HUONG-DAN.md` |

**Thêm bài mới:** tạo thư mục bài (audio để cạnh bài), thêm 1 dòng vào `lessons.js`; trong trang bài nạp `../config.js`, `../st.js`, gọi `ST.guard()`, `ST.fillName('#ô-tên')` và khi nộp `ST.report('<id>', {dung, tong, chi_tiet})`; khoá lưu bài cộng `ST.who()`.
Giáo viên xem đáp án: thêm `#ivy-gv-check` vào cuối link bài.

## Luyện tập theo tuần (`luyen-tap/`, `tuan-XX/`)
- Mỗi tuần: `tuan-XX/data.js` (toàn bộ nội dung + đáp án), trang tuần `tuan-XX/`, 6 bài `tuan-XX/{vocab,grammar,nghe,doc,noi,viet}/` (mã bài = `tuan-XX/vocab`…).
- Bộ dựng chung: `luyen-tap/lt.js`, `luyen-tap/lt.css`; danh sách tuần: `luyen-tap/weeks.js` (`ready: true` khi tuần đã có bài); bản đồ khoá: `luyen-tap/`.
- Ô trống trong data: `[[đáp án|cách viết khác]]`. Audio Nghe ở `tuan-XX/a/`, phát âm từ vựng ở `tuan-XX/vocab/v/` (giọng Kokoro, en-GB).

## Luồng học Tuần → Kỹ năng → Phần (`luyen-ky-nang/`)
- Trang chủ (tab Bài tập theo tuần), trang tuần và đầu mỗi trang bài dùng chung bộ chọn trong `luyen-tap/lt.js` (`parts()`, `picker()`, `flowNav()`), CSS ở `luyen-tap/flow.css`.
- Thứ tự: Từ vựng → Pre- (Speaking: Shadowing) → bài chính (`tuan-XX/nghe`…, mã bài không đổi) → Post- → Vocabulary Test → đề cuối khóa.
- Phần luyện kỹ mở ở `luyen-ky-nang/?t=<tuần>&k=nghe|doc|noi|viet&p=tu|pre|pre2|shadow|post|test`: chấm tại chỗ, làm lại nhiều lần, lưu trên máy học viên (`ivyst-kn-<id>`). Cô giao riêng phần nào (mã `tuan-XX/<kỹ năng>-<phần>`, vd `tuan-06/viet-pre`) thì phần đó gửi điểm cao nhất vào Bảng điểm; phần tự luyện không gửi. Post- chỉ mở sau khi nộp bài chính.
- Nội dung nằm ở `tuan-XX/kn.js`, tạo tự động từ `tuan-XX/data.js` + từ bổ sung `luyen-tap/kn-src.js` + câu viết từ gợi ý của Pre-Writing 2 (`pre2`) `luyen-tap/kn-cau.js`: sửa xong chạy `node luyen-tap/build-kn.js` (cập nhật luôn khối `KN_PLAN` trong `lt.js` và khối "Phần luyện kỹ" trong `lessons.js`; bài có `url` thì mở theo `url` thay vì thư mục trùng mã). Audio `tuan-XX/kn/`: `luyen-tap/kn-audio.py`.

## Speaking Mock Test (`noi-work-study/`)
- Đề + bài mẫu: `noi-work-study/data.js`; audio giám khảo `noi-work-study/a/` (Kokoro bf_emma). Luồng thi `app.js`, ước tính điểm khi chưa có AI `score.js`, mã hoá mp3 `lame.min.js` (lamejs 1.2.1).
- Chấm AI: thao tác `grade` trong `server/Code.gs` gọi Gemini (khoá `GEMINI_KEY` trong Thuộc tính tập lệnh). Hướng dẫn bật: `server/HUONG-DAN.md`, mục "Bật chấm Speaking bằng AI".

## Đề Writing cuối khóa (`de-viet/`)
- Bộ đề lấy từ tab "Bộ đề test lên lớp" (Sheet curriculum): Task 1 = Doc "Đề WT1 Graphs with trends" (29 đề, ảnh ở `de-viet/i/`), Task 2 = Doc "Đặt hàng đề lên lớp Siêu tốc Writing Task 2" (10 đề). Đề luyện thêm (`x1-*`, `x2-*`) làm sau bộ đề.
- Sửa đề ở `de-viet/src.js` rồi chạy `node de-viet/build.js` (tạo `data.js`, thư mục từng đề, khối "Đề cuối khóa Writing" trong `lessons.js`). Bài mẫu Task 2 lấy từ bài Writing của tuần tương ứng nếu cùng đề.
- Lịch giao: bộ đề dải đều 13 tuần chủ đề (Task 2 theo tuần của đề; Task 1 lần lượt 2–3 đề/tuần), sinh vào `lessons.js` (nhóm "Luyện thi cuối khóa · Writing · Tuần N") và khối `DV_PLAN` trong `luyen-tap/lt.js` (hiện ở trang tuần + trang Viết của tuần).
- Trang giáo viên có 2 mục kho bài: Luyện thi cuối khóa (chia 4 kỹ năng, lấy theo `skill` trong `lessons.js`) và Bài tập theo tuần (chia theo tuần, lấy theo `LT.parts()`).
- Mục chung: `luyen-thi/` (Luyện thi cuối khóa: Writing, Speaking, Reading, Listening).
- Dùng chung `viet.js`: `VB.guard` áp dụng cho mọi bài viết của học viên (bộ đề này, mọi phần Writing theo tuần, phần "viết câu" trong Ngữ pháp: `wireGuard` trong `luyen-tap/lt.js`; ô "Câu trả lời" của `bai/`), chặn dán + ghi lại số lần rời trang (máy tính viết ở toàn màn hình; web không cấm được trình duyệt mở tab), `VB.grade`/`VB.card` chấm 4 tiêu chí + nhận xét, `VB.text` = bản gửi cô trong Bảng điểm.
- Trang đề: đồng hồ 20/40 phút, đếm từ, không cho dán, lưu nháp, nộp → gửi cả bài viết cho cô (xem ở Bảng điểm). Có AI thì thao tác `gradeW` trong `server/Code.gs` chấm 4 tiêu chí (điểm gửi cô = band/9); chưa có AI thì điểm = số từ đạt / số từ tối thiểu.

## Listening cuối khóa (`nghe-cuoi-khoa/`)
- Sửa đề ở `nghe-cuoi-khoa/src/dNN.js`, audio đề ở `dNN/audio.mp3`, chạy `node nghe-cuoi-khoa/build.js` (tạo `data.js`, trang đề, trang danh sách, khối "Luyện thi Listening" trong `lessons.js`). Mỗi đề đúng 10 câu tính điểm.
- Phần có `w: 0` (khởi động) không tính điểm, chỉ ghi lại trong chi tiết bài làm; `from` = đánh số lại từ câu đó. Audio câu ngắn `d01/a/pN.mp3`: giọng Kokoro, tạo bằng `luyen-tap/kn-audio.py`.
- Bài 2 bước (`d03`): `buoc: 1` + `once: true` = audio chạy 1 lần, không dừng, không tua (tải lại trang thì nghe tiếp chỗ đang dở), nộp là gửi điểm cho cô; `buoc: 2` mở sau đó, đáp án Part 1 chỉ hiện khi nộp xong bước 2.

## Speaking thi thử cuối khóa (`noi-cuoi-khoa/`)
- Nguồn: Doc "[ST] Bộ test Speaking cuối khoá" (12 topic Part 1, 18 cue card Part 2). Mỗi đề `dNN` = Part 1 (topic mở đầu Work and study / House and home + 1 topic gần cue card, 8 câu) + Part 2 (cue card NN). Không có Part 3 (thi cuối khóa chỉ Part 1 & 2); điểm gộp Part 1 40% + Part 2 60%.
- Sửa đề / bài mẫu ở `noi-cuoi-khoa/src.js`, chạy `node noi-cuoi-khoa/build.js` (tạo `data.js`, các `dNN/`, `audio.json`, khối "Luyện thi Speaking" trong `lessons.js`). Audio giám khảo `noi-cuoi-khoa/a/` (Kokoro bf_emma) – đổi câu hỏi thì tạo lại file tương ứng trong `audio.json`.
- Bộ máy `app.js`/`score.js` là bản tổng quát của `noi-work-study/` (đọc tên topic, đường dẫn audio, Part 3 tuỳ chọn từ `MOCK`). Chấm AI dùng chung thao tác `grade`.

## Ghi âm Nói (`ghi-am.js`, `lame.min.js`)
- Dùng chung cho `luyen-tap/lt.js` (phần Nói theo tuần), `noi-work-study/`, `noi-cuoi-khoa/`: nghe chữ trực tiếp, đổi mp3, `GA.save()` → thao tác `saveRec` (lưu Drive + trang GhiAm, tuỳ chọn AI chấm 1 câu `gradeOne_`). Giáo viên: `gvRecs`, `gvAudio` (Bảng điểm → chi tiết).
