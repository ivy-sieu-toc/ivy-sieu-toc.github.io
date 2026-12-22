/* IVY Siêu tốc – hiện chi tiết bài làm trên web của học viên (trang giáo viên).
   Nguồn: cột chi_tiet của KetQua (chữ do trang bài gửi khi nộp) + data.js của bài (câu hỏi, lựa chọn, giải thích).
   Mỗi câu trong chi_tiet: "3. câu trả lời ✓" hoặc "3. câu trả lời ✗ → đáp án". Dạng khác thì hiện nguyên chữ. */
(function () {
  const E = ST.esc;
  const plain = (h) => { const t = document.createElement("template"); t.innerHTML = String(h || ""); return t.content.textContent.replace(/\s+/g, " ").trim(); };
  const first = (k) => String(k).split("|").map((x) => x.trim()).filter(Boolean)[0] || "";
  const unq = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

  /* ---------- tách chữ chi_tiet ---------- */
  function parse(text) {
    const out = { rows: [], essay: null };
    text = String(text || "").replace(/\r/g, "");
    text = text.replace(/\n--- Bài viết \((\d+) từ\) ---\n([\s\S]*)\n---(?=\n|$)/, (_, n, t) => { out.essay = { n, t }; return ""; });
    const lines = text.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const s = lines[i]; let m;
      if ((m = /^Câu (\d+): (.*) – (đúng|sai, đáp án (.*))$/.exec(s))) { out.rows.push({ n: m[1], user: m[2] === "(trống)" ? "" : m[2], ok: m[3] === "đúng", key: m[4] || "" }); continue; }
      if (/^\S+\. /.test(s)) {
        /* câu trả lời có thể xuống dòng: gom tới dòng kết thúc bằng ✓ / ✗, dừng khi gặp câu kế tiếp */
        let buf = s, j = i, r = null;
        for (;;) {
          r = /^(\S+)\. ([\s\S]*?) ?(✓|✗(?: → ([^\n]*))?)$/.exec(buf);
          if (r || j + 1 >= lines.length || !lines[j + 1] || /^(\d+\. |→ )/.test(lines[j + 1])) break;
          buf += "\n" + lines[++j];
        }
        if (r) { out.rows.push({ n: r[1], user: r[2] === "–" ? "" : r[2], ok: r[3] === "✓", key: r[4] || "" }); i = j; continue; }
      }
      if (/^→ /.test(lines[i + 1] || "")) { out.rows.push({ q: s, a: lines[++i].slice(2) }); continue; }
      out.rows.push({ text: s });
    }
    return out;
  }

  /* chú giải i, ii, A, B… trong khung lựa chọn: { ii: "How the movement started" } */
  function labels(sec) {
    const o = {}, re = /<b>([^<]+)<\/b>([^]*?)(?=<b>|$)/g; let m;
    while ((m = re.exec(sec.optsBox || ""))) if ((sec.opts || []).includes(m[1])) o[m[1]] = plain(m[2]).replace(/\s*·$/, "");
    return o;
  }

  /* ---------- câu hỏi của bài (cùng thứ tự đánh số với luyen-tap/lt.js) ---------- */
  function questions(S) {
    const L = [];
    (S.sections || []).forEach((sec) => {
      const h = plain(sec.title), T = sec.type;
      const add = (o) => L.push(Object.assign({ sec: h }, o));
      if (T === "mcq") (sec.items || []).forEach((it) => add({ q: it.q, key: typeof it.a === "number" ? it.o[it.a] : it.a, opts: it.o, ex: it.ex }));
      else if (T === "tfng") (sec.items || []).forEach((it) => add({ q: it.q, key: it.a, ex: it.ex }));
      else if (T === "select") { const lb = labels(sec); (sec.items || []).forEach((it) => add({ q: it.q, key: it.a, ex: it.ex, lb })); }
      else if (T === "write") (sec.items || []).forEach((it) => add({ q: E(it.cue), key: it.a[0], ex: it.ex }));
      else if (T === "speak") (sec.items || []).forEach((it) => add({ q: E(it.card ? "Cue card: " + it.card.topic : it.q), key: "" }));
      else if (T === "essay") (sec.checks || []).forEach(() => add({ key: "" }));
      else if (T === "gap") (sec.paras || []).forEach((p) => {
        /* bảng, danh sách: cắt theo ô / dòng; đoạn văn: cắt theo câu */
        const re = /\[\[(.+?)\]\]/g, keys = []; let m; while ((m = re.exec(p))) keys.push(first(unq(m[1])));
        if (!keys.length) return;
        let i = 0; const t = plain(p.replace(re, () => "\u0001" + i++ + "\u0002").replace(/<\/(td|th|li|p|div|h\d|tr)>|<br\s*\/?>/g, "\u0003"));
        const segs = t.split("\u0003").flatMap((c) => c.match(/[^]*?[.!?](?=\s+[^a-z])|[^]+$/g) || [c]);
        keys.forEach((k, x) => {
          const at = segs.findIndex((s) => s.includes("\u0001" + x + "\u0002")); let s = (segs[at] || "").trim();
          if (s.replace(/\u0001\d+\u0002/g, "").trim().length < 12 && at > 0) s = segs[at - 1].trim() + " " + s;
          add({ q: E(s).replace(/\u0001(\d+)\u0002/g, (_, z) => (+z === x ? '<u class="bl-gap">&emsp;?&emsp;</u>' : "____")), key: k });
        });
      });
    });
    return L;
  }

  /* ---------- nạp data.js của bài ---------- */
  const cache = {};
  function lesson(bai) {
    const m = /^(tuan-\d+)\/(\w+)$/.exec(bai) || /^(doc-cuoi-khoa\/d\d+)$/.exec(bai); if (!m) return Promise.resolve(null);
    const url = ST.ROOT + m[1] + "/data.js?t=" + new Date().toISOString().slice(0, 13);
    /* các data.js dùng chung biến LT_WEEK: đọc ngay khi từng file chạy xong */
    cache[url] = cache[url] || new Promise((ok) => {
      const s = document.createElement("script"); s.src = url;
      s.onload = () => { const W = window.LT_WEEK; s.remove(); ok(W || null); };
      s.onerror = () => { s.remove(); delete cache[url]; ok(null); };
      document.head.appendChild(s);
    });
    return cache[url].then((W) => (W && W[m[2] || "doc"]) || null);
  }

  /* ---------- hiện ---------- */
  function rowHtml(r, q) {
    const key = r.key || (q && q.key) || "", lb = (v) => (q && q.lb && q.lb[v] ? v + ". " + q.lb[v] : v);
    let h = `<div class="bl-q ${r.ok ? "ok" : "no"}"><span class="bl-n">${E(r.n)}</span><div class="bl-b">`;
    if (q && q.q) h += `<div class="bl-t">${q.q}</div>`;
    if (q && q.opts) h += `<ul class="bl-o">${q.opts.map((o) => { const c = o === r.user, k = o === key; return `<li class="${k ? "k" : c ? "c" : ""}">${E(o)}${c ? " <b>← em chọn</b>" : ""}${k && !r.ok ? " <b>✓ đáp án</b>" : ""}</li>`; }).join("")}</ul>${r.user ? "" : '<div class="bl-a"><span class="u">Em bỏ trống</span></div>'}`;
    else h += `<div class="bl-a"><span class="u">${r.user ? E(lb(r.user)) : "(bỏ trống)"} ${r.ok ? "✓" : "✗"}</span>${!r.ok && key ? `<span class="k">Đáp án: <b>${E(lb(key))}</b></span>` : ""}</div>`;
    if (!r.ok && q && q.ex) h += `<div class="bl-x">${q.ex}</div>`;
    return h + "</div></div>";
  }
  async function html(bai, kq) {
    if (!kq || !kq.chi_tiet) return '<p class="muted small">Bài này chưa có chi tiết bài làm.</p>';
    const P = parse(kq.chi_tiet), S = await lesson(bai), g = P.rows.filter((r) => r.n);
    let Q = S ? questions(S) : [];
    if (Q.length !== g.length) Q = []; /* bài đã sửa số câu sau khi em nộp: không ghép câu hỏi để khỏi lệch */
    const bad = g.filter((r) => !r.ok).length;
    let h = "", sec = "", i = 0;
    if (g.length) h += `<div class="bl-top"><span class="bl-d">${g.map((r) => `<i class="${r.ok ? "ok" : "no"}" title="Câu ${E(r.n)}">${E(r.n)}</i>`).join("")}</span><span class="small"><b>${bad ? `Sai ${bad}/${g.length} câu` : "Đúng hết"}</b></span>${bad && bad < g.length ? '<button type="button" class="btn ghost sm" data-bl="1">Chỉ xem câu sai</button>' : ""}</div>`;
    const body = P.rows.map((r, x) => {
      if (r.n) {
        let q = Q[i++]; if (q && !r.ok && r.key && q.key && r.key !== q.key) q = null; /* đáp án đã đổi: chỉ hiện phần đã lưu */
        const t = q && q.sec && q.sec !== sec ? `<h4 class="bl-s">${E((sec = q.sec))}</h4>` : "";
        return t + rowHtml(r, q);
      }
      if (r.q) return `<div class="bl-q qa"><div class="bl-b"><div class="bl-t">${E(r.q)}</div><div class="bl-a"><span class="u">${E(r.a)}</span></div></div></div>`;
      if (!r.text.trim() || (x === 0 && g.length && !/^nghe-/.test(bai))) return "";
      return `<p class="bl-p">${E(r.text)}</p>`;
    }).join("");
    if (P.essay) h += `<h4 class="bl-s">Bài viết (${E(P.essay.n)} từ)</h4><div class="viet bl-e">${E(P.essay.t)}</div>`;
    return `<div class="bl">${h}${body}<p class="small" style="margin:12px 0 0"><a href="${ST.ROOT}${E(bai)}/#ivy-gv-check" target="_blank" rel="noopener">Mở đề gốc kèm đáp án ↗</a>${+kq.so_lan > 1 ? ` <span class="muted">· Đang hiện lần nộp gần nhất (lần ${E(kq.so_lan)})</span>` : ""}</p></div>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-bl]"); if (!b) return;
    const on = b.closest(".bl").classList.toggle("only"); b.textContent = on ? "Xem tất cả câu" : "Chỉ xem câu sai";
  });
  const css = document.createElement("style");
  css.textContent = `.bl{margin-top:10px}.bl-top{display:flex;gap:8px 14px;align-items:center;flex-wrap:wrap;margin:0 0 10px}
.bl-d{display:flex;flex-wrap:wrap;gap:4px}.bl-d i{min-width:24px;height:24px;padding:0 5px;border-radius:7px;display:grid;place-items:center;font:700 12px/1 inherit;font-style:normal;font-size:12px;font-weight:700;color:#0d7a44;background:#e2f7ea}.bl-d i.no{background:#c62828;color:#fff}
.bl-s{margin:16px 0 6px!important;font-size:15px}
.bl-q{display:flex;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;margin:0 0 8px;background:#fff;font-size:14.5px;line-height:1.5}
.bl-q.no{background:#fff5f5;border-color:#f3c4c4}
.bl-n{flex:none;min-width:26px;height:26px;padding:0 4px;border-radius:8px;display:grid;place-items:center;font-weight:800;font-size:13px;background:#e2f7ea;color:#0d7a44}.bl-q.no .bl-n{background:#c62828;color:#fff}
.bl-b{flex:1;min-width:0;overflow-wrap:anywhere}.bl-t{margin:0 0 4px}.bl-gap{text-decoration-color:var(--red);color:var(--red);font-weight:700}
.bl-a{display:flex;flex-wrap:wrap;gap:2px 16px}.bl-a .u{font-weight:700;color:#0d7a44;white-space:pre-wrap}.bl-q.no .u{color:#b40000}.bl-q.qa .u{color:inherit;font-weight:500}.bl-a .k{color:#0d7a44}
.bl-o{list-style:none;margin:0;padding:0}.bl-o li{padding:1px 0;color:#4a4b55}.bl-o .k{color:#0d7a44;font-weight:600}.bl-o .c{color:#b40000;font-weight:600}.bl-o b{font-size:12.5px}
.bl-x{color:var(--muted);font-size:13.5px;margin-top:4px}.bl-p{margin:6px 0;white-space:pre-wrap;font-size:14.5px}.bl-e{white-space:pre-wrap;background:#f6f5f3;border-radius:12px;padding:10px 12px}
.bl.only .bl-q.ok{display:none}`;
  document.head.appendChild(css);
  window.BL = { html, parse, questions };
})();
