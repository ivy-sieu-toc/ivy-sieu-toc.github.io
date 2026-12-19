# IVY Siêu tốc

Web tĩnh (GitHub Pages) luyện IELTS: https://ivy-sieu-toc.github.io

| Phần | Đường dẫn |
|---|---|
| Trang chủ học viên (đăng nhập, bài được giao) | `index.html` |
| Trang giáo viên / quản trị | `giao-vien/` |
| Bài: Transport Survey · Job Details · Here today, gone tomorrow · Speaking Mock Test | `nghe-transport/` · `nghe-job-details/` · `doc-here-today/` · `noi-work-study/` |
| Danh mục bài | `lessons.js` |
| Kết nối máy chủ, phiên đăng nhập, gửi điểm | `st.js`, `config.js` |
| Máy chủ Google Sheet + Apps Script | `server/Code.gs`, cài theo `server/HUONG-DAN.md` |

**Thêm bài mới:** tạo thư mục bài (audio để cạnh bài), thêm 1 dòng vào `lessons.js`; trong trang bài nạp `../config.js`, `../st.js`, gọi `ST.guard()`, `ST.fillName('#ô-tên')` và khi nộp `ST.report('<id>', {dung, tong, chi_tiet})`; khoá lưu bài cộng `ST.who()`.
Giáo viên xem đáp án: thêm `#ivy-gv-check` vào cuối link bài.

## Luyện tập theo tuần (`luyen-tap/`, `tuan-XX/`)
- Mỗi tuần: `tuan-XX/data.js` (toàn bộ nội dung + đáp án), trang tuần `tuan-XX/`, 6 bài `tuan-XX/{vocab,grammar,nghe,doc,noi,viet}/` (mã bài = `tuan-XX/vocab`…).
- Bộ dựng chung: `luyen-tap/lt.js`, `luyen-tap/lt.css`; danh sách tuần: `luyen-tap/weeks.js` (`ready: true` khi tuần đã có bài); bản đồ khoá: `luyen-tap/`.
- Ô trống trong data: `[[đáp án|cách viết khác]]`. Audio Nghe ở `tuan-XX/a/`, phát âm từ vựng ở `tuan-XX/vocab/v/` (giọng Kokoro, en-GB).

## Speaking Mock Test (`noi-work-study/`)
- Đề + bài mẫu: `noi-work-study/data.js`; audio giám khảo `noi-work-study/a/` (Kokoro bf_emma). Luồng thi `app.js`, ước tính điểm khi chưa có AI `score.js`, mã hoá mp3 `lame.min.js` (lamejs 1.2.1).
- Chấm AI: thao tác `grade` trong `server/Code.gs` gọi Gemini (khoá `GEMINI_KEY` trong Thuộc tính tập lệnh). Hướng dẫn bật: `server/HUONG-DAN.md`, mục "Bật chấm Speaking bằng AI".
