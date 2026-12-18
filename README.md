# IVY Siêu tốc

Web tĩnh (GitHub Pages) luyện IELTS: https://ivy-sieu-toc.github.io

| Phần | Đường dẫn |
|---|---|
| Trang chủ học viên (đăng nhập, bài được giao) | `index.html` |
| Trang giáo viên / quản trị | `giao-vien/` |
| Bài: Transport Survey · Job Details · Here today, gone tomorrow | `nghe-transport/` · `nghe-job-details/` · `doc-here-today/` |
| Danh mục bài | `lessons.js` |
| Kết nối máy chủ, phiên đăng nhập, gửi điểm | `st.js`, `config.js` |
| Máy chủ Google Sheet + Apps Script | `server/Code.gs`, cài theo `server/HUONG-DAN.md` |

**Thêm bài mới:** tạo thư mục bài (audio để cạnh bài), thêm 1 dòng vào `lessons.js`; trong trang bài nạp `../config.js`, `../st.js`, gọi `ST.guard()`, `ST.fillName('#ô-tên')` và khi nộp `ST.report('<id>', {dung, tong, chi_tiet})`; khoá lưu bài cộng `ST.who()`.
Giáo viên xem đáp án: thêm `#ivy-gv-check` vào cuối link bài.
