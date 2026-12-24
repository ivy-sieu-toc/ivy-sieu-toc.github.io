/* IVY Siêu tốc – bảng báo cáo theo tuần (trang giáo viên → Báo cáo → Theo tuần)
   Dùng dữ liệu có sẵn của gvData (D.asg, D.results, D.students), không cần thao tác mới trên máy chủ.
   - Tuần: Thứ 2 → Chủ nhật, bài xếp vào tuần theo ngày giao (giờ Việt Nam).
   - Mốc nộp muộn: Chủ nhật của tuần giao bài, hoặc hạn nộp nếu hạn rơi sau Chủ nhật đó.
   - Hệ số: đúng hạn 100%, muộn nhưng trước mốc 85%, sau mốc 50%, chưa nộp 0%. Đổi ở HS bên dưới.
   Nạp sau script chính của giao-vien/index.html (dùng chung $, E, D, cur, TI, GB, nowVN, fmt, avg, nm). */
(function () {
  const HS = { ok: 100, late: 85, after: 50, miss: 0 };
  const TT = {
    ok: { s: "✓", t: "Đúng hạn", bg: "#e2f7ea", fg: "#0d7a44" },
    late: { s: "◷", t: `Muộn, trước hết Chủ nhật (${HS.late}%)`, bg: "#fff4d6", fg: "#8a5a00" },
    after: { s: "»", t: `Nộp sau Chủ nhật (${HS.after}%)`, bg: "#ffe6d5", fg: "#a63c00" },
    miss: { s: "✕", t: "Chưa nộp", bg: "#ffe4e4", fg: "#b40000" },
    wait: { s: "…", t: "Chưa đến hạn", bg: "#eeedeb", fg: "#5d5f6b" }
  };
  /* ---- ngày dạng yyyy-mm-dd, tính theo UTC nên không lệch múi giờ ---- */
  const D8 = (s) => String(s || "").slice(0, 10);
  const add = (d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10);
  const dow = (d) => (new Date(d + "T00:00:00Z").getUTCDay() + 6) % 7; /* 0 = Thứ 2 */
  const mon = (d) => add(d, -dow(d)), sun = (d) => add(mon(d), 6);
  const thu = (d) => ["T2", "T3", "T4", "T5", "T6", "T7", "CN"][dow(d)];
  const today = () => nowVN().slice(0, 10);

  let W = null, V = localStorage.getItem("ivyst-gv-bc") || "tuan", DATA = null;

  /* trạng thái 1 bài của 1 học viên */
  function stat(h, a, r, now) {
    const giao = D8(a.ngay_giao), cn = sun(giao), han = D8(a.han) || cn, moc = han > cn ? han : cn;
    if (!r) {
      if (now <= han) return { k: "wait" };
      if (D8(h.ngay_tao) > han) return { k: "none" }; /* vào lớp sau hạn nộp: không tính */
      return { k: "miss" };
    }
    /* xét theo lần nộp đầu; máy chủ bản cũ không trả lan_dau thì em nộp lại nhiều lần được tính đúng hạn */
    const dau = D8(r.lan_dau || (+r.so_lan > 1 ? "" : r.lan_cuoi));
    return { k: !dau || dau <= han ? "ok" : dau <= moc ? "late" : "after", r };
  }

  function calc() {
    const now = today(), c = D.classes.find((x) => x.id === cur);
    const hv = D.students.filter((h) => h.lop === cur);
    const asg = D.asg.filter((a) => a.lop === cur && D8(a.ngay_giao) >= W.from && D8(a.ngay_giao) <= W.to)
      .sort((x, y) => String(x.ngay_giao).localeCompare(String(y.ngay_giao)));
    const res = {};
    D.results.forEach((r) => { if (r.lop === cur) res[r.hv + "|" + r.bai] = r; });
    const rows = hv.map((h) => {
      const cs = asg.map((a) => stat(h, a, res[h.id + "|" + a.bai], now));
      const due = cs.filter((x) => x.k in HS);
      const ps = cs.filter((x) => x.r && x.r.phan_tram !== "").map((x) => +x.r.phan_tram);
      return { h, cs, nop: cs.filter((x) => x.r).length, tong: cs.filter((x) => x.k !== "none").length, cc: avg(due.map((x) => HS[x.k])), tb: avg(ps) };
    });
    const v = (x) => (x == null ? -1 : x);
    rows.sort((a, b) => v(b.cc) - v(a.cc) || v(b.tb) - v(a.tb) || a.h.ho_ten.localeCompare(b.h.ho_ten, "vi"));
    rows.forEach((r, i) => {
      const p = rows[i - 1];
      r.hang = r.cc == null ? "" : p && p.cc === r.cc && p.tb === r.tb ? p.hang : i + 1;
    });
    const all = rows.flatMap((r) => r.cs), n = (k) => all.filter((x) => x.k === k).length;
    const cham = [];
    asg.forEach((a, i) => rows.forEach((r) => { const x = r.cs[i]; if (x.r && x.r.phan_tram === "") cham.push([a, r.h]); }));
    DATA = { c, asg, rows, cham, n, tong: all.filter((x) => x.k !== "none").length, nop: all.filter((x) => x.r).length, tb: avg(rows.map((r) => r.tb).filter((x) => x != null)), now };
  }

  const week = () => W.from === mon(W.from) && W.to === add(W.from, 6);
  const nam = (d) => d.slice(0, 4);
  const title = () => `${week() ? "Báo cáo tuần" : "Báo cáo"} ${thu(W.from)} ${fmt(W.from)}${nam(W.from) !== nam(W.to) ? "/" + nam(W.from) : ""} – ${thu(W.to)} ${fmt(W.to)}/${nam(W.to)}`;
  const tinh = () => (DATA.now > W.to ? "Đã kết thúc" : DATA.now < W.from ? "Chưa bắt đầu" : "Đang diễn ra");
  const diem = (r) => (r.phan_tram === "" ? "Chờ chấm" : r.dung + "/" + r.tong);
  const pc = (x) => (x == null ? "–" : x + "%");

  function cell(x, a, h) {
    if (x.k === "none") return '<td class="c"><span class="muted" title="Em vào lớp sau hạn nộp">–</span></td>';
    const s = TT[x.k];
    if (!x.r) return `<td class="c"><span class="bt-c bt-${x.k}" title="${s.t}" aria-label="${s.t}">${s.s}</span></td>`;
    const go = a.nop ? `data-sv="${E(a.id)}|${E(h.id)}"` : `data-dt="${E(h.id)}|${E(a.bai)}"`;
    return `<td class="c"><button class="bt-c bt-${x.k}" ${go} title="${s.t} · nộp ${E(GB.dt(x.r.lan_dau || x.r.lan_cuoi))}">${s.s} ${E(diem(x.r))}</button></td>`;
  }

  function draw() {
    const box = $("bt");
    if (!W) { const m = mon(today()); W = { from: m, to: add(m, 6) }; }
    calc();
    const { asg, rows, cham, n } = DATA;
    box.innerHTML = `<div class="card">
<div class="bt-h"><button class="btn ghost sm" data-bw="-7">← Tuần trước</button>
<div class="bt-t"><h2>${title()}</h2><p class="muted small">Bài xếp theo ngày giao · ${tinh()}</p></div>
<button class="btn ghost sm" data-bw="7">Tuần sau →</button></div>
<div class="bt-r"><b>Chọn khoảng thời gian</b><label>Từ <input type="date" id="btf" value="${W.from}"></label><label>đến <input type="date" id="btd" value="${W.to}"></label><button class="btn sm" id="btx">Xem báo cáo</button>${W.from <= DATA.now && W.to >= DATA.now && week() ? "" : '<button class="link small" id="btn0">Về tuần này</button>'}<span class="err" id="bte" role="alert"></span></div>
<details class="bt-d"><summary>Cách tính</summary><ul>
<li><b>Chuyên cần</b> là trung bình các bài đã đến hạn hoặc đã nộp: đúng hạn ${HS.ok}%, muộn nhưng trước hết Chủ nhật ${HS.late}%, nộp sau Chủ nhật ${HS.after}%, chưa nộp ${HS.miss}%.</li>
<li>Chủ nhật là Chủ nhật của tuần giao bài. Bài có hạn sau Chủ nhật đó thì tính theo hạn. Bài không đặt hạn thì hạn là Chủ nhật.</li>
<li>Giờ nộp xét theo lần nộp đầu, điểm lấy theo lần nộp gần nhất.</li>
<li><b>Điểm TB</b> là trung bình các bài đã có điểm. Bài chờ chấm chưa tính vào điểm.</li>
<li><b>Hạng</b> xếp theo chuyên cần, bằng nhau thì xét điểm TB.</li></ul></details>
<div class="row gap"><button class="btn" id="bti" ${asg.length && rows.length ? "" : "disabled"}>Tải ảnh báo cáo</button>${cham.length ? `<button class="btn ghost" data-sv="${E(cham[0][0].id)}|${E(cham[0][1].id)}">Chấm ${cham.length} bài đang chờ</button>` : ""}</div></div>
${!rows.length ? '<div class="card"><p class="muted">Lớp chưa có học viên.</p></div>' : !asg.length ? '<div class="card"><p class="muted">Không có bài nào được giao trong khoảng thời gian này.</p></div>' : `
<div class="kpis">${[["Bài đã giao", asg.length, ""], ["Đã nộp", DATA.nop + "/" + DATA.tong, "lượt nộp bài"], ["Nộp muộn", n("late") + n("after"), n("after") ? n("after") + " lượt sau Chủ nhật" : ""], ["Chưa nộp", n("miss"), "lượt đã quá hạn"], ["Điểm trung bình", pc(DATA.tb), ""]].map(([k, v, s]) => `<div class="kpi"><small>${k}</small><b>${v}</b><span>${s}</span></div>`).join("")}</div>
<div class="card"><h3>Bài thầy cô giao</h3><div class="bt-l">${Object.keys(TT).map((k) => `<span class="bt-${k}">${TT[k].s} ${TT[k].t}</span>`).join("")}</div>
<div class="bt-w" tabindex="0" role="region" aria-label="Bảng báo cáo"><table class="bt-tb"><thead><tr><th class="c">Hạng</th><th>Học viên</th>${asg.map((a) => `<th class="c" title="${E(TI(a).title)}">Giao ${thu(D8(a.ngay_giao))} ${fmt(D8(a.ngay_giao))}<small>${a.han ? "hạn " + fmt(D8(a.han)) : "không đặt hạn"}</small><small class="bt-n">${E(TI(a).title)}</small></th>`).join("")}<th class="c">Đã nộp</th><th class="c">Chuyên cần</th><th class="c">Điểm TB</th></tr></thead>
<tbody>${rows.map((r) => `<tr><td class="c"><b>${r.hang || "–"}</b></td><td class="bt-hv">${E(r.h.ho_ten)}</td>${r.cs.map((x, i) => cell(x, asg[i], r.h)).join("")}<td class="c">${r.nop}/${r.tong}</td><td class="c"><b>${pc(r.cc)}</b></td><td class="c"><b>${pc(r.tb)}</b></td></tr>`).join("")}</tbody></table></div>
<p class="muted small" style="margin:10px 0 0">Bấm vào ô điểm để xem bài làm.</p></div>`}`;
    box.querySelectorAll("[data-bw]").forEach((b) => (b.onclick = () => { const m = add(mon(W.from), +b.dataset.bw); W = { from: m, to: add(m, 6) }; draw(); }));
    $("btx").onclick = () => {
      const f = $("btf").value, t = $("btd").value;
      if (!f || !t) return ($("bte").textContent = "Cô chọn đủ hai ngày nhé.");
      if (f > t) return ($("bte").textContent = "Ngày bắt đầu đang sau ngày kết thúc.");
      W = { from: f, to: t }; draw();
    };
    if ($("btn0")) $("btn0").onclick = () => { W = null; draw(); };
    $("bti").onclick = image;
  }

  /* ---- vẽ bảng ra ảnh PNG để gửi Zalo ---- */
  async function image() {
    const b = $("bti"); b.disabled = true; b.textContent = "Đang tạo ảnh…";
    try {
      const F = '"Be Vietnam Pro",system-ui,sans-serif';
      try { await Promise.all([500, 700, 800].map((w) => document.fonts.load(`${w} 16px "Be Vietnam Pro"`, "Báo cáo tuần ộ"))); } catch (e) {}
      const { c, asg, rows } = DATA, cv = document.createElement("canvas"), x = cv.getContext("2d");
      const font = (w, s) => (x.font = `${w} ${s}px ${F}`);
      font(700, 15);
      const wN = Math.min(320, Math.max(170, ...rows.map((r) => x.measureText(r.h.ho_ten).width + 28)));
      const P = 28, wH = 64, wA = 128, wS = 100, rh = 42, top = 92, hd = 76;
      const legend = Object.values(TT); font(700, 13);
      const lw = legend.map((l) => x.measureText(l.s + " " + l.t).width + 24);
      const w = P * 2 + Math.max(wH + wN + wA * asg.length + wS * 3, lw.reduce((s, v) => s + v + 8, 0));
      const h = top + 46 + hd + rh * rows.length + 46, k = Math.min(2, 16000 / Math.max(w, h));
      cv.width = Math.round(w * k); cv.height = Math.round(h * k); x.scale(k, k);
      x.textBaseline = "middle";
      const cut = (s, m) => { s = String(s); if (x.measureText(s).width <= m) return s; while (s && x.measureText(s + "…").width > m) s = s.slice(0, -1); return s.trim() + "…"; };
      const T = (s, px, py, col, al, m) => { x.fillStyle = col; x.textAlign = al || "left"; x.fillText(m ? cut(s, m) : s, px, py); };
      const pill = (px, py, pw, ph, col) => { x.fillStyle = col; x.beginPath(); x.roundRect(px, py, pw, ph, ph / 2); x.fill(); };
      x.fillStyle = "#fff"; x.fillRect(0, 0, w, h);
      x.fillStyle = "#BB0000"; x.fillRect(0, 0, w, 76);
      font(800, 22); T(title(), P, 29, "#fff", "left", w - P * 2);
      font(500, 14); T(`IVY Siêu tốc · ${/^lớp /i.test(c.ten) ? "" : "Lớp "}${c.ten}`, P, 55, "#fff", "left", w - P * 2);
      let px = P; font(700, 13);
      legend.forEach((l, i) => { pill(px, top, lw[i], 28, l.bg); T(l.s + " " + l.t, px + 12, top + 15, l.fg); px += lw[i] + 8; });
      let y = top + 46; const tw = wH + wN + wA * asg.length + wS * 3;
      x.fillStyle = "#26262E"; x.fillRect(P, y, tw, hd);
      font(700, 13); T("HẠNG", P + wH / 2, y + hd / 2, "#fff", "center"); T("HỌC VIÊN", P + wH + 12, y + hd / 2, "#fff");
      asg.forEach((a, i) => {
        const m = P + wH + wN + wA * i + wA / 2, g = D8(a.ngay_giao);
        font(700, 13); T(`Giao ${thu(g)} ${fmt(g)}`, m, y + 19, "#fff", "center");
        font(500, 12); T(a.han ? "hạn " + fmt(D8(a.han)) : "không đặt hạn", m, y + 38, "#fff", "center");
        T(TI(a).title, m, y + 57, "#fff", "center", wA - 14);
      });
      const sx = P + wH + wN + wA * asg.length; font(700, 13);
      ["Đã nộp", "Chuyên cần", "Điểm TB"].forEach((s, i) => T(s, sx + wS * i + wS / 2, y + hd / 2, "#fff", "center"));
      y += hd;
      rows.forEach((r, i) => {
        const m = y + rh / 2;
        if (i % 2) { x.fillStyle = "#faf9f7"; x.fillRect(P, y, tw, rh); }
        x.fillStyle = "#E8E2DE"; x.fillRect(P, y + rh - 1, tw, 1);
        font(800, 15); T(String(r.hang || "–"), P + wH / 2, m, "#26262E", "center");
        font(700, 15); T(r.h.ho_ten, P + wH + 12, m, "#26262E", "left", wN - 20);
        r.cs.forEach((q, j) => {
          const cx = P + wH + wN + wA * j + wA / 2; font(700, 13);
          if (q.k === "none") return T("–", cx, m, "#6A6C78", "center");
          const s = TT[q.k], t = s.s + (q.r ? " " + diem(q.r) : ""), pw = Math.max(44, x.measureText(t).width + 22);
          pill(cx - pw / 2, m - 13, pw, 26, s.bg); T(t, cx, m + 1, s.fg, "center");
        });
        font(700, 15); [r.nop + "/" + r.tong, pc(r.cc), pc(r.tb)].forEach((s, j) => T(s, sx + wS * j + wS / 2, m, "#26262E", "center"));
        y += rh;
      });
      font(500, 12.5); T(`Cập nhật ${GB.dt(nowVN())}`, P, y + 24, "#6A6C78");
      const blob = await new Promise((ok) => cv.toBlob(ok, "image/png"));
      if (!blob) throw new Error("Trình duyệt không tạo được ảnh.");
      const u = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = u; a.download = `Bao-cao-${nm(c.ten).replace(/[^\w-]+/g, "-")}-${W.from}-${W.to}.png`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1e4);
      b.textContent = "✓ Đã tải ảnh";
    } catch (e) { b.textContent = "Tải ảnh báo cáo"; $("bte").textContent = "Chưa tạo được ảnh: " + e.message; }
    b.disabled = false; setTimeout(() => (b.textContent = "Tải ảnh báo cáo"), 2500);
  }

  function render_() {
    document.querySelectorAll("[data-bv]").forEach((b) => { b.classList.toggle("on", b.dataset.bv === V); b.setAttribute("aria-pressed", b.dataset.bv === V); });
    $("bt").hidden = V !== "tuan"; $("bcall").hidden = V === "tuan";
    if (V === "tuan") draw();
  }
  document.querySelectorAll("[data-bv]").forEach((b) => (b.onclick = () => { V = b.dataset.bv; localStorage.setItem("ivyst-gv-bc", V); render_(); }));

  const css = document.createElement("style");
  css.textContent = `.bv{display:inline-flex;background:#e9e7e4;border-radius:999px;padding:4px;margin:0 0 14px}
.bv button{border:0;background:none;font:inherit;font-size:14px;font-weight:700;color:#4a4b55;padding:7px 18px;border-radius:999px;cursor:pointer}.bv .on{background:#fff;color:var(--red);box-shadow:0 2px 8px rgba(38,38,46,.1)}
.bt-h{display:flex;gap:12px;align-items:center;justify-content:space-between}.bt-t{text-align:center}.bt-t h2{margin:0;font-size:23px;line-height:1.3}.bt-t p{margin:2px 0 0}
.bt-r{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;background:#f7f6f4;border-radius:14px;padding:12px 16px;margin:16px 0 12px;font-size:14.5px}
.bt-r label{display:flex;gap:8px;align-items:center;margin:0;font-weight:500}.bt-r input{width:auto;margin:0;padding:7px 10px}
.bt-d{margin:0 0 14px;font-size:14px}.bt-d summary{cursor:pointer;font-weight:700;color:var(--red)}.bt-d ul{margin:8px 0 0;padding-left:20px}
.bt-l{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px}.bt-l span{border-radius:999px;padding:4px 12px;font-size:13px;font-weight:700}
.bt-w{overflow:auto;max-height:75vh;border:1px solid var(--line);border-radius:12px}
.bt-tb{border-collapse:separate;border-spacing:0}.bt-tb th{position:sticky;top:0;z-index:2;background:var(--ink);color:#fff;text-transform:none;letter-spacing:0;font-size:13.5px;white-space:nowrap}
.bt-tb th small{display:block;font-weight:500;font-size:12px}.bt-tb .bt-n{max-width:130px;overflow:hidden;text-overflow:ellipsis;margin:0 auto}
.bt-tb th:nth-child(2),.bt-hv{position:sticky;left:0}.bt-tb th:nth-child(2){z-index:3}.bt-hv{background:#fff;font-weight:600;z-index:1;min-width:150px}
.bt-c{display:inline-block;min-width:44px;border:0;border-radius:999px;padding:4px 11px;font:inherit;font-size:13px;font-weight:700;white-space:nowrap}button.bt-c{cursor:pointer}button.bt-c:hover{box-shadow:0 0 0 2px currentColor}
${Object.keys(TT).map((k) => `.bt-${k}{background:${TT[k].bg};color:${TT[k].fg}}`).join("")}
@media(max-width:620px){.bt-h{flex-wrap:wrap}.bt-t{order:-1;flex-basis:100%}.bt-t h2{font-size:20px}.bt-hv{min-width:120px}#bt .kpis{grid-template-columns:1fr 1fr}}`;
  document.head.appendChild(css);
  window.BCT = { render: render_ };
  if (D && tab === "bc" && cur) render_();
})();
