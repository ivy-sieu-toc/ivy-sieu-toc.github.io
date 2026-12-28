/* Tạo de-viet/data.js, de-viet/<mã đề>/index.html, biểu đồ SVG đề luyện thêm và khối "Đề cuối khóa Writing" trong lessons.js.
 * Chạy từ gốc repo: node de-viet/build.js */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), D = __dirname, V = "4";
const S = require("./src.js");

const models = {};
for (const w of ["03", "04", "06", "09", "10", "11", "12", "14"]) {
  global.window = {};
  eval(fs.readFileSync(path.join(ROOT, "tuan-" + w, "data.js"), "utf8"));
  models[w] = window.LT_WEEK.viet.sections.find((s) => s.type === "essay").model;
}
const pad = (n) => String(n).padStart(2, "0");

/* Biểu đồ đường SVG cho đề tự soạn */
const COLORS = ["#c62828", "#1565c0", "#2e7d32", "#ef8f00"], DASH = ["", "8 5", "2 4", "12 4 2 4"];
function svg(c, title) {
  const W = 720, H = 420, L = 70, R = 170, T = 56, B = 60, w = W - L - R, h = H - T - B;
  const X = (i) => L + (w * i) / (c.x.length - 1), Y = (v) => T + h - (h * v) / c.max;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Arial, sans-serif" font-size="14"><rect width="${W}" height="${H}" fill="#fff"/>`;
  s += `<text x="${W / 2 - R / 2 + L / 2}" y="28" text-anchor="middle" font-size="17" font-weight="700">${title}</text>`;
  for (let v = 0; v <= c.max; v += c.step) s += `<line x1="${L}" x2="${L + w}" y1="${Y(v)}" y2="${Y(v)}" stroke="#ddd"/><text x="${L - 8}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  c.x.forEach((x, i) => (s += `<text x="${X(i)}" y="${T + h + 24}" text-anchor="middle">${x}</text>`));
  s += `<line x1="${L}" x2="${L}" y1="${T}" y2="${T + h}" stroke="#555"/><line x1="${L}" x2="${L + w}" y1="${T + h}" y2="${T + h}" stroke="#555"/>`;
  s += `<text transform="translate(18 ${T + h / 2}) rotate(-90)" text-anchor="middle">${c.unit}</text>`;
  c.series.forEach((se, k) => {
    const pts = se.v.map((v, i) => (v == null ? null : [X(i), Y(v)]));
    const seg = []; let cur = []; pts.forEach((p) => { if (p) cur.push(p); else { if (cur.length) seg.push(cur); cur = []; } }); if (cur.length) seg.push(cur);
    seg.forEach((g) => (s += `<polyline fill="none" stroke="${COLORS[k]}" stroke-width="3" ${DASH[k] ? `stroke-dasharray="${DASH[k]}"` : ""} points="${g.map((p) => p.join(",")).join(" ")}"/>`));
    pts.forEach((p) => p && (s += `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${COLORS[k]}"/>`));
    const ly = T + 20 + k * 28;
    s += `<line x1="${L + w + 18}" x2="${L + w + 52}" y1="${ly}" y2="${ly}" stroke="${COLORS[k]}" stroke-width="3" ${DASH[k] ? `stroke-dasharray="${DASH[k]}"` : ""}/><text x="${L + w + 58}" y="${ly + 5}">${se.name}</text>`;
  });
  return s + "</svg>";
}
/* Số liệu dạng chữ (gửi AI chấm khi đề là biểu đồ tự vẽ) */
const dataText = (c) => "Chart data (" + c.unit + "): " + c.series.map((se) => se.name + ": " + c.x.map((x, i) => x + "=" + (se.v[i] == null ? "no data" : se.v[i])).join(", ")).join(" | ");

const tests = [];
S.t1.forEach((t, i) => tests.push({ id: "t1-" + pad(i + 1), task: 1, n: i + 1, group: "set", title: t.title, prompt: t.prompt, img: "i/t1-" + pad(i + 1) + ".jpg", tips: t.tips || [], model: t.model || "" }));
S.t2.forEach((t, i) => tests.push({ id: "t2-" + pad(i + 1), task: 2, n: i + 1, group: "set", week: t.week, title: t.title, type: t.type, prompt: t.prompt, tips: [], model: t.model || (t.wk ? models[t.wk] : "") }));
S.extra1.forEach((t, i) => {
  const id = "x1-" + pad(i + 1);
  fs.writeFileSync(path.join(D, "i", id + ".svg"), svg(t.chart, t.title));
  tests.push({ id, task: 1, n: i + 1, group: "extra", title: t.title, prompt: t.prompt, img: "i/" + id + ".svg", data: dataText(t.chart), tips: t.tips || [], model: t.model || "" });
});
S.extra2.forEach((t, i) => tests.push({ id: "x2-" + pad(i + 1), task: 2, n: i + 1, group: "extra", week: t.week, title: t.title, type: t.type, prompt: t.prompt, tips: [], model: t.model || "" }));
tests.forEach((t) => { if (t.task === 2 && !t.model) throw new Error("Thiếu bài mẫu " + t.id); });

