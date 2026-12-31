/* IVY Siêu tốc – bộ dựng trang luyện tập theo tuần.
   Mỗi tuần: tuan-XX/data.js đặt window.LT_WEEK = {...}; mỗi kỹ năng: tuan-XX/<kỹ năng>/index.html gọi LT.page('<kỹ năng>').
   Đáp án ô trống: [[đáp án|cách viết khác]]. Giáo viên xem đáp án: thêm #ivy-gv-check vào cuối link. */
(function () {
  const SK = {
    vocab: { ic: "📚", vi: "Từ vựng", en: "Vocabulary" },
    grammar: { ic: "🧩", vi: "Ngữ pháp", en: "Grammar" },
    nghe: { ic: "🎧", vi: "Nghe", en: "Listening" },
    nghe2: { ic: "🎧", vi: "Nghe 2", en: "Listening 2" },
    nghe3: { ic: "🎧", vi: "Nghe 3", en: "Listening 3" },
    doc: { ic: "📖", vi: "Đọc", en: "Reading" },
    noi: { ic: "🗣️", vi: "Nói", en: "Speaking" },
    viet: { ic: "✍️", vi: "Viết", en: "Writing" }
  };
  const ORDER = ["vocab", "grammar", "nghe", "nghe2", "nghe3", "doc", "noi", "viet"];
  /* bài lẻ (thư mục riêng ở gốc site) gắn vào tuần có topic + dạng bài tương ứng */
  const EXTRA = {
    5: [{ id: "nghe-job-details", sk: "nghe", ic: "💼", t: "Job Details", s: "Cambridge 18 · Test 4 · Part 1 · Notes + chép chính tả" },
        { id: "noi-work-study", sk: "noi", ic: "🎙️", t: "Speaking Mock Test · Work & Study", s: "Thi thử Part 1–2–3 · ghi âm, bấm giờ" }],
    9: [{ id: "nghe-transport", sk: "nghe", ic: "🚌", t: "Transport Survey", s: "Part 1 · Form completion + chép chính tả" }],
    14: [{ id: "doc-here-today", sk: "doc", ic: "🧊", t: "Here today, gone tomorrow", s: "Complete IELTS 4–5 · Unit 8 · TFNG + Matching" }]
  };
  /* >>> DV_PLAN (tạo bởi de-viet/build.js) */
  const DV_PLAN = {"1":[{"id":"t1-01","t":"Task 1 · Đề 1 · CO2 emissions per person"},{"id":"t1-02","t":"Task 1 · Đề 2 · Overseas visitors to three areas"}],"2":[{"id":"t1-03","t":"Task 1 · Đề 3 · Goods transported in the UK"},{"id":"t1-04","t":"Task 1 · Đề 4 · Tourists to Scotland's attractions"},{"id":"t1-05","t":"Task 1 · Đề 5 · Rubber duck exports"}],"3":[{"id":"t1-06","t":"Task 1 · Đề 6 · Unemployment rates"},{"id":"t1-07","t":"Task 1 · Đề 7 · Spending on phone services"},{"id":"t2-01","t":"Task 2 · Đề 1 · Endangered species"}],"4":[{"id":"t1-08","t":"Task 1 · Đề 8 · Coffee production"},{"id":"t1-09","t":"Task 1 · Đề 9 · Single men"},{"id":"t2-02","t":"Task 2 · Đề 2 · Video games for children"},{"id":"t2-03","t":"Task 2 · Đề 3 · Computer games and children"}],"5":[{"id":"t1-10","t":"Task 1 · Đề 10 · Participation in four sports"},{"id":"t1-11","t":"Task 1 · Đề 11 · Australian exports"},{"id":"t1-12","t":"Task 1 · Đề 12 · Music concert attendance"}],"6":[{"id":"t1-13","t":"Task 1 · Đề 13 · Spending on roads and transport"},{"id":"t1-14","t":"Task 1 · Đề 14 · Tourists to a Caribbean island"},{"id":"t2-04","t":"Task 2 · Đề 4 · Traditional festivals"}],"9":[{"id":"t1-15","t":"Task 1 · Đề 15 · Appliances and housework"},{"id":"t1-16","t":"Task 1 · Đề 16 · Australian school leavers"},{"id":"t2-05","t":"Task 2 · Đề 5 · Public transport vs private vehicles"}],"10":[{"id":"t1-17","t":"Task 1 · Đề 17 · Share of world population"},{"id":"t1-18","t":"Task 1 · Đề 18 · Mobile phone features"},{"id":"t2-06","t":"Task 2 · Đề 6 · Children's fitness"}],"11":[{"id":"t1-19","t":"Task 1 · Đề 19 · UK adults using the Internet daily"},{"id":"t1-20","t":"Task 1 · Đề 20 · Weekly spending of families"},{"id":"t2-07","t":"Task 2 · Đề 7 · Teamwork"}],"12":[{"id":"t1-21","t":"Task 1 · Đề 21 · Age of first-time mothers"},{"id":"t1-22","t":"Task 1 · Đề 22 · Internet users in Taiwan"},{"id":"t2-08","t":"Task 2 · Đề 8 · Online vs real-life courses"}],"13":[{"id":"t1-23","t":"Task 1 · Đề 23 · International university applicants"},{"id":"t1-24","t":"Task 1 · Đề 24 · Eating five portions a day"},{"id":"t1-25","t":"Task 1 · Đề 25 · Company donations to charity"}],"14":[{"id":"t1-26","t":"Task 1 · Đề 26 · Vehicle production time"},{"id":"t1-27","t":"Task 1 · Đề 27 · Football match attendance"},{"id":"t2-09","t":"Task 2 · Đề 9 · Pollution"}],"15":[{"id":"t1-28","t":"Task 1 · Đề 28 · Households owning electronic devices"},{"id":"t1-29","t":"Task 1 · Đề 29 · Magazine sales"},{"id":"t2-10","t":"Task 2 · Đề 10 · Problems in big cities"}]};
  /* <<< DV_PLAN */
  /* >>> KN_PLAN (tạo bởi luyen-tap/build-kn.js): số từ/câu của các phần luyện kỹ từng kỹ năng */
  const KN_PLAN = {"1":{"nghe":{"tu":12,"pre":18,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":12,"pre":14,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d01","t":"Đề 1 · Drawing the City"}]},"noi":{"tu":13,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":12,"pre":10,"pre2":20,"post":9,"test":12,"main":["viet"]}},"2":{"nghe":{"tu":10,"pre":24,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":12,"pre":8,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d02","t":"Đề 2 · Football at Walking Pace"}]},"noi":{"tu":11,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":10,"pre":10,"pre2":20,"post":10,"test":12,"main":["viet"]}},"3":{"nghe":{"tu":12,"pre":24,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":14,"pre":14,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d03","t":"Đề 3 · The Asian Unicorn"}]},"noi":{"tu":12,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":14,"pre":16,"pre2":20,"post":10,"test":12,"main":["viet"]}},"4":{"nghe":{"tu":14,"pre":18,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":14,"pre":14,"post":8,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d04","t":"Đề 4 · Are Smartphones Really to Blame?"}]},"noi":{"tu":10,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":12,"pre":14,"pre2":20,"post":10,"test":12,"main":["viet"]}},"5":{"nghe":{"tu":13,"pre":18,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":14,"pre":14,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d05","t":"Đề 5 · Working Less, Achieving More?"}]},"noi":{"tu":10,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":10,"pre":14,"pre2":20,"post":10,"test":12,"main":["viet"]}},"6":{"nghe":{"tu":12,"pre":26,"test":12,"main":["nghe","nghe2","nghe3"]},"doc":{"tu":10,"pre":8,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d06","t":"Đề 6 · One Moon, Many Celebrations"}]},"noi":{"tu":14,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":11,"pre":15,"pre2":20,"post":10,"test":12,"main":["viet"]}},"9":{"nghe":{"tu":14,"pre":18,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":14,"pre":14,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d07","t":"Đề 7 · The Comeback of the Sleeper Train"}]},"noi":{"tu":13,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":14,"pre":14,"pre2":20,"post":10,"test":12,"main":["viet"]}},"10":{"nghe":{"tu":14,"pre":18,"post":22,"test":12,"main":["nghe"]},"doc":{"tu":14,"pre":14,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d08","t":"Đề 8 · Why Teenagers Can't Get Up in the Morning"}]},"noi":{"tu":13,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":12,"pre":15,"pre2":20,"post":10,"test":12,"main":["viet"]}},"11":{"nghe":{"tu":14,"pre":18,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":14,"pre":8,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d09","t":"Đề 9 · Talent: Born or Made?"}]},"noi":{"tu":13,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":14,"pre":10,"pre2":20,"post":10,"test":12,"main":["viet"]}},"12":{"nghe":{"tu":14,"pre":18,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":14,"pre":14,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d10","t":"Đề 10 · Classrooms Without Walls"}]},"noi":{"tu":13,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":13,"pre":15,"pre2":20,"post":10,"test":12,"main":["viet"]}},"13":{"nghe":{"tu":14,"pre":18,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":14,"pre":14,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d11","t":"Đề 11 · A Meal in Three Minutes"}]},"noi":{"tu":12,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":10,"pre":14,"pre2":20,"post":10,"test":12,"main":["viet"]}},"14":{"nghe":{"tu":14,"pre":18,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":14,"pre":14,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d12","t":"Đề 12 · Gardens in the Sky"}]},"noi":{"tu":14,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":14,"pre":10,"pre2":20,"post":10,"test":12,"main":["viet"]}},"15":{"nghe":{"tu":14,"pre":18,"post":24,"test":12,"main":["nghe"]},"doc":{"tu":14,"pre":14,"post":16,"test":12,"main":["doc"],"thi":[{"id":"doc-cuoi-khoa/d13","t":"Đề 13 · The Fifteen-Minute City"}]},"noi":{"tu":14,"shadow":8,"test":12,"main":["noi"]},"viet":{"tu":11,"pre":10,"pre2":20,"post":10,"test":12,"main":["viet"]}}};
  /* <<< KN_PLAN */
  const E = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const GV = () => location.hash === "#ivy-gv-check";
  const ROOT = () => (window.ST && ST.ROOT) || "../../";
  const slug = (s) => String(s).toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  const who = () => (window.ST && ST.who ? ST.who() : "");

  /* So khớp đáp án: không phân biệt hoa thường, dấu câu, khoảng trắng; 6.30 = 6:30; bỏ am/pm ở cuối */
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"')
      .replace(/(\d)\.(\d\d)/g, "$1:$2").replace(/[.,!?;:"()]+(?=\s|$)/g, "").replace(/^["'(]+/, "")
      .replace(/\s+/g, " ").trim().replace(/\s*(a\.?m|p\.?m)$/, "").trim();
  }
  function normSent(s) { return norm(s).replace(/-/g, " ").replace(/\bcan't\b|\bcan not\b/g, "cannot").replace(/n't\b/g, " not").replace(/[.,!?;:"]/g, "").replace(/\s+/g, " ").trim(); }
  const alts = (k) => String(k).split("|").map((x) => x.trim()).filter(Boolean);
  const first = (k) => alts(k)[0];

  /* ---------- luồng học: Tuần → Kỹ năng → Phần (làm lần lượt) ---------- */
  const FL = { nen: { ic: "📚", t: "Từ vựng & Ngữ pháp" }, nghe: { ic: "🎧", t: "Listening" }, doc: { ic: "📖", t: "Reading" }, noi: { ic: "🗣️", t: "Speaking" }, viet: { ic: "✍️", t: "Writing" } };
  const EN = { nghe: "Listening", doc: "Reading", noi: "Speaking", viet: "Writing" }, MAIN = { nghe: "Bài nghe", doc: "Bài đọc", noi: "Luyện nói", viet: "Bài viết" };
  const knId = (n, k, p) => "tuan-" + pad(n) + "/" + k + "-" + p;
  const url = (p, q) => ROOT() + p + (q ? "?" + q : "") + (GV() ? "#ivy-gv-check" : "");
  /* các phần của 1 kỹ năng trong 1 tuần: {p, ic, t, c: số lượng, d: việc cần làm, id | list: bài có sẵn, kn: trang luyện-kỹ-năng, plus: không tính vào tiến độ} */
  function parts(n, k) {
    const pre = "tuan-" + pad(n) + "/", P = KN_PLAN[n]; if (!P) return [];
    if (k === "nen") return [
      { p: "vocab", ic: "📚", t: "Từ vựng của tuần", c: "30 từ", d: "Học 30 từ theo chủ đề của tuần rồi làm bài tập.", id: pre + "vocab" },
      { p: "grammar", ic: "🧩", t: "Ngữ pháp", c: "", d: "Xem lại lý thuyết ngắn rồi làm bài tập ngữ pháp của tuần.", id: pre + "grammar" }];
    const S = P[k]; if (!S) return []; const L = [], kn = (p, o) => L.push(Object.assign({ p, kn: 1, aid: knId(n, k, p) }, o)); /* aid: mã bài khi cô giao riêng phần này */
    kn("tu", { ic: "📗", t: "Từ vựng", c: S.tu + " từ", d: `Học các từ sẽ gặp trong phần ${EN[k]} tuần này: nghe, xem nghĩa, kiểm tra nhanh.` });
    if (S.pre) kn("pre", { ic: { nghe: "🎧", doc: "🔎", viet: "✏️" }[k], t: "Pre-" + EN[k], c: S.pre + " câu", d: { nghe: "Nghe từ và câu ngắn, gõ lại đúng chính tả để quen âm trước khi nghe bài dài.", doc: "Đoán nghĩa từ trong câu và tập scanning trước khi đọc cả bài.", viet: "Luyện dùng từ và sắp ý vào dàn bài trước khi viết." }[k] });
    if (S.pre2) kn("pre2", { ic: "🖊️", t: "Pre-" + EN[k] + " 2", c: S.pre2 + " câu", d: "Viết câu hoàn chỉnh từ các từ gợi ý." });
    if (S.shadow) kn("shadow", { ic: "🎙️", t: "Shadowing", c: S.shadow + " câu", d: "Nghe giọng mẫu, nói theo và ghi âm từng câu." });
    S.main.forEach((x, i) => L.push({ p: "main" + (i || ""), ic: "📘", t: MAIN[k] + (S.main.length > 1 ? " " + (i + 1) : ""), c: "bài chính", d: "Bài chính của tuần. Nộp 1 lần, điểm tự gửi cho cô.", id: pre + x }));
    if (S.post) kn("post", { ic: "📝", t: "Post-" + EN[k], c: S.post + " câu", d: { nghe: "Nghe lại bài và chép những từ đã bỏ lỡ. Làm sau khi nộp bài nghe.", doc: "Đọc lại bài và điền từ vựng vào đúng chỗ. Làm sau khi nộp bài đọc.", viet: "Học từ và cách nối ý từ bài mẫu. Làm sau khi nộp bài viết." }[k] });
    kn("test", { ic: "🧪", t: "Vocabulary Test", c: S.test + " câu", d: "Kiểm tra lại từ vựng của kỹ năng này. Mỗi lần làm lại là một đề khác. Đạt từ 80% là thuộc." });
    const ex = (EXTRA[n] || []).filter((x) => x.sk === k);
    if (ex.length) L.push({ p: "them", ic: "➕", t: "Luyện thêm", c: ex.length + " bài", d: "Bài luyện thêm cùng chủ đề.", list: ex.map((x) => ({ id: x.id, ic: x.ic, t: x.t, s: x.s })), plus: 1 });
    const thi = k === "viet" ? (DV_PLAN[n] || []).map((x) => ({ id: "de-viet/" + x.id, ic: "✍️", t: x.t, s: "Bấm giờ như thi thật" })) : k === "doc" ? (S.thi || []).map((x) => ({ id: x.id, ic: "📖", t: x.t, s: "13 câu · 20 phút" })) : k === "noi" ? [{ id: "noi-cuoi-khoa", ic: "🎓", t: "Bộ đề Speaking cuối khóa", s: "18 đề Part 1 & 2 · ghi âm, bấm giờ" }] : [];
    if (thi.length) L.push({ p: "thi", ic: "🎯", t: "Đề cuối khóa", c: k === "noi" ? "18 đề" : thi.length + " đề", d: "Làm thử đề trong bộ đề thi cuối khóa.", list: thi, plus: 1 });
    return L;
  }
  const knUrl = (n, k, p) => url("luyen-ky-nang/", `t=${n}&k=${k}&p=${p}`);
  const hubUrl = (n, k, p) => url("tuan-" + pad(n) + "/", `k=${k}${p ? "&p=" + p : ""}`);
  const partUrl = (n, k, x) => x.kn ? knUrl(n, k, x.p) : x.id ? url(x.id + "/") : hubUrl(n, k, x.p);
  /* tiến độ lưu trên máy của học viên: điểm cao nhất của từng phần luyện, và bài chính đã nộp */
  const KNP = () => "ivyst-kn" + who();
  const knLoad = () => { try { return JSON.parse(localStorage.getItem(KNP()) || "{}") || {}; } catch (e) { return {}; } };
  function knSave(n, k, p, dung, tong) { const d = knLoad(), id = n + "/" + k + "/" + p, o = d[id] || { d: -1, n: 0 }; d[id] = { d: Math.max(o.d, dung), t: tong, n: o.n + 1 }; try { localStorage.setItem(KNP(), JSON.stringify(d)); } catch (e) {} }
  function partDone(n, k, x, extra) {
    if (x.kn) { const o = knLoad()[n + "/" + k + "/" + x.p]; return o ? { d: o.d, t: o.t } : extra ? extra(x.aid) : null; }
    if (!x.id) return null;
    if (extra && extra(x.id)) return extra(x.id);
    try { const d = JSON.parse(localStorage.getItem("ivyst-lt-w" + pad(n) + "-" + x.id.split("/")[1] + who()) || "null"); if (d && d.done && d.res) return { d: d.res.dung, t: d.res.tong }; if (d && d.redo) return {}; } catch (e) {}
    return null;
  }
  const prog = (n, k, extra) => { const L = parts(n, k).filter((x) => !x.plus); return { d: L.filter((x) => partDone(n, k, x, extra)).length, t: L.length }; };
  const css = () => { if (document.getElementById("flcss")) return; const l = document.createElement("link"); l.id = "flcss"; l.rel = "stylesheet"; l.href = ROOT() + "luyen-tap/flow.css?v=1"; document.head.appendChild(l); };
  const chip = (tag, at, on, x, done) => `<${tag} ${at} class="fchip${on ? " on" : ""}${done ? " ok" : ""}"${on ? ' aria-current="true"' : ""}><span aria-hidden="true">${x.ic}</span> <b>${E(x.t)}</b>${x.c ? ` <small>${E(x.c)}</small>` : ""}${done ? ' <i title="Đã làm">✓</i>' : ""}</${tag}>`;
  /* thanh điều hướng trên trang bài */
  function flowNav(n, k, p) {
    if (!KN_PLAN[n]) return "";
    return `<nav class="flow" aria-label="Kỹ năng và phần"><div class="frow"><span class="flab">Kỹ năng</span>${Object.keys(FL).map((x) => chip("a", `href="${hubUrl(n, x)}"`, x === k, FL[x])).join("")}</div>
<div class="fbox"><span class="flab">Phần</span>${parts(n, k).map((x) => chip("a", `href="${partUrl(n, k, x)}"`, x.p === p, x, partDone(n, k, x))).join("")}</div></nav>`;
  }
  const nextPart = (n, k, p) => { const L = parts(n, k), i = L.findIndex((x) => x.p === p); return i >= 0 ? L[i + 1] : null; };
  /* bộ chọn Kỹ năng → Phần (trang chủ và trang tuần). o: {n, k, p, item(bài) → html, extra(id) → {d,t}|null, lock: chữ khoá, onpick} */
  function picker(el, o) {
    css();
    const n = o.n; let k = FL[o.k] ? o.k : "nen", p = o.p;
    const draw = () => {
      const L = parts(n, k), done = L.map((x) => partDone(n, k, x, o.extra));
      let i = L.findIndex((x) => x.p === p); if (i < 0) { i = L.findIndex((x, j) => !x.plus && !done[j]); if (i < 0) i = 0; }
      const x = L[i], d = done[i], main = L.filter((y) => !y.plus).length, best = d && d.t ? `${d.d}/${d.t}` : "";
      const rows = x.kn ? (o.lock ? `<div class="fitem"><span class="msg">🔒 ${E(o.lock)}</span></div>` : `<div class="fgo"><a class="fbtn" href="${knUrl(n, k, x.p)}">${d ? "Luyện lại" : "Bắt đầu"} →</a>${best ? `<span class="fbest">✓ Điểm cao nhất ${best}</span>` : ""}</div>`)
        : (x.list || [{ id: x.id }]).map((y) => o.item(y, d)).join("");
      el.innerHTML = `<div class="flow"><div class="frow" role="group" aria-label="Kỹ năng"><span class="flab">Kỹ năng</span>${Object.keys(FL).map((y) => { const g = prog(n, y, o.extra); return chip("button", `type="button" data-k="${y}"`, y === k, Object.assign({ c: g.d + "/" + g.t }, FL[y]), g.d === g.t); }).join("")}</div>
<div class="fbox" role="group" aria-label="Phần"><span class="flab">Phần</span>${L.map((y, j) => chip("button", `type="button" data-p="${y.p}"`, j === i, y, done[j])).join("")}</div>
<div class="fcardx"><p class="fstep">${x.plus ? "Luyện thêm" : `Phần ${i + 1}/${main}`} · ${E(FL[k].t)}</p><h3>${x.ic} ${E(x.t)}</h3><p>${E(x.d)}</p>${rows}</div></div>`;
      el.querySelectorAll("[data-k]").forEach((b) => b.onclick = () => { k = b.dataset.k; p = null; draw(); el.querySelector(`[data-k="${k}"]`).focus(); if (o.onpick) o.onpick(k, p); });
      el.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => { p = b.dataset.p; draw(); el.querySelector(`[data-p="${p}"]`).focus(); if (o.onpick) o.onpick(k, p); });
    };
    draw();
  }

  /* ---------- khung trang ---------- */
  /* Nút quay lại trang cấp trên (luôn về đúng trang đó, không phụ thuộc lịch sử trình duyệt) */
  const back = (href, label) => `<a class="back" href="${href}${GV() ? "#ivy-gv-check" : ""}">← Quay lại ${E(label)}</a>`;
  function shell(W, skill) {
    if (W.nghe2) Object.assign(SK.nghe, { vi: "Nghe 1", en: "Listening 1" }); /* tuần có nhiều bài Nghe */
    css();
    const s = skill ? SK[skill] : null, base = ROOT() + "tuan-" + pad(W.n) + "/", gv = GV() ? "#ivy-gv-check" : "";
    document.documentElement.style.setProperty("--acc", W.color || "#0e6672");
    if (W.color2) document.documentElement.style.setProperty("--acc2", W.color2);
    if (W.soft) document.documentElement.style.setProperty("--soft", W.soft);
    document.title = (s ? s.en + " · " : "") + "Tuần " + W.n + " – " + W.topic + " | IVY Siêu tốc";
    if (W.exam) {
      const X = W.exam;
      document.title = X.title + " | IVY Siêu tốc";
      document.body.innerHTML = `
<header class="top"><div class="wrap"><a class="logo" href="${ROOT()}${gv}"><span class="box">IVY</span><span class="name">SIÊU TỐC</span></a><span class="sp"></span><a class="wk" style="color:#fff" href="${ROOT()}${X.back}${gv}">${E(X.backLabel)}</a></div></header>
<section class="hero"><div class="wrap">
 ${back(ROOT() + X.back, X.backLabel)}
 <p class="kick">${E(X.kick)}</p>
 <h1>${E(X.h1)}</h1>
 <p>${E(X.sub || "")}</p>
</div></section>
<main class="wrap" id="main"></main>
${X.min ? `<div class="timer" id="timer" role="timer" aria-live="off"></div>` : ""}
<a class="home" href="${ROOT()}${gv}">⚡ IVY Siêu tốc</a>`;
      if (GV()) document.body.classList.add("gvm");
      return document.getElementById("main");
    }
    /* bài đang mở thuộc kỹ năng nào, phần nào */
    const kn = s && s.kn, fk = kn ? kn.k : skill === "vocab" || skill === "grammar" ? "nen" : (skill || "").replace(/\d$/, ""), fp = kn ? kn.p : fk === "nen" ? skill : (parts(W.n, fk).find((x) => x.id === "tuan-" + pad(W.n) + "/" + skill) || {}).p;
    setTimeout(() => document.querySelectorAll("nav.flow .on").forEach((x) => { const b = x.parentNode; b.scrollLeft = x.offsetLeft - b.offsetLeft - 12; }), 300); /* điện thoại: cuộn ngang tới mục đang mở */
    document.body.innerHTML = `
<header class="top"><div class="wrap"><a class="logo" href="${ROOT()}${gv}"><span class="box">IVY</span><span class="name">SIÊU TỐC</span></a><span class="sp"></span><a class="wk" style="color:#fff" href="${ROOT()}luyen-tap/${gv}">Luyện tập 14 tuần</a></div></header>
<section class="hero"><div class="wrap">
 ${s ? back(base + "?k=" + fk, "Tuần " + W.n) : back(ROOT() + "luyen-tap/", "danh sách tuần")}
 <p class="kick">Tuần ${W.n} · ${E(W.topic)}</p>
 <h1>${kn ? s.ic + " " + s.en + " · " + s.vi : s ? s.ic + " " + s.en + " – " + s.vi : "Tuần " + W.n + ": " + E(W.topic)}</h1>
 <p>${s ? E((W[skill] && W[skill].sub) || "") : "Ngữ pháp: " + E(W.grammarTitle || "")}</p>
</div></section>
${s ? `<div class="wrap">${flowNav(W.n, fk, fp)}</div>` : ""}
<main class="wrap" id="main"></main>
<a class="home" href="${ROOT()}${gv}">⚡ IVY Siêu tốc</a>`;
    if (GV()) document.body.classList.add("gvm");
    return document.getElementById("main");
  }

  /* ---------- trang tổng của tuần ---------- */
  function hub() {
    const W = window.LT_WEEK, m = shell(W, null);
    const q = new URLSearchParams(location.search);
    m.innerHTML = `<div id="flow"></div>
<details class="card goal"><summary><h2 style="display:inline">Mục tiêu tuần ${W.n} (outcomes)</h2></summary><ul>${ORDER.filter((k) => W[k]).map((k) => `<li><b>${SK[k].vi}:</b> ${E(W[k].goal || "")}</li>`).join("")}</ul></details>`;
    picker(document.getElementById("flow"), { n: W.n, k: q.get("k"), p: q.get("p"),
      item: (y, d) => { const w = W[y.id.split("/")[1]];
        return `<a class="fitem" href="${url(y.id + "/")}"><span><b>${E(y.t || (w ? "Tuần " + W.n + " · " + SK[y.id.split("/")[1]].en : ""))}</b><small>${E(y.s || (w ? w.sub : "") || "")}</small></span>${d && d.t ? `<span class="fbest">✓ Đã nộp ${d.d}/${d.t}</span>` : ""}<span class="fbtn">${d ? "Xem lại" : "Làm bài"} →</span></a>`; },
      onpick: (k, p) => { try { history.replaceState(null, "", "?k=" + k + (p ? "&p=" + p : "") + location.hash); } catch (e) {} } });
  }
  const key = (W, skill) => (W.exam ? "ivyst-" + W.exam.id.replace(/\//g, "-") : "ivyst-lt-w" + pad(W.n) + "-" + skill) + who();

  /* ---------- trang kỹ năng ---------- */
  function page(skill) {
    const W = window.LT_WEEK, S = W[skill], m = shell(W, skill);
    const kn = SK[skill] && SK[skill].kn; /* phần luyện kỹ: chấm tại chỗ, không gửi điểm */
    const id = kn ? "luyen-ky-nang" : W.exam ? W.exam.id : "tuan-" + pad(W.n) + "/" + skill, KEY = key(W, skill);
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
    saved.v = saved.v || {};
    const items = []; let N = 0; const secs = S.sections || [];
    const knAsg = () => kn && window.ST && ((ST.get("asg") || {}).ids || []).includes(knId(W.n, kn.k, kn.p));
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };
    /* bài viết cả bài (từ 150 từ): chấm 4 tiêu chí IELTS (viet.js) */
    const minW = (sec) => ((sec.checks || []).find((c) => c.wc) || {}).wc || 0;
    const fi = kn ? -1 : secs.findIndex((x) => x.type === "essay" && minW(x) >= 150), full = fi < 0 ? null : secs[fi];
    /* mọi phần Writing và mọi bài "viết câu" (cả trong Ngữ pháp): chặn dán, canh rời trang (viet.js) */
    const viet = kn ? kn.k === "viet" : /^viet/.test(skill), canh = viet || secs.some((x) => x.type === "write" || x.type === "essay");
    const vb = !canh ? null : window.VB ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = ROOT() + "viet.js?v=5"; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    if (vb) vb.catch(() => {});
    let vguard = null;
    /* bài 2 bước (sec.buoc 1 | 2): bước 1 làm như thi thật, nộp là có điểm và gửi cô ngay; bước 2 mới mở, điểm vẫn là điểm bước 1 */
    const two = secs.some((x) => x.buoc === 2);

    function build() {
    let html = `<div class="card goal"><h2>Mục tiêu (outcomes)</h2><p style="margin:0">${E(S.goal || "")}</p>${S.note ? `<p class="msg" style="margin:6px 0 0">${S.note}</p>` : ""}</div>
${knAsg() ? `<div class="card"><b>📌 Cô đã giao phần này.</b> Em bấm <b>Chấm bài</b> ở cuối trang, điểm tự gửi cho cô. Làm lại thì cô thấy điểm cao nhất.</div>` : ""}
<div class="card who"${kn ? " hidden" : ""}><label for="name">Họ và tên</label><input class="name" id="name" type="text" autocomplete="name" placeholder="Nhập họ tên"><span class="msg">Làm xong bấm <b>Nộp bài</b> ở cuối trang (nộp 1 lần).</span></div>
<div class="score" id="score"></div>`;
    const body = !two ? secs.map((sec, i) => renderSec(sec, "s" + i)).join("") : [1, 2].map((b) => `<div class="buoc b${b}"${b === 2 ? " hidden" : ""}>${secs.map((sec, i) => (sec.buoc === b ? renderSec(sec, "s" + i) : "")).join("")}</div>`).join("");
    if (S.passages) {
      const ps = S.passages;
      html += `<div class="read"><article class="passage" id="passage">${ps.length > 1 ? `<div class="ptabs">${ps.map((p, i) => `<button data-p="${i}" class="${i ? "" : "on"}">${E(p.tab || "Text " + (i + 1))}</button>`).join("")}</div>` : ""}${ps.map((p, i) => `<div class="pp" data-p="${i}" ${i ? "hidden" : ""}><h2>${E(p.title)}</h2>${p.paras.map((t) => `<p>${t}</p>`).join("")}${p.src ? `<p class="msg">${E(p.src)}</p>` : ""}</div>`).join("")}</article><div>${body}</div></div>`;
    } else html += body;
    html += `<div class="card bar"><button class="btn" id="submit">${kn ? "✅ Chấm bài" : "📤 Nộp bài"}</button><span id="next"></span><button class="btn ghost" id="redo" hidden>${kn ? "🔁 Luyện lại" : "Làm lại (luyện thêm)"}</button><span class="msg" id="msg"></span></div>`;
    m.innerHTML = html;

    /* gắn sự kiện + khôi phục */
    m.querySelectorAll("[data-k]").forEach((el) => {
      const k = el.dataset.k, v = saved.v[k];
      if (el.type === "radio") { if (v === el.value) el.checked = true; el.addEventListener("change", () => { saved.v[k] = el.value; save(); }); }
      else if (el.type === "checkbox") { if (v) el.checked = true; el.addEventListener("change", () => { saved.v[k] = el.checked; save(); }); }
      else { if (v != null) el.value = v; el.addEventListener("input", () => { saved.v[k] = el.value; save(); }); }
    });
    const showP = (i) => { m.querySelectorAll(".ptabs button").forEach((x) => x.classList.toggle("on", x.dataset.p === String(i))); m.querySelectorAll(".pp").forEach((p) => p.hidden = p.dataset.p !== String(i)); };
    m.querySelectorAll(".ptabs button").forEach((b) => b.onclick = () => showP(b.dataset.p));
    m.querySelectorAll("section[data-sp]").forEach((s) => s.addEventListener("focusin", () => showP(s.dataset.sp)));
    wireFlash(m, W); wireShadow(m, saved, save); wireAudio(m); wireSpeak(m, saved, save, id); wireEssay(m, saved, save);
    const nameEl = document.getElementById("name");
    nameEl.value = saved.name || ""; nameEl.addEventListener("input", () => { saved.name = nameEl.value; save(); });
    if (window.ST) { ST.guard(); ST.fillName("#name"); }

    function lock(res, report) {
      document.body.classList.add("done"); if (vguard) vguard.refresh();
      m.querySelectorAll("input:not(.name),textarea,select").forEach((el) => el.disabled = true);
      m.querySelectorAll(".rec .b").forEach((b) => b.disabled = true);
      const pct = res.tong ? Math.round(100 * res.dung / res.tong) : 0;
      document.getElementById("score").innerHTML = `<div class="big">${saved.ai ? "Band " + res.dung : `${res.dung}<small> / ${res.tong}</small>`}</div><p>${E(saved.name || "")} · ${saved.ai ? "" : pct + "% · "}${saved.ai ? "Chấm theo 4 tiêu chí IELTS Writing, xem nhận xét ở cuối bài viết." : pct >= 80 ? "Rất tốt! 🎉" : pct >= 50 ? "Khá rồi, xem lại các câu sai nhé." : "Em xem lại đáp án và từ vựng rồi luyện lại nhé."}</p>${!full && roiText() ? `<p class="vb-log">${E(roiText())}</p>` : ""}<div class="tally">${res.marks.map((x) => `<i class="${x ? "y" : "x"}"></i>`).join("")}</div>`;
      document.getElementById("submit").disabled = true;
      document.getElementById("redo").hidden = false;
      document.getElementById("msg").textContent = report || kn ? "" : "Bài đã nộp.";
      if (!W.exam) { const k = kn ? kn.k : /^(vocab|grammar)$/.test(skill) ? "nen" : skill.replace(/\d$/, ""), me = kn ? kn.p : (parts(W.n, k).find((x) => x.id === id) || {}).p, nx = nextPart(W.n, k, me);
        const go = nx ? { h: partUrl(W.n, k, nx), t: "Phần tiếp theo: " + nx.t } : k === "nen" ? { h: hubUrl(W.n, "nghe"), t: "Sang Listening" } : { h: hubUrl(W.n, k), t: "Về Tuần " + W.n };
        document.getElementById("next").innerHTML = `<a class="btn nxt" href="${go.h}">${E(go.t)} →</a>`; }
    }
    function grade(b) {
      let dung = 0, tong = 0; const marks = [], lines = [];
      items.forEach((it) => {
        if (b && it.buoc !== b) return;
        const r = it.check(); const w = it.weight == null ? 1 : it.weight;
        it.mark(r);
        if (!w) { if (it.log) lines.push(it.log(r)); return; } /* phần khởi động: không tính điểm, chỉ ghi lại cho cô xem */
        tong += w; if (r.ok) dung += w; marks.push(!!r.ok);
        lines.push(`${it.n}. ${r.user || "–"}${r.ok ? " ✓" : r.key ? " ✗ → " + r.key : " ✗"}`);
        if (r.extra) lines.push(r.extra);
      });
      return { dung, tong, marks, lines };
    }
    /* phần luyện kỹ được cô giao: gửi điểm về Bảng điểm, làm lại nhiều lần thì giữ điểm cao nhất. Tự luyện (cô chưa giao) thì không gửi. */
    async function sendKn(g) {
      const s = window.ST && ST.api() && ST.get("hv"); if (!s) return;
      const aid = knId(W.n, kn.k, kn.p), say = (t) => { document.getElementById("msg").textContent = t; };
      let a; try { a = (await ST.call("hvData", { token: s.token })).asg.find((x) => x.bai === aid); }
      catch (e) { if (knAsg()) say("Chưa gửi được điểm cho cô. Em kiểm tra mạng rồi tải lại trang để gửi lại nhé."); return; }
      if (!a) return;
      const q = a.kq && a.kq.phan_tram !== "" ? a.kq : null;
      if (q && Math.round(100 * g.dung / g.tong) <= +q.phan_tram) return say(`Điểm cao nhất đã gửi cô: ${q.dung}/${q.tong}.`);
      ST.report(aid, { dung: g.dung, tong: g.tong, chi_tiet: `${s.ho_ten} – Tuần ${W.n} ${SK[skill].en} · ${SK[skill].vi} – ${g.dung}/${g.tong}\n` + g.lines.concat(roiText() || []).join("\n") });
    }
    const detail = (dung, tong, lines) => `${saved.name} – ${W.exam ? W.exam.title : "Tuần " + W.n + " " + SK[skill].en} – ${dung}/${tong}\n` + lines.concat(roiText() || []).join("\n");
    /* chấm cả bài bằng AI; send = gửi điểm band/9 cho cô (lần luyện thêm thì không gửi) */
    async function gradeEssay(g, send, auto) {
      if (!full) return;
      try { await vb; } catch (e) { return; }
      const box = m.querySelector("#s" + fi + "-e-ai"), essay = m.querySelector("#s" + fi + "-e").value, task = /\bgraph|chart\b/i.test(full.prompt) && /summarise/i.test(full.prompt) ? 1 : 2;
      const log = saved.roi ? `<p class="vb-log">${E(VB.logText(saved.roi))}</p>` : "";
      if (saved.ai) { box.innerHTML = `<div class="card">${VB.card(saved.ai, task)}${log}</div>`; return; }
      if (!essay.trim()) return;
      const ask = (t, b) => { box.innerHTML = `<div class="rule"><p style="margin:0 0 8px">${E(t)}</p><button class="btn" type="button">${E(b)}</button>${log}</div>`; box.querySelector("button").onclick = run; };
      async function run() {
        box.innerHTML = `<div class="rule">⏳ AI đang chấm bài theo 4 tiêu chí IELTS (khoảng 20–40 giây)…</div>`;
        try {
          const d = document.createElement("div"); d.innerHTML = full.prompt; d.querySelectorAll("svg").forEach((x) => x.remove());
          const min = minW(full), words = (essay.match(/[A-Za-z0-9’']+/g) || []).length;
          const ai = await VB.grade({ task, essay, words, prompt: d.textContent.replace(/\s+/g, " ").trim() + (min < 250 && task === 2 ? ` (Class exercise: the required minimum is ${min} words, NOT 250. Do not penalise length if the answer has at least ${min} words.)` : "") });
          saved.ai = ai; const res = { dung: ai.overall, tong: 9, marks: g.marks };
          if (send) { saved.res = res; save(); }
          lock(res, true);
          box.innerHTML = `<div class="card">${VB.card(ai, task)}${log}</div>`;
          if (send && window.ST) ST.report(id, { dung: ai.overall, tong: 9, chi_tiet: detail(ai.overall, 9, g.lines) + "\n\n" + VB.text(ai, task) });
        } catch (e) { ask("AI chưa chấm được: " + e.message, "Thử chấm lại"); }
      }
      if (!(await VB.ready())) { box.innerHTML = send ? `<div class="rule">✓ Bài đã gửi cô. Cô sẽ chấm và nhận xét.${log}</div>` : log; return; }
      if (auto) run(); else ask("Bài này chưa được AI chấm.", "🤖 Chấm theo 4 tiêu chí IELTS");
    }
    document.getElementById("submit").onclick = () => {
      if (kn) {
        const left = items.filter((it) => it.empty && it.empty()).length;
        if (left && !confirm(`Còn ${left} câu chưa làm. Em vẫn chấm bài chứ?`)) return;
        const g = grade(); saved.done = true; saved.res = { dung: g.dung, tong: g.tong, marks: g.marks }; save();
        if (!GV()) knSave(W.n, kn.k, kn.p, g.dung, g.tong);
        lock(saved.res, true); sendKn(g); document.getElementById("score").scrollIntoView({ behavior: "smooth" }); return;
      }
      const empty = items.filter((it) => it.empty && it.empty()).length;
      if (!(saved.name || "").trim()) { document.getElementById("msg").textContent = "Em nhập họ tên trước khi nộp nhé."; nameEl.focus(); return; }
      if (empty && !confirm(`Còn ${empty} câu chưa làm. Em vẫn nộp bài chứ?`)) return;
      const g = grade();
      saved.done = true; saved.res = { dung: g.dung, tong: g.tong, marks: g.marks }; save();
      lock(saved.res, true);
      document.getElementById("score").scrollIntoView({ behavior: "smooth" });
      if (window.ST) ST.report(id, { dung: g.dung, tong: g.tong, chi_tiet: detail(g.dung, g.tong, g.lines) });
      gradeEssay(g, true, true);
    };
    document.getElementById("redo").onclick = () => {
      if (kn) { saved = { v: {}, lan: (saved.lan || 0) + 1 }; save(); scrollTo(0, 0); location.reload(); return; }
      if (!confirm("Làm lại để luyện thêm? Điểm đã gửi cho cô vẫn giữ nguyên, bài làm trên trang sẽ được xoá.")) return;
      try { localStorage.setItem(KEY + "-lan1", JSON.stringify(saved)); } catch (e) {}
      saved = { name: saved.name, v: {}, redo: true, t0: Date.now() }; save(); location.reload();
    };
    if (W.exam && W.exam.min) {
      const T = document.getElementById("timer");
      if (!saved.t0) { saved.t0 = Date.now(); save(); }
      const tick = () => {
        if (saved.done) { T.hidden = true; return; }
        const left = W.exam.min * 60 - Math.floor((Date.now() - saved.t0) / 1000);
        if (left <= 0) { T.textContent = "⏰ Hết giờ – em nộp bài nhé"; T.classList.add("over"); return; }
        T.textContent = "⏱ " + Math.floor(left / 60) + ":" + pad(left % 60); T.classList.toggle("low", left < 300);
        setTimeout(tick, 1000);
      };
      tick();
    }
    /* phần luyện kỹ được thêm câu sau khi em đã chấm: mở lại cho làm tiếp câu mới, giữ câu đã viết và điểm đã gửi */
    const them = kn && saved.done && saved.res ? items.filter((it) => it.weight == null || it.weight).length - saved.res.tong : 0;
    if (them > 0) {
      saved.done = false; save();
      document.getElementById("score").insertAdjacentHTML("beforebegin", `<div class="card"><b>🆕 Phần này có thêm ${them} câu.</b> Câu em đã viết và điểm cũ vẫn còn. Em làm tiếp câu mới rồi bấm <b>Chấm bài</b>.</div>`);
    }
    if (two) return twoSteps(grade, lock, detail, nameEl);
    if (saved.done) { const g = grade(); lock(saved.res, false); if (kn && knAsg()) sendKn(g); gradeEssay(g, true, false); }
    else if (saved.redo) {
      const b = document.getElementById("submit");
      b.textContent = "✅ Chấm lại (luyện thêm)";
      b.onclick = () => { const g = grade(); lock({ dung: g.dung, tong: g.tong, marks: g.marks }, false); document.getElementById("msg").textContent = "Lần luyện thêm – không gửi điểm cho cô."; gradeEssay(g, false, true); };
    }

    }
    function twoSteps(grade, lock, detail, nameEl) {
      const btn = document.getElementById("submit"), msg = document.getElementById("msg"), sc = document.getElementById("score"), [b1, b2] = m.querySelectorAll(".buoc");
      const enough = (b) => { const n = items.filter((it) => it.buoc === b && it.empty && it.empty()).length; return !n || confirm(`Còn ${n} câu chưa làm. Em vẫn nộp chứ?`); };
      const send = (lines) => { if (window.ST) ST.report(id, { dung: saved.res.dung, tong: saved.res.tong, chi_tiet: detail(saved.res.dung, saved.res.tong, lines) }); };
      const open2 = () => {
        document.body.classList.add("b1x"); b2.hidden = false;
        b1.querySelectorAll("input,select,textarea").forEach((el) => el.disabled = true);
        const g = grade(1), R = saved.res;
        sc.style.display = "block"; sc.innerHTML = `<div class="big">${R.dung}<small> / ${R.tong}</small></div><p>${E(saved.name || "")} · Điểm Part 1. Đáp án hiện khi em nộp xong Bước 2.</p><div class="tally">${g.marks.map((x) => `<i class="${x ? "y" : "x"}"></i>`).join("")}</div>`;
        btn.textContent = "📤 Nộp Bước 2"; btn.disabled = false; msg.textContent = "";
        return g;
      };
      const wait = () => { btn.textContent = "📤 Nộp Part 1, xem điểm"; btn.disabled = !saved.heard && !GV(); msg.textContent = btn.disabled ? "Nút nộp mở khi audio chạy hết." : ""; };
      wireOnce(m, saved, save, wait);
      if (GV()) { b2.hidden = false; }
      if (saved.done) { grade(); open2(); document.body.classList.remove("b1x"); lock(saved.res, false); document.getElementById("redo").hidden = true; return; }
      if (saved.res) open2(); else wait();
      btn.onclick = () => {
        if (!(saved.name || "").trim()) { msg.textContent = "Em nhập họ tên trước khi nộp nhé."; nameEl.focus(); return; }
        if (!saved.res) {
          if (!enough(1)) return;
          const g = grade(1); saved.res = { dung: g.dung, tong: g.tong, marks: g.marks }; save();
          open2(); sc.scrollIntoView({ behavior: "smooth" }); send(g.lines.concat("Bước 2: chưa nộp")); return;
        }
        if (!enough(2)) return;
        const g = grade(); saved.done = true; save();
        document.body.classList.remove("b1x"); lock(saved.res, true); document.getElementById("redo").hidden = true; send(g.lines);
        sc.scrollIntoView({ behavior: "smooth" });
      };
    }
    /* ---------- các dạng bài ---------- */
    function head(sec) { return `${sec.title ? `<h2 class="sec">${E(sec.title)}</h2>` : ""}${sec.inst ? `<p class="inst">${sec.inst}</p>` : ""}`; }
    function renderSec(sec, sid) {
      const t = sec.type, f = R[t];
      if (!f) return "";
      if (sec.from) N = sec.from - 1; /* đánh số lại từ câu này */
      const i0 = items.length, h = f(sec, sid);
      if (sec.buoc) items.slice(i0).forEach((it) => { it.buoc = sec.buoc; });
      if (sec.w === 0) items.slice(i0).forEach((it) => { it.weight = 0; it.log = (r) => `${sec.tag || sec.title}, câu ${it.n}: ${String(r.user || "(bỏ trống)").replace(/\s+/g, " ")}${r.free ? "" : r.ok ? " (đúng)" : ` (sai, đáp án ${r.key})`}`; });
      return `<section class="card" id="${sid}"${sec.p != null ? ` data-sp="${sec.p}"` : ""}>${head(sec)}${h}</section>`;
    }
    function fb(k) { return `<div class="fb"><span class="r"></span>${GV() && k != null ? ` <b style="color:var(--acc2)">Đáp án: ${E(k)}</b>` : ""}</div>`; }
    function qItem(el, n, opts) { return Object.assign({ n }, opts); }
    const R = {
      rules(sec) { return (sec.items || []).map((r) => `<div class="rule">${r.h ? `<h3>${E(r.h)}</h3>` : ""}${r.html || ""}</div>`).join(""); },
      html(sec) { return sec.html || ""; },
      flash(sec) {
        const words = sec.words || S.words || [];
        return `<div class="fcbar"><button class="btn ghost" data-fc="shuffle" type="button">🔀 Xáo trộn</button><button class="btn ghost" data-fc="all" type="button">👁 Hiện/ẩn nghĩa</button><span class="msg">Bấm thẻ để xem nghĩa, bấm 🔊 để nghe.</span></div>
<div class="fc">${words.map((w) => `<div class="fcard" role="button" tabindex="0"><button class="say" type="button" data-say="${E(w.w)}" data-a="${w.src || (w.a === false ? "" : "v/" + slug(w.w) + ".mp3")}" aria-label="Nghe ${E(w.w)}">🔊</button><div class="w">${E(w.w)}</div><div class="p">${E(w.p || "")}${w.ipa ? " · " + E(w.ipa) : ""}</div><div class="hint">bấm để xem nghĩa</div><div class="m">${E(w.m)}</div>${w.ex ? `<div class="e">${E(w.ex)}</div>` : ""}</div>`).join("")}</div>`;
      },
      /* nghe rồi gõ lại: từ (h = nghĩa gợi ý) hoặc câu có 1 ô trống (q = [trước, sau]) */
      dict(sec, sid) {
        return (sec.items || []).map((it, j) => {
          const n = ++N, k = sid + "-" + j, inp = `<input class="gap w3" id="${k}" data-k="${k}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Câu ${n}">`;
          items.push({ n, empty: () => !m.querySelector("#" + k).value.trim(), check() { const u = m.querySelector("#" + k).value; return { ok: norm(u) === norm(it.k), user: u.trim(), key: it.k }; }, mark(r) { mark(k, r, it.k, ""); } });
          return `<div class="q" id="q-${k}"><div class="qt"><span class="n">${n}</span><button class="say inl" type="button" data-say="${E(it.say || it.k)}" data-a="${E(it.a)}" aria-label="Nghe câu ${n}">🔊</button><div class="dt">${it.q ? E(it.q[0]) + inp + E(it.q[1]) : inp + ` <span class="msg">${E(it.h || "")}</span>`}</div></div>${fb(it.k)}</div>`;
        }).join("");
      },
      shadow(sec, sid) {
        return (sec.items || []).map((it, j) => {
          const n = ++N, k = sid + "-" + j;
          items.push({ n, empty: () => !saved.v[k + "-rec"], check() { const ok = !!saved.v[k + "-rec"]; return { ok, user: ok ? "đã ghi âm" : "chưa ghi âm", key: "" }; }, mark(r) { m.querySelector("#q-" + k).classList.add(r.ok ? "right" : "wrong"); } });
          return `<div class="q" id="q-${k}"><div class="qt"><span class="n">${n}</span><button class="say inl" type="button" data-say="${E(it.t)}" data-a="${E(it.a)}" aria-label="Nghe câu ${n}">🔊</button><div class="dt sh" data-t="${E(it.t)}">${E(it.t)}</div></div><div class="rec shr" data-sk="${k}"><button class="b" type="button">🎙 Nói theo</button><span class="t"></span></div></div>`;
        }).join("");
      },
      audio(sec, sid) { return player(sec.src) + (sec.script ? `<div class="script"><b>Transcript</b>${sec.script.map((p) => `<p>${E(p)}</p>`).join("")}</div>` : ""); },
      mcq(sec, sid) {
        const tr = (sec.script || sec.tts) ? `<div class="script"><b>Transcript (hiện sau khi nộp)</b>${(sec.script || sec.tts).map((p) => `<p>${E(p.replace(/^[a-z]{2}_[a-z]+\|/, ""))}</p>`).join("")}</div>` : "";
        return (sec.audio ? player(sec.audio) : "") + (sec.items || []).map((it, j) => {
          const n = ++N, k = sid + "-" + j, opts = it.o;
          const ans = typeof it.a === "number" ? opts[it.a] : it.a;
          items.push({ n, empty: () => !m.querySelector(`input[name="${k}"]:checked`), check() { const c = m.querySelector(`input[name="${k}"]:checked`); const u = c ? c.value : ""; return { ok: norm(u) === norm(ans), user: u, key: ans }; }, mark(r) { mark(k, r, ans, it.ex); } });
          return `<div class="q" id="q-${k}"><div class="qt"><span class="n">${n}</span><div>${it.q}</div></div><div class="opts ${opts.some((o) => o.length > 34) ? "col" : ""}">${opts.map((o, x) => `<label><input type="radio" name="${k}" value="${E(o)}" data-k="${k}"><span>${sec.letters === false ? "" : String.fromCharCode(65 + x) + ". "}${E(o)}</span></label>`).join("")}</div>${fb(ans)}</div>`;
        }).join("") + tr;
      },
      tfng(sec, sid) {
        const o = sec.kind === "ynng" ? ["YES", "NO", "NOT GIVEN"] : ["TRUE", "FALSE", "NOT GIVEN"];
        const box = sec.kind === "ynng" ? `<div class="rule"><b>YES</b> – đúng với ý kiến/khẳng định của tác giả · <b>NO</b> – trái với ý kiến của tác giả · <b>NOT GIVEN</b> – không biết tác giả nghĩ gì</div>`
          : `<div class="rule"><b>TRUE</b> – đúng với thông tin trong bài · <b>FALSE</b> – trái với thông tin · <b>NOT GIVEN</b> – bài không nói đến</div>`;
        return box + R.mcq({ items: sec.items.map((it) => ({ q: it.q, o, a: it.a, ex: it.ex })), letters: false }, sid);
      },
      select(sec, sid) {
        const o = sec.opts;
        const tr = (sec.script || sec.tts) ? `<div class="script"><b>Transcript (hiện sau khi nộp)</b>${(sec.script || sec.tts).map((p) => `<p>${E(p.replace(/^[a-z]{2}_[a-z]+\|/, ""))}</p>`).join("")}</div>` : "";
        return (sec.audio ? player(sec.audio) : "") + (sec.optsBox ? `<div class="rule">${sec.optsBox}</div>` : "") + (sec.items || []).map((it, j) => {
          const n = ++N, k = sid + "-" + j, ans = it.a;
          items.push({ n, empty: () => !m.querySelector(`#${k}`).value, check() { const u = m.querySelector(`#${k}`).value; return { ok: norm(u) === norm(ans), user: u, key: ans }; }, mark(r) { mark(k, r, ans, it.ex); } });
          return `<div class="q" id="q-${k}"><div class="qt"><span class="n">${n}</span><div style="flex:1">${it.q}<div style="margin-top:6px"><select class="sel" id="${k}" data-k="${k}"><option value="">– chọn –</option>${o.map((x) => `<option value="${E(x)}">${E(x)}</option>`).join("")}</select></div></div></div>${fb(ans)}</div>`;
        }).join("") + tr;
      },
      gap(sec, sid) {
        const aud = !sec.audio ? "" : sec.once && !GV() ? oncePlayer(sec.audio) : player(sec.audio);
        let j = 0;
        const paraHtml = (p) => p.replace(/\[\[(.+?)\]\]/g, (_, raw) => {
          const keyRaw = raw.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
          const n = ++N, k = sid + "-" + (j++), ans = first(keyRaw), words = ans.split(" ").length;
          items.push({ n, empty: () => !m.querySelector(`#${k}`).value.trim(), check() { const u = m.querySelector(`#${k}`).value; return { ok: alts(keyRaw).some((a) => norm(a) === norm(u)), user: u.trim(), key: ans }; }, mark(r) { const el = m.querySelector(`#${k}`); el.classList.add("g", r.ok ? "right" : "wrong"); el.nextElementSibling.textContent = r.ok ? "✓" : "→ " + ans; el.nextElementSibling.classList.toggle("x", !r.ok); } });
          return `<span class="gn">${n}</span><input class="gap ${words > 2 || ans.length > 14 ? "w3" : words > 1 || ans.length > 9 ? "w2" : ""}" id="${k}" data-k="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu ${n}"><span class="gfb ${GV() ? "k" : ""}">${GV() ? "(" + E(ans) + ")" : ""}</span>`;
        });
        return aud + (sec.bank ? `<div class="bank">${sec.bank.map((b) => `<span>${E(b)}</span>`).join("")}</div>` : "") +
          `<div class="txt">${(sec.paras || []).map((p) => /^<(table|h\d|div|ul)/.test(p) ? paraHtml(p) : `<p>${paraHtml(p.replace(/^\d+\.\s+/, "").replace(/\((\d+)\.\s*([^)]*)\)/g, "($2)"))}</p>`).join("")}</div>` +
          ((sec.script || sec.tts) ? `<div class="script"><b>Transcript (hiện sau khi nộp)</b>${(sec.script || sec.tts).map((p) => `<p>${E(p.replace(/^[a-z]{2}_[a-z]+\|/, ""))}</p>`).join("")}</div>` : "");
      },
      /* viết lại câu bằng lời của em: không chấm máy, nộp xong hiện câu mẫu để tự so */
      free(sec, sid) {
        return (sec.items || []).map((it, j) => {
          const n = ++N, k = sid + "-" + j;
          items.push({ n, empty: () => !m.querySelector("#" + k).value.trim(), check() { return { ok: false, free: true, user: m.querySelector("#" + k).value.trim(), key: it.a }; }, mark() { m.querySelector("#q-" + k + " .fb").style.display = "block"; m.querySelector("#q-" + k + " .fb .r").innerHTML = "Câu mẫu: " + E(it.a); } });
          return `<div class="q" id="q-${k}"><div class="qt"><span class="n">${n}</span><div class="cue">${E(it.q)}</div></div><textarea class="line" id="${k}" data-k="${k}" rows="1" style="min-height:46px" spellcheck="false" aria-label="Câu ${n}" placeholder="${E(sec.ph || "Viết lại câu bằng lời của em…")}"></textarea>${fb(it.a)}</div>`;
        }).join("");
      },
      write(sec, sid) {
        return (sec.items || []).map((it, j) => {
          const n = ++N, k = sid + "-" + j, ans = it.a[0];
          items.push({ n, empty: () => !m.querySelector(`#${k}`).value.trim(), check() { const u = m.querySelector(`#${k}`).value; return { ok: it.a.some((a) => normSent(a) === normSent(u)), user: u.trim(), key: ans }; }, mark(r) { mark(k, r, ans, it.ex, true); } });
          return `<div class="q" id="q-${k}"><div class="qt"><span class="n">${n}</span><div class="cue">${E(it.cue)}${it.vi ? `<div class="msg" style="font-weight:400">${E(it.vi)}</div>` : ""}</div></div><textarea class="line" id="${k}" data-k="${k}" rows="2" spellcheck="false" placeholder="Viết câu hoàn chỉnh…"></textarea>${fb(ans)}</div>`;
        }).join("");
      },
      speak(sec, sid) {
        return (sec.items || []).map((it, j) => {
          const n = ++N, k = sid + "-" + j;
          items.push({ n, empty: () => !saved.v[k + "-rec"], check() { const ok = !!saved.v[k + "-rec"]; return { ok, user: ok ? "đã ghi âm" : "chưa ghi âm", key: "" }; }, mark(r) { const q = m.querySelector(`#q-${k}`); q.classList.add(r.ok ? "right" : "wrong"); } });
          const card = it.card ? `<div class="cuecard"><b>${E(it.card.topic)}</b><br>You should say:<ul>${it.card.say.map((x) => `<li>${E(x)}</li>`).join("")}</ul>${it.card.end ? E(it.card.end) : ""}</div>` : "";
          const time = it.card ? "Chuẩn bị 1 phút, nói 1–2 phút" : sec.time || "Trả lời 2–4 câu";
          return `<div class="sq q" id="q-${k}"><div class="qt"><span class="n">${n}</span><div>${it.card ? "<b>Part 2 – Cue card</b>" : E(it.q)}<div class="msg">${E(time)}</div></div></div>${card}
<div class="rec" data-k="${k}" data-q="${E(it.card ? it.card.topic + " You should say: " + it.card.say.join("; ") + (it.card.end ? "; " + it.card.end : "") : it.q)}" data-p="${it.card ? 2 : /part\s*3/i.test(sec.title || "") ? 3 : 1}"><button class="b" type="button" data-act="rec">🎙 Ghi âm</button><span class="t"></span></div>
<div class="live msg" id="live-${k}" style="margin-left:40px"></div><div id="fbk-${k}" style="margin-left:40px"></div>
${it.ideas ? `<div class="phr" style="margin-left:40px">${it.ideas.map((x) => `<span>${E(x)}</span>`).join("")}</div>` : ""}
${it.model ? `<details class="model"><summary>Bài mẫu tham khảo (đọc sau khi đã tự nói)</summary><div>${it.model.split("\n").map((p) => `<p style="margin:0 0 8px">${E(p)}</p>`).join("")}</div></details>` : ""}</div>`;
        }).join("") + (sec.phrases ? `<div class="rule" style="margin-top:12px"><h3>Cụm từ nên dùng</h3><div class="phr">${sec.phrases.map((x) => `<span>${E(x)}</span>`).join("")}</div></div>` : "");
      },
      essay(sec, sid) {
        const k = sid + "-e", checks = sec.checks || [], useful = sec.useful || [];
        const wcount = () => (m.querySelector("#" + k).value.match(/[A-Za-z0-9’']+/g) || []).length;
        const usedList = () => { const t = " " + m.querySelector("#" + k).value.toLowerCase().replace(/[^a-z0-9' ]+/g, " ") + " "; return useful.filter((u) => usedWord(t, u)); };
        checks.forEach((c, ci) => {
          const n = ++N, ck = k + "-c" + ci;
          items.push({ n, empty: () => !m.querySelector("#" + k).value.trim(), check() {
            let ok;
            if (c.wc) ok = wcount() >= c.wc; else if (c.use) ok = usedList().length >= c.use; else ok = !!(m.querySelector("#" + ck) || {}).checked;
            return { ok, user: c.t, key: "", extra: ci === 0 ? `--- Bài viết (${wcount()} từ) ---\n${m.querySelector("#" + k).value}\n---` : "" };
          }, mark(r) { const li = m.querySelector("#li-" + ck); if (li) li.style.color = r.ok ? "var(--ok)" : "var(--bad)"; } });
        });
        return `<div class="prompt">${sec.prompt}</div>
${sec.outline ? `<details class="model" style="margin:0 0 10px"><summary>Dàn ý gợi ý</summary><div><ol class="outline">${sec.outline.map((o) => `<li>${o}</li>`).join("")}</ol></div></details>` : ""}
${useful.length ? `<div class="rule used"><h3>Từ vựng/cấu trúc nên dùng (sáng lên khi em dùng)</h3><div class="phr" id="${k}-u">${useful.map((u) => `<span>${E(u)}</span>`).join("")}</div></div>` : ""}
<textarea class="essay" id="${k}" data-k="${k}" placeholder="Viết bài ở đây…" spellcheck="true"></textarea>
<div class="wc" id="${k}-wc"></div>
${sec === full ? `<div id="${k}-ai"></div>` : ""}
<h3 style="font-size:16px;margin:10px 0 0">Tự kiểm tra trước khi nộp</h3>
<ul class="chk">${checks.map((c, ci) => { const ck = k + "-c" + ci; return c.wc || c.use ? `<li class="auto" id="li-${ck}">${E(c.t)} <span class="msg">(tự chấm)</span></li>` : `<li id="li-${ck}"><input type="checkbox" id="${ck}" data-k="${ck}"><label for="${ck}">${E(c.t)}</label></li>`; }).join("")}</ul>
${sec.model ? `<details class="model" style="margin-left:0"><summary class="mdl-lock">Bài mẫu</summary><div class="mdl">${sec.model.split("\n").map((p) => `<p style="margin:0 0 8px">${E(p)}</p>`).join("")}</div></details>` : ""}`;
      }
    };
    function mark(k, r, ans, ex, sent) {
      const q = m.querySelector("#q-" + k); if (!q) return;
      q.classList.add(r.ok ? "right" : "wrong");
      const f = q.querySelector(".fb .r");
      f.innerHTML = (r.ok ? "✓ Đúng" : "✗ " + (sent ? "Câu mẫu" : "Đáp án") + ": " + E(ans)) + (ex ? ` <span class="msg">– ${ex}</span>` : "");
    }
    function usedWord(t, u) { return alts(u.replace(/\s*\/\s*/g, "|").replace(/\bsb\b|\bsth\b|\bN\b|\.\.\./g, "")).some((a) => { const w = a.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").trim(); return w && t.includes(" " + w.split(" ").slice(0, 3).join(" ")); }); }
    function wireEssay(m) {
      m.querySelectorAll("textarea.essay").forEach((ta) => {
        const k = ta.id, sec = secs.find((s, i) => "s" + i + "-e" === k), wcEl = m.querySelector("#" + k + "-wc");
        const up = () => {
          const n = (ta.value.match(/[A-Za-z0-9’']+/g) || []).length, min = (sec.checks || []).find((c) => c.wc);
          wcEl.innerHTML = `<span class="${min && n < min.wc ? "lo" : "ok"}">${n} từ</span>${min ? `<span class="msg">(tối thiểu ${min.wc})</span>` : ""}`;
          const t = " " + ta.value.toLowerCase().replace(/[^a-z0-9' ]+/g, " ") + " ";
          m.querySelectorAll("#" + k + "-u span").forEach((s, i) => s.classList.toggle("y", usedWord(t, sec.useful[i])));
        };
        ta.addEventListener("input", up); setTimeout(up, 0);
      });
    }
    /* che và canh các khối có ô làm bài; bài viết cả bài chỉ che ô viết để em đọc đề trước */
    function wireGuard() {
      if (!vb) return;
      vb.then(() => {
        const covers = [], fields = [];
        secs.forEach((sec, i) => {
          const el = m.querySelector("#s" + i); if (!el) return;
          if (sec.type === "essay") { const t = el.querySelector("textarea.essay"); covers.push(t); fields.push(t); }
          else if (sec.type === "write" || (viet && el.querySelector("[data-k]"))) { covers.push(el); fields.push(...el.querySelectorAll("textarea,input.gap,input[type=text]")); }
        });
        if (!covers.length) return;
        const o = { on: () => !document.body.classList.contains("done"), log: () => (saved.roi = saved.roi || { n: 0, t: 0, out: 0 }), save };
        if (covers.length === 1 && fields[0] === covers[0]) o.ta = fields[0];
        else {
          const v = Object.keys(saved.v).length && saved.roi;
          Object.assign(o, { fields, covers, start: { h: v ? "Làm tiếp bài của em" : "✍️ " + (viet ? "Phần Writing" : "Phần viết câu") + ": em tự làm", p: "Em tự gõ, không dán chữ và không mở tab khác khi đang làm. Mỗi lần rời trang đều được ghi lại và gửi cô cùng bài làm.", btn: v ? "Làm tiếp" : "Bắt đầu làm" } });
        }
        vguard = VB.guard(o);
      }, () => {});
    }
    const roiText = () => (vb && window.VB && saved.roi ? VB.logText(saved.roi) : "");
    build(); wireGuard();
  }

  /* ---------- âm thanh ---------- */
  function player(src) {
    return `<div class="player"><audio controls preload="metadata" src="${E(src)}"></audio><div class="rate">${[0.75, 0.9, 1].map((r) => `<button type="button" data-rate="${r}" class="${r === 1 ? "on" : ""}">${r}×</button>`).join("")}</div></div>`;
  }
  /* nghe đúng 1 lần như thi thật: không tua, không dừng; tải lại trang thì nghe tiếp từ chỗ đang dở */
  function oncePlayer(src) {
    return `<div class="player once" data-src="${E(src)}"><button class="btn" type="button">▶ Bắt đầu nghe</button><div class="oncebar"><i></i></div><span class="msg" aria-live="polite">Audio chỉ chạy <b>1 lần</b>, không dừng, không tua lại. Em đọc trước câu hỏi rồi hãy bấm.</span></div>`;
  }
  function wireOnce(m, saved, save, onend) {
    const box = m.querySelector(".player.once"); if (!box) return;
    const b = box.querySelector("button"), bar = box.querySelector("i"), t = box.querySelector(".msg"), mm = (x) => Math.floor(x / 60) + ":" + pad(Math.floor(x % 60));
    const end = () => { b.hidden = true; bar.style.width = "100%"; t.textContent = "Audio đã hết. Em kiểm tra lại câu trả lời rồi nộp bài."; };
    if (saved.heard) return end();
    if (saved.at > 0) { b.textContent = "▶ Nghe tiếp"; t.textContent = "Em đang nghe dở, audio chạy tiếp từ " + mm(saved.at) + "."; }
    const a = new Audio(); a.preload = "auto"; a.src = box.dataset.src;
    a.addEventListener("loadedmetadata", () => { if (saved.at > 0) a.currentTime = saved.at; });
    a.addEventListener("timeupdate", () => {
      if (a.paused || a.currentTime < (saved.at || 0)) return;
      saved.at = a.currentTime; bar.style.width = 100 * a.currentTime / (a.duration || 1) + "%"; t.textContent = "🎧 Đang phát " + mm(a.currentTime) + " / " + mm(a.duration || 0);
      if (Math.floor(a.currentTime) !== wireOnce.s) { wireOnce.s = Math.floor(a.currentTime); save(); }
    });
    a.addEventListener("playing", () => { b.hidden = true; });
    a.addEventListener("pause", () => { if (!a.ended) { b.hidden = false; b.textContent = "▶ Nghe tiếp"; } });
    a.addEventListener("ended", () => { saved.heard = true; save(); end(); onend(); });
    const fail = () => { b.hidden = false; b.textContent = "▶ Thử lại"; t.textContent = "Chưa phát được audio. Em kiểm tra mạng rồi bấm lại."; };
    a.addEventListener("error", fail);
    b.onclick = () => { if (a.error) a.load(); a.play().catch(fail); };
    if ("mediaSession" in navigator) ["seekbackward", "seekforward", "seekto", "previoustrack"].forEach((x) => { try { navigator.mediaSession.setActionHandler(x, () => {}); } catch (e) {} });
  }
  function wireAudio(m) {
    m.querySelectorAll(".player").forEach((p) => p.querySelectorAll("[data-rate]").forEach((b) => b.onclick = () => {
      p.querySelector("audio").playbackRate = +b.dataset.rate; p.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("on", x === b));
    }));
  }
  let cur;
  function speak(btn) {
    const src = btn.dataset.a, text = btn.dataset.say;
    if (cur) { cur.pause(); }
    const tts = () => { if (!("speechSynthesis" in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = .9; speechSynthesis.speak(u); };
    if (!src) return tts();
    cur = new Audio(src); cur.play().catch(tts); cur.onerror = tts;
  }
  function wireFlash(m) {
    m.querySelectorAll(".say").forEach((b) => b.onclick = (e) => { e.stopPropagation(); speak(b); });
    m.querySelectorAll(".fcard").forEach((c) => { c.onclick = () => c.classList.toggle("open"); c.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); c.classList.toggle("open"); } }; });
    m.querySelectorAll("[data-fc]").forEach((b) => b.onclick = () => {
      const box = b.closest("section").querySelector(".fc");
      if (b.dataset.fc === "shuffle") [...box.children].sort(() => Math.random() - .5).forEach((c) => box.appendChild(c));
      else { const open = !box.querySelector(".fcard.open"); box.querySelectorAll(".fcard").forEach((c) => c.classList.toggle("open", open)); }
    });
  }
  /* ---------- ghi âm (Nói) ---------- */
  function wireSpeak(m, saved, save, id) {
    const boxes = m.querySelectorAll(".rec:not(.shr)"); if (!boxes.length) return;
    const gaReady = window.GA ? Promise.resolve() : new Promise((ok) => { const s = document.createElement("script"); s.src = ROOT() + "ghi-am.js?v=1"; s.onload = ok; s.onerror = ok; document.head.appendChild(s); });
    const MAX = { 1: 20, 2: 120, 3: 40 };
    async function feedback(k, fb, d) { await gaReady; if (window.GA) fb.innerHTML = GA.feedback(d.kq, d.tr, d.est, d.errs) + (d.note ? `<p class="msg">${d.note}</p>` : ""); }
    boxes.forEach((box) => {
      const k = box.dataset.k, btn = box.querySelector("[data-act=rec]"), t = box.querySelector(".t"), fb = m.querySelector("#fbk-" + k), live = m.querySelector("#live-" + k);
      const q = box.dataset.q, part = +box.dataset.p || 1;
      if (saved.v[k + "-rec"]) t.textContent = "✓ Đã ghi âm (" + saved.v[k + "-rec"] + "s)";
      if (saved.v[k + "-fb"]) feedback(k, fb, saved.v[k + "-fb"]);
      let rec, chunks, start, timer, stream, srh;
      btn.onclick = async () => {
        if (rec && rec.state === "recording") { rec.stop(); return; }
        if (!navigator.mediaDevices || !window.MediaRecorder) { t.textContent = "Trình duyệt không ghi âm được – em dùng Chrome/Safari mới nhé."; return; }
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { t.textContent = "Em cho phép dùng micro để ghi âm nhé."; return; }
        await gaReady;
        chunks = []; rec = new MediaRecorder(stream);
        rec.ondataavailable = (e) => chunks.push(e.data);
        srh = window.GA ? GA.sr((x) => (live.textContent = x.split(" ").slice(-25).join(" "))) : null;
        rec.onstop = async () => {
          clearInterval(timer); stream.getTracks().forEach((x) => x.stop());
          const sec = Math.round((Date.now() - start) / 1000), blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" }), url = URL.createObjectURL(blob);
          box.querySelectorAll("audio,a.dl").forEach((x) => x.remove());
          btn.textContent = "🔁 Ghi lại"; btn.classList.remove("stop");
          t.textContent = "✓ " + sec + "s";
          const a = document.createElement("audio"); a.controls = true; a.src = url; box.appendChild(a);
          const d = document.createElement("a"); d.className = "dl b ghost"; d.href = url; d.download = "noi-" + k + (/(mp4|aac)/.test(blob.type) ? ".m4a" : ".webm"); d.textContent = "⬇ Tải về"; d.style.textDecoration = "none"; box.appendChild(d);
          if (sec >= 3) { saved.v[k + "-rec"] = sec; save(); }
          const tr = srh ? await srh.stop() : null; live.textContent = "";
          if (sec < 3 || !window.GA) return;
          /* điểm ước tính + lỗi máy bắt được (khi chưa có AI) */
          const local = async () => { try { const SC = await GA.score(); return { est: tr ? SC.estimate(part, [{ tr, dur: sec, max: MAX[part], voiced: sec * 0.8, pauses: 0, conf: 0 }]) : null, errs: tr ? SC.itemErrors(tr) : [] }; } catch (e) { return { est: null, errs: [] }; } };
          let data;
          if (GA.can() && !GV()) {
            fb.innerHTML = `<p class="msg">⏳ Đang lưu bài nói cho cô và chấm… (khoảng 20–40 giây)</p>`;
            try {
              const j = await GA.save({ bai: id, cau: k, cau_hoi: q, giay: sec, blob, tr, grade: true });
              data = Object.assign({ kq: j.kq, tr }, j.kq && !j.kq.loi ? {} : await local(), { note: "✓ Đã lưu ghi âm cho cô." });
            } catch (e) { data = Object.assign({ kq: null, tr }, await local(), { note: "⚠ Chưa lưu được cho cô: " + E(e.message) + " Em ghi lại để thử lần nữa." }); }
          } else data = Object.assign({ kq: null, tr }, await local(), { note: GV() ? "" : "Em đăng nhập tài khoản học viên để bài nói được lưu cho cô và chấm bằng AI." });
          saved.v[k + "-fb"] = data; save(); feedback(k, fb, data);
        };
        rec.start(); start = Date.now(); btn.textContent = "⏹ Dừng"; btn.classList.add("stop");
        timer = setInterval(() => t.textContent = "● " + Math.round((Date.now() - start) / 1000) + "s", 500);
      };
    });
  }

  /* ---------- shadowing: ghi âm từng câu, tô từ máy nghe được ---------- */
  function wireShadow(m, saved, save) {
    const L = m.querySelectorAll(".shr"); if (!L.length) return;
    const ready = window.GA ? Promise.resolve() : new Promise((ok) => { const s = document.createElement("script"); s.src = ROOT() + "ghi-am.js?v=1"; s.onload = ok; s.onerror = ok; document.head.appendChild(s); });
    const w1 = (x) => x.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
    let live = null; /* mỗi lúc chỉ ghi 1 câu */
    L.forEach((box) => {
      const k = box.dataset.sk, b = box.querySelector("button"), t = box.querySelector(".t"), dt = box.parentNode.querySelector(".sh"), text = dt.dataset.t;
      if (saved.v[k + "-rec"]) t.textContent = "✓ Đã ghi âm";
      b.onclick = async () => {
        if (live) { if (live.k === k) live.rec.stop(); return; }
        if (!navigator.mediaDevices || !window.MediaRecorder) { t.textContent = "Trình duyệt không ghi âm được, em dùng Chrome hoặc Safari mới nhé."; return; }
        let st; live = { k, rec: { stop() {} } };
        try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { live = null; t.textContent = "Em cho phép dùng micro để ghi âm nhé."; return; }
        await ready; if (cur) cur.pause();
        const rec = new MediaRecorder(st), ch = [], t0 = Date.now(), sr = window.GA ? GA.sr(() => {}) : null; live = { k, rec };
        const cap = setTimeout(() => { if (rec.state === "recording") rec.stop(); }, 25000);
        rec.ondataavailable = (e) => ch.push(e.data);
        rec.onstop = async () => {
          clearTimeout(cap); live = null; st.getTracks().forEach((x) => x.stop()); b.textContent = "🔁 Nói lại"; b.classList.remove("stop");
          box.querySelectorAll("audio").forEach((x) => x.remove());
          const a = document.createElement("audio"); a.controls = true; a.src = URL.createObjectURL(new Blob(ch, { type: rec.mimeType || "audio/webm" })); box.appendChild(a);
          if (Date.now() - t0 < 1000) { t.textContent = "Ngắn quá, em nói lại cả câu nhé."; return; }
          saved.v[k + "-rec"] = 1; save(); t.textContent = "✓ Đã ghi âm";
          const tr = sr ? await sr.stop() : null; if (!tr) return;
          const have = w1(tr); let hit = 0; const ws = text.split(" ");
          dt.innerHTML = ws.map((x) => { const y = w1(x), i = y.length ? have.indexOf(y[0]) : -1, ok = !y.length || i >= 0; if (i >= 0) have.splice(i, 1); if (ok) hit++; return `<span class="${ok ? "hy" : "hn"}">${E(x)}</span>`; }).join(" ");
          t.textContent = `Máy nghe rõ ${hit}/${ws.length} từ` + (hit < ws.length ? ". Nghe lại và luyện từ gạch chân nhé." : " 🎉");
        };
        rec.start(); b.textContent = "⏹ Dừng"; b.classList.add("stop"); t.textContent = "● Đang ghi…";
      };
    });
  }

  /* ---------- trang luyện kỹ từng phần: luyen-ky-nang/?t=<tuần>&k=<kỹ năng>&p=<phần> ---------- */
  const RND = (seed) => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
  const mix = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const vn = (w) => w.m.replace(/\s*\(=.*?\)/g, "").trim();
  /* chọn nghĩa / chọn từ, đáp án nhiễu lấy từ cùng danh sách */
  const pick3 = (V, w, f, r) => mix([f(w), ...mix([...new Set(V.map(f))].filter((x) => x !== f(w)), r).slice(0, 2)], r);
  async function kn() {
    const q = new URLSearchParams(location.search), n = +q.get("t"), k = q.get("k"), p = q.get("p"), me = KN_PLAN[n] && EN[k] && parts(n, k).find((x) => x.kn && x.p === p);
    if (!me) { location.replace(url("")); return; }
    if (window.ST) ST._guarded = true; /* trang dựng lại sau khi tải xong bài, nên để ST.guard() chạy sau lúc đó */
    const dir = ROOT() + "tuan-" + pad(n) + "/", js = (u) => new Promise((ok, no) => { const s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    try { await Promise.all([js(dir + "data.js?v=6"), js(dir + "kn.js?v=4")]); } catch (e) { document.body.innerHTML = `<main class="wrap"><div class="card">Chưa tải được bài. Em kiểm tra mạng rồi <a href="">tải lại trang</a> nhé.</div></main>`; return; }
    if (window.ST) ST._guarded = false;
    const W = window.LT_WEEK, D = window.LT_KN[k], sk = k + "-" + p, V = D.words.map((w) => Object.assign({}, w, { src: dir + w.a, a: undefined }));
    SK[sk] = { ic: me.ic, vi: me.t, en: EN[k], kn: { k, p } };
    let lan = 0; try { lan = (JSON.parse(localStorage.getItem(key(W, sk)) || "{}") || {}).lan || 0; } catch (e) {}
    const r = RND([n, k, p, lan].join("/"));
    let S = D[p];
    if (p === "tu") S = { goal: `${V.length} từ và cụm từ dùng trong phần ${EN[k]} của tuần.`, sections: [
      { type: "flash", title: "A. Học từ", inst: "Bấm 🔊 nghe và đọc to theo, rồi bấm thẻ để xem nghĩa và ví dụ.", words: V },
      { type: "mcq", title: "B. Kiểm tra nhanh", inst: "Chọn nghĩa đúng.", items: mix(V, r).map((w) => { const o = pick3(V, w, vn, r); return { q: `<b>${E(w.w)}</b>`, o, a: o.indexOf(vn(w)) }; }) }] };
    if (p === "test") { const L = mix(V, r), at = (i) => L[i % L.length], c = [0, 1, 2, 3].map(at), g = [4, 5, 6, 7].map(at), d = [8, 9, 10, 11].map(at);
      const word = (w) => w.w.replace(/\(.*?\)/g, "").trim();
      S = { goal: "Đúng từ 80% trở lên là đã thuộc. Chưa đạt thì học lại phần Từ vựng rồi làm đề mới.", sections: [
        { type: "mcq", title: "A. Chọn từ đúng nghĩa", items: c.map((w) => { const o = pick3(V, w, word, r); return { q: E(vn(w)), o, a: o.indexOf(word(w)) }; }) },
        { type: "write", title: "B. Viết từ tiếng Anh", inst: "Viết đúng từ/cụm từ (có gợi ý chữ cái đầu).", items: g.map((w) => ({ cue: vn(w) + "  →  " + word(w).split(" ").map((x) => x[0] + "_".repeat(Math.max(1, x.length - 1))).join("  "), a: [word(w)] })) },
        { type: "dict", title: "C. Nghe và gõ lại", items: d.map((w) => ({ a: w.src, k: word(w), h: "" })) }] }; }
    S = JSON.parse(JSON.stringify(S));
    if (p !== "tu" && p !== "test") S.sections.forEach((s) => { if (s.audio) s.audio = ROOT() + s.audio; if (/^(dict|shadow)$/.test(s.type)) s.items.forEach((x) => { x.a = dir + x.a; }); });
    S.sub = me.d; W[sk] = S;
    /* Post-: mở sau khi nộp bài chính, vì bài này lộ transcript / bài mẫu */
    const L = parts(n, k), mainL = L.filter((x) => /^main/.test(x.p)), OK = "ivyst-mo-" + n + k + who();
    if (p === "post" && !GV() && !ST.get("gv") && !mainL.some((x) => partDone(n, k, x)) && !sessionStorage.getItem(OK)) {
      const m = shell(W, sk); ST.guard();
      m.innerHTML = `<div class="card" style="text-align:center"><p style="font-size:36px;margin:0">🔒</p><h2 class="sec">Em làm ${E(mainL[0].t.toLowerCase())} trước nhé</h2><p>Phần này dùng lại nội dung của bài chính, nên chỉ làm sau khi đã nộp bài.</p><p><a class="btn nxt" href="${partUrl(n, k, mainL[0])}">Sang ${E(mainL[0].t.toLowerCase())} →</a></p><p><button class="btn ghost" id="mo" type="button">Em đã nộp trên máy khác</button></p></div>`;
      document.getElementById("mo").onclick = () => { sessionStorage.setItem(OK, "1"); location.reload(); };
      return;
    }
    page(sk);
  }

  /* ---------- bản đồ khoá học ---------- */
  function course(weeks) {
    const gv = GV() ? "#ivy-gv-check" : "";
    document.title = "Luyện tập 14 tuần | IVY Siêu tốc";
    document.body.innerHTML = `<header class="top"><div class="wrap"><a class="logo" href="${ROOT()}${gv}"><span class="box">IVY</span><span class="name">SIÊU TỐC</span></a></div></header>
<section class="hero" style="--acc:var(--red)"><div class="wrap">${back(ROOT(), "trang chủ")}<p class="kick">IELTS Siêu tốc · 4 tháng</p><h1>Luyện tập theo tuần</h1><p>Mỗi tuần 6 bài: Từ vựng, Ngữ pháp, Nghe, Đọc, Nói, Viết – bám theo outcomes của tuần.</p></div></section>
<main class="wrap"><div class="skills">${weeks.map((w) => w.review || !w.ready ? `<div class="sk" style="border-top-color:#bbb;opacity:.75"><span class="ic">${w.review ? "📝" : w.ic}</span><b>Tuần ${w.n}: ${E(w.topic)}</b><small>${E(w.review ? w.sub || "" : w.grammar)}</small>${w.review ? "" : '<div class="st" style="color:var(--muted)">Đang soạn…</div>'}</div>`
      : `<a class="sk" style="border-top-color:${w.color}" href="../tuan-${pad(w.n)}/${gv}"><span class="ic">${w.ic}</span><b>Tuần ${w.n}: ${E(w.topic)}</b><small>${E(w.grammar)}</small></a>`).join("")}</div></main><a class="home" href="${ROOT()}${gv}">⚡ IVY Siêu tốc</a>`;
    if (GV()) document.body.classList.add("gvm");
  }
  window.LT = { parts, FL, page, hub, course, kn, picker, prog, slug, norm };
})();
