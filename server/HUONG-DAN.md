# Bật tài khoản IVY Siêu tốc (Google Sheet + Apps Script)

Làm **một lần**, khoảng 10 phút. Tài khoản, mật khẩu và điểm chỉ nằm trong Google Sheet của cô, **không** nằm trên GitHub.

Cách vận hành (giống web IVY Teen và IVY IELTS Vocab):
- **Quản trị** (cô) cấp tài khoản cho từng giáo viên.
- **Giáo viên** tạo lớp, dán danh sách học viên → web cấp tên đăng nhập + mật khẩu → in phiếu hoặc gửi Zalo → giao bài, xem bảng điểm.
- **Học viên** đăng nhập bằng mã lớp + tên đăng nhập + mật khẩu, làm được mọi bài; bài cô giao hiện riêng ở mục Bài cần làm (muốn chỉ mở bài đã giao: đổi `MO: true` thành `false` trong `st.js`). Nộp bài là điểm tự về bảng điểm của cô.

## Bước 1 – Tạo Google Sheet
1. Mở <https://sheets.new> bằng Gmail của trung tâm.
2. Đặt tên, ví dụ **IVY Siêu tốc – Tài khoản**.

## Bước 2 – Dán mã máy chủ
1. Trong Sheet: **Tiện ích mở rộng → Apps Script**.
2. Xoá hết nội dung có sẵn trong `Code.gs`.
3. Mở file [`server/Code.gs`](Code.gs) → bấm nút **Copy raw file** (biểu tượng 2 trang giấy) → dán vào Apps Script.
4. Bấm 💾 **Lưu**.

## Bước 3 – Chạy `setup`
1. Ở thanh trên, chọn hàm **setup** → bấm **▶ Chạy**.
2. Google hỏi quyền → **Xem xét quyền** → chọn tài khoản → **Nâng cao → Đi tới … (không an toàn)** → **Cho phép**. (Cảnh báo này hiện vì script do cô tự tạo.)
3. Quay lại Sheet: có thêm các trang **HuongDan, GiaoVien, Lop, HocVien, BaiGiao, KetQua**.
   Ô **B2** trang **HuongDan** là **mật khẩu quản trị** (dạng `QT-XXXXXX`). Giữ kín.

## Bước 4 – Triển khai thành ứng dụng web
1. Apps Script: **Triển khai → Tùy chọn triển khai mới**.
2. Bấm ⚙️ cạnh "Chọn loại" → **Ứng dụng web**.
3. **Thực thi với tư cách: Tôi** · **Ai có quyền truy cập: Bất kỳ ai**.
4. **Triển khai** → copy **URL ứng dụng web** (kết thúc bằng `/exec`).

## Bước 5 – Nối web với máy chủ
Gửi URL đó cho Claude để dán vào `config.js`. Hoặc tự làm: mở [`config.js`](../config.js) trên GitHub → ✏️ → dán URL vào giữa hai dấu ngoặc kép → **Commit changes**.

## Bước 6 – Dùng
1. Vào <https://ivy-sieu-toc.github.io/giao-vien/> → tên đăng nhập **quantri** + mật khẩu ô B2.
2. Tab **🗝️ Giáo viên** → nhập tên giáo viên → **Tạo tài khoản** → gửi tên đăng nhập + mật khẩu cho giáo viên.
3. Giáo viên đăng nhập cùng link → **＋ Lớp mới** → tab **Học viên** dán danh sách tên → **Tạo tài khoản** → **🖨 In phiếu** / **📋 Sao chép gửi Zalo**.
4. Tab **📌 Giao bài**: chọn hạn nộp → **Giao bài**. Tab **🏆 Bảng điểm**: điểm từng em, bấm vào ô để xem bài làm.

