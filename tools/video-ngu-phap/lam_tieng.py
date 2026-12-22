"""Bước 1: đọc kich-ban.json (tạo bởi kich-ban.js) -> tiếng (wav), mốc thời gian (timeline.json), phụ đề (vi.vtt).
Dùng: python3 lam_tieng.py <tuần> <thư mục tạm> <thư mục mô hình>
Mô hình: Supertonic 3 (lời giảng tiếng Việt), Kokoro bf_emma (câu ví dụ tiếng Anh). Xem README.md.
Cú pháp lời đọc: {từ tiếng Anh} · [chữ hiện|cách đọc] · @ = đọc cả câu ví dụ bằng giọng Anh."""
import hashlib, json, os, re, sys
import numpy as np, sherpa_onnx as so, soundfile as sf
from kokoro_onnx import Kokoro

W, TMP, M = sys.argv[1], sys.argv[2], sys.argv[3].rstrip("/") + "/"
SR, SID = 44100, 3
CACHE = os.path.join(TMP, "cache"); OUT = os.path.join(TMP, W)
os.makedirs(CACHE, exist_ok=True); os.makedirs(OUT, exist_ok=True)
_st = _ko = None

def supertonic(text, lang):
    global _st
    if _st is None:
        D = M + "sherpa-onnx-supertonic-3-tts-int8-2026-05-11/"
        _st = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=2, supertonic=so.OfflineTtsSupertonicModelConfig(
            duration_predictor=D + "duration_predictor.int8.onnx", text_encoder=D + "text_encoder.int8.onnx",
            vector_estimator=D + "vector_estimator.int8.onnx", vocoder=D + "vocoder.int8.onnx",
            tts_json=D + "tts.json", unicode_indexer=D + "unicode_indexer.bin", voice_style=D + "voice.bin"))))
    g = so.GenerationConfig(); g.sid = SID; g.num_steps = 10; g.speed = 1.05 if lang == "vi" else 0.95; g.extra["lang"] = lang
    a = _st.generate(text, g)
    return np.array(a.samples, dtype=np.float32), a.sample_rate

def kokoro(text):
    global _ko
    if _ko is None: _ko = Kokoro(M + "kokoro-v1.0.onnx", M + "voices-v1.0.bin")
    return _ko.create(text, voice="bf_emma", lang="en-gb", speed=0.9)

def trim(x, sr):
    e = np.where(np.abs(x) > 0.012)[0]
    return x[max(0, e[0] - int(.02 * sr)):e[-1] + int(.07 * sr)] if len(e) else x

def seg(kind, text):
    p = os.path.join(CACHE, hashlib.md5(f"{kind}|{SID}|{text}".encode()).hexdigest() + ".npy")
    if os.path.exists(p): return np.load(p)
    x, sr = kokoro(text) if kind == "ko" else supertonic(text, kind)
    x = trim(np.asarray(x, dtype=np.float32), sr)
    if sr != SR:
        n = int(len(x) * SR / sr); x = np.interp(np.arange(n) * sr / SR, np.arange(len(x)), x).astype(np.float32)
    v = x[np.abs(x) > .02]; r = np.sqrt((v ** 2).mean()) if len(v) else 1
    x = np.clip(x * (.13 / r), -.97, .97)
    np.save(p, x); return x

sil = lambda s: np.zeros(int(s * SR), dtype=np.float32)
plain = lambda s: re.sub(r"\[(.+?)\|.+?\]", r"\1", s).replace("{", "").replace("}", "").replace("V ing", "V-ing")

def speak(say, ex):
    """trả về (tiếng, [(phụ đề, t0, t1)], mốc bắt đầu câu ví dụ)"""
    out, caps, t, tex = [], [], 0.0, None
    def add(x):
        nonlocal t
        out.append(x); t += len(x) / SR
    for i, part in enumerate(say.split("@")):
        if i:
            if t: add(sil(.25))
            t0 = t; tex = t if tex is None else tex
            add(seg("ko", ex)); caps.append((ex, t0, t)); add(sil(.35))
        # tách theo câu để phụ đề ngắn
        for sent in re.findall(r"[^.!?…]+[.!?…]*", part):
            if not re.search(r"\w", sent): continue
            t0 = t
            sent0 = re.sub(r"Đáp án ([ABC])\b", r"Câu trả lời đúng là câu \1", sent)  # "Đáp án" máy đọc không rõ
            sp = re.sub(r"\[.+?\|(.+?)\]", r"\1", sent0)
            bits = re.split(r"\{(.+?)\}", sp)
            for j, b in enumerate(bits):
                if not re.search(r"\w", b):
                    if j and j < len(bits) - 1: add(sil(.12 if "," in b else .04))
                    continue
                if j % 2: add(seg("en", b.strip(" ,.") + "."))
                else:
                    last = j == len(bits) - 1
                    b = b.strip(" ,"); add(seg("vi", b if last and re.search(r"[.!?…]$", b) else b.rstrip(".") + ("." if last else ",")))
                add(sil(.05))
            caps.append((plain(sent).strip(), t0, t)); add(sil(.22))
    return (np.concatenate(out) if out else sil(0)), caps, tex

D = json.load(open(os.path.join(OUT, "kich-ban.json"), encoding="utf-8"))
audio, vtt, now = [], [], 0.0
def push(x):
    global now
    audio.append(x); now += len(x) / SR
def narr(say, ex=""):
    x, caps, tex = speak(say, ex); t0 = now
    vtt.extend((c, t0 + a, t0 + b) for c, a, b in caps); push(x)
    return t0, (t0 + tex if tex is not None else None)

clean = lambda s: s.replace("*", "")
for s in D["scenes"]:
    s["t0"] = now; push(sil(.7))
    if s["k"] == "quiz":
        s["tq"] = now; narr(s.get("ask", "Câu này chọn đáp án nào?"))
        s["tc"] = now; push(sil(5)); s["tr"] = now
        narr(s["why"])
        s["tf"] = now; narr("@", s["full"]) if s["full"] else None
    else:
        for it in s["items"]:
            ex = clean(it["d"].split("|")[0 if it["k"] == "ex" else 1]) if it["k"] in ("ex", "bad") else ""
            it["t"], it["tx"] = narr(it["say"], ex); it["e"] = now
            push(sil(.35))
    push(sil(.6)); s["t1"] = now
push(sil(1)); D["scenes"][-1]["t1"] = now; D["dur"] = now
sf.write(os.path.join(OUT, "a.wav"), np.concatenate(audio), SR, subtype="PCM_16")
json.dump(D, open(os.path.join(OUT, "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False)
f = lambda t: f"{int(t // 3600):02}:{int(t // 60) % 60:02}:{t % 60:06.3f}"
open(os.path.join(OUT, "vi.vtt"), "w", encoding="utf-8").write("WEBVTT\n\n" + "\n".join(f"{f(a)} --> {f(b)}\n{c}\n" for c, a, b in vtt))
print(W, f"{now:.0f}s", len(vtt), "câu phụ đề")
