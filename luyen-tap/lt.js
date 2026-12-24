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
  /* Đề Writing cuối khóa giao theo tuần (de-viet/) */
  const dvHtml = (W, sk, up) => { const L = DV_PLAN[W.n]; if (!L || (sk && sk !== "viet")) return "";
    const gv = GV() ? "#ivy-gv-check" : "";
    return `<div class="card goal"><h2>🎯 Luyện thi cuối khóa – Writing tuần ${W.n}</h2><ul>${L.map((x) => `<li><a href="${up}de-viet/${x.id}/${gv}"><b>${E(x.t)}</b></a></li>`).join("")}</ul><p class="msg" style="margin:4px 0 0">Đề trong bộ đề thi cuối khóa · bấm giờ như thi thật.</p></div>`; };
  const extraHtml = (W, sk, up) => dvHtml(W, sk, up) + extraHtml0(W, sk, up);
  const extraHtml0 = (W, sk, up) => { const L = (EXTRA[W.n] || []).filter((x) => !sk || x.sk === sk); if (!L.length) return "";
    const gv = GV() ? "#ivy-gv-check" : "";
    return `<div class="card goal"><h2>Bài luyện thêm cùng chủ đề</h2><ul>${L.map((x) => `<li>${x.ic} <a href="${up}${x.id}/${gv}"><b>${E(x.t)}</b></a>${sk ? "" : ` <span class="msg">(${SK[x.sk].vi})</span>`} – ${E(x.s)}</li>`).join("")}</ul></div>`; };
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
  function normSent(s) { return norm(s).replace(/[.,!?;:"]/g, "").replace(/\s+/g, " ").trim(); }
  const alts = (k) => String(k).split("|").map((x) => x.trim()).filter(Boolean);
  const first = (k) => alts(k)[0];

  /* ---------- khung trang ---------- */
  /* Nút quay lại trang cấp trên (luôn về đúng trang đó, không phụ thuộc lịch sử trình duyệt) */
  const back = (href, label) => `<a class="back" href="${href}${GV() ? "#ivy-gv-check" : ""}">← Quay lại ${E(label)}</a>`;
  function shell(W, skill) {
    if (W.nghe2) Object.assign(SK.nghe, { vi: "Nghe 1", en: "Listening 1" }); /* tuần có nhiều bài Nghe */
    const s = skill ? SK[skill] : null, base = skill ? "../" : "./", gv = GV() ? "#ivy-gv-check" : "";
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
    const tabs = ORDER.filter((k) => W[k]).map((k) => `<a href="${base}${k}/${gv}" class="${k === skill ? "on" : ""}">${SK[k].ic} ${SK[k].vi}</a>`).join("");
    document.body.innerHTML = `
<header class="top"><div class="wrap"><a class="logo" href="${ROOT()}${gv}"><span class="box">IVY</span><span class="name">SIÊU TỐC</span></a><span class="sp"></span><a class="wk" style="color:#fff" href="${ROOT()}luyen-tap/${gv}">Luyện tập 14 tuần</a></div></header>
<section class="hero"><div class="wrap">
 ${s ? back(base, "Tuần " + W.n) : back(ROOT() + "luyen-tap/", "danh sách tuần")}
 <p class="kick">Tuần ${W.n} · ${E(W.topic)}</p>
 <h1>${s ? s.ic + " " + s.en + " – " + s.vi : "Tuần " + W.n + ": " + E(W.topic)}</h1>
 <p>${s ? E((W[skill] && W[skill].sub) || "") : "Ngữ pháp: " + E(W.grammarTitle || "")}</p>
 <nav class="tabs"><a href="${base}${gv}" class="${skill ? "" : "on"}">🏠 Tuần ${W.n}</a>${tabs}</nav>
</div></section>
<main class="wrap" id="main"></main>
<a class="home" href="${ROOT()}${gv}">⚡ IVY Siêu tốc</a>`;
    if (GV()) document.body.classList.add("gvm");
    return document.getElementById("main");
  }

  /* ---------- trang tổng của tuần ---------- */
  function hub() {
    const W = window.LT_WEEK, m = shell(W, null), gv = GV() ? "#ivy-gv-check" : "";
    m.innerHTML = `<div class="card goal"><h2>Mục tiêu tuần ${W.n} (outcomes)</h2><ul>${ORDER.filter((k) => W[k]).map((k) => `<li><b>${SK[k].vi}:</b> ${E(W[k].goal || "")}</li>`).join("")}</ul></div>
<div class="skills">${ORDER.filter((k) => W[k]).map((k) => {
      let st = ""; try { const d = JSON.parse(localStorage.getItem(key(W, k)) || "null"); if (d && d.done) st = `✓ Đã nộp · ${d.res.dung}/${d.res.tong}`; } catch (e) {}
      return `<a class="sk" href="${k}/${gv}"><span class="ic">${SK[k].ic}</span><b>${SK[k].en} – ${SK[k].vi}</b><small>${E(W[k].sub || "")}</small>${st ? `<div class="st">${st}</div>` : ""}</a>`;
    }).join("")}</div>
${extraHtml(W, null, "../")}
<p class="msg" style="margin-top:16px">Gợi ý thứ tự: Từ vựng → Ngữ pháp → Nghe → Đọc → Nói → Viết. Mỗi bài nộp 1 lần, điểm tự gửi cho cô.</p>`;
  }
  const key = (W, skill) => (W.exam ? "ivyst-" + W.exam.id.replace(/\//g, "-") : "ivyst-lt-w" + pad(W.n) + "-" + skill) + who();

  /* ---------- trang kỹ năng ---------- */
  function page(skill) {
    const W = window.LT_WEEK, S = W[skill], m = shell(W, skill);
    const id = W.exam ? W.exam.id : "tuan-" + pad(W.n) + "/" + skill, KEY = key(W, skill);
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
    saved.v = saved.v || {};
    const items = []; let N = 0; const secs = S.sections || [];
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };

    function build() {
    let html = `<div class="card goal"><h2>Mục tiêu (outcomes)</h2><p style="margin:0">${E(S.goal || "")}</p>${S.note ? `<p class="msg" style="margin:6px 0 0">${S.note}</p>` : ""}</div>${W.exam ? "" : extraHtml(W, skill, "../../")}
<div class="card who"><label for="name">Họ và tên</label><input class="name" id="name" type="text" autocomplete="name" placeholder="Nhập họ tên"><span class="msg">Làm xong bấm <b>Nộp bài</b> ở cuối trang (nộp 1 lần).</span></div>
<div class="score" id="score"></div>`;
    if (S.video) html += videoCard(S.video);
    const body = secs.map((sec, i) => renderSec(sec, "s" + i)).join("");
    if (S.passages) {
      const ps = S.passages;
      html += `<div class="read"><article class="passage" id="passage">${ps.length > 1 ? `<div class="ptabs">${ps.map((p, i) => `<button data-p="${i}" class="${i ? "" : "on"}">${E(p.tab || "Text " + (i + 1))}</button>`).join("")}</div>` : ""}${ps.map((p, i) => `<div class="pp" data-p="${i}" ${i ? "hidden" : ""}><h2>${E(p.title)}</h2>${p.paras.map((t) => `<p>${t}</p>`).join("")}${p.src ? `<p class="msg">${E(p.src)}</p>` : ""}</div>`).join("")}</article><div>${body}</div></div>`;
    } else html += body;
    html += `<div class="card bar"><button class="btn" id="submit">📤 Nộp bài</button><button class="btn ghost" id="redo" hidden>Làm lại (luyện thêm)</button><span class="msg" id="msg"></span></div>`;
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
    wireFlash(m, W); wireAudio(m); wireVideo(m, saved, save); wireSpeak(m, saved, save, id); wireEssay(m, saved, save);
    const nameEl = document.getElementById("name");
    nameEl.value = saved.name || ""; nameEl.addEventListener("input", () => { saved.name = nameEl.value; save(); });
    if (window.ST) { ST.guard(); ST.fillName("#name"); }

    function lock(res, report) {
      document.body.classList.add("done");
      m.querySelectorAll("input:not(.name),textarea,select").forEach((el) => el.disabled = true);
      m.querySelectorAll(".rec .b").forEach((b) => b.disabled = true);
      const pct = res.tong ? Math.round(100 * res.dung / res.tong) : 0;
      document.getElementById("score").innerHTML = `<div class="big">${res.dung}<small> / ${res.tong}</small></div><p>${E(saved.name || "")} · ${pct}% · ${pct >= 80 ? "Rất tốt! 🎉" : pct >= 50 ? "Khá rồi, xem lại các câu sai nhé." : "Em xem lại đáp án và từ vựng rồi luyện lại nhé."}</p><div class="tally">${res.marks.map((x) => `<i class="${x ? "y" : "x"}"></i>`).join("")}</div>`;
      document.getElementById("submit").disabled = true;
      document.getElementById("redo").hidden = false;
      document.getElementById("msg").textContent = report ? "" : "Bài đã nộp.";
    }
    function grade() {
      let dung = 0, tong = 0; const marks = [], lines = [];
      items.forEach((it) => {
        const r = it.check(); const w = it.weight == null ? 1 : it.weight;
        it.mark(r);
        if (!w) return;
        tong += w; if (r.ok) dung += w; marks.push(!!r.ok);
        lines.push(`${it.n}. ${r.user || "–"}${r.ok ? " ✓" : r.key ? " ✗ → " + r.key : " ✗"}`);
        if (r.extra) lines.push(r.extra);
      });
      return { dung, tong, marks, lines };
    }
    document.getElementById("submit").onclick = () => {
      const empty = items.filter((it) => it.empty && it.empty()).length;
      if (!(saved.name || "").trim()) { document.getElementById("msg").textContent = "Em nhập họ tên trước khi nộp nhé."; nameEl.focus(); return; }
      if (empty && !confirm(`Còn ${empty} câu chưa làm. Em vẫn nộp bài chứ?`)) return;
      const g = grade();
      saved.done = true; saved.res = { dung: g.dung, tong: g.tong, marks: g.marks }; save();
      lock(saved.res, true);
      document.getElementById("score").scrollIntoView({ behavior: "smooth" });
      if (window.ST) ST.report(id, { dung: g.dung, tong: g.tong, chi_tiet: `${saved.name} – ${W.exam ? W.exam.title : "Tuần " + W.n + " " + SK[skill].en} – ${g.dung}/${g.tong}\n` + (S.video ? `Video bài giảng: đã xem ${saved.vid || 0}%\n` : "") + g.lines.join("\n") });
    };
    document.getElementById("redo").onclick = () => {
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
    if (saved.done) { grade(); lock(saved.res, false); }
    else if (saved.redo) {
      const b = document.getElementById("submit");
      b.textContent = "✅ Chấm lại (luyện thêm)";
      b.onclick = () => { const g = grade(); lock({ dung: g.dung, tong: g.tong, marks: g.marks }, false); document.getElementById("msg").textContent = "Lần luyện thêm – không gửi điểm cho cô."; };
    }

    }
    /* ---------- các dạng bài ---------- */
    function head(sec) { return `${sec.title ? `<h2 class="sec">${E(sec.title)}</h2>` : ""}${sec.inst ? `<p class="inst">${sec.inst}</p>` : ""}`; }
    function renderSec(sec, sid) {
      const t = sec.type, f = R[t];
      if (!f) return "";
      return `<section class="card" id="${sid}"${sec.p != null ? ` data-sp="${sec.p}"` : ""}>${head(sec)}${f(sec, sid)}</section>`;
    }
    function fb(k) { return `<div class="fb"><span class="r"></span>${GV() && k != null ? ` <b style="color:var(--acc2)">Đáp án: ${E(k)}</b>` : ""}</div>`; }
    function qItem(el, n, opts) { return Object.assign({ n }, opts); }
    const R = {
      rules(sec) { return (sec.items || []).map((r) => `<div class="rule">${r.h ? `<h3>${E(r.h)}</h3>` : ""}${r.html || ""}</div>`).join(""); },
      html(sec) { return sec.html || ""; },
      flash(sec) {
        const words = sec.words || S.words || [];
        return `<div class="fcbar"><button class="btn ghost" data-fc="shuffle" type="button">🔀 Xáo trộn</button><button class="btn ghost" data-fc="all" type="button">👁 Hiện/ẩn nghĩa</button><span class="msg">Bấm thẻ để xem nghĩa, bấm 🔊 để nghe.</span></div>
<div class="fc">${words.map((w) => `<div class="fcard" role="button" tabindex="0"><button class="say" type="button" data-say="${E(w.w)}" data-a="${w.a === false ? "" : "v/" + slug(w.w) + ".mp3"}" aria-label="Nghe ${E(w.w)}">🔊</button><div class="w">${E(w.w)}</div><div class="p">${E(w.p || "")}${w.ipa ? " · " + E(w.ipa) : ""}</div><div class="hint">bấm để xem nghĩa</div><div class="m">${E(w.m)}</div>${w.ex ? `<div class="e">${E(w.ex)}</div>` : ""}</div>`).join("")}</div>`;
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
        let j = 0;
        const paraHtml = (p) => p.replace(/\[\[(.+?)\]\]/g, (_, raw) => {
          const keyRaw = raw.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
          const n = ++N, k = sid + "-" + (j++), ans = first(keyRaw), words = ans.split(" ").length;
          items.push({ n, empty: () => !m.querySelector(`#${k}`).value.trim(), check() { const u = m.querySelector(`#${k}`).value; return { ok: alts(keyRaw).some((a) => norm(a) === norm(u)), user: u.trim(), key: ans }; }, mark(r) { const el = m.querySelector(`#${k}`); el.classList.add("g", r.ok ? "right" : "wrong"); el.nextElementSibling.textContent = r.ok ? "✓" : "→ " + ans; el.nextElementSibling.classList.toggle("x", !r.ok); } });
          return `<span class="gn">${n}</span><input class="gap ${words > 2 || ans.length > 14 ? "w3" : words > 1 || ans.length > 9 ? "w2" : ""}" id="${k}" data-k="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu ${n}"><span class="gfb ${GV() ? "k" : ""}">${GV() ? "(" + E(ans) + ")" : ""}</span>`;
        });
        return (sec.audio ? player(sec.audio) : "") + (sec.bank ? `<div class="bank">${sec.bank.map((b) => `<span>${E(b)}</span>`).join("")}</div>` : "") +
          `<div class="txt">${(sec.paras || []).map((p) => /^<(table|h\d|div|ul)/.test(p) ? paraHtml(p) : `<p>${paraHtml(p.replace(/^\d+\.\s+/, "").replace(/\((\d+)\.\s*([^)]*)\)/g, "($2)"))}</p>`).join("")}</div>` +
          ((sec.script || sec.tts) ? `<div class="script"><b>Transcript (hiện sau khi nộp)</b>${(sec.script || sec.tts).map((p) => `<p>${E(p.replace(/^[a-z]{2}_[a-z]+\|/, ""))}</p>`).join("")}</div>` : "");
      },
      write(sec, sid) {
        return (sec.items || []).map((it, j) => {
          const n = ++N, k = sid + "-" + j, ans = it.a[0];
          items.push({ n, empty: () => !m.querySelector(`#${k}`).value.trim(), check() { const u = m.querySelector(`#${k}`).value; return { ok: it.a.some((a) => normSent(a) === normSent(u)), user: u.trim(), key: ans }; }, mark(r) { mark(k, r, ans, it.ex, true); } });
          return `<div class="q" id="q-${k}"><div class="qt"><span class="n">${n}</span><div class="cue">${E(it.cue)}</div></div><textarea class="line" id="${k}" data-k="${k}" rows="2" spellcheck="false" placeholder="Viết câu hoàn chỉnh…"></textarea>${fb(ans)}</div>`;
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
    build();
  }

  /* ---------- âm thanh ---------- */
  /* ---------- video bài giảng (data.js: video: { src, poster, vtt, time }) ---------- */
  function videoCard(v) {
    return `<section class="card vid" id="video"><h2 class="sec">🎬 Xem video bài giảng trước</h2><p class="inst">Em xem hết video (${E(v.time)}) rồi làm bài luyện tập bên dưới. Có thể tua lại, đổi tốc độ và bật phụ đề (CC).</p>
<video controls playsinline preload="none" poster="${E(v.poster)}" src="${E(v.src)}"><track kind="captions" srclang="vi" label="Phụ đề" src="${E(v.vtt)}"></video>
<div class="vbar"><div class="rate">${[0.75, 1, 1.25].map((r) => `<button type="button" data-rate="${r}" class="${r === 1 ? "on" : ""}">${r}×</button>`).join("")}</div><span class="msg" id="vst" role="status"></span><button class="btn" type="button" id="vgo">Làm bài luyện tập ↓</button></div></section>`;
  }
  function wireVideo(m, saved, save) {
    const c = m.querySelector("#video"); if (!c) return;
    const v = c.querySelector("video"), st = c.querySelector("#vst");
    const show = () => { st.textContent = saved.vid >= 95 ? "✓ Em đã xem xong video" : saved.vid ? `Đã xem ${saved.vid}%` : ""; };
    /* % thời lượng đã thật sự phát, tua qua thì không tính */
    let base = saved.vid || 0, last = 0;
    const count = () => {
      if (!v.duration) return; let s = 0; for (let i = 0; i < v.played.length; i++) s += v.played.end(i) - v.played.start(i);
      const p = Math.min(100, Math.max(base, Math.round(100 * s / v.duration)));
      if (p !== saved.vid) { saved.vid = p; show(); if (p - last >= 5 || p >= 95) { last = p; save(); } }
    };
    v.addEventListener("timeupdate", count); v.addEventListener("pause", () => { count(); save(); }); v.addEventListener("ended", () => { count(); save(); });
    c.querySelectorAll("[data-rate]").forEach((b) => b.onclick = () => { v.playbackRate = +b.dataset.rate; c.querySelectorAll("[data-rate]").forEach((x) => x.classList.toggle("on", x === b)); });
    c.querySelector("#vgo").onclick = () => { v.pause(); c.nextElementSibling.scrollIntoView({ behavior: "smooth" }); };
    show();
  }
  function player(src) {
    return `<div class="player"><audio controls preload="metadata" src="${E(src)}"></audio><div class="rate">${[0.75, 0.9, 1].map((r) => `<button type="button" data-rate="${r}" class="${r === 1 ? "on" : ""}">${r}×</button>`).join("")}</div></div>`;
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
    const boxes = m.querySelectorAll(".rec"); if (!boxes.length) return;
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
  window.LT = { page, hub, course, slug, norm };
})();
