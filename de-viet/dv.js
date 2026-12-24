/* Đề Writing cuối khóa – trang danh sách (DV.home) và trang làm bài (DV.page) */
(function () {
  const app = document.getElementById("app");
  const E = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const P = (s) => String(s || "").split(/\n+/).filter(Boolean).map((x) => "<p>" + E(x) + "</p>").join("");
  const GV = () => location.hash === "#ivy-gv-check" || !!ST.get("gv");
  const T = window.DV.tests;
  const who = () => (ST.who ? ST.who() : "");
  const load = (id) => { try { return JSON.parse(localStorage.getItem("dv-" + id + who()) || "null"); } catch (e) { return null; } };
  const save = (id, s) => { try { localStorage.setItem("dv-" + id + who(), JSON.stringify(s)); } catch (e) {} };
  const words = (s) => (String(s || "").match(/[A-Za-zÀ-ỹ0-9]+(?:['’.-][A-Za-zÀ-ỹ0-9]+)*/g) || []).length;
  const mmss = (sec) => { const a = Math.abs(Math.round(sec)); return (sec < 0 ? "+" : "") + Math.floor(a / 60) + ":" + String(a % 60).padStart(2, "0"); };
  const label = (t) => (t.group === "set" ? "Đề " + t.n : "Đề thêm " + t.n);
  const band = (a) => { const f = a - Math.floor(a); return Math.floor(a) + (f < 0.25 ? 0 : f < 0.75 ? 0.5 : 1); };
  const token = () => { const s = ST.get("hv") || ST.get("gv"); return s && s.token; };

  const CHECK = {
    1: ["Mở bài paraphrase đề (không chép nguyên câu đề)", "Có đoạn Overview nêu 2 đặc điểm chính (xu hướng chung, cao nhất/thấp nhất)", "Thân bài chia 2 đoạn theo nhóm hợp lý, có số liệu và năm cụ thể", "Có so sánh giữa các đối tượng (while, whereas, by contrast, similarly…)", "Không nêu ý kiến cá nhân, không giải thích nguyên nhân", "Ít nhất 150 từ, đã soát chính tả và chia thì"],
    2: ["Trả lời đủ mọi phần câu hỏi của đề", "Mở bài paraphrase đề + nêu rõ quan điểm / nội dung bài", "2 đoạn thân bài, mỗi đoạn có ý chính + giải thích + ví dụ", "Dùng từ nối mạch lạc (Firstly, In addition, However, As a result…)", "Kết bài tóm tắt lại ý chính / quan điểm", "Ít nhất 250 từ, đã soát chính tả và chia thì"]
  };

  /* ---------- danh sách đề ---------- */
  function home() {
    const s = ST.get("hv");
    if (s && ST.api() && !GV() && !home.loaded) { home.loaded = 1; app.innerHTML = '<p class="msg">Đang tải bài được giao…</p>'; ST.call("hvData", { token: s.token }).then(home, home); return; }
    const asg = (ST.get("asg") || {}).ids;
    const vis = (t) => GV() || ST.MO || !ST.api() || !s || !asg || asg.indexOf("de-viet/" + t.id) >= 0;
    const groups = [["set", 1, "Bộ đề cuối khóa · Writing Task 1", "Biểu đồ có xu hướng · 20 phút · ≥ 150 từ"], ["set", 2, "Bộ đề cuối khóa · Writing Task 2", "Đề theo chủ đề từng tuần · 40 phút · ≥ 250 từ"], ["extra", 1, "Đề luyện thêm · Task 1", "Làm sau khi xong bộ đề"], ["extra", 2, "Đề luyện thêm · Task 2", "Làm sau khi xong bộ đề"]];
    const setAll = T.filter((t) => t.group === "set"), setDone = setAll.filter((t) => (load(t.id) || {}).done).length;
    let h = `<section class="hero"><p class="kick"><a href="../luyen-thi/${location.hash}">Luyện thi cuối khóa</a> · Writing</p><h1>Luyện đề Writing</h1>
<p class="msg">Làm hết bộ đề cuối khóa trước (${setDone}/${setAll.length} đề đã nộp), sau đó luyện thêm các đề ở cuối trang. Mỗi đề có đồng hồ đếm giờ như thi thật, đếm từ, tự kiểm tra và bài mẫu/gợi ý sau khi nộp.</p></section>`;
    for (const [g, task, name, note] of groups) {
      const ls = T.filter((t) => t.group === g && t.task === task && vis(t));
      if (!ls.length) continue;
      h += `<h2 class="gh">${E(name)} <small>${E(note)}</small></h2><div class="list">` + ls.map((t) => {
        const st = load(t.id) || {};
        return `<a class="item ${st.done ? "done" : ""}" href="${t.id}/${location.hash}"><span class="num">${t.task === 1 ? "📈" : "📝"}</span><span class="t"><b>${E(label(t))} · ${E(t.title)}</b><small>${t.task === 1 ? "Writing Task 1" : E(t.type)}${t.group === "set" ? " · giao tuần " + t.week : ""}</small></span><span class="st">${st.done ? "✓ " + (st.ai ? "Band " + st.ai.overall : st.words + " từ") : st.text ? "Đang làm" : ""}</span></a>`;
      }).join("") + "</div>";
    }
    app.innerHTML = h;
  }

  /* ---------- trang làm bài ---------- */
  let AI = null;
  async function checkAI() { if (!ST.api() || !token()) return (AI = false); try { AI = !!(await ST.call("aiStatus", {})).ai; } catch (e) { AI = false; } return AI; }

  function page(id) {
    const t = T.find((x) => x.id === id); if (!t) { app.innerHTML = "<p>Không có đề này.</p>"; return; }
    const MIN = t.task === 1 ? 150 : 250, LIM = (t.task === 1 ? 20 : 40) * 60;
    let s = load(id) || { text: "", start: 0, done: false };
    const imgURL = t.img ? new URL("../" + t.img, location.href).href : "";
    const idx = T.indexOf(t), next = T[idx + 1];
    document.title = `${label(t)} · Writing Task ${t.task} | IVY Siêu tốc`;

    app.innerHTML = `
<div class="head"><a class="back" href="../${location.hash}">← Danh sách đề</a><span class="pill">${t.group === "set" ? "Bộ đề cuối khóa" : "Đề luyện thêm"}</span></div>
<div class="grid">
  <section class="card qcard">
    <p class="kick">Writing Task ${t.task} · ${E(label(t))}${t.type ? " · " + E(t.type) : ""}</p>
    <h1>${E(t.title)}</h1>
    <p class="msg">You should spend about ${t.task === 1 ? 20 : 40} minutes on this task.</p>
    <div class="prompt">${E(t.prompt)}${t.task === 2 ? "<p><i>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</i></p>" : ""}<p><b>Write at least ${MIN} words.</b></p></div>
    ${t.img ? `<a class="chart" href="${E(imgURL)}" target="_blank" rel="noopener" title="Mở biểu đồ cỡ lớn"><img src="${E(imgURL)}" alt="Biểu đồ của đề"></a><p class="msg">Bấm vào biểu đồ để xem cỡ lớn.</p>` : ""}
    <div id="gvbox"></div>
  </section>
  <section class="card wcard">
    <div class="bar"><div class="clock" id="clock">${mmss(LIM)}</div><div class="wc"><b id="wc">0</b> / ${MIN} từ<div class="meter"><i id="wm"></i></div></div></div>
    <div id="startbox"></div>
    <textarea id="ta" spellcheck="false" placeholder="Viết bài ở đây…" aria-label="Bài viết"></textarea>
    <div class="row" id="acts"></div>
    <div id="warn"></div>
  </section>
</div>
<section id="res"></section>`;

    const ta = app.querySelector("#ta"), clock = app.querySelector("#clock"), acts = app.querySelector("#acts"), res = app.querySelector("#res"), warn = app.querySelector("#warn");
    ta.value = s.text || "";
    const used = () => (s.done ? s.used : s.start ? (Date.now() - s.start) / 1000 : 0);
    const upd = () => {
      const n = words(ta.value); app.querySelector("#wc").textContent = n;
      const m = app.querySelector("#wm"); m.style.width = Math.min(100, (n / MIN) * 100) + "%"; m.className = n >= MIN ? "ok" : "";
    };
    const tick = () => {
      const left = LIM - used(); clock.textContent = mmss(left);
      clock.className = "clock" + (left < 0 ? " over" : left < 300 ? " low" : "");
      if (left < 0 && !s.done) clock.title = "Hết giờ: em đã viết quá " + mmss(-left).slice(1) + " phút";
    };
    let timer = null;
    const run = () => { clearInterval(timer); tick(); if (s.start && !s.done) timer = setInterval(tick, 1000); };

    function render() {
      upd(); run();
      const sb = app.querySelector("#startbox");
      ta.readOnly = s.done || !s.start;
      if (!s.start && !s.done) {
        sb.innerHTML = `<div class="start"><p>Đọc kỹ đề, rồi bấm <b>Bắt đầu</b>: đồng hồ ${t.task === 1 ? 20 : 40} phút sẽ chạy như khi thi thật.</p><button class="b" id="go">⏱ Bắt đầu làm bài</button></div>`;
        sb.querySelector("#go").onclick = () => { s.start = Date.now(); save(id, s); render(); ta.focus(); };
        acts.innerHTML = "";
      } else sb.innerHTML = "";
      if (s.start && !s.done) acts.innerHTML = `<button class="b" id="sub">📨 Nộp bài</button><span class="msg">Bài được lưu tự động trên máy này.</span>`;
      if (s.done) acts.innerHTML = `<span class="ok">✓ Đã nộp · ${s.words} từ · ${mmss(s.used)} phút</span><button class="b ghost" id="copy">📋 Chép bài</button><button class="b ghost" id="again">↺ Làm lại</button>`;
      const sub = acts.querySelector("#sub"); if (sub) sub.onclick = () => submit(false);
      const cp = acts.querySelector("#copy"); if (cp) cp.onclick = () => { ta.select(); try { navigator.clipboard.writeText(ta.value); cp.textContent = "✓ Đã chép"; } catch (e) { document.execCommand("copy"); } };
      const ag = acts.querySelector("#again"); if (ag) ag.onclick = () => {
        warn.innerHTML = `<div class="warnbox"><p>Làm lại sẽ xoá bài đang có trên máy này (bài đã gửi cô vẫn còn). Em chắc chứ?</p><div class="row"><button class="b" id="y">Xoá và làm lại</button><button class="b ghost" id="n">Thôi</button></div></div>`;
        warn.querySelector("#y").onclick = () => { s = { text: "", start: 0, done: false }; save(id, s); ta.value = ""; warn.innerHTML = ""; res.innerHTML = ""; render(); };
        warn.querySelector("#n").onclick = () => (warn.innerHTML = "");
      };
      if (s.done) showResult();
    }

    ta.addEventListener("input", () => { s.text = ta.value; save(id, s); upd(); warn.innerHTML = ""; });
    ta.addEventListener("paste", (e) => { if (!GV()) { e.preventDefault(); warn.innerHTML = `<div class="warnbox"><p>Bài thi tự viết: không dán chữ từ nơi khác vào nhé.</p></div>`; } });

    function submit(force) {
      const n = words(ta.value);
      if (!n) { warn.innerHTML = `<div class="warnbox"><p>Em chưa viết gì.</p></div>`; return; }
      if (n < MIN && !force) {
        warn.innerHTML = `<div class="warnbox"><p>Bài mới có <b>${n}</b> từ, chưa đủ ${MIN} từ. Thi thật sẽ bị trừ điểm Task ${t.task === 1 ? "Achievement" : "Response"}.</p><div class="row"><button class="b ghost" id="more">Viết tiếp</button><button class="b" id="anyway">Vẫn nộp</button></div></div>`;
        warn.querySelector("#more").onclick = () => { warn.innerHTML = ""; ta.focus(); };
        warn.querySelector("#anyway").onclick = () => submit(true);
        return;
      }
      warn.innerHTML = "";
      s.used = Math.round(used()); s.text = ta.value; s.done = true; s.words = n; s.at = Date.now(); save(id, s);
      render(); report();
      checkAI().then((ok) => { if (ok) grade(); else showResult(); });
    }

    function detail() {
      const a = s.ai;
      return `Writing Task ${t.task} · ${label(t)} · ${t.title}\nĐề: ${t.prompt}\nThời gian: ${mmss(s.used)} / ${LIM / 60} phút · Số từ: ${s.words}` +
        (a ? `\nAI chấm: ${t.task === 1 ? "TA" : "TR"} ${a.ta} · CC ${a.cc} · LR ${a.lr} · GRA ${a.gra} → Band ${a.overall}` : "") + `\n\n${s.text}`;
    }
    function report() {
      const a = s.ai;
      ST.report("de-viet/" + id, a ? { dung: a.overall, tong: 9, chi_tiet: detail() } : { dung: Math.min(s.words, MIN), tong: MIN, chi_tiet: detail() });
    }

    async function grade() {
      if (!s.done) return;
      res.innerHTML = `<div class="card"><p class="msg">⏳ AI đang chấm bài theo 4 tiêu chí IELTS (khoảng 20–40 giây)…</p></div>`;
      try {
        const j = await ST.call("gradeW", { token: token(), task: t.task, prompt: t.prompt, essay: s.text, words: s.words, img: t.data ? "" : imgURL, data: t.data || "" });
        const k = j.kq; k.overall = band((k.ta + k.cc + k.lr + k.gra) / 4);
        s.ai = k; save(id, s); report();
      } catch (e) { s.aiErr = e.message; }
      showResult();
    }

    function showResult() {
      const a = s.ai;
      let h = "";
      if (a) {
        const C = [["ta", t.task === 1 ? "Task Achievement" : "Task Response"], ["cc", "Coherence & Cohesion"], ["lr", "Lexical Resource"], ["gra", "Grammar Range & Accuracy"]];
        h += `<div class="card"><h2>🤖 AI chấm thử: Band ${a.overall}</h2><p class="msg">Điểm tham khảo theo band descriptors, chấm chặt như thi thật. Cô sẽ xem lại bài của em.</p>
<div class="crit">${C.map(([k, n]) => `<div><b>${a[k]}</b><span>${n}</span><small>${E(a[k + "_note"])}</small></div>`).join("")}</div>
${a.tom_tat ? `<p><b>Nhận xét chung:</b> ${E(a.tom_tat)}</p>` : ""}
${(a.errors || []).length ? `<h3>Lỗi cần sửa</h3><ul class="errs">${a.errors.map((x) => `<li><s>${E(x.sai)}</s> → <b>${E(x.dung)}</b> <small>${E(x.vi)}</small></li>`).join("")}</ul>` : ""}
${a.better ? `<details><summary>Bài của em sau khi sửa (giữ ý của em)</summary><div class="essay">${P(a.better)}</div></details>` : ""}</div>`;
      } else if (s.aiErr) {
        h += `<div class="card"><p class="msg">AI chưa chấm được: ${E(s.aiErr)}</p><button class="b ghost" id="retry">Thử chấm lại</button></div>`;
      } else if (AI === false) {
        h += `<div class="card"><p>✓ Bài đã gửi cô. Cô sẽ chấm và nhận xét.</p></div>`;
      }
      h += `<div class="card"><h2>Tự kiểm tra bài của em</h2><ul class="chk">${CHECK[t.task].map((c, i) => `<li><label><input type="checkbox" data-i="${i}" ${(s.chk || [])[i] ? "checked" : ""}> ${E(c)}</label></li>`).join("")}</ul></div>`;
      h += guide();
      if (next) h += `<p class="nextp"><a class="b" href="../${next.id}/${location.hash}">Đề tiếp theo: ${E(label(next))} · ${E(next.title)} →</a></p>`;
      res.innerHTML = h;
      res.querySelectorAll(".chk input").forEach((c) => (c.onchange = () => { s.chk = s.chk || []; s.chk[+c.dataset.i] = c.checked; save(id, s); }));
      const r = res.querySelector("#retry"); if (r) r.onclick = () => { delete s.aiErr; grade(); };
    }

    function guide() {
      if (!t.tips.length && !t.model) return "";
      return `<div class="card guide"><h2>${t.model ? "Gợi ý & bài mẫu" : "Gợi ý của cô"}</h2>
${t.tips.length ? `<ul>${t.tips.map((x) => `<li>${E(x)}</li>`).join("")}</ul>` : ""}
${t.model ? `<details><summary>Xem bài mẫu (${words(t.model)} từ)</summary><div class="essay">${P(t.model)}</div></details>` : ""}</div>`;
    }
    if (GV()) app.querySelector("#gvbox").innerHTML = `<details class="gv"><summary>👩‍🏫 Giáo viên: gợi ý & bài mẫu</summary>${guide()}</details>`;
    render();
    if (s.done && !s.ai) checkAI().then(showResult);
  }

  window.DV.home = home;
  window.DV.page = page;
})();
