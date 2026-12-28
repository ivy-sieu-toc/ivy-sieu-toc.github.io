/* Tạo đề Reading cuối khóa: doc-cuoi-khoa/dNN/{index.html,data.js}, trang danh sách, khối lessons.js.
 * Nội dung ở doc-cuoi-khoa/src/dNN.js (bài đọc tự soạn theo dạng đề IELTS, không chép đề Cambridge).
 * Chạy từ gốc repo: node doc-cuoi-khoa/build.js */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), D = __dirname, V = "1", LTV = "8", CSSV = "7";
const pad = (n) => String(n).padStart(2, "0");
const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];
const TYPE = { head: "Matching headings", tfng: "True / False / Not Given", ynng: "Yes / No / Not Given", mcq: "Multiple choice",
  info: "Matching information", feat: "Matching features", box: "Summary completion (word list)",
  summary: "Summary completion", notes: "Note completion", sentence: "Sentence completion", table: "Table completion", flow: "Flow-chart completion" };

const tests = fs.readdirSync(path.join(D, "src")).filter((f) => /^d\d\d\.js$/.test(f)).sort().map((f) => require(path.join(D, "src", f)));

function convert(T) {
  T.last = T.paras.map((p) => (p.match(/^([A-J])\|/) || [])[1]).filter(Boolean).pop();
  let q = 0; const sections = [], types = [];
  const range = (k) => { const a = q + 1; q += k; return a === q ? "Question " + a : "Questions " + a + "–" + q; };
  for (const s of T.q) {
    const label = TYPE[s.t === "gap" ? s.kind : s.t]; if (!types.includes(label)) types.push(label);
    if (s.t === "head") {
      const ok = s.items.map((x) => x[1]);
      sections.push({ type: "select", title: range(s.items.length) + " · " + label, inst: `The passage has paragraphs <b>A–${T.last}</b>. Choose the correct heading for each paragraph from the list of headings below. Write the correct number, <b>i–${ROMAN[s.heads.length - 1]}</b>.`,
        optsBox: `<h3>List of Headings</h3>${s.heads.map((h, i) => `<div><b>${ROMAN[i]}</b>&nbsp; ${h}</div>`).join("")}`,
        opts: s.heads.map((_, i) => ROMAN[i]), items: s.items.map(([p, a]) => ({ q: "<b>" + p + "</b>", a })) });
      ok.forEach((a) => { if (!ROMAN.slice(0, s.heads.length).includes(a)) throw new Error(T.n + " heading " + a); });
    } else if (s.t === "tfng" || s.t === "ynng") {
      sections.push({ type: "tfng", kind: s.t, title: range(s.items.length) + " · " + label,
        inst: s.t === "ynng" ? "Do the following statements agree with the <b>views of the writer</b> in the passage? Choose <b>YES</b>, <b>NO</b> or <b>NOT GIVEN</b>." : "Do the following statements agree with the information given in the passage? Choose <b>TRUE</b>, <b>FALSE</b> or <b>NOT GIVEN</b>.",
        items: s.items.map(([qq, a, ex]) => ({ q: qq, a, ex })) });
      s.items.forEach(([, a]) => { if (!(s.t === "ynng" ? ["YES", "NO", "NOT GIVEN"] : ["TRUE", "FALSE", "NOT GIVEN"]).includes(a)) throw new Error(T.n + " tfng " + a); });
    } else if (s.t === "mcq") {
      sections.push({ type: "mcq", title: range(s.items.length) + " · " + label, inst: "Choose the correct letter, <b>A, B, C or D</b>.", items: s.items });
    } else if (s.t === "info") {
      const L = "ABCDEFGHIJ".slice(0, "ABCDEFGHIJ".indexOf(T.last) + 1).split("");
      sections.push({ type: "select", title: range(s.items.length) + " · " + label, inst: `The passage has paragraphs <b>A–${T.last}</b>. Which paragraph contains the following information? Choose the correct letter, <b>A–${T.last}</b>.${s.items.length < L.length ? "" : ""} <i>NB You may use any letter more than once.</i>`,
        opts: L, items: s.items.map(([qq, a, ex]) => ({ q: qq, a, ex })) });
      s.items.forEach(([, a]) => { if (!L.includes(a)) throw new Error(T.n + " info " + a); });
    } else if (s.t === "feat") {
      const L = s.list.map((_, i) => String.fromCharCode(65 + i));
      sections.push({ type: "select", title: range(s.items.length) + " · " + label, inst: `Look at the following statements and the list of ${s.who || "people"} below. Match each statement with the correct ${s.one || "person"}, <b>A–${L[L.length - 1]}</b>. <i>NB You may use any letter more than once.</i>`,
        optsBox: `<h3>List of ${s.who ? s.who[0].toUpperCase() + s.who.slice(1) : "People"}</h3>${s.list.map((x, i) => `<div><b>${L[i]}</b>&nbsp; ${x}</div>`).join("")}`,
        opts: L, items: s.items.map(([qq, a, ex]) => ({ q: qq, a, ex })) });
      s.items.forEach(([, a]) => { if (!L.includes(a)) throw new Error(T.n + " feat " + a); });
    } else if (s.t === "box") {
      const L = s.list.map((_, i) => String.fromCharCode(65 + i)), lab = s.list.map((x, i) => L[i] + "  " + x);
      sections.push({ type: "select", title: range(s.items.length) + " · " + label, inst: `Complete the summary using the list of words, <b>A–${L[L.length - 1]}</b>, below.${s.h ? `<br><b>${s.h}</b>` : ""}`,
        optsBox: `<div class="bank" style="margin:0">${lab.map((x) => `<span>${x}</span>`).join("")}</div>`,
        opts: lab, items: s.items.map(([qq, a]) => { const i = s.list.indexOf(a); if (i < 0) throw new Error(T.n + " box " + a); return { q: qq.replace("___", "<b>__________</b>"), a: lab[i] }; }) });
    } else if (s.t === "gap") {
      const k = s.paras.join(" ").match(/\[\[/g).length;
      sections.push({ type: "gap", title: range(k) + " · " + label, inst: `Complete the ${s.kind === "flow" ? "flow-chart" : s.kind} below. Choose <b>${s.limit}</b> from the passage for each answer.${s.h ? `<br><b>${s.h}</b>` : ""}`, paras: s.paras });
    } else throw new Error("type " + s.t);
  }
  if (q !== 13) console.warn("! Đề " + T.n + " có " + q + " câu");
  const paras = T.paras.map((p) => { const m = p.match(/^([A-J])\|\s*/); return m ? `<span class="pl">${m[1]}</span>${p.slice(m[0].length)}` : p; });
  const words = T.paras.join(" ").replace(/^[A-J]\|/gm, "").split(/\s+/).length;
  return { q, types, words, data: {
    exam: { id: "doc-cuoi-khoa/d" + pad(T.n), title: "Reading Đề " + T.n + " · " + T.title, kick: "Luyện thi cuối khóa · Reading · Đề " + T.n + " · " + T.topic, h1: "📖 " + T.title,
      sub: "IELTS Reading · 1 bài đọc, " + q + " câu · 20 phút · " + types.join(" · "), back: "doc-cuoi-khoa/", backLabel: "Đề Reading cuối khóa", min: 20 },
    color: T.color, color2: T.color2, soft: T.soft,
    doc: { goal: "Làm bài như thi thật trong 20 phút: đọc lướt bài, làm câu hỏi theo thứ tự, chép đáp án đúng chính tả. Nộp bài để xem điểm và đáp án.",
      note: "Đồng hồ ở góc phải màn hình chỉ để em canh giờ, hết giờ vẫn nộp được.",
      passages: [{ title: T.title, paras }], sections } } };
}

const head = (title, body) => `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | IVY Siêu tốc</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap" rel="stylesheet">
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%23BB0000%22/><text x=%2250%22 y=%2268%22 font-size=%2248%22 font-family=%22Arial%22 font-weight=%22800%22 fill=%22white%22 text-anchor=%22middle%22>IVY</text></svg>">
${body}
</body></html>
`;
const list = [];
for (const T of tests) {
  const C = convert(T), dir = path.join(D, "d" + pad(T.n));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "data.js"), `/* Tạo bởi doc-cuoi-khoa/build.js – sửa ở src/d${pad(T.n)}.js. Bài đọc tự soạn (không chép đề Cambridge). */\nwindow.LT_WEEK = ${JSON.stringify(C.data, null, 1)};\n`);
  fs.writeFileSync(path.join(dir, "index.html"), head(C.data.exam.title, `<link rel="stylesheet" href="../../luyen-tap/lt.css?v=${CSSV}">
</head><body>
<script src="../../config.js?v=20261219b"></script><script src="../../st.js?v=20261219b"></script><script src="../../luyen-tap/lt.js?v=${LTV}"></script>
<script src="data.js?v=${V}"></script><script>LT.page("doc")</script>`));
  list.push({ n: T.n, week: T.week, topic: T.topic, title: T.title, types: C.types, words: C.words });
  console.log("Đề " + T.n + ": " + C.q + " câu, " + C.words + " từ · " + C.types.join(", "));
}

