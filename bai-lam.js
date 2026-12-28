/* IVY Siêu tốc – hiện chi tiết bài làm trên web của học viên (trang giáo viên).
   Nguồn: cột chi_tiet của KetQua (chữ do trang bài gửi khi nộp) + data.js của bài (câu hỏi, lựa chọn, giải thích).
   Bài viết nằm giữa "--- Bài viết ---" và "---", sau đó là nhận xét AI nếu có. Mỗi câu trong chi_tiet: "3. câu trả lời ✓" hoặc "3. câu trả lời ✗ → đáp án". Dạng khác thì hiện nguyên chữ. */
(function () {
  const E = ST.esc;
  const plain = (h) => { const t = document.createElement("template"); t.innerHTML = String(h || ""); return t.content.textContent.replace(/\s+/g, " ").trim(); };
  const first = (k) => String(k).split("|").map((x) => x.trim()).filter(Boolean)[0] || "";
  const unq = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

  /* ---------- tách chữ chi_tiet ---------- */
  function parse(text) {
    const out = { rows: [], essay: null, ai: null };
    text = String(text || "").replace(/\r/g, "");
    const cut = (re) => { text = text.replace(re, (...a) => { const [n, t] = a.slice(1); out.essay = { n: n || (/Số từ: (\d+)/.exec(text) || [])[1] || "", t }; return ""; }); };
    cut(/\n--- Bài viết(?: \((\d+) từ\))? ---\n([\s\S]*)\n---(?=\n|$)/);
    /* đề Writing nộp trước 25/12/2026: bài viết nằm ngay sau phần đầu, không có dấu --- */
    if (!out.essay && /^Writing Task /.test(text)) cut(/(?<=Số từ: \d+(?:\nAI chấm:.*)?)()\n\n([\s\S]*)$/);
    text = text.replace(/\n+(AI chấm: [A-Z]{2} [\s\S]*)$/, (_, t) => { out.ai = t; return ""; });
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
      if (sec.w === 0) return; /* phần khởi động không tính điểm */
      const h = plain(sec.title), T = sec.type;
      const add = (o) => L.push(Object.assign({ sec: h }, o));
      if (T === "mcq") (sec.items || []).forEach((it) => add({ q: it.q, key: typeof it.a === "number" ? it.o[it.a] : it.a, opts: it.o, ex: it.ex }));
      else if (T === "tfng") (sec.items || []).forEach((it) => add({ q: it.q, key: it.a, ex: it.ex }));
      else if (T === "select") { const lb = labels(sec); (sec.items || []).forEach((it) => add({ q: it.q, key: it.a, ex: it.ex, lb })); }
      else if (T === "write") (sec.items || []).forEach((it) => add({ q: E(it.cue) + (it.vi ? ` <span class="muted">(${E(it.vi)})</span>` : ""), key: it.a[0], ex: it.ex }));
      else if (T === "dict") (sec.items || []).forEach((it) => add({ q: it.q ? E(it.q[0]) + '<u class="bl-gap">&emsp;?&emsp;</u>' + E(it.q[1]) : "🔊 Nghe và gõ lại" + (it.h ? ": " + E(it.h) : ""), key: it.k }));
      else if (T === "shadow") (sec.items || []).forEach((it) => add({ q: E(it.t), key: "" }));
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

  /* ---------- nạp dữ liệu của bài ---------- */
  const cache = {};
  /* các data.js dùng chung một biến toàn cục: đọc ngay khi từng file chạy xong */
  function load(file, name) {
    const url = ST.ROOT + file + "?t=" + new Date().toISOString().slice(0, 13);
    return (cache[url] = cache[url] || new Promise((ok) => {
      const s = document.createElement("script"); s.src = url;
      s.onload = () => { const W = window[name]; s.remove(); ok(W || null); };
      s.onerror = () => { s.remove(); delete cache[url]; ok(null); };
      document.head.appendChild(s);
    }));
  }
  /* trả {S: nội dung có sections} hoặc {words, p}: phần Từ vựng / Vocabulary Test trộn câu ngẫu nhiên từ danh sách từ */
  async function lesson(bai) {
    let m;
    if ((m = /^(tuan-\d+)\/([a-z]+)-(\w+)$/.exec(bai))) {
      const D = ((await load(m[1] + "/kn.js", "LT_KN")) || {})[m[2]]; if (!D) return {};
      return /^(tu|test)$/.test(m[3]) ? { words: D.words, p: m[3] } : { S: D[m[3]] };
    }
    if ((m = /^(tuan-\d+)\/(\w+)$/.exec(bai) || /^((?:doc|nghe)-cuoi-khoa\/d\d+)$/.exec(bai))) return { S: ((await load(m[1] + "/data.js", "LT_WEEK")) || {})[m[2] || (/^nghe/.test(bai) ? "nghe" : "doc")] };
    if ((m = /^de-viet\/(.+)$/.exec(bai))) return { dv: (((await load("de-viet/data.js", "DV")) || {}).tests || []).find((t) => t.id === m[1]) };
    return {};
  }
  /* câu hỏi của phần Từ vựng / Vocabulary Test: tra ngược từ đáp án (cùng cách ghép với LT.kn) */
  function wordQ(L, r, i) {
    const nm = LT.norm, vn = (w) => w.m.replace(/\s*\(=.*?\)/g, "").trim(), en = (w) => w.w.replace(/\(.*?\)/g, "").trim();
    const f = L.p === "tu" ? vn : en, w = L.words.find((x) => nm(f(x)) === nm(r.key || r.user)); if (!w) return null;
    if (L.p === "tu") return { q: `<b>${E(w.w)}</b>`, key: vn(w), sec: "Chọn nghĩa đúng" };
    return { q: E(vn(w)), key: en(w), sec: i < 4 ? "A. Chọn từ đúng nghĩa" : i < 8 ? "B. Viết từ tiếng Anh" : "C. Nghe và gõ lại" };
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
  /* nhận xét AI đã lưu cùng bài viết (VB.text trong viet.js) */
  function aiHtml(t) {
    const [head, ...L] = t.split("\n"), i = L.indexOf("Lỗi cần sửa:"), errs = i < 0 ? [] : L.slice(i + 1), notes = (i < 0 ? L : L.slice(0, i)).filter(Boolean);
    return `<h4 class="bl-s">🤖 ${E(head)}</h4>${notes.map((x) => { const m = /^(?:- )?([^:]+): ([\s\S]*)$/.exec(x); return `<p class="bl-p">${m ? `<b>${E(m[1])}:</b> ${E(m[2])}` : E(x)}</p>`; }).join("")}${errs.length ? `<h4 class="bl-s">Lỗi cần sửa (${errs.length})</h4><ul class="bl-er">${errs.map((x) => { const m = /^- ([\s\S]*?) → ([\s\S]*?) \(([\s\S]*)\)$/.exec(x); return m ? `<li><s>${E(m[1])}</s> → <b>${E(m[2])}</b><small>${E(m[3])}</small></li>` : `<li>${E(x.replace(/^- /, ""))}</li>`; }).join("")}</ul>` : ""}`;
  }
  async function html(bai, kq) {
    if (!kq || !kq.chi_tiet) return '<p class="muted small">Bài này chưa có chi tiết bài làm.</p>';
    const P = parse(kq.chi_tiet), D = await lesson(bai), S = D.S, g = P.rows.filter((r) => r.n);
    let Q = S ? questions(S) : D.words ? g.map((r, x) => wordQ(D, r, x)) : [];
    /* bài đã sửa sau khi em nộp: thêm câu ở cuối thì vẫn ghép được, còn lại không ghép câu hỏi để khỏi lệch */
    if (Q.length < g.length || (Q.length > g.length && g.some((r, x) => !r.ok && r.key !== Q[x].key))) Q = [];
    const bad = g.filter((r) => !r.ok).length;
    let h = "", sec = "", i = 0;
    if (g.length) h += `<div class="bl-top"><span class="bl-d">${g.map((r) => `<i class="${r.ok ? "ok" : "no"}" title="Câu ${E(r.n)}">${E(r.n)}</i>`).join("")}</span><span class="small"><b>${bad ? `${P.essay ? "Sai / chưa đạt" : "Sai"} ${bad}/${g.length} câu` : "Đúng hết"}</b></span>${bad && bad < g.length ? '<button type="button" class="btn ghost sm" data-bl="1">Chỉ xem câu sai</button>' : ""}</div>`;
    const body = P.rows.map((r, x) => {
      if (r.n) {
        let q = Q[i++]; if (q && !r.ok && r.key && q.key && r.key !== q.key) q = null; /* đáp án đã đổi: chỉ hiện phần đã lưu */
        const t = q && q.sec && q.sec !== sec ? `<h4 class="bl-s">${E((sec = q.sec))}</h4>` : "";
        return t + rowHtml(r, q);
      }
      if (r.q) return `<div class="bl-q qa"><div class="bl-b"><div class="bl-t">${E(r.q)}</div><div class="bl-a"><span class="u">${E(r.a)}</span></div></div></div>`;
      if (!r.text.trim() || (P.essay && /^Đề: /.test(r.text) && D.dv) || (x === 0 && g.length && !/^nghe-(?!cuoi)/.test(bai))) return "";
      return `<p class="bl-p">${E(r.text)}</p>`;
    }).join("");
    /* bài viết: đề, bài của em, nhận xét chấm; các câu khác (nếu có) nằm sau */
    let w = "";
    if (P.essay) {
      const es = S && (S.sections || []).find((x) => x.type === "essay"), dv = D.dv;
      const img = dv && dv.img ? `<img class="bl-i" src="${ST.ROOT}de-viet/${E(dv.img)}" alt="Biểu đồ của đề">` : "";
      if (dv || es) w += `<details class="bl-de"><summary><b>Đề bài</b> <span class="muted small">(bấm để xem)</span></summary>${dv ? `<p class="bl-p">${E(dv.prompt)}</p>${img}` : `<div class="bl-p">${es.prompt}</div>`}</details>`;
      w += `<h4 class="bl-s">Bài viết của em${P.essay.n ? ` (${E(P.essay.n)} từ)` : ""}</h4><div class="viet bl-e">${P.essay.t.trim() ? E(P.essay.t) : "(em chưa viết gì)"}</div>`;
      if (P.ai) w += aiHtml(P.ai);
      else if (dv) w += `<p class="muted small">Bài này chưa có nhận xét AI. ${E(kq.dung)}/${E(kq.tong)} là số từ em viết so với số từ tối thiểu, chưa phải điểm chất lượng.</p>`;
    }
    const l = (window.ST_LESSONS || []).find((x) => x.id === bai), at = (l && l.url) || bai + "/";
    return `<div class="bl">${P.essay && !g.length ? body + w : w + h + body}<p class="small" style="margin:12px 0 0"><a href="${ST.ROOT}${E(at)}#ivy-gv-check" target="_blank" rel="noopener">Mở đề gốc kèm đáp án ↗</a>${+kq.so_lan > 1 ? ` <span class="muted">· Đang hiện lần nộp gần nhất (lần ${E(kq.so_lan)})</span>` : ""}</p></div>`;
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
.bl-i{display:block;max-width:min(100%,560px);border-radius:10px;border:1px solid var(--line)}.bl-de summary{cursor:pointer;font-size:15px}
.bl-er{padding-left:20px;margin:6px 0;font-size:14.5px}.bl-er li{margin:6px 0}.bl-er s{color:#b40000}.bl-er small{display:block;color:var(--muted)}
.bl.only .bl-q.ok{display:none}`;
  document.head.appendChild(css);
  window.BL = { html, parse, questions };
})();
