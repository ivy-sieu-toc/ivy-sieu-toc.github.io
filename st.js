/* IVY Siêu tốc – kết nối máy chủ, phiên đăng nhập, gửi điểm từ trang bài */
(function () {
  const KEY = "ivyst-session";
  const ROOT = (document.currentScript && document.currentScript.src || "").replace(/st\.js.*$/, "");
  /* Xem thử: giáo viên vào web với vai học viên. Chỉ trong tab này (sessionStorage), không gửi gì lên máy chủ thay học viên.
     { lop: id lớp, ten, ma_lop, hv: phiên học viên mẫu | null (chưa bấm Đăng nhập) } */
  const XK = "ivyst-xem";
  const raw = (role) => { try { return JSON.parse(localStorage.getItem(KEY + role) || "null"); } catch (e) { return null; } };
  const setXem = (x) => { try { x ? sessionStorage.setItem(XK, JSON.stringify(x)) : sessionStorage.removeItem(XK); } catch (e) {} };
  const xem = () => { try { const x = JSON.parse(sessionStorage.getItem(XK) || "null"); return x && raw("gv") ? x : null; } catch (e) { return null; } };
  /* mở lại trang giáo viên là hết xem thử (kể cả khi bấm nút Back của trình duyệt) */
  if (/\/giao-vien\//.test(location.pathname)) { setXem(null); addEventListener("pageshow", () => setXem(null)); }
  const ST = {
    ROOT, xem,
    /* true = mở hết: học viên đăng nhập là làm được mọi bài, kể cả bài cô chưa giao. false = chỉ mở bài cô đã giao. */
    MO: true,
    xemStart(c) { setXem({ lop: c.id, ten: c.ten, ma_lop: c.ma_lop, hv: null }); try { localStorage.setItem(KEY.replace("session", "tab"), "todo"); } catch (e) {} location.href = ROOT; },
    async xemCall(x, action, data) {
      const gv = raw("gv").token;
      if (action === "hvLogin") return { token: "xem", id: "gv-xem", ho_ten: "Học viên xem thử", lop: x.ten };
      if (action === "aiStatus") return ST.send(action, data);
      if (action === "gradeW") return ST.send(action, Object.assign({}, data, { token: gv })); /* chấm thử bằng tài khoản giáo viên, không ghi vào Sheet */
      try {
        if (action === "task") return await ST.send("task", { token: gv, id: data.id });
        if (action === "hvData") {
          const j = await ST.send("gvData", { token: gv }), now = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 16).replace("T", " ");
          return { ho_ten: "Học viên xem thử", lop: x.ten, asg: j.asg.filter((a) => a.lop === x.lop && !(a.ngay_giao > now)).map((a) => Object.assign({}, a, { kq: null, np: null })) };
        }
      } catch (e) { throw new Error(/hết hạn/.test(e.message) ? "Phiên giáo viên đã hết hạn. Cô bấm “Về trang giáo viên” ở cuối trang để vào lại." : e.message); }
      throw new Error("Cô đang xem thử nên bài không được gửi.");
    },
    api: () => window.ST_API || "",
    get(role) { const x = xem(); if (x && role === "hv") return x.hv; if (x && role === "gv") return null; try { const s = JSON.parse(localStorage.getItem(KEY + (role || "")) || "null"); return s; } catch (e) { return null; } },
    set(role, s) { const x = xem(); if (x && role === "hv") { x.hv = s; return setXem(x); } if (x && role === "asg") return; try { s ? localStorage.setItem(KEY + (role || ""), JSON.stringify(s)) : localStorage.removeItem(KEY + (role || "")); if (!s && role === "hv") localStorage.removeItem(KEY + "asg"); } catch (e) {} },
    async call(action, data) { const x = xem(); return x ? ST.xemCall(x, action, data || {}) : ST.send(action, data); },
    async send(action, data) {
      const url = ST.api();
      if (!url) throw new Error("Web chưa nối máy chủ (config.js chưa có URL).");
      let r;
      try { r = await fetch(url, { method: "POST", body: JSON.stringify(Object.assign({ action }, data || {})), redirect: "follow" }); }
      catch (e) { throw new Error("Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại."); }
      let j; try { j = await r.json(); } catch (e) { throw new Error("Máy chủ trả lời lạ (" + r.status + ")."); }
      if (!j.ok) throw new Error(j.error || "Lỗi máy chủ");
      if (action === "hvData" && j.asg) ST.set("asg", { ids: j.asg.map((a) => a.bai), t: Date.now() });
      return j;
    },
    esc: (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),
    /* Trang bài gọi khi học viên nộp: ST.report("nghe-transport", {dung, tong, chi_tiet}) */
    async report(bai, res) {
      const s = ST.get("hv"); if (!s || !ST.api()) return null;
      if (xem()) { toast(`Xem thử: ${res.dung}/${res.tong}. Điểm không gửi vào bảng điểm.`); return null; }
      const box = toast("Đang gửi điểm cho cô…");
      try { const j = await ST.call("report", Object.assign({ token: s.token, bai }, res)); box.done(`✓ Đã gửi điểm cho cô: ${res.dung}/${res.tong} (${j.phan_tram}%)`); return j; }
      catch (e) { box.fail("Chưa gửi được điểm: " + e.message + " Em chụp 📷 Ảnh kết quả gửi cô nhé."); return null; }
    },
    /* Hậu tố lưu bài theo từng học viên (2 em dùng chung máy không bị lẫn bài) */
    who() { const s = ST.get("hv"); return s && s.id ? "-" + s.id : ST.get("gv") ? "-gv" : ""; },
    /* Mã bài của trang hiện tại, tính từ thư mục gốc web: "tuan-01/vocab", "nghe-transport"… */
    pageId() {
      let base = ""; try { base = new URL(ROOT).pathname; } catch (e) {}
      let p = location.pathname; if (base && p.indexOf(base) === 0) p = p.slice(base.length);
      return p.replace(/index\.html$/, "").replace(/^\/+|\/+$/g, "");
    },
    /* Bài học viên được mở: mọi bài khi ST.MO, nếu không thì chỉ bài cô đã giao (trang tuần/khoá mở khi có bài bên trong được giao) */
    allowed(id, ids) {
      ids = ids || [];
      return ST.MO || ids.indexOf(id) >= 0 || ids.some((x) => x.indexOf(id + "/") === 0) || (/^luyen-(tap|ky-nang)$/.test(id) && ids.some((x) => /^tuan-/.test(x)));
    },
    /* Khoá trang bài: chỉ giáo viên, hoặc học viên được mở bài này (ST.allowed), mới vào được */
    guard() {
      if (ST._guarded) return; ST._guarded = true;
      if (!ST.api() || ST.get("gv")) return;
      const id = ST.pageId(); if (!id || /^(giao-vien|bai)$/.test(id)) return;
      const s = ST.get("hv");
      const d = document.createElement("div");
      d.style.cssText = "position:fixed;inset:0;z-index:99998;background:rgba(244,243,241,.98);display:grid;place-items:center;padding:20px;font:16px/1.6 system-ui,sans-serif;color:#26262E";
      const box = (ic, h, t, btn) => '<div style="background:#fff;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.1);padding:28px;max-width:420px;text-align:center"><div style="font-size:40px">' + ic + '</div><h2 style="margin:6px 0">' + h + '</h2><p style="color:#6A6C78">' + t + '</p>' + (btn ? '<a href="' + ROOT + '" style="display:inline-block;background:#BB0000;color:#fff;text-decoration:none;font-weight:700;border-radius:999px;padding:10px 22px">' + btn + '</a>' : '') + '</div>';
      const lock = (h, t, btn) => { d.innerHTML = box("🔒", h, t, btn); if (!d.parentNode) document.body.appendChild(d); };
      if (!s) return lock("Bài dành cho học viên IVY Siêu tốc", "Em đăng nhập bằng mã lớp, tên đăng nhập và mật khẩu trên phiếu cô phát.", "🔑 Đăng nhập");
      const cached = (ST.get("asg") || {}).ids;
      if (!ST.allowed(id, cached)) { d.innerHTML = box("⏳", "Đang kiểm tra bài được giao…", "", ""); document.body.appendChild(d); }
      ST.call("hvData", { token: s.token }).then((j) => {
        if (ST.allowed(id, j.asg.map((a) => a.bai))) { d.remove(); }
        else lock("Bài này chưa được giao cho em", "Em chỉ làm được các bài cô đã giao. Xem danh sách bài của em ở trang chủ nhé.", "← Bài cô giao");
      }).catch((e) => {
        if (/đăng nhập lại|không còn/.test(e.message)) { ST.set("hv", null); lock("Em đăng nhập lại nhé", "Phiên đăng nhập đã hết hạn.", "🔑 Đăng nhập"); }
        else if (!ST.allowed(id, cached)) lock("Chưa kiểm tra được bài", e.message, "← Về trang chủ");
      });
    },
    /* Điền sẵn tên học viên vào ô tên của trang bài */
    fillName(sel) {
      const s = ST.get("hv"), el = document.querySelector(sel);
      if (!s || !el) return;
      el.value = s.ho_ten; el.readOnly = true; el.title = "Tên theo tài khoản của em";
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };
  function toast(msg) {
    let el = document.getElementById("stToast");
    if (!el) {
      el = document.createElement("div"); el.id = "stToast";
      el.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:99999;max-width:min(360px,calc(100vw - 28px));background:#fff;color:#26262E;border-left:5px solid #BB0000;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:12px 16px;font:600 14.5px/1.45 system-ui,sans-serif";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    return {
      done(m) { el.textContent = m; el.style.borderLeftColor = "#13a35a"; },
      fail(m) { el.textContent = m; el.style.borderLeftColor = "#e8a200"; }
    };
  }
  window.ST = ST;
  /* thanh báo đang xem thử, có ở mọi trang */
  function xemBar() {
    const x = xem(); if (!x || document.getElementById("stXem")) return;
    const d = document.createElement("div"); d.id = "stXem";
    d.innerHTML = '<style>#stXem{position:fixed;left:0;right:0;bottom:0;z-index:99999;display:flex;gap:6px 14px;align-items:center;justify-content:center;background:#26262E;color:#fff;padding:8px 14px;font:14px/1.4 system-ui,sans-serif}#stXem a{flex:none;background:#fff;color:#BB0000;font-weight:700;text-decoration:none;border-radius:999px;padding:6px 14px}body{padding-bottom:64px!important}#stToast{bottom:74px!important}@media print{#stXem{display:none}}</style><span>👀 Xem thử vai học viên · <b>' + ST.esc(x.ten) + '</b>. Bài làm không gửi đi.</span><a href="' + ROOT + 'giao-vien/">Về trang giáo viên</a>';
    document.body.appendChild(d);
  }
  /* Đáp án (#ivy-gv-check) chỉ dành cho tài khoản giáo viên */
  if (location.hash === "#ivy-gv-check" && ST.api() && !ST.get("gv")) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
  /* Mọi trang bài đều được khoá, kể cả trang chưa gọi ST.guard() */
  const auto = () => { xemBar(); if (ST.pageId() && !/^(giao-vien|bai)$/.test(ST.pageId())) ST.guard(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto); else setTimeout(auto, 0);
})();
