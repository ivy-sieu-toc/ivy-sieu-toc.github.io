# Video bài giảng Ngữ pháp

Mỗi tuần có `tuan-XX/grammar/video.mp4` + `poster.jpg` + `vi.vtt` (phụ đề), khai báo ở `grammar.video` trong `tuan-XX/data.js`; `luyen-tap/lt.js` hiện video ngay trước bài luyện tập.

Sửa nội dung: sửa `kich-ban/wXX.js`, rồi chạy (thư mục tạm `T`, mô hình `M`, font `F`):

    node kich-ban.js XX T && python3 lam_tieng.py XX T M && node lam_hinh.js T/XX F ../../tuan-XX/grammar && cp T/XX/vi.vtt ../../tuan-XX/grammar/
    python3 kiem_tra_tieng.py T/XX M    # nghe lại bằng Whisper, in chỗ đọc chưa rõ

Sau đó tăng số `?v=` của video trong `tuan-XX/data.js`.

- Cần: `ffmpeg`, Node + `playwright`, `pip install sherpa-onnx kokoro-onnx soundfile numpy`.
- `M`: `sherpa-onnx-supertonic-3-tts-int8-2026-05-11` (release `tts-models`) và `sherpa-onnx-whisper-turbo` (release `asr-models`) của k2-fsa/sherpa-onnx; `kokoro-v1.0.onnx`, `voices-v1.0.bin` (release `model-files-v1.0` của thewh1teagle/kokoro-onnx).
- `F`: thư mục `files/` của gói npm `@fontsource/be-vietnam-pro`.
- Lời đọc: `{từ tiếng Anh}` đọc giọng Anh, `[chữ hiện|cách đọc]`, `@` đọc cả câu ví dụ. Giọng giảng: Supertonic 3 (sid 3); giọng câu ví dụ: Kokoro `bf_emma`.
