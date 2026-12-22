"""Nghe lại a.wav bằng Whisper, so với phụ đề, in các đoạn khác nhiều. Dùng: python3 kiem_tra_tieng.py <thư mục tạm của tuần> <thư mục mô hình>"""
import difflib, re, sys, sherpa_onnx as so, soundfile as sf
O, M = sys.argv[1], sys.argv[2] + "/sherpa-onnx-whisper-turbo/turbo-"
r = so.OfflineRecognizer.from_whisper(encoder=M + "encoder.int8.onnx", decoder=M + "decoder.int8.onnx", tokens=M + "tokens.txt", language="vi", num_threads=2)
x, sr = sf.read(O + "/a.wav", dtype="float32"); 
s2 = lambda t: sum(float(a) * b for a, b in zip(t.split(":"), (3600, 60, 1)))
C = [(s2(a), s2(b), c) for a, b, c in re.findall(r"(\S+) --> (\S+)\n(.+)", open(O + "/vi.vtt", encoding="utf-8").read())]
C = [c for c in C if re.search("[à-ỹđ]", c[2], re.I)]  # chỉ nghe lời giảng tiếng Việt, câu ví dụ tiếng Anh do Kokoro đọc
n = lambda t: re.findall(r"[\w']+", t.lower())
import numpy as np
i = 0; tot = ok = 0
while i < len(C):
    j = i
    while j + 1 < len(C) and sum(c[1] - c[0] + .3 for c in C[i:j + 2]) < 26: j += 1
    s = r.create_stream(); s.accept_waveform(sr, np.concatenate([x[int(max(0, a - .05) * sr):int((b + .2) * sr)] for a, b, _ in C[i:j + 1]])); r.decode_stream(s)
    A, B = n(" ".join(c[2] for c in C[i:j + 1])), n(s.result.text)
    for op, a, b, c, d in difflib.SequenceMatcher(None, A, B, False).get_opcodes():
        tot += b - a
        if op == "equal": ok += b - a
        else: print(f"  {C[i][0]:.0f}s  [{' '.join(A[max(0,a-2):a])}] {' '.join(A[a:b])} -> {' '.join(B[c:d])}")
    i = j + 1
print(O, f"khớp {100 * ok / tot:.0f}%")
