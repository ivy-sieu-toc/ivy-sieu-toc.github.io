/* Speaking Mock Test – luồng thi, ghi âm, gửi AI chấm, hiện kết quả */
(function () {
  const M = window.MOCK, app = document.getElementById("app"), ex = document.getElementById("ex");
  const E = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const GV = () => location.hash === "#ivy-gv-check" || !!ST.get("gv");
  const KEY = "nws-" + M.id + (ST.who ? ST.who() : "");
  const isAndroid = /Android/i.test(navigator.userAgent);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let AI = null; /* true/false khi biết máy chủ có bật chấm AI */
  let opt = { real: true, card: -1 };
  let run = 0; /* tăng khi huỷ bài thi */
  let ans = {}; /* "1-0" → {q, blob, mime, dur, max, tr, conf, voiced, pauses} */
  let mic = null;

  function token() { const s = ST.get("hv") || ST.get("gv"); return s && s.token; }
  async function checkAI() {
    if (!ST.api() || !token()) { AI = false; return; }
    try { AI = !!(await ST.call("aiStatus", {})).ai; } catch (e) { AI = false; }
  }

  /* ---------- micro: 1 luồng cho cả bài, mỗi câu 1 MediaRecorder ---------- */
  async function openMic() {
    if (mic) return mic;
    if (!navigator.mediaDevices || !window.MediaRecorder) throw new Error("Trình duyệt này không ghi âm được. Em dùng Chrome (máy tính hoặc Android) hoặc Safari trên iPhone bản mới nhé.");
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser(); an.fftSize = 1024; src.connect(an);
    const buf = new Float32Array(an.fftSize);
    mic = { stream, ctx, level() { an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; return Math.sqrt(s / buf.length); } };
    return mic;
  }
  function pickMime() { for (const m of ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"]) if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) return m; return ""; }
  function startRec(onLevel, onText) {
    const mime = pickMime(), chunks = [];
    const rec = new MediaRecorder(mic.stream, mime ? { mimeType: mime, audioBitsPerSecond: 32000 } : {});
    rec.ondataavailable = (e) => e.data && e.data.size && chunks.push(e.data);
    const t0 = Date.now(); let voiced = 0, pauses = 0, silentSince = null, heard = false, last = Date.now(), noise = 0.01, nN = 0;
    const iv = setInterval(() => {
      const now = Date.now(), dt = (now - last) / 1000; last = now;
      const lv = mic.level(); onLevel && onLevel(lv);
      if (nN < 6) { noise = Math.max(0.006, (noise * nN + lv) / (nN + 1)); nN++; }
      const on = lv > Math.max(0.02, noise * 2.5);
      if (on) { voiced += dt; if (heard && silentSince && now - silentSince > 2000) pauses++; silentSince = null; heard = true; }
      else if (!silentSince) silentSince = now;
    }, 60);
    /* bản ghi chữ trực tiếp (gợi ý cho máy chấm) */
    let sr = null, finals = [], confs = [], interim = "", alive = true, broken = false;
    const useSR = SR && !(isAndroid && AI);
    if (useSR) {
      const go = () => {
        try {
          sr = new SR(); sr.lang = "en-GB"; sr.continuous = true; sr.interimResults = true;
          sr.onresult = (e) => { interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) { finals.push(r[0].transcript.trim()); if (r[0].confidence) confs.push(r[0].confidence); } else interim += r[0].transcript; } onText && onText(finals.join(" ") + " " + interim); };
          sr.onerror = (e) => { if (/network|not-allowed|service-not-allowed|audio-capture|language-not-supported/.test(e.error)) broken = true; };
          sr.onend = () => { if (alive && !broken) setTimeout(() => alive && go(), 150); };
          sr.start();
        } catch (e) { sr = null; }
      };
      go();
    }
    rec.start(1000);
    return {
      stop() {
        return new Promise((res) => {
          alive = false; clearInterval(iv);
          const done = () => {
            const dur = Math.round((Date.now() - t0) / 100) / 10;
            setTimeout(() => { /* chờ kết quả nhận dạng cuối */
              try { sr && sr.stop(); } catch (e) {}
              setTimeout(() => {
                const tr = useSR && !(broken && !finals.length) ? (finals.join(" ") + (interim ? " " + interim : "")).replace(/\s+/g, " ").trim() : null;
                res({ blob: new Blob(chunks, { type: rec.mimeType || mime || "audio/webm" }), mime: rec.mimeType || mime, dur, tr, conf: confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : 0, voiced: Math.round(voiced * 10) / 10, pauses });
              }, 500);
            }, 300);
          };
          if (rec.state !== "inactive") { rec.onstop = done; rec.stop(); } else done();
        });
      }
    };
  }

  /* ---------- âm thanh giám khảo ---------- */
  function play(name, fallbackText) {
    return new Promise((res) => {
      let fin = false; const end = () => { if (!fin) { fin = true; res(); } };
      ex.onended = end; ex.onerror = () => tts(fallbackText).then(end);
      ex.src = M.audio + name + ".mp3"; ex.currentTime = 0;
      const p = ex.play(); if (p && p.catch) p.catch(() => tts(fallbackText).then(end));
      setTimeout(end, 30000);
    });
  }
  function tts(text) {
    return new Promise((res) => {
      if (!text || !window.speechSynthesis) return res();
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = 0.92; u.onend = res; u.onerror = res; speechSynthesis.speak(u); setTimeout(res, 20000);
    });
  }
  function beep() {
    try { const c = mic.ctx, o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = 0.12; o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.18); } catch (e) {}
    return sleep(250);
  }

  /* ---------- màn hình mở đầu ---------- */
  function intro() {
    const last = load();
    app.innerHTML = `<section class="hero">
  <div>
    <p class="kick">${E(M.kick)}</p>
    <h1>${E(M.title)}</h1>
    <p>Em thi như phòng thi thật: giám khảo đọc câu hỏi, máy tự ghi âm và bấm giờ. Nói xong, bài được chấm theo <b>4 tiêu chí IELTS</b> (Fluency & Coherence, Lexical Resource, Grammar, Pronunciation), kèm lỗi sai và câu trả lời nâng cấp từ chính bài của em.</p>
    <div class="plan">
      <div><b class="p">Part 1</b><span>${M.p1.length} câu: ${E(M.p1Names.join(", "))}<small>Mỗi câu nói khoảng ${M.p1Time} giây. Hết giờ máy tự chuyển câu.</small></span></div>
      <div><b class="p">Part 2</b><span>${M.p2.length > 1 ? "1 cue card" : E(M.p2[0].topic)}<small>${M.p2Prep / 60} phút chuẩn bị (ghi ý ra giấy nháp) + nói liên tục ${M.p2Talk / 60} phút.</small></span></div>
      ${M.p3.length ? `<div><b class="p">Part 3</b><span>${M.p3.length} câu thảo luận<small>Mỗi câu khoảng ${M.p3Time} giây: ý kiến + lý do + ví dụ.</small></span></div>` : ""}
    </div>
    ${last ? `<p style="margin-top:14px"><button class="b ghost" type="button" id="lastBtn">Xem kết quả lần trước (${E(last.at)})</button></p>` : ""}
  </div>
  <div class="panel">
    <h2 style="font-size:22px">Trước khi bắt đầu</h2>
    <ul class="chk">
      <li><input type="checkbox" id="c1"><label for="c1"><b>Em đã chuẩn bị giấy nháp và bút</b> để ghi ý trong 1 phút chuẩn bị Part 2.</label></li>
      <li><input type="checkbox" id="c2"><label for="c2">Em ngồi ở chỗ yên tĩnh, đeo tai nghe có mic nếu có.</label></li>
      <li><input type="checkbox" id="c3"><label for="c3">Em hiểu: bắt đầu rồi thì nói liên tục đến hết, không dừng lại tra từ.</label></li>
    </ul>
    <h3 style="font-size:17px;margin-top:6px">Thử micro</h3>
    <p class="msg" style="margin:2px 0">Bấm nút rồi nói “Hello, my name is…”. Thanh xanh nhảy là micro đã nhận tiếng.</p>
    <div class="row"><button class="b ghost" type="button" id="micBtn">🎙 Thử micro</button><span id="micMsg" class="msg"></span></div>
    <div class="meter"><i id="lvl"></i></div>
    <h3 style="font-size:17px;margin-top:10px" ${M.p2.length > 1 ? "" : "hidden"}>Đề Part 2</h3>
    <div class="cards" ${M.p2.length > 1 ? "" : "hidden"}>
      <label class="chip"><input type="radio" name="card" value="-1" checked><span><b>Bốc thăm ngẫu nhiên</b> (như thi thật)</span></label>
      ${M.p2.map((c, i) => `<label class="chip"><input type="radio" name="card" value="${i}"><span>${E(c.topic)}</span></label>`).join("")}
    </div>
    <label class="chip" style="margin-top:6px"><input type="checkbox" id="real" checked><span><b>Chế độ thi thật</b>: Part 1${M.p3.length ? " và 3" : ""} chỉ nghe câu hỏi, chữ bị làm mờ (vẫn bấm xem được).</span></label>
    <div id="aiMsg"></div>
    <p style="margin:14px 0 0"><button class="b big" type="button" id="go" disabled>Bắt đầu thi</button></p>
    <p class="msg" id="goMsg">Tick 3 ô ở trên để bắt đầu.</p>
  </div>
</section>
${GV() ? teacherView() : ""}`;
    const go = app.querySelector("#go"), boxes = ["#c1", "#c2", "#c3"].map((s) => app.querySelector(s));
    const upd = () => { const ok = boxes.every((b) => b.checked); go.disabled = !ok; app.querySelector("#goMsg").textContent = ok ? "Giám khảo sẽ nói ngay sau khi em bấm." : "Tick 3 ô ở trên để bắt đầu."; };
    boxes.forEach((b) => b.addEventListener("change", upd));
    if (last) app.querySelector("#lastBtn").onclick = () => results(last, true);
    app.querySelector("#micBtn").onclick = async () => {
      const msg = app.querySelector("#micMsg");
      try { await openMic(); if (mic.ctx.state === "suspended") await mic.ctx.resume(); }
      catch (e) { msg.textContent = e.name === "NotAllowedError" ? "Em bấm Cho phép (Allow) dùng micro nhé, rồi thử lại." : e.message; return; }
      msg.textContent = "Đang nghe… nói thử đi em."; let peak = 0; const t0 = Date.now();
      const iv = setInterval(() => { const l = mic.level(); peak = Math.max(peak, l); app.querySelector("#lvl").style.width = Math.min(100, l * 600) + "%"; if (Date.now() - t0 > 5000) { clearInterval(iv); app.querySelector("#lvl").style.width = "0"; msg.textContent = peak > 0.03 ? "✓ Micro tốt." : "Micro nghe rất nhỏ – em kiểm tra lại mic / tai nghe."; } }, 60);
    };
    go.onclick = start;
    showAI();
  }
  function showAI() {
    const el = app.querySelector("#aiMsg"); if (!el) return;
    if (AI === null) { el.innerHTML = `<p class="msg"><span class="spin"></span> Đang kiểm tra máy chấm…</p>`; return; }
    el.innerHTML = AI ? `<div class="note ok">✓ Bài sẽ được AI chấm theo band descriptors IELTS (nghe cả giọng em để chấm phát âm). Điểm gửi về cho cô.</div>`
      : `<div class="note">Máy chấm AI chưa bật${token() ? "" : " (em chưa đăng nhập)"}: điểm chỉ là <b>ước tính tự động</b> từ bản ghi chữ của trình duyệt. Dùng <b>Chrome</b> hoặc <b>Edge</b> trên máy tính để máy nghe chữ tốt nhất.</div>`;
  }
  function teacherView() {
    const blk = (q, model) => `<div class="gvq"><b>${E(q)}</b><details class="model"><summary>Bài mẫu</summary><div>${model.split("\n").map((p) => `<p>${E(p)}</p>`).join("")}</div></details></div>`;
    return `<section class="stage"><h2>Giáo viên: đề và bài mẫu</h2><p class="msg">Chỉ hiện khi mở bằng #ivy-gv-check hoặc tài khoản giáo viên.</p>
<h3 style="margin-top:14px">Part 1</h3>${M.p1.map((x) => blk(x.q, x.model)).join("")}
<h3 style="margin-top:14px">Part 2</h3>${M.p2.map((x) => blk(x.topic + " — " + x.say.join("; ") + "; " + x.end, x.model)).join("")}
${M.p3.length ? `<h3 style="margin-top:14px">Part 3</h3>${M.p3.map((x) => blk(x.q, x.model)).join("")}` : ""}</section>`;
  }

  /* ---------- bài thi ---------- */
  async function start() {
    opt.real = app.querySelector("#real").checked;
    const c = +app.querySelector("input[name=card]:checked").value;
    opt.card = c >= 0 ? c : Math.floor(Math.random() * M.p2.length);
    try { await openMic(); if (mic.ctx.state === "suspended") await mic.ctx.resume(); }
    catch (e) { app.querySelector("#goMsg").textContent = e.name === "NotAllowedError" ? "Em cần bấm Cho phép (Allow) dùng micro thì mới thi được." : e.message; return; }
    ex.src = M.audio + M.introA + ".mp3"; /* mở khoá phát âm thanh trên iPhone */
    ans = {}; const my = ++run;
    window.onbeforeunload = () => "Bài thi đang diễn ra";
    try {
      await say(my, 1, M.introA, M.say[M.introA]);
      for (let i = 0; i < M.p1.length; i++) {
        if (i > 0 && M.p1[i].topic !== M.p1[i - 1].topic) await say(my, 1, "t-" + M.p1[i].topic, M.say["t-" + M.p1[i].topic]);
        await answer(my, 1, i, M.p1[i].q, M.p1[i].a, M.p1Time);
      }
      await say(my, 2, "p2-intro", M.say["p2-intro"]);
      await part2(my);
      if (M.p3.length) { await say(my, 3, "p3-intro", M.say["p3-intro"]);
      for (let i = 0; i < M.p3.length; i++) await answer(my, 3, i, M.p3[i].q, M.p3[i].a, M.p3Time); }
      await say(my, M.p3.length ? 3 : 2, "end", M.say.end);
    } catch (e) { if (e !== "stop") throw e; }
    window.onbeforeunload = null;
    if (my === run || run < 0) finish();
  }
  function frame(part, inner, foot) {
    const st = (p) => (p < part ? "done" : p === part ? "on" : "");
    app.innerHTML = `<section class="stage"><div class="bar"><div class="steps"><span class="${st(1)}">Part 1</span><span class="${st(2)}">Part 2</span>${M.p3.length ? `<span class="${st(3)}">Part 3</span>` : ""}</div>
<button class="b ghost" type="button" id="quit" style="min-height:40px;padding:4px 12px;font-size:14px">Dừng bài thi</button></div>${inner}${foot || ""}</section>`;
    const q = app.querySelector("#quit"); let n = 0;
    q.onclick = () => { if (++n < 2) { q.textContent = "Bấm lần nữa để dừng & chấm phần đã nói"; return; } run = -1; try { ex.pause(); speechSynthesis.cancel(); } catch (e) {} if (cur && cur.cancel) cur.cancel(); };
  }
  let cur = null;
  function guard(my) { if (my !== run) throw "stop"; }
  async function say(my, part, name, text) {
    guard(my);
    frame(part, `<div class="exam"><div><p class="qn">Giám khảo</p><p class="qtext" style="font-size:22px;font-weight:600">${E(text)}</p><p class="status">🔈 Em nghe giám khảo nói…</p></div><div></div></div>`);
    await Promise.race([play(name, text), new Promise((r) => (cur = { cancel: r }))]);
    guard(my);
  }
  function ring(left, total) {
    const C = 2 * Math.PI * 88, f = Math.max(0, left / total);
    const mm = Math.floor(left / 60), ss = Math.ceil(left % 60);
    const lab = total >= 60 ? (Math.ceil(left) >= 60 ? `${Math.floor(Math.ceil(left) / 60)}:${String(Math.ceil(left) % 60).padStart(2, "0")}` : `0:${String(Math.ceil(left)).padStart(2, "0")}`) : Math.ceil(left);
    return `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" fill="none" stroke="#e4e1dc" stroke-width="14"/><circle cx="100" cy="100" r="88" fill="none" stroke="${left < 6 ? "#c0262d" : "#BB0000"}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - f)}"/></svg><div class="n"><div>${lab}<small>giây</small></div></div>`.replace(/<small>giây<\/small>/, total >= 60 ? "<small>còn lại</small>" : "<small>giây</small>");
  }
  function countdown(sec, el, onTick) {
    return new Promise((res) => {
      const t0 = Date.now(); let stopped = false;
      const tick = () => { if (stopped) return; const left = sec - (Date.now() - t0) / 1000; el.innerHTML = ring(Math.max(0, left), sec); onTick && onTick(left); if (left <= 0) { stopped = true; res("time"); } else setTimeout(tick, 200); };
      tick();
      cur = { cancel: () => { stopped = true; res("stop"); }, next: () => { stopped = true; res("next"); } };
    });
  }
  async function answer(my, part, i, q, a, sec) {
    guard(my);
    const k = part + "-" + i, total = part === 1 ? M.p1.length : M.p3.length;
    frame(part, `<div class="exam"><div>
  <p class="qn">Part ${part} · Câu ${i + 1}/${total}</p>
  <p class="qtext ${opt.real ? "hide" : ""}" id="qt">${E(q)}</p>
  <div class="row" style="margin-bottom:12px">${opt.real ? `<button class="b ghost" type="button" id="show" style="min-height:40px">👁 Xem câu hỏi</button>` : ""}<button class="b ghost" type="button" id="rep" style="min-height:40px">🔁 Nghe lại</button></div>
  <p class="status" id="st">🔈 Nghe câu hỏi…</p>
  <div class="meter" style="max-width:320px"><i id="lvl"></i></div>
  <div class="live" id="live"></div>
  <p style="margin:12px 0 0"><button class="b" type="button" id="next" disabled>Em nói xong → câu tiếp</button></p>
</div><div class="ring" id="ring">${ring(sec, sec)}</div></div>`);
    const sh = app.querySelector("#show"); if (sh) sh.onclick = () => { app.querySelector("#qt").classList.remove("hide"); sh.remove(); };
    app.querySelector("#rep").onclick = () => play(a, q);
    await Promise.race([play(a, q), new Promise((r) => (cur = { cancel: r }))]); guard(my);
    await beep(); guard(my);
    const st = app.querySelector("#st"), lvl = app.querySelector("#lvl"), live = app.querySelector("#live"), nx = app.querySelector("#next");
    st.innerHTML = `<span class="dot"></span> Đang ghi âm – em trả lời đi`;
    const r = startRec((l) => (lvl.style.width = Math.min(100, l * 600) + "%"), (t) => (live.textContent = t));
    nx.disabled = false;
    const p = countdown(sec, app.querySelector("#ring"));
    nx.onclick = () => cur.next();
    const why = await p;
    st.textContent = why === "time" ? "⏱ Hết giờ" : "✓ Xong";
    const res = await r.stop();
    ans[k] = Object.assign(res, { q, max: sec, part, i });
    guard(my);
    await sleep(400);
  }
  async function part2(my) {
    guard(my);
    const c = M.p2[opt.card];
    const cue = `<div class="cue"><b>${E(c.topic)}</b><br>You should say:<ul>${c.say.map((x) => `<li>${E(x)}</li>`).join("")}</ul>${E(c.end)}</div>`;
    frame(2, `<div class="exam"><div><p class="qn">Part 2 · Cue card</p>${cue}<p class="status" id="st" style="margin-top:12px">🔈 Nghe giám khảo…</p></div><div class="ring" id="ring">${ring(M.p2Prep, M.p2Prep)}</div></div>`);
    await Promise.race([play(c.a, "I'd like you to " + c.topic.toLowerCase()), new Promise((r) => (cur = { cancel: r }))]); guard(my);
    frame(2, `<div class="exam"><div><p class="qn">Part 2 · 1 phút chuẩn bị</p>${cue}
<p class="paper">✏️ Ghi ý ra giấy nháp: từ khoá cho từng gạch đầu dòng, không viết cả câu.</p>
<p style="margin:12px 0 0"><button class="b ghost" type="button" id="next">Em sẵn sàng – nói luôn</button></p></div><div class="ring" id="ring"></div></div>`);
    const pr = countdown(M.p2Prep, app.querySelector("#ring")); app.querySelector("#next").onclick = () => cur.next();
    if ((await pr) === "stop") guard(-2);
    await say(my, 2, "p2-go", M.say["p2-go"]);
    await beep(); guard(my);
    frame(2, `<div class="exam"><div><p class="qn">Part 2 · Nói liên tục ${M.p2Talk / 60} phút</p>${cue}
<p class="status" id="st" style="margin-top:12px"><span class="dot"></span> Đang ghi âm – nói đến khi giám khảo dừng</p>
<div class="meter" style="max-width:320px"><i id="lvl"></i></div><div class="live" id="live"></div>
<p style="margin:12px 0 0"><button class="b ghost" type="button" id="next">Kết thúc sớm</button> <span class="msg" id="hint"></span></p></div><div class="ring" id="ring"></div></div>`);
    const lvl = app.querySelector("#lvl"), live = app.querySelector("#live"), hint = app.querySelector("#hint");
    const r = startRec((l) => (lvl.style.width = Math.min(100, l * 600) + "%"), (t) => (live.textContent = t.split(" ").slice(-30).join(" ")));
    const p = countdown(M.p2Talk, app.querySelector("#ring"), (left) => { hint.textContent = M.p2Talk - left < 60 ? "Chưa đủ 1 phút – cố nói tiếp nhé." : M.p2Talk - left < 100 ? "Tốt! Cố nói tới 2 phút." : ""; });
    let n = 0; app.querySelector("#next").onclick = () => { if (++n < 2) { app.querySelector("#next").textContent = "Bấm lần nữa để kết thúc"; return; } cur.next(); };
    await p;
    const res = await r.stop();
    ans["2-0"] = Object.assign(res, { q: c.topic + " You should say: " + c.say.join("; ") + "; " + c.end, max: M.p2Talk, part: 2, i: 0 });
    guard(my);
    await say(my, 2, "p2-stop", M.say["p2-stop"]);
  }

  /* ---------- chấm ---------- */
  function partItems(p) { return Object.values(ans).filter((x) => x.part === p).sort((a, b) => a.i - b.i); }
  async function finish() {
    run++;
    const res = { at: new Date().toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" }), card: opt.card, parts: {}, items: {} };
    Object.keys(ans).forEach((k) => { const a = ans[k]; res.items[k] = { q: a.q, dur: a.dur, max: a.max, tr: a.tr, part: a.part, i: a.i, url: URL.createObjectURL(a.blob) }; });
    [1, 2, 3].forEach((p) => { const it = partItems(p); if (it.length) res.parts[p] = SC.estimate(p, it); });
    res.noEst = [1, 2, 3].some((p) => partItems(p).length && !res.parts[p]);
    res.est = SC.combine(res.parts); res.src = "est";
    results(res, false);
    if (AI) grade(res); else store(res);
  }
  async function toMp3(blob) {
    const ab = await blob.arrayBuffer();
    const ctx = mic && mic.ctx || new (window.AudioContext || window.webkitAudioContext)();
    const dec = await new Promise((ok, no) => { const p = ctx.decodeAudioData(ab, ok, no); if (p && p.then) p.then(ok, no); });
    const rate = 16000, len = Math.ceil(dec.duration * rate);
    if (!len) return null;
    const off = new OfflineAudioContext(1, len, rate), s = off.createBufferSource(); s.buffer = dec; s.connect(off.destination); s.start();
    const out = (await off.startRendering()).getChannelData(0), pcm = new Int16Array(out.length);
    for (let i = 0; i < out.length; i++) pcm[i] = Math.max(-32768, Math.min(32767, out[i] * 32767));
    const enc = new lamejs.Mp3Encoder(1, rate, 32), parts = [];
    for (let i = 0; i < pcm.length; i += 1152) { const b = enc.encodeBuffer(pcm.subarray(i, i + 1152)); if (b.length) parts.push(b); }
    parts.push(enc.flush());
    const mp3 = new Blob(parts, { type: "audio/mp3" });
    return await new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(",")[1]); fr.readAsDataURL(mp3); });
  }
  async function loadLame() { if (window.lamejs) return; await new Promise((ok, no) => { const s = document.createElement("script"); s.src = M.base + "lame.min.js?v=1"; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  const WAIT = [30, 90]; /* giây chờ trước mỗi lần tự chấm lại */
  const GA_busy = (e) => !!(window.GA && GA.busy && GA.busy(e && e.message || e));
  const loi = (e) => { const m = e && e.message || e; return window.GA && GA.loi ? GA.loi(m) : String(m); };
  async function grade(res, lan = 0) { /* lan: số lần đã tự chấm lại khi AI quá tải */
    const my = run, box = () => app.querySelector("#aiBox");
    const set = (h) => { const b = box(); if (b) b.innerHTML = h; };
    set(`<div class="note"><span class="spin"></span> AI đang nghe và chấm bài của em (khoảng 1 phút)… Đừng đóng trang.</div>`);
    try {
      await loadLame();
      res.got = res.got || {}; /* phần đã chấm xong thì giữ, chỉ chấm lại phần lỗi */
      const card = M.p2[res.card], jobs = [1, 2, 3].filter((p) => partItems(p).length && !res.got[p]).map(async (p) => {
        const it = partItems(p), items = [];
        for (const a of it) items.push({ q: a.q, dur: a.dur, max: a.max, tr: a.tr || "", audio: a.dur >= 1 ? (a.mp3 = a.mp3 || await toMp3(a.blob).catch(() => null)) : null, mime: "audio/mp3" });
        const j = await ST.call("grade", { token: token(), part: p, items, card: p === 2 ? card.topic + " You should say: " + card.say.join("; ") + "; " + card.end : "" });
        res.got[p] = j.kq;
      });
      const bad = (await Promise.allSettled(jobs)).find((x) => x.status === "rejected"); if (my !== run) return; /* em đã bấm Thi lại */
      if (bad) throw bad.reason;
      res.ai = res.got;
      res.final = SC.combine(res.ai); res.src = "ai";
      save(res); results(res, false); report(res); store(res);
    } catch (e) {
      if (my !== run) return;
      const cho = GA_busy(e) && lan < WAIT.length ? WAIT[lan] : 0;
      set(`<div class="note bad">AI chưa chấm được: ${E(loi(e))} ${res.noEst ? "" : "Điểm ở trên là ước tính tự động. "}${cho ? `Máy tự chấm lại sau <b id="cd">${cho}</b> giây, em đừng đóng trang. ` : "Em đừng đóng trang, chờ vài phút rồi bấm: "}<button class="b ghost" type="button" id="retry" style="min-height:38px">${cho ? "Chấm lại ngay" : "Thử chấm lại"}</button></div>`);
      let left = cho, iv = null; const again = (n) => { clearInterval(iv); if (my === run) grade(res, n); };
      if (cho) iv = setInterval(() => { if (my !== run) return clearInterval(iv); const c = app.querySelector("#cd"); if (c) c.textContent = Math.max(0, --left); else left--; if (left <= 0) again(lan + 1); }, 1000);
      const r = app.querySelector("#retry"); if (r) r.onclick = () => again(cho ? lan + 1 : lan);
      save(res); if (!res.sent) { res.sent = true; report(res); } store(res);
    }
  }
  /* lưu ghi âm từng câu vào Drive của cô (kèm bản ghi chữ, lỗi, điểm) để cô nghe lại trong Bảng điểm */
  let saving = Promise.resolve();
  function store(res) { saving = saving.then(() => storeNow(res)).catch(() => {}); return saving; }
  async function storeNow(res) {
    if (!window.GA || !GA.can()) return;
    const my = run, coAI = !!res.ai; res.saved = res.saved || {}; /* câu → đã lưu kèm nhận xét AI hay chưa */
    const el = () => app.querySelector("#saveBox"), set = (h) => { const b = el(); if (b) b.innerHTML = h; };
    const all = Object.values(ans).filter((a) => a.dur >= 1), cau = (a) => "P" + a.part + "." + (a.i + 1);
    const list = all.filter((a) => !(cau(a) in res.saved) || (coAI && !res.saved[cau(a)])).sort((a, b) => a.part - b.part || a.i - b.i).map((a) => {
      const pa = res.ai && res.ai[a.part], it = pa && (pa.items || [])[a.i];
      return { bai: M.id, cau: "P" + a.part + "." + (a.i + 1), cau_hoi: a.q, giay: a.dur, blob: a.blob, mp3: a.mp3, tr: (it && it.transcript) || a.tr || "",
        diem: pa ? `Part ${a.part}: FC ${pa.fc} · LR ${pa.lr} · GRA ${pa.gra} · P ${pa.p}` : "",
        nhan_xet: it ? [(it.errors || []).map((e) => "✗ " + e.sai + " → " + e.dung + " (" + e.vi + ")").join("\n"), (it.pron || []).map((e) => "🔈 " + e.tu + ": " + e.loi).join("\n"), it.better ? "Bản nâng cấp: " + it.better : ""].filter(Boolean).join("\n") : "" };
    });
    if (!list.length) return;
    window.onbeforeunload = () => "Ghi âm chưa lưu xong";
    await GA.saveAll(list, (i, n) => set(`<p class="msg"><span class="spin"></span> Đang lưu ghi âm cho cô ${i + 1}/${n}… Đừng đóng trang.</p>`));
    if (my !== run) return;
    list.forEach((x) => { if (!x.err) res.saved[x.cau] = coAI; });
    const ok = all.filter((a) => cau(a) in res.saved).length, bad = list.find((x) => x.err);
    if (ok === all.length) window.onbeforeunload = null; /* còn bản chưa lưu thì trình duyệt hỏi lại trước khi đóng trang */
    if (!bad) return set(`<p class="msg">✓ Đã lưu ${ok} bản ghi âm cho cô.</p>`);
    set(`<div class="note">Đã lưu ${ok}/${all.length} bản ghi âm. ${E(loi(bad.err))} ${ok < all.length ? "<b>Em đừng đóng trang</b>, đóng là mất ghi âm. " : ""}<button class="b ghost" type="button" id="resave" style="min-height:38px">Gửi lại ghi âm</button></div>`);
    const b = app.querySelector("#resave"); if (b) b.onclick = () => { b.disabled = true; store(res); };
  }
  function report(res) {
    if (!ST.get("hv")) return;
    const f = res.final || res.est; if (typeof f.overall !== "number" || (res.src !== "ai" && res.noEst)) return;
    const lines = [`${res.src === "ai" ? "AI chấm" : "Ước tính tự động"} · Overall ${f.overall} · FC ${f.fc} · LR ${f.lr} · GRA ${f.gra} · P ${f.p}`, "Part 2: " + M.p2[res.card].topic];
    Object.values(res.items).sort((a, b) => a.part - b.part || a.i - b.i).forEach((a) => {
      const ai = res.ai && res.ai[a.part] && (res.ai[a.part].items || [])[a.i];
      lines.push(`\nP${a.part}.${a.i + 1} ${a.q} (${a.dur}s)\n→ ${(ai && ai.transcript) || a.tr || "(không có bản ghi chữ)"}`);
    });
    ST.report(M.id, { dung: f.overall, tong: 9, chi_tiet: lines.join("\n") });
  }
  function save(res) { try { const c = JSON.parse(JSON.stringify(res)); Object.values(c.items).forEach((x) => delete x.url); localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } }

  /* ---------- kết quả ---------- */
  const CRIT = [["fc", "Fluency & Coherence", "Độ trôi chảy & mạch lạc"], ["lr", "Lexical Resource", "Vốn từ vựng"], ["gra", "Grammatical Range & Accuracy", "Ngữ pháp"], ["p", "Pronunciation", "Phát âm"]];
  function results(res, old) {
    const ai = res.src === "ai", f = Object.assign({}, ai ? res.final : res.est);
    if (!ai && res.noEst) ["fc", "lr", "gra", "p", "overall"].forEach((k) => (f[k] = "–"));
    const note = (k) => { const ps = ai ? res.ai : res.parts; return [1, 2, 3].map((p) => ps[p] && (ai ? ps[p][k + "_note"] : ps[p].notes && ps[p].notes[k]) ? `<b>P${p}:</b> ${E(ai ? ps[p][k + "_note"] : ps[p].notes[k])}` : "").filter(Boolean).join("<br>"); };
    const card = M.p2[res.card];
    const sec = (p, title, list) => {
      const its = list.map((x, i) => [p + "-" + i, x]);
      return `<section class="stage" id="part${p}"><h2>${title}</h2>${ai && res.ai[p] && res.ai[p].tom_tat ? `<p>${E(res.ai[p].tom_tat)}</p>` : ""}<p class="msg">${ai && res.ai[p] ? `Band phần này: FC ${res.ai[p].fc} · LR ${res.ai[p].lr} · GRA ${res.ai[p].gra} · P ${res.ai[p].p}` : res.parts[p] ? `Ước tính phần này: FC ${res.parts[p].fc} · LR ${res.parts[p].lr} · GRA ${res.parts[p].gra} · P ${res.parts[p].p}` : ""}</p>
${its.map(([k, x]) => item(res, k, x, p)).join("")}</section>`;
    };
    app.innerHTML = `<section class="stage">
  <div class="row" style="justify-content:space-between"><h1 style="font-size:clamp(26px,4vw,36px)">Kết quả thi thử</h1><span class="src ${ai ? "" : "est"}">${ai ? "AI chấm theo band descriptors" : "Ước tính tự động"}</span></div>
  <p class="msg">${E(res.at)} · Part 2: ${E(card.topic)}${old ? " · (kết quả đã lưu – không còn file ghi âm)" : ""}</p>
  <div class="score" style="margin-top:14px">
    <div class="ov"><small>Overall band</small><b>${typeof f.overall === "number" ? f.overall.toFixed(1) : "–"}</b><small>${ai ? "chấm chặt như thi thật" : "chỉ để tham khảo"}</small></div>
    <div class="crit">${CRIT.map(([k, en, vi]) => `<div class="cr"><span class="nm">${en} <span class="msg">· ${vi}</span></span><span class="val">${f[k]}</span><span class="tr"><i style="width:${(+f[k] || 0) / 9 * 100}%"></i></span><p>${note(k)}</p></div>`).join("")}</div>
  </div>
  <div id="aiBox">${!ai && res.noEst && !AI ? `<div class="note bad">Trình duyệt này không tạo được bản ghi chữ nên máy không ước tính được điểm. Em vẫn nghe lại bài và đọc bài mẫu bên dưới; để được chấm, dùng Chrome/Edge trên máy tính.</div>` : ""}${!ai && !old && AI === false && !res.noEst ? `<div class="note">Đây là điểm <b>ước tính</b> từ bản ghi chữ của trình duyệt (máy không nghe được ngữ điệu, không bắt hết lỗi). Thường điểm thật sẽ thấp hơn hoặc bằng. Khi cô bật chấm AI, bài sẽ được chấm kỹ hơn.</div>` : ""}</div>
  <div id="saveBox"></div>
  <p class="msg">Cách tính: mỗi tiêu chí là band nguyên 0–9 (${M.p3.length ? "Part 1: 30%, Part 2: 40%, Part 3: 30%" : "Part 1: 40%, Part 2: 60%"}; lưng chừng thì làm tròn xuống). Overall = trung bình 4 tiêu chí, làm tròn tới .0 / .5 như IELTS. Phần nào bỏ qua tính 0.</p>
  <div class="row"><button class="b" type="button" id="again">Thi lại</button><button class="b ghost" type="button" id="copy">📋 Sao chép kết quả</button></div>
</section>
<nav class="tabs"><a href="#part1">Part 1</a><a href="#part2">Part 2</a>${M.p3.length ? '<a href="#part3">Part 3</a>' : ""}</nav>
${sec(1, "Part 1 – " + M.p1Names.join(" & "), M.p1)}
${sec(2, "Part 2 – " + card.topic, [card])}
${M.p3.length ? sec(3, "Part 3", M.p3) : ""}`;
    app.querySelector("#again").onclick = () => { run++; window.onbeforeunload = null; ans = {}; intro(); scrollTo(0, 0); };
    app.querySelector("#copy").onclick = async (e) => {
      const t = `${M.title} (${res.at})\n${ai ? "AI chấm" : "Ước tính"}: Overall ${f.overall} | FC ${f.fc} | LR ${f.lr} | GRA ${f.gra} | P ${f.p}`;
      try { await navigator.clipboard.writeText(t); e.target.textContent = "✓ Đã chép"; } catch (x) { e.target.textContent = t; }
    };
    if (!old) scrollTo(0, 0);
  }
  function item(res, k, x, p) {
    const a = res.items[k], ai = res.src === "ai" && res.ai[p] && (res.ai[p].items || [])[+k.split("-")[1]];
    const q = p === 2 ? "Bài nói Part 2" : x.q, model = x.model;
    if (!a) return `<div class="ans"><h3>${E(q)}</h3><p class="msg">Em chưa trả lời câu này.</p><details class="model"><summary>Bài mẫu</summary><div>${model.split("\n").map((s) => `<p>${E(s)}</p>`).join("")}</div></details></div>`;
    const said = ai ? ai.transcript : a.tr, short = a.dur < a.max * 0.6;
    const ups = SC.upgrades(said), errs = ai ? ai.errors || [] : SC.itemErrors(said);
    let shown = E(said || "");
    ups.forEach((u) => { shown = shown.replace(new RegExp("\\b(" + u.tu.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")\\b", "i"), "<mark>$1</mark>"); });
    return `<div class="ans"><h3>${p === 2 ? "" : (a.i + 1) + ". "}${E(q)}</h3>
<span class="dur ${short ? "lo" : ""}">Em nói ${Math.round(a.dur)} / ${a.max} giây${short ? " – quá ngắn so với thời gian cho phép" : ""}</span>
${a.url ? `<audio controls preload="metadata" src="${a.url}"></audio>` : ""}
<p class="lab">${ai ? "Em đã nói (AI nghe lại)" : "Em đã nói (máy nghe được)"}</p><div class="said">${said ? shown : `<span class="msg">${a.tr === null ? "Trình duyệt này không tạo bản ghi chữ." : "Máy không nghe được câu nào."}</span>`}</div>
${errs.length ? `<p class="lab">Lỗi cần sửa</p><ul class="err">${errs.map((e) => `<li><s>${E(e.sai)}</s>${e.dung ? ` → <ins>${E(e.dung)}</ins>` : ""} <span class="msg">${E(e.vi)}</span></li>`).join("")}</ul>` : ""}
${ai && ai.pron && ai.pron.length ? `<p class="lab">Phát âm</p><ul class="err">${ai.pron.map((e) => `<li><b>${E(e.tu)}</b> <span class="msg">${E(e.loi)}</span></li>`).join("")}</ul>` : ""}
${ups.length ? `<p class="lab">Nâng cấp từ vựng (chỗ tô vàng)</p><ul class="err">${ups.map((u) => `<li><b>${E(u.tu)}</b> → <ins>${E(u.thay)}</ins></li>`).join("")}</ul>` : ""}
${ai && ai.better ? `<p class="lab">Câu trả lời của em, bản nâng cấp</p><div class="better">${ai.better.split("\n").map((s) => E(s)).join("<br>")}</div>` : ""}
<details class="model"><summary>Bài mẫu band 7</summary><div>${model.split("\n").map((s) => `<p>${E(s)}</p>`).join("")}</div></details></div>`;
  }

  intro();
  checkAI().then(showAI);
})();
