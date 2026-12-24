/* Tạo noi-cuoi-khoa/data.js, thư mục từng đề (dNN), danh sách câu cần thu âm (audio.json) và khối lessons.js.
 * Chạy từ gốc repo: node noi-cuoi-khoa/build.js (rồi chạy server tạo audio nếu đổi câu hỏi). */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), D = __dirname, V = "2";
const S = require("./src.js");
global.window = {}; eval(fs.readFileSync(path.join(ROOT, "noi-work-study", "data.js"), "utf8"));
const MK = window.MOCK, mock = {};
MK.p1.forEach((x) => (mock[x.a] = x.model)); MK.p2.forEach((x) => (mock[x.a] = x.model));
const fix = (m) => (m.startsWith("@mock:") ? mock[m.slice(6)] || (() => { throw new Error("Không có " + m); })() : m);
const pad = (n) => String(n).padStart(2, "0");

const topics = {};
for (const [k, t] of Object.entries(S.topics)) topics[k] = { name: t.name, qs: t.qs.map(([q, m], i) => ({ q, a: "q-" + k + "-" + (i + 1), model: fix(m) })) };
const cards = S.cards.map((c, i) => ({ n: i + 1, a: "c-" + pad(i + 1), p1: c.p1, topic: c.topic, say: c.say, end: c.end, model: fix(c.model) }));
const say = {
  "intro-work": "Good morning. My name is Emma, and I'm your examiner today. In this first part, I'd like to ask you some questions about yourself. Let's talk about what you do. Do you work or are you a student?",
  "intro-home": "Good morning. My name is Emma, and I'm your examiner today. In this first part, I'd like to ask you some questions about yourself. Let's talk about where you live.",
  "p2-intro": MK.say["p2-intro"], "p2-go": MK.say["p2-go"], "p2-stop": MK.say["p2-stop"], end: MK.say.end
};
say["intro-work"] = say["intro-work"].replace(" Do you work or are you a student?", "");
const lower = { work: "your work or studies", festival: "festivals", friends: "friends", technology: "technology", sports: "sports", movies: "films", language: "languages", hobbies: "hobbies", home: "your home", weekend: "weekends", natural: "animals", food: "food" };
for (const k of Object.keys(topics)) say["t-" + k] = "Now, let's talk about " + lower[k] + ".";

fs.writeFileSync(path.join(D, "data.js"), `/* Tạo bởi noi-cuoi-khoa/build.js – sửa ở src.js. */
window.NCK = ${JSON.stringify({ topics, cards, say }, null, 1)};
window.NCK.make = function (n) {
  const N = window.NCK, c = N.cards[n - 1], p1 = [];
  c.p1.forEach((k) => N.topics[k].qs.forEach((x) => p1.push(Object.assign({ topic: k }, x))));
  window.SC_W = { 1: 0.4, 2: 0.6, 3: 0 };
  return { id: "noi-cuoi-khoa/d" + String(n).padStart(2, "0"), kick: "Luyện thi cuối khóa · Speaking · Đề " + n, title: c.topic.replace(/\\.$/, ""),
    audio: "../a/", base: "../", introA: "intro-" + c.p1[0], p1Names: c.p1.map((k) => N.topics[k].name),
    p1Time: 20, p2Prep: 60, p2Talk: 120, p3Time: 40, p1, p2: [c], p3: [], say: N.say };
};
`);
/* audio cần có */
const aud = Object.assign({}, say);
Object.values(topics).forEach((t) => t.qs.forEach((x) => (aud[x.a] = x.q)));
cards.forEach((c) => (aud[c.a] = "I'd like you to " + c.topic.charAt(0).toLowerCase() + c.topic.slice(1)));
fs.writeFileSync(path.join(D, "audio.json"), JSON.stringify(aud, null, 1));

