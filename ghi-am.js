/* IVY Siêu tốc – dùng chung cho mọi bài Nói:
   GA.sr()      nghe chữ trực tiếp khi ghi âm (Chrome/Edge/Safari)
   GA.toMp3()   đổi bản ghi sang mp3 16 kHz (nhẹ, gửi được lên máy chủ)
   GA.save()    lưu ghi âm vào Google Drive của cô + bản ghi chữ, (tuỳ chọn) AI sửa lỗi và chấm 4 tiêu chí
   GA.feedback() HTML hiển thị bản ghi chữ, lỗi, phát âm, điểm, bản nâng cấp */
(function () {
  const ROOT = (document.currentScript && document.currentScript.src || "").replace(/ghi-am\.js.*$/, "");
  const E = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const load = (src, test) => test() ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const GA = {
    ROOT,
    can: () => !!(window.ST && ST.api() && ST.get("hv")),
    /* nghe chữ: const s = GA.sr(onText); … const text = await s.stop()  (null = trình duyệt không hỗ trợ) */
    sr(onText) {
      if (!SR || /Android/i.test(navigator.userAgent)) return { stop: async () => null };
      let r = null, finals = [], interim = "", alive = true, broken = false;
      const go = () => {
        try {
          r = new SR(); r.lang = "en-GB"; r.continuous = true; r.interimResults = true;
          r.onresult = (e) => { interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) finals.push(x[0].transcript.trim()); else interim += x[0].transcript; } onText && onText(finals.join(" ") + " " + interim); };
          r.onerror = (e) => { if (/network|not-allowed|service-not-allowed|audio-capture|language-not-supported/.test(e.error)) broken = true; };
          r.onend = () => { if (alive && !broken) setTimeout(() => alive && go(), 150); };
          r.start();
        } catch (e) { broken = true; }
      };
      go();
      return {
        stop: () => new Promise((ok) => {
          alive = false; setTimeout(() => { try { r && r.stop(); } catch (e) {} setTimeout(() => ok(broken && !finals.length ? null : (finals.join(" ") + " " + interim).replace(/\s+/g, " ").trim()), 500); }, 300);
        })
      };
    },
    async toMp3(blob) {
      await load(ROOT + "lame.min.js?v=1", () => window.lamejs);
      const ab = await blob.arrayBuffer(), AC = window.AudioContext || window.webkitAudioContext, ctx = new AC();
      try {
        const dec = await new Promise((ok, no) => { const p = ctx.decodeAudioData(ab, ok, no); if (p && p.then) p.then(ok, no); });
        const rate = 16000, len = Math.ceil(dec.duration * rate); if (!len) return null;
        const off = new OfflineAudioContext(1, len, rate), s = off.createBufferSource(); s.buffer = dec; s.connect(off.destination); s.start();
        const out = (await off.startRendering()).getChannelData(0), pcm = new Int16Array(out.length);
        for (let i = 0; i < out.length; i++) pcm[i] = Math.max(-32768, Math.min(32767, out[i] * 32767));
        const enc = new lamejs.Mp3Encoder(1, rate, 32), parts = [];
        for (let i = 0; i < pcm.length; i += 1152) { const b = enc.encodeBuffer(pcm.subarray(i, i + 1152)); if (b.length) parts.push(b); }
        parts.push(enc.flush());
        return await new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(",")[1]); fr.readAsDataURL(new Blob(parts, { type: "audio/mp3" })); });
      } finally { try { ctx.close(); } catch (e) {} }
    },
    /* o: {bai, cau, cau_hoi, giay, blob | mp3, tr, grade, diem, nhan_xet} → {id, kq} */
    async save(o) {
      const s = ST.get("hv"); if (!s) throw new Error("Em đăng nhập để lưu bài nói cho cô.");
      const mp3 = o.mp3 || await GA.toMp3(o.blob); if (!mp3) throw new Error("Bản ghi trống.");
      return ST.call("saveRec", { token: s.token, bai: o.bai, cau: o.cau, cau_hoi: o.cau_hoi || "", giay: Math.round(o.giay || 0), audio: mp3, tr: o.tr || "", grade: !!o.grade, diem: o.diem || "", nhan_xet: o.nhan_xet || "" });
    },
    /* lưu lần lượt nhiều câu (bài thi thử), báo tiến độ qua onStep(i, n) */
    async saveAll(list, onStep) {
      let ok = 0;
      for (let i = 0; i < list.length; i++) { onStep && onStep(i, list.length); try { await GA.save(list[i]); ok++; } catch (e) { list[i].err = e.message; } }
      return ok;
    },
    /* lỗi máy chủ → câu dễ hiểu cho học viên */
    busy: (m) => /\((429|5\d\d)\)|UNAVAILABLE|quá tải/.test(String(m || "")),
    loi(m) {
      m = String(m || "");
      if (/DriveApp|auth\/drive/.test(m)) return "Máy chủ chưa được cấp quyền lưu vào Google Drive. Em nhắn cô giúp nhé.";
      if (GA.busy(m)) return "Máy chấm AI của Google đang quá tải hoặc hết lượt.";
      return m;
    },
    async score() { await load(ROOT + "noi-work-study/score.js?v=1", () => window.SC); return window.SC; },
    /* kq: kết quả AI (transcript, errors, pron, better, fc, lr, gra, p, nhan_xet) hoặc null; tr: chữ trình duyệt nghe được; est: điểm ước tính */
    feedback(kq, tr, est, errs) {
      const ai = kq && !kq.loi, said = ai ? kq.transcript : tr;
      const sc = ai ? kq : est;
      const crit = sc ? `<div class="ga-sc">${[["fc", "Fluency"], ["lr", "Vocabulary"], ["gra", "Grammar"], ["p", "Pronunciation"]].map(([k, n]) => `<span><b>${E(sc[k])}</b>${n}</span>`).join("")}</div><p class="ga-m">${ai ? "AI chấm theo band descriptors IELTS (1 câu nên chỉ để tham khảo)" : "Ước tính tự động từ chữ máy nghe được – chưa có AI chấm"}</p>` : "";
      const er = ai ? kq.errors || [] : errs || [];
      return `<div class="ga">${crit}
<p class="ga-l">${ai ? "Em đã nói (AI nghe lại)" : "Em đã nói (máy nghe được)"}</p><div class="ga-said">${said ? E(said) : `<span class="ga-m">${tr === null ? "Trình duyệt này không tạo bản ghi chữ (dùng Chrome/Edge trên máy tính để có)." : "Máy chưa nghe được câu nào."}</span>`}</div>
${er.length ? `<p class="ga-l">Sửa ngữ pháp, từ vựng</p><ul class="ga-e">${er.map((e) => `<li><s>${E(e.sai)}</s>${e.dung ? ` → <ins>${E(e.dung)}</ins>` : ""} <span class="ga-m">${E(e.vi)}</span></li>`).join("")}</ul>` : ""}
${ai && kq.pron && kq.pron.length ? `<p class="ga-l">Sửa phát âm</p><ul class="ga-e">${kq.pron.map((e) => `<li><b>${E(e.tu)}</b> <span class="ga-m">${E(e.loi)}</span></li>`).join("")}</ul>` : ""}
${ai && kq.nhan_xet ? `<p>${E(kq.nhan_xet)}</p>` : ""}
${ai && kq.better ? `<p class="ga-l">Câu trả lời của em, bản nâng cấp</p><div class="ga-b">${E(kq.better)}</div>` : ""}
${kq && kq.loi ? `<p class="ga-m">AI chưa chấm được: ${E(GA.loi(kq.loi))}</p>` : ""}</div>`;
    }
  };
  const css = document.createElement("style");
  css.textContent = `.ga{margin:10px 0 0;padding:12px 14px;border-radius:12px;background:#fff;border:1px solid #e4e1dc;font-size:15.5px}
.ga-sc{display:flex;flex-wrap:wrap;gap:8px}.ga-sc span{background:#F4F3F1;border-radius:10px;padding:4px 12px;font-size:13px;color:#6A6C78}.ga-sc b{font-size:20px;color:#BB0000;margin-right:6px}
.ga-m{color:#6A6C78;font-size:13.5px;margin:4px 0}.ga-l{font-weight:700;font-size:13.5px;color:#6A6C78;margin:10px 0 2px}
.ga-said{background:#F4F3F1;border-radius:8px;padding:8px 12px}.ga-e{list-style:none;padding:0;margin:2px 0}.ga-e li{padding:2px 0}
.ga-e s{color:#c0262d}.ga-e ins{color:#13804a;text-decoration:none;font-weight:700}.ga-b{border-left:4px solid #13804a;background:#e5f5ec;border-radius:8px;padding:8px 12px}`;
  document.head.appendChild(css);
  window.GA = GA;
})();
