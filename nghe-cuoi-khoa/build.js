/* Tạo đề Listening cuối khóa: nghe-cuoi-khoa/dNN/{index.html,data.js}, trang danh sách, khối lessons.js.
 * Nội dung ở nghe-cuoi-khoa/src/dNN.js; audio đề để ở dNN/audio.mp3. Chạy từ gốc repo: node nghe-cuoi-khoa/build.js */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), D = __dirname, V = "2", LTV = "17", CSSV = "8";
const pad = (n) => String(n).padStart(2, "0"), id = (T) => "nghe-cuoi-khoa/d" + pad(T.n);
const tests = fs.readdirSync(path.join(D, "src")).filter((f) => /^d\d\d\.js$/.test(f)).sort().map((f) => require(path.join(D, "src", f)));
const count = (T) => T.sections.filter((s) => s.w !== 0).reduce((n, s) => n + (s.items ? s.items.length : ((s.paras || []).join(" ").match(/\[\[/g) || []).length), 0);

const head = (title, body) => `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | IVY Siêu tốc</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%23BB0000%22/><text x=%2250%22 y=%2268%22 font-size=%2248%22 font-family=%22Arial%22 font-weight=%22800%22 fill=%22white%22 text-anchor=%22middle%22>IVY</text></svg>">
${body}
</body></html>
`;
const list = tests.map((T) => {
  const dir = path.join(D, "d" + pad(T.n)), c = count(T), title = "Listening Đề " + T.n + " · " + T.title;
  if (T.cho && T.cho.length && !process.argv.includes("--nhap")) throw new Error("Đề " + T.n + " còn thiếu đáp án: " + T.cho.join(", ") + " (thêm --nhap để dựng bản nháp)");
  if (c !== 10) throw new Error("Đề " + T.n + " có " + c + " câu");
  if (!fs.existsSync(path.join(dir, "audio.mp3"))) throw new Error("Đề " + T.n + " thiếu audio.mp3");
  const data = { exam: { id: id(T), title, kick: "Luyện thi cuối khóa · Listening · Đề " + T.n + " · " + T.topic, h1: "🎧 " + T.title, sub: T.sub, back: "nghe-cuoi-khoa/", backLabel: "Đề Listening cuối khóa" },
    color: T.color, color2: T.color2, soft: T.soft, nghe: { goal: T.goal, note: T.note, sections: T.sections } };
  fs.writeFileSync(path.join(dir, "data.js"), `/* Tạo bởi nghe-cuoi-khoa/build.js – sửa ở src/d${pad(T.n)}.js. */\nwindow.LT_WEEK = ${JSON.stringify(data, null, 1)};\n`);
  fs.writeFileSync(path.join(dir, "index.html"), head(title, `<link rel="stylesheet" href="../../luyen-tap/lt.css?v=${CSSV}">
</head><body>
<script src="../../config.js?v=20261221o"></script><script src="../../st.js?v=20261224c"></script><script src="../../luyen-tap/lt.js?v=${LTV}"></script>
<script src="data.js?v=${V}"></script><script>LT.page("nghe")</script>`));
  console.log(title + ": " + c + " câu");
  return { n: T.n, title: T.title, topic: T.topic, sub: T.sub, types: T.types };
});

fs.writeFileSync(path.join(D, "index.html"), head("Luyện thi Listening cuối khóa", `<link rel="stylesheet" href="../de-viet/dv.css?v=1">
<style>.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:10px;margin:14px 0 30px}.chip{display:flex;gap:12px;align-items:flex-start;background:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 6px 24px rgba(38,38,46,.06);text-decoration:none;color:inherit;border:2px solid transparent}.chip:hover{border-color:#e8b4b4}.chip .i{font-size:22px}.chip small{color:var(--muted)}</style>
</head><body>
<header class="top"><div class="wrap"><a class="logo" href="../"><span class="box">IVY</span><span class="name">SIÊU TỐC</span></a><a class="tag" href="../luyen-thi/" style="color:#fff;text-decoration:none">🎯 Luyện thi cuối khóa</a></div></header>
<main class="wrap" id="list"></main>
<script src="../config.js?v=20261221o"></script><script src="../st.js?v=20261224c"></script>
<script>
(function(){const L=${JSON.stringify(list)},E=ST.esc,s=ST.get("hv"),gv=!!ST.get("gv")||location.hash==="#ivy-gv-check",p=(n)=>String(n).padStart(2,"0");
function draw(){const asg=(ST.get("asg")||{}).ids;const vis=(n)=>gv||ST.MO||!s||!asg||asg.indexOf("nghe-cuoi-khoa/d"+p(n))>=0;
document.getElementById("list").innerHTML='<section style="margin:24px 0 8px"><p class="kick"><a href="../luyen-thi/'+location.hash+'">Luyện thi cuối khóa</a> · Listening</p><h1 style="font-size:clamp(28px,4.5vw,40px)">Luyện đề Listening cuối khóa</h1><p class="msg">Mỗi đề có audio và 10 câu Part 1, nộp bài là có điểm và đáp án ngay.</p></section><div class="cards">'+L.filter(x=>vis(x.n)).map(x=>'<a class="chip" href="d'+p(x.n)+'/'+location.hash+'"><span class="i">🎧</span><span><b>Đề '+x.n+' · '+E(x.title)+'</b><br><small>'+E(x.topic)+'</small><br><small>'+E(x.sub)+'</small></span></a>').join("")+'</div>';}
if(s&&ST.api()&&!gv)ST.call("hvData",{token:s.token}).then(draw,draw);else draw();})();
</script>`));

const LF = path.join(ROOT, "lessons.js");
let Ls = fs.readFileSync(LF, "utf8");
const A = "  /* >>> Luyện thi Listening (tạo bởi nghe-cuoi-khoa/build.js) */", Z = "  /* <<< Luyện thi Listening */";
const block = [A, ...list.map((x) => `  { id: "nghe-cuoi-khoa/d${pad(x.n)}", skill: "Luyện thi cuối khóa · Listening", ic: "🎧", title: ${JSON.stringify("Listening Đề " + x.n + " · " + x.title)}, sub: ${JSON.stringify(x.topic + " · Part 1 · 10 câu · " + x.types.join(", "))} },`), Z].join("\n");
if (Ls.includes(A)) Ls = Ls.slice(0, Ls.indexOf(A)) + block + Ls.slice(Ls.indexOf(Z) + Z.length);
else Ls = Ls.replace("  /* >>> Luyện thi Reading", () => block + "\n  /* >>> Luyện thi Reading");
fs.writeFileSync(LF, Ls);