## Nhiều giáo viên cho một lớp
Đăng nhập **quantri** → tab **🗝️ Giáo viên** → bảng **Lớp của từng giáo viên** → **＋ Thêm giáo viên** ở dòng của lớp. Bấm ✕ cạnh tên để bỏ giáo viên khỏi lớp. Mọi giáo viên của lớp đều xem học viên, giao bài, chấm bài như nhau; lớp có từ 2 giáo viên thì chỉ quản trị xoá được lớp.
Cần `Code.gs` bản mới nhất (xem mục dưới). Lớp, tài khoản và điểm cũ giữ nguyên.

## Xem học viên đã kích hoạt tài khoản chưa
Tab **Học viên** → bảng **Danh sách lớp** → cột **Kích hoạt**: em nào đã đăng nhập ít nhất một lần (hoặc đã nộp bài) và ngày vào gần nhất. Máy chủ ghi vào 2 cột **vao_dau**, **vao_cuoi** của trang **HocVien** (cột tự thêm, dữ liệu cũ giữ nguyên).
Cần `Code.gs` bản mới nhất (xem mục dưới, không cần chạy lại setup). Đăng nhập trước khi cập nhật không được ghi lại: em chưa nộp bài sẽ hiện "Chưa đăng nhập" tới lần mở web tiếp theo.

## Sửa mã máy chủ về sau
Khi `Code.gs` có bản mới: dán lại vào Apps Script → Lưu → **Triển khai → Quản lý triển khai → ✏️ → Phiên bản: Phiên bản mới → Triển khai**. URL giữ nguyên.

## Bật chấm Speaking bằng AI (bài Speaking Mock Test)
_Cùng khoá này dùng để chấm bài **Đề Writing cuối khóa** (`de-viet/`) và bài **Viết theo tuần** từ 150 từ: chỉ cần dán `Code.gs` bản mới nhất và triển khai phiên bản mới (bước 2 và 4)._
Chưa bật thì bài vẫn chạy, nhưng điểm chỉ là ước tính tự động. Bật để AI nghe giọng học viên và chấm 4 tiêu chí theo band descriptors (miễn phí trong hạn mức của Google).
1. Vào <https://aistudio.google.com/apikey> bằng Gmail của trung tâm → **Create API key** → copy khoá.
2. Apps Script: dán lại `Code.gs` bản mới nhất (như mục "Sửa mã máy chủ về sau") và **Lưu**.
3. Apps Script → ⚙️ **Cài đặt dự án** → kéo xuống **Thuộc tính tập lệnh** → **Thêm thuộc tính**: tên `GEMINI_KEY`, giá trị = khoá vừa copy → **Lưu**.
4. **Triển khai → Quản lý triển khai → ✏️ → Phiên bản mới → Triển khai.** (Ai có quyền truy cập phải là **Bất kỳ ai**.)
5. Chạy thử: lần đầu Apps Script có thể hỏi thêm quyền "kết nối dịch vụ bên ngoài" → Cho phép.

Tuỳ chọn: `AI_LIMIT` (số lần chấm mỗi tài khoản mỗi ngày, mặc định 30, mỗi bài thi dùng 3 lần), `GEMINI_MODEL` (mặc định `gemini-flash-latest`), `GEMINI_MODEL_2` (model dự phòng cho lần gọi cuối khi model chính quá tải; bỏ trống = không dùng).
Google báo quá tải (503) thì máy chủ tự gọi lại tối đa 4 lần, trang Speaking tự chấm lại thêm 2 lần (sau 30 và 90 giây).
Lưu ý: ghi âm của học viên được gửi tới Google để chấm. Với khoá miễn phí, Google có thể dùng dữ liệu để cải thiện sản phẩm; muốn tránh thì bật thanh toán cho dự án Google Cloud của khoá.