/* trang danh sách */
fs.writeFileSync(path.join(D, "index.html"), head("Luyện thi Reading cuối khóa", `<link rel="stylesheet" href="../de-viet/dv.css?v=1">
<style>.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:10px;margin:14px 0 30px}.chip{display:flex;gap:12px;align-items:flex-start;background:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 6px 24px rgba(38,38,46,.06);text-decoration:none;color:inherit;border:2px solid transparent}.chip:hover{border-color:#e8b4b4}.chip .i{font-size:22px}.chip small{color:var(--muted)}</style>
</head><body>
<header class="top"><div class="wrap"><a class="logo" href="../"><span class="box">IVY</span><span class="name">SIÊU TỐC</span></a><a class="tag" href="../luyen-thi/" style="color:#fff;text-decoration:none">🎯 Luyện thi cuối khóa</a></div></header>
<main class="wrap" id="list"></main>
<script src="../config.js?v=20261219b"></script><script src="../st.js?v=20261219b"></script>
<script>
(function(){const L=${JSON.stringify(list)},E=ST.esc,s=ST.get("hv"),gv=!!ST.get("gv")||location.hash==="#ivy-gv-check",p=(n)=>String(n).padStart(2,"0");
function draw(){const asg=(ST.get("asg")||{}).ids;const vis=(n)=>gv||ST.MO||!s||!asg||asg.indexOf("doc-cuoi-khoa/d"+p(n))>=0;
document.getElementById("list").innerHTML='<section style="margin:24px 0 8px"><p class="kick"><a href="../luyen-thi/'+location.hash+'">Luyện thi cuối khóa</a> · Reading</p><h1 style="font-size:clamp(28px,4.5vw,40px)">Luyện đề Reading cuối khóa</h1><p class="msg">13 đề theo 13 chủ đề của khóa, soạn theo dạng đề IELTS Cambridge: mỗi đề 1 bài đọc (khoảng 450–650 từ), 13 câu, làm trong 20 phút. Bài đọc bên trái, câu hỏi bên phải, nộp bài là có điểm và đáp án ngay.</p></section><div class="cards">'+L.filter(x=>vis(x.n)).map(x=>'<a class="chip" href="d'+p(x.n)+'/'+location.hash+'"><span class="i">📖</span><span><b>Đề '+x.n+' · '+E(x.title)+'</b><br><small>Tuần '+x.week+' · '+E(x.topic)+'</small><br><small>'+E(x.types.join(" · "))+'</small></span></a>').join("")+'</div>';}
if(s&&ST.api()&&!gv)ST.call("hvData",{token:s.token}).then(draw,draw);else draw();})();
</script>`));

/* lessons.js */
const LF = path.join(ROOT, "lessons.js");
let Ls = fs.readFileSync(LF, "utf8");
const A = "  /* >>> Luyện thi Reading (tạo bởi doc-cuoi-khoa/build.js) */", Z = "  /* <<< Luyện thi Reading */";
const block = [A, ...list.map((x) => `  { id: "doc-cuoi-khoa/d${pad(x.n)}", skill: "Luyện thi cuối khóa · Reading · Tuần ${x.week}", ic: "📖", title: ${JSON.stringify("Reading Đề " + x.n + " · " + x.title)}, sub: ${JSON.stringify(x.topic + " · 13 câu · 20 phút · " + x.types.join(", "))} },`), Z].join("\n");
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
if (Ls.includes(A)) Ls = Ls.replace(new RegExp(esc(A) + "[\\s\\S]*?" + esc(Z)), block);
else Ls = Ls.replace("  /* >>> Luyện thi Speaking", block + "\n  /* >>> Luyện thi Speaking");
fs.writeFileSync(LF, Ls);
console.log(list.length + " đề Reading");
