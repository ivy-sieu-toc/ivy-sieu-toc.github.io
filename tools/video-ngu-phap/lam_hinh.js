/* Bước 2: dựng hình từ timeline.json + khung.html, ghép với a.wav -> video.mp4, poster.jpg
   Dùng: node lam_hinh.js <thư mục tạm của tuần> <thư mục font> <thư mục ra> [giây,giây…: chỉ chụp thử] */
const fs = require("fs"), path = require("path"), { spawn } = require("child_process"), { once } = require("events");
const { chromium } = require("playwright");
const [, , IN, FONT, OUT, STILLS] = process.argv, FPS = 25;
(async () => {
  const D = JSON.parse(fs.readFileSync(path.join(IN, "timeline.json"), "utf8"));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto("file://" + path.join(__dirname, "khung.html"));
  const R = { vietnamese: "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB", latin: "U+0000-00FF,U+2000-206F,U+2190-2193,U+2212" };
  let css = "";
  for (const s of ["vietnamese", "latin"]) for (const w of [400, 600, 700, 800]) css += `@font-face{font-family:BVP;font-weight:${w};unicode-range:${R[s]};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONT, `be-vietnam-pro-${s}-${w}-normal.woff2`)).toString("base64")})}`;
  await p.addStyleTag({ content: css });
  await p.evaluate(async () => { await Promise.all([...document.fonts].map((f) => f.load())); });
  const over = await p.evaluate((d) => init(d), D); if (over.length) console.log(D.n, over.join(" · "));
  const shot = async (t, q = 90) => { await p.evaluate((t) => render(t), t); return p.screenshot({ type: "jpeg", quality: q }); };
  fs.mkdirSync(OUT, { recursive: true });
  if (STILLS) {
    const ts = STILLS === "all" ? D.scenes.map((s) => s.t1 - .1) : STILLS.split(",").map(Number);
    for (const [i, t] of ts.entries()) fs.writeFileSync(path.join(OUT, `s${String(i).padStart(2, "0")}.jpg`), await shot(t));
    return b.close();
  }
  fs.writeFileSync(path.join(OUT, "poster.jpg"), await shot(D.scenes[0].t1 - .1, 80));
  const mv = await p.evaluate(() => moves()), N = Math.ceil(D.dur * FPS);
  /* chỉ lưu khung khi hình đổi (và mỗi 2 giây một khung để tua cho mượt), ghép với thời lượng từng khung */
  const FR = path.join(IN, "khung"), list = []; fs.rmSync(FR, { recursive: true, force: true }); fs.mkdirSync(FR);
  let from = 0, n = 0, moving = true;
  const flush = (i) => { if (n) list.push(`file 'khung/${n}.jpg'`, `duration ${((i - from) / FPS).toFixed(2)}`); from = i; };
  for (let i = 0; i < N; i++) {
    const t = i / FPS, m = mv.some(([a, z]) => t >= a - .02 && t <= z + .06);
    if (m || moving || i - from >= FPS * 2) { flush(i); fs.writeFileSync(path.join(FR, ++n + ".jpg"), await shot(t)); }
    moving = m;
  }
  flush(N); list.push(`file 'khung/${n}.jpg'`); await b.close();
  fs.writeFileSync(path.join(IN, "khung.txt"), list.join("\n") + "\n");
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-i", path.join(IN, "khung.txt"), "-i", path.join(IN, "a.wav"),
    "-fps_mode", "vfr", "-c:v", "libx264", "-preset", "medium", "-tune", "stillimage", "-crf", "25", "-g", "60", "-pix_fmt", "yuv420p", "-threads", "2",
    "-af", "loudnorm=I=-17:TP=-1.5", "-ar", "44100", "-c:a", "aac", "-b:a", "80k", "-t", D.dur.toFixed(2), "-movflags", "+faststart", path.join(OUT, "video.mp4")], { stdio: ["ignore", "inherit", "inherit"] });
  const [code] = await once(ff, "close"); fs.rmSync(FR, { recursive: true, force: true });
  console.log(D.n, `${D.dur.toFixed(0)}s`, n, "khung", code ? "LỖI " + code : (fs.statSync(path.join(OUT, "video.mp4")).size / 1e6).toFixed(1) + " MB");
  process.exit(code);
})();