## Lưu ghi âm bài Nói vào Google Drive (mọi bài Speaking)
Khi học viên đã đăng nhập ghi âm (bài Nói theo tuần, Speaking Mock Test, đề Speaking cuối khoá), file mp3 được lưu vào Google Drive của tài khoản chạy Apps Script, thư mục **IVY Siêu tốc – Ghi âm / <tên lớp>**. Mỗi câu giữ bản ghi mới nhất (ghi lại thì bản cũ vào Thùng rác). Danh sách nằm ở trang **GhiAm** của Sheet: câu hỏi, số giây, bản ghi chữ, lỗi đã sửa, điểm 4 tiêu chí.
Cô nghe lại trên trang Giáo viên: **Bảng điểm** → bấm vào ô điểm của em → mục **🎙 Ghi âm** → **▶ Nghe**.

Bật (làm 1 lần sau khi dán `Code.gs` mới):
1. Apps Script: chọn hàm **capQuyenDrive** → **▶ Chạy** → **Xem xét quyền** → chọn tài khoản → **Nâng cao → Đi tới …** → **tích đủ mọi ô quyền** (nhất là Google Drive) → **Tiếp tục**. Nhật ký thực thi hiện "OK – đã có quyền Google Drive" là được.
   Web báo "Bạn không có quyền thực hiện lệnh gọi DriveApp…" nghĩa là bước này chưa làm hoặc còn ô chưa tích.
2. **Triển khai → Quản lý triển khai → ✏️ → Phiên bản mới → Triển khai.**

Có `GEMINI_KEY` thì mỗi câu ở bài Nói theo tuần được AI nghe lại: ghi bản chữ, sửa ngữ pháp + phát âm, chấm 4 tiêu chí, viết bản nâng cấp. Chưa có thì web dùng chữ trình duyệt nghe được (Chrome/Edge máy tính) và ước tính điểm.

## Giao từng phần theo tuần
Trang Giáo viên → tab **Giao bài** → **☑ Giao từng phần theo tuần**: chọn tuần, kỹ năng, bấm các phần muốn giao (Từ vựng, Pre-, bài chính, Post-, Vocabulary Test, đề cuối khóa…), chọn hạn nộp rồi giao một lượt. Dùng được với `Code.gs` đang chạy, không cần triển khai lại.

## Giao bài mới (bài tự soạn: ảnh, video, ghi âm, bài viết)
Trang Giáo viên → tab **📌 Giao bài** → **＋ Giao bài mới**: tên bài, link (không bắt buộc), hướng dẫn (link bấm được), cách nộp (Ảnh bài làm · Video · Ghi âm · Viết câu trả lời · Làm trên web), ảnh hướng dẫn (tối đa 10), ngày giờ giao (bỏ trống giờ = giao ngay; chọn giờ sau thì bài tự hiện đúng giờ), hạn nộp. Nút **Chọn từ kho bài tập Siêu tốc** gắn một bài có sẵn trên web (điểm tự chấm).
Học viên mở bài ở trang chủ → đọc hướng dẫn → nộp. Cô bấm **Xem bài nộp** để xem ảnh, video, nghe ghi âm, đọc bài viết, cho điểm /10 và nhận xét; học viên thấy điểm và nhận xét khi mở lại bài. Điểm vào **Bảng điểm** và **Báo cáo**.

Bật (làm 1 lần): dán `Code.gs` mới → **Lưu** → chạy hàm **setup** (thêm trang **BaiNop** và các cột mới cho **BaiGiao**; nếu Google hỏi quyền thì Cho phép) → **Triển khai → Quản lý triển khai → ✏️ → Phiên bản mới → Triển khai**.

File nằm trong Google Drive của tài khoản chạy Apps Script: **IVY Siêu tốc – Bài giao** (ảnh hướng dẫn) và **IVY Siêu tốc – Bài nộp / <tên lớp>** (bài học viên nộp). Để ảnh và video hiện được trên web, file được chia sẻ dạng "Ai có đường liên kết đều xem được" (đường liên kết chỉ hiện cho cô và em nộp bài). Video tối đa khoảng 25 MB.