const head = (title, body, up = "../") => `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | IVY Siêu tốc</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%23BB0000%22/><text x=%2250%22 y=%2268%22 font-size=%2248%22 font-family=%22Arial%22 font-weight=%22800%22 fill=%22white%22 text-anchor=%22middle%22>IVY</text></svg>">
<link rel="stylesheet" href="${up}style.css?v=${V}">
</head>
<body>
<header class="top"><div class="wrap"><a class="logo" href="${up}../"><span class="box">IVY</span><span class="name">SIÊU TỐC</span></a><a class="tag" href="${up}../luyen-thi/" style="color:#fff;text-decoration:none">🎯 Luyện thi cuối khóa</a></div></header>
${body}
</body>
</html>
`;
for (const c of cards) {
  const dir = path.join(D, "d" + pad(c.n)); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), head(`Speaking Đề ${c.n}`, `<main id="app" class="wrap"><p class="msg">Đang tải…</p></main>
<audio id="ex" preload="auto"></audio>
<script src="../../config.js?v=20261219b"></script>
<script src="../../st.js?v=20261219b"></script>
<script>ST.guard()</script>
<script src="../data.js?v=${V}"></script>
<script>window.MOCK = NCK.make(${c.n})</script>
<script src="../../ghi-am.js?v=1"></script>
<script src="../score.js?v=${V}"></script>
<script src="../app.js?v=${V}"></script>`));
}
/* trang danh sách */
fs.writeFileSync(path.join(D, "index.html"), head("Luyện thi Speaking cuối khóa", `<main class="wrap" id="list"></main>
<script src="../config.js?v=20261219b"></script><script src="../st.js?v=20261219b"></script>
<script src="data.js?v=${V}"></script>
<script>
(function(){const N=NCK,E=ST.esc,s=ST.get("hv"),gv=!!ST.get("gv")||location.hash==="#ivy-gv-check";
function draw(){const asg=(ST.get("asg")||{}).ids;const vis=(n)=>gv||ST.MO||!s||!asg||asg.indexOf("noi-cuoi-khoa/d"+String(n).padStart(2,"0"))>=0;
document.getElementById("list").innerHTML='<section style="margin:24px 0 8px"><p class="kick"><a href="../luyen-thi/'+location.hash+'">Luyện thi cuối khóa</a> · Speaking</p><h1 style="font-size:clamp(28px,4.5vw,40px)">Thi thử Speaking cuối khóa</h1><p class="msg">Bộ test Speaking cuối khoá: 18 đề, mỗi đề gồm Part 1 (2 chủ đề, 8 câu × 20 giây) + Part 2 (1 phút chuẩn bị, nói 2 phút). Giám khảo đọc câu hỏi, máy ghi âm, bấm giờ và chấm 4 tiêu chí.</p></section><div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr));display:grid;gap:10px">'+N.cards.filter(c=>vis(c.n)).map(c=>'<a class="chip" style="text-decoration:none" href="d'+String(c.n).padStart(2,"0")+'/'+location.hash+'"><span>🎙️</span><span><b>Đề '+c.n+' · '+E(c.topic)+'</b><br><small class="msg">Part 1: '+c.p1.map(k=>E(N.topics[k].name)).join(", ")+'</small></span></a>').join("")+'</div>';}
if(s&&ST.api()&&!gv)ST.call("hvData",{token:s.token}).then(draw,draw);else draw();})();
</script>`, ""));

/* lessons.js */
const LF = path.join(ROOT, "lessons.js");
let L = fs.readFileSync(LF, "utf8");
const A = "  /* >>> Luyện thi Speaking (tạo bởi noi-cuoi-khoa/build.js) */", Z = "  /* <<< Luyện thi Speaking */";
const lines = cards.map((c) => `  { id: "noi-cuoi-khoa/d${pad(c.n)}", skill: "Luyện thi cuối khóa · Speaking", ic: "🎙️", title: ${JSON.stringify("Speaking Đề " + c.n + " · " + ((t) => t[0].toUpperCase() + t.slice(1))(c.topic.replace(/^Describe |^Talk about /, "").replace(/\.$/, "")))}, sub: ${JSON.stringify("Part 1: " + c.p1.map((k) => topics[k].name).join(", ") + " · Part 2 cue card · ghi âm, bấm giờ, chấm 4 tiêu chí")} },`);
const block = [A, ...lines, Z].join("\n");
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
if (L.includes(A)) L = L.replace(new RegExp(esc(A) + "[\\s\\S]*?" + esc(Z)), block);
else L = L.replace("  /* >>> Đề cuối khóa Writing", block + "\n  /* >>> Đề cuối khóa Writing");
fs.writeFileSync(LF, L);
console.log(cards.length + " đề, " + Object.keys(aud).length + " file audio");