/* Lịch giao bộ đề dải đều 13 tuần chủ đề: Task 2 theo tuần của đề; Task 1 lần lượt 2 đề/tuần, 3 đề ở tuần không có Task 2 */
const WEEKS = [1, 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 14, 15];
const t2w = {}; tests.filter((t) => t.group === "set" && t.task === 2).forEach((t) => (t2w[t.week] = (t2w[t.week] || 0) + 1));
const t1 = tests.filter((t) => t.group === "set" && t.task === 1);
let spare = t1.length - WEEKS.length * 2, k = 0;
const plan = {};
for (const w of WEEKS) {
  let n = 2; if (spare > 0 && !t2w[w] && w !== 1) { n = 3; spare--; }
  plan[w] = t1.slice(k, k + n).map((t) => (t.week = w, t.id)); k += n;
}
if (k !== t1.length) throw new Error("Lịch Task 1 lệch: " + k);
tests.filter((t) => t.group === "set" && t.task === 2).forEach((t) => plan[t.week].push(t.id));

fs.writeFileSync(path.join(D, "data.js"), "/* Tạo bởi de-viet/build.js – sửa đề ở de-viet/src.js rồi chạy lại. */\nwindow.DV = " + JSON.stringify({ tests }, null, 1) + ";\n");

const HEAD = (title, up) => `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | IVY Siêu tốc</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap" rel="stylesheet">
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%23BB0000%22/><text x=%2250%22 y=%2268%22 font-size=%2248%22 font-family=%22Arial%22 font-weight=%22800%22 fill=%22white%22 text-anchor=%22middle%22>IVY</text></svg>">
<link rel="stylesheet" href="${up}dv.css?v=${V}">
</head><body>
<header class="top"><div class="wrap"><a class="logo" href="${up}../"><span class="box">IVY</span><span class="name">SIÊU TỐC</span></a><a class="tag" href="${up}../luyen-thi/">🎯 Luyện thi cuối khóa</a></div></header>
<main id="app" class="wrap"><p class="msg">Đang tải…</p></main>
<script src="${up}../config.js?v=20261221o"></script><script src="${up}../st.js?v=20261219b"></script>
<script src="${up}../viet.js?v=3"></script><script src="${up}data.js?v=${V}"></script><script src="${up}dv.js?v=${V}"></script>
`;
for (const t of tests) {
  fs.mkdirSync(path.join(D, t.id), { recursive: true });
  fs.writeFileSync(path.join(D, t.id, "index.html"), HEAD(`Writing Task ${t.task} · ${t.title}`, "../") + `<script>DV.page("${t.id}")</script>\n</body></html>\n`);
}
fs.writeFileSync(path.join(D, "index.html"), HEAD("Đề Writing cuối khóa", "") + `<script>DV.home()</script>\n</body></html>\n`);

/* lessons.js */
const name = (t) => (t.group === "set" ? "Đề " + t.n : "Đề thêm " + t.n) + " · " + t.title;
const sub = (t) => (t.task === 1 ? "Writing Task 1 · 20 phút · ít nhất 150 từ" : `Writing Task 2 · ${t.type} · 40 phút · ít nhất 250 từ`);
const skill = (t) => t.group === "set" ? "Luyện thi cuối khóa · Writing · Tuần " + t.week : "Luyện thi cuối khóa · Writing luyện thêm (sau bộ đề)";
const ordered = [].concat(...WEEKS.map((w) => plan[w].map((id) => tests.find((t) => t.id === id))), tests.filter((t) => t.group === "extra"));
const lines = ordered.map((t) => `  { id: "de-viet/${t.id}", skill: "${skill(t)}", ic: "${t.task === 1 ? "📈" : "📝"}", title: ${JSON.stringify(name(t))}, sub: ${JSON.stringify(sub(t))} },`);
const LF = path.join(ROOT, "lessons.js");
let L = fs.readFileSync(LF, "utf8");
const A = "  /* >>> Đề cuối khóa Writing (tạo bởi de-viet/build.js) */", Z = "  /* <<< Đề cuối khóa Writing */";
const block = [A, ...lines, Z].join("\n");
if (L.includes(A)) L = L.replace(new RegExp(A.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "[\\s\\S]*?" + Z.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")), block);
else L = L.replace("  /* >>> Luyện tập theo tuần", block + "\n  /* >>> Luyện tập theo tuần");
fs.writeFileSync(LF, L);
const LTF = path.join(ROOT, "luyen-tap", "lt.js");
let LT = fs.readFileSync(LTF, "utf8");
const PA = "  /* >>> DV_PLAN (tạo bởi de-viet/build.js) */", PZ = "  /* <<< DV_PLAN */";
const pblock = PA + "\n  const DV_PLAN = " + JSON.stringify(Object.fromEntries(WEEKS.map((w) => [w, plan[w].map((id) => { const t = tests.find((x) => x.id === id); return { id, t: (t.task === 1 ? "Task 1 · " : "Task 2 · ") + "Đề " + t.n + " · " + t.title }; })]))) + ";\n" + PZ;
if (!LT.includes(PA)) throw new Error("lt.js chưa có chỗ DV_PLAN");
LT = LT.replace(new RegExp(PA.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "[\\s\\S]*?" + PZ.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")), pblock);
fs.writeFileSync(LTF, LT);
console.log(WEEKS.map((w) => "T" + w + ":" + plan[w].join(",")).join("  "));
console.log(tests.length + " đề:", tests.map((t) => t.id).join(" "));
