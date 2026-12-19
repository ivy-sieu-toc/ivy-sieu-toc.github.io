/* IVY Siêu tốc – kết nối máy chủ, phiên đăng nhập, gửi điểm từ trang bài */
(function () {
  const KEY = "ivyst-session";
  const ROOT = (document.currentScript && document.currentScript.src || "").replace(/st\.js.*$/, "");
  const ST = {
    ROOT,
    api: () => window.ST_API || "",
    get(role) { try { const s = JSON.parse(localStorage.getItem(KEY + (role || "")) || "null"); return s; } catch (e) { return null; } },
    set(role, s) { try { s ? localStorage.setItem(KEY + (role || ""), JSON.stringify(s)) : localStorage.removeItem(KEY + (role || "")); } catch (e) {} },
    async call(action, data) {
      const url = ST.api();
      if (!url) throw new Error("Web chưa nối máy chủ (config.js chưa có URL).");
      let r;
      try { r = await fetch(url, { method: "POST", body: JSON.stringify(Object.assign({ action }, data || {})), redirect: "follow" }); }
      catch (e) { throw new Error("Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại."); }
      let j; try { j = await r.json(); } catch (e) { throw new Error("Máy chủ trả lời lạ (" + r.status + ")."); }
      if (!j.ok) throw new Error(j.error || "Lỗi máy chủ");
      return j;
    },
    esc: (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),
    /* Trang bài gọi khi học viên nộp: ST.report("nghe-transport", {dung, tong, chi_tiet}) */
    async report(bai, res) {
      const s = ST.get("hv"); if (!s || !ST.api()) return null;
      const box = toast("Đang gửi điểm cho cô…");
      try { const j = await ST.call("report", Object.assign({ token: s.token, bai }, res)); box.done(`✓ Đã gửi điểm cho cô: ${res.dung}/${res.tong} (${j.phan_tram}%)`); return j; }
      catch (e) { box.fail("Chưa gửi được điểm: " + e.message + " Em chụp 📷 Ảnh kết quả gửi cô nhé."); return null; }
    },
    /* Hậu tố lưu bài theo từng học viên (2 em dùng chung máy không bị lẫn bài) */
    who() { const s = ST.get("hv"); return s && s.id ? "-" + s.id : ST.get("gv") ? "-gv" : ""; },
    /* Khoá trang bài: chỉ học viên đã đăng nhập (hoặc giáo viên) mới làm được */
    guard() {
      if (!ST.api() || ST.get("hv") || ST.get("gv") || location.hash === "#ivy-gv-check") return;
      const d = document.createElement("div");
      d.style.cssText = "position:fixed;inset:0;z-index:99998;background:rgba(244,243,241,.97);display:grid;place-items:center;padding:20px;font:16px/1.6 system-ui,sans-serif;color:#26262E";
      d.innerHTML = '<div style="background:#fff;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.1);padding:28px;max-width:420px;text-align:center"><div style="font-size:40px">🔒</div><h2 style="margin:6px 0">Bài dành cho học viên IVY Siêu tốc</h2><p style="color:#6A6C78">Em đăng nhập bằng mã lớp, tên đăng nhập và mật khẩu trên phiếu cô phát.</p><a href="' + ROOT + '" style="display:inline-block;background:#BB0000;color:#fff;text-decoration:none;font-weight:700;border-radius:999px;padding:10px 22px">🔑 Đăng nhập</a></div>';
      document.body.appendChild(d);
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
})();
