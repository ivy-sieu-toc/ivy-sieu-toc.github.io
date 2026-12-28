/* IVY Siêu tốc – dùng chung cho mọi bài viết (de-viet/, phần Writing và "viết câu" trong luyen-tap/lt.js, ô viết của bai/)
   VB.guard  : chặn dán chữ, theo dõi rời trang / mở tab khác trong lúc viết
   VB.grade  : gửi bài cho AI chấm 4 tiêu chí (thao tác gradeW trong server/Code.gs)
   VB.card   : bảng điểm + nhận xét cho học viên;  VB.text: bản chữ gửi cô trong Bảng điểm */
(function () {
  const E = ST.esc;
  const css = document.createElement("style");
  css.textContent = `.vb-off{display:none!important}
.vb-gate{border:2px dashed #BB0000;background:#fff8f6;border-radius:14px;padding:22px 18px;margin:14px 0 0;text-align:center}
.vb-gate h3{margin:0 0 6px;font-size:19px}.vb-gate p{margin:0 auto 12px;max-width:52ch}
.vb-btn{font:inherit;font-weight:700;min-height:46px;padding:8px 24px;border-radius:12px;border:0;background:#BB0000;color:#fff;cursor:pointer}.vb-btn:hover{background:#7a0000}
.vb-note{background:#fff4e0;border-radius:12px;padding:10px 14px;margin-top:10px;font-weight:600}.vb-note:empty{display:none}
.chart,.chart img{-webkit-touch-callout:none;-webkit-user-drag:none}
html.vb-live,html.vb-live body{overscroll-behavior-y:contain}
.vb-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;margin:0;box-shadow:0 6px 24px rgba(0,0,0,.25);width:max-content;max-width:calc(100vw - 32px)}
.vb-log{font-size:14px;color:#6A6C78;margin:8px 0 0}
.vb-crit{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin:12px 0}
.vb-crit div{background:#F4F3F1;border-radius:12px;padding:12px 14px}.vb-crit b{font-size:28px;color:#BB0000;display:block;line-height:1.1}
.vb-crit span{font-weight:700;font-size:14.5px}.vb-crit p{margin:4px 0 0;font-size:14.5px;line-height:1.5}
.vb-errs{padding-left:20px;margin:6px 0}.vb-errs li{margin:6px 0}.vb-errs s{color:#BB0000}.vb-errs small{color:#6A6C78;display:block;font-size:14px}
.vb-better{font-family:"Source Serif 4",Georgia,serif;font-size:17px;background:#faf9f7;border-radius:10px;padding:6px 16px;margin-top:8px}
.vb-zoom{position:fixed;inset:0;z-index:100000;background:rgba(20,18,22,.85);display:flex;align-items:center;justify-content:center;padding:20px;cursor:zoom-out;border:0;width:100%}
.vb-zoom img{max-width:100%;max-height:100%;width:1100px;object-fit:contain;background:#fff;border-radius:10px}`;
  document.head.appendChild(css);

  const dur = (s) => { s = Math.round(s); return s < 60 ? s + " giây" : s < 3600 ? Math.floor(s / 60) + " phút" + (s % 60 ? " " + (s % 60) + " giây" : "") : Math.floor(s / 3600) + " giờ " + Math.floor((s % 3600) / 60) + " phút"; };
  const logText = (l) => (!l ? "" : l.n ? `Rời trang khi đang viết: ${l.n} lần (tổng ${dur(l.t)})` : "Không rời trang lần nào khi viết");

  /* ---------- canh lúc viết ----------
     o: { ta: ô viết, on(): đang trong lúc viết (chưa nộp)?, log(): {n: số lần rời, t: tổng giây, out: lúc rời đi}, save() }
     Bài nhiều ô (viết câu, điền từ…): thay ta bằng fields: [các ô gõ chữ], covers: [các khối bị che].
     Tuỳ chọn: start {h, p, btn}: lời trên tấm che lúc đầu; live: đang viết dở, khỏi che; free: bấm vào phần tử này thì lần rời trang đó không tính (chọn ảnh, mở tài liệu cô giao).
     Trình duyệt không cho web cấm mở tab, nên: máy tính viết ở toàn màn hình (ẩn thanh tab); rời trang thì ô viết bị che và được ghi lại. */
  function guard(o) {
    const ta = o.ta, fields = o.fields || [ta], covers = o.covers || [ta];
    if (ST.get("gv")) return { arm() {}, refresh() {}, stop() {}, live: () => false }; /* cô ivy muốn: tài khoản giáo viên không bị chặn; "Vào vai học viên" thì bị chặn như học viên */
    const note = document.createElement("div"), ctl = new AbortController(), sig = { signal: ctl.signal };
    note.className = "vb-note" + (ta ? "" : " vb-toast"); note.setAttribute("role", "alert");
    /* mỗi cụm khối bị che liền nhau có 1 tấm che */
    const gates = covers.filter((c) => !covers.includes(c.previousElementSibling)).map((c) => { const g = document.createElement("div"); g.className = "vb-gate vb-off"; c.before(g); return g; });
    if (ta) ta.after(note); else document.body.appendChild(note);
    const L = () => o.log();
    /* điện thoại, iPad: ẩn bàn phím, kéo trang, giữ tay vào ảnh cũng làm trang mất tiêu điểm nên chỉ tính khi trang bị ẩn hẳn; iPad vuốt xuống là thoát toàn màn hình */
    const PC = matchMedia("(hover:hover) and (pointer:fine)").matches && !(/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
    const FS = document.fullscreenEnabled && PC;
    let live = !!o.live, inFS = live && !!document.fullscreenElement, noteT = 0, freeT = 0, leaving = false;

    const tell = (m) => { clearTimeout(noteT); note.textContent = m; noteT = setTimeout(() => (note.textContent = ""), 6000); };
    function cover(h, p, btn) {
      gates.forEach((g) => {
        g.innerHTML = `<h3>${E(h)}</h3><p>${E(p)}</p><button class="vb-btn" type="button">${E(btn)}</button>`;
        g.querySelector("button").onclick = () => { arm(); const f = fields.find((x) => g.compareDocumentPosition(x) & 4 && !x.value) || ta; if (f) f.focus(); };
        g.classList.remove("vb-off");
      });
      covers.forEach((c) => c.classList.add("vb-off"));
    }
    const open = () => { gates.forEach((g) => g.classList.add("vb-off")); covers.forEach((c) => c.classList.remove("vb-off")); };
    /* đang viết thì tắt "kéo xuống để tải lại trang" của điện thoại */
    const pull = () => document.documentElement.classList.toggle("vb-live", live && !!o.on());
    function arm() {
      if (!o.on()) return;
      back(); live = true; open(); o.save(); pull();
      if (FS && !document.fullscreenElement) { try { document.documentElement.requestFullscreen().then(() => (inFS = true), () => {}); } catch (e) {} }
    }
    function away(at) {
      const l = L(); if (!live || !o.on() || l.out || (at || Date.now()) < freeT) return;
      l.n++; l.out = at || Date.now(); l.un = leaving ? 1 : 0; o.save();
      cover(`⚠ Em đã rời trang viết bài (lần ${l.n})`, "Khi đang làm bài viết, em không mở tab hay ứng dụng khác. Lần rời trang này được ghi lại và gửi cô cùng bài làm.", "Quay lại viết tiếp");
    }
    function back() { const l = L(); if (l.out) { l.t += Math.max(0, Date.now() - l.out) / 1000; l.out = 0; l.un = 0; o.save(); } }
    function refresh() {
      if (!o.on()) { live = false; pull(); open(); note.textContent = ""; if (inFS && document.fullscreenElement) document.exitFullscreen().catch(() => {}); inFS = false; return; }
      if (live) return;
      if (o.start) cover(o.start.h, o.start.p, o.start.btn);
      else cover(ta.value.trim() ? "Viết tiếp bài của em" : "✍️ Viết cả bài như thi thật", "Em tự gõ bài, không dán chữ vào ô viết và không mở tab khác. Mỗi lần rời trang đều được ghi lại và gửi cô cùng bài viết.", ta.value.trim() ? "Viết tiếp" : "Bắt đầu viết");
    }

    document.addEventListener("visibilitychange", () => (document.hidden ? away() : back()), sig);
    /* máy tính: cửa sổ khác nằm cạnh hoặc đè lên thì trang vẫn hiện nhưng mất tiêu điểm. Dưới 3 giây (thông báo, bộ gõ…) thì bỏ qua */
    let blurT = 0;
    if (PC) window.addEventListener("blur", () => { const at = Date.now(); clearTimeout(blurT); blurT = setTimeout(() => { if (!ctl.signal.aborted && !document.hasFocus()) away(at); }, 3000); }, sig);
    window.addEventListener("focus", () => clearTimeout(blurT), sig);
    /* tải lại trang (kéo xuống, F5) không phải mở tab khác: lần vừa ghi lúc trang đóng thì bỏ đi */
    window.addEventListener("pagehide", () => (leaving = true), sig);
    window.addEventListener("pageshow", () => (leaving = false), sig);
    const nav = performance.getEntriesByType("navigation")[0], l0 = L();
    if (l0.out && l0.un && nav && nav.type === "reload") { l0.n = Math.max(0, l0.n - 1); l0.out = l0.un = 0; o.save(); }
    window.addEventListener("focus", () => { if (!document.hidden) back(); }, sig);
    document.addEventListener("fullscreenchange", () => {
      if (document.fullscreenElement || !inFS) return;
      inFS = false; if (live && o.on() && !L().out) cover("Em vừa thoát toàn màn hình", "Bài viết cần làm ở chế độ toàn màn hình. Bài của em vẫn còn nguyên.", "Mở lại và viết tiếp");
    }, sig);
    document.addEventListener("click", (e) => {
      if (o.free && e.target.closest(o.free)) { freeT = Date.now() + 3000; return; }
      /* sang phần khác trong web, cùng tab: không tính là rời trang */
      const a = e.target.closest("a[href]"); if (a && !e.defaultPrevented && !a.target && a.origin === location.origin && !e.ctrlKey && !e.metaKey && !e.shiftKey && a.pathname + a.search !== location.pathname + location.search) live = false;
    }, sig);

    /* chặn dán, kéo thả; bàn phím điện thoại dán qua gợi ý thì nhận ra vì chữ tăng quá nhanh trong 1 lần */
    const NO = "Em tự gõ bài nhé: ô này không cho dán chữ.";
    const stop = (e) => { if (o.on()) { e.preventDefault(); tell(NO); } }, MAX = ta ? 60 : 30;
    fields.forEach((f) => {
      f.addEventListener("paste", stop); f.addEventListener("drop", stop);
      f.addEventListener("beforeinput", (e) => { if (/^insertFrom(Paste|Drop|Yank)/.test(e.inputType || "")) stop(e); });
      let prev = f.value;
      f.addEventListener("focus", () => (prev = f.value));
      f.addEventListener("input", (e) => {
        if (o.on() && f.value.length - prev.length > MAX && !/^history/.test(e.inputType || "")) { f.value = prev; e.stopImmediatePropagation(); tell(NO); return; }
        prev = f.value;
      }, true);
    });

    refresh();
    /* stop: gỡ canh khi trang vẽ lại ô viết */
    return { arm, refresh, live: () => live, stop() { ctl.abort(); clearTimeout(noteT); clearTimeout(blurT); document.documentElement.classList.remove("vb-live"); gates.forEach((g) => g.remove()); note.remove(); } };
  }

  /* ---------- chấm 4 tiêu chí ---------- */
  const band = (a) => { const f = a - Math.floor(a); return Math.floor(a) + (f < 0.25 ? 0 : f < 0.75 ? 0.5 : 1); };
  const crit = (task) => [["ta", task === 1 ? "Task Achievement" : "Task Response"], ["cc", "Coherence & Cohesion"], ["lr", "Lexical Resource"], ["gra", "Grammatical Range & Accuracy"]];
  const token = () => { const s = ST.get("hv") || ST.get("gv"); return s && s.token; };
  /* AI đã bật chưa: true / false */
  async function ready() { if (!ST.api() || !token()) return false; try { return !!(await ST.call("aiStatus", {})).ai; } catch (e) { return false; } }
  /* r: {task, prompt, essay, words, img, data} */
  async function grade(r) {
    const k = (await ST.call("gradeW", Object.assign({ token: token() }, r))).kq;
    k.overall = band((k.ta + k.cc + k.lr + k.gra) / 4);
    return k;
  }
  /* phần ruột của thẻ kết quả */
  function card(a, task) {
    return `<h2>🤖 AI chấm: Band ${E(a.overall)}</h2><p class="msg">Điểm tham khảo theo 4 tiêu chí IELTS Writing, chấm chặt như thi thật. Cô sẽ xem lại bài của em.</p>
<div class="vb-crit">${crit(task).map(([k, n]) => `<div><b>${E(a[k])}</b><span>${E(n)}</span><p>${E(a[k + "_note"])}</p></div>`).join("")}</div>
${a.tom_tat ? `<p><b>Nhận xét chung:</b> ${E(a.tom_tat)}</p>` : ""}
${(a.errors || []).length ? `<h3>Lỗi cần sửa (${a.errors.length})</h3><ul class="vb-errs">${a.errors.map((x) => `<li><s>${E(x.sai)}</s> → <b>${E(x.dung)}</b><small>${E(x.vi)}</small></li>`).join("")}</ul>` : ""}
${a.better ? `<details><summary><b>Bài của em sau khi sửa (giữ ý của em)</b></summary><div class="vb-better">${String(a.better).split(/\n+/).filter(Boolean).map((x) => `<p>${E(x)}</p>`).join("")}</div></details>` : ""}`;
  }
  function text(a, task) {
    return `AI chấm: ${task === 1 ? "TA" : "TR"} ${a.ta} · CC ${a.cc} · LR ${a.lr} · GRA ${a.gra} → Band ${a.overall}\n` +
      crit(task).map(([k, n]) => `- ${n}: ${a[k + "_note"] || ""}`).join("\n") + (a.tom_tat ? `\nNhận xét chung: ${a.tom_tat}` : "") +
      ((a.errors || []).length ? "\nLỗi cần sửa:\n" + a.errors.map((x) => `- ${x.sai} → ${x.dung} (${x.vi})`).join("\n") : "");
  }

  /* xem ảnh đề cỡ lớn ngay trên trang (không mở tab mới) */
  function zoom(src, alt) {
    const d = document.createElement("button"); d.type = "button"; d.className = "vb-zoom"; d.setAttribute("aria-label", "Đóng ảnh");
    d.innerHTML = `<img src="${E(src)}" alt="${E(alt || "")}">`; d.onclick = () => d.remove();
    d.onkeydown = (e) => { if (e.key === "Escape") d.remove(); };
    document.body.appendChild(d); d.focus();
  }
  window.VB = { guard, ready, grade, card, text, logText, zoom };
})();
