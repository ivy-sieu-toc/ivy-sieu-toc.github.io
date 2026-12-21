/* IVY Siêu tốc – dùng chung cho "Giao bài mới" (trang giáo viên) và trang làm bài bai/ (học viên)
   GB.NOP        5 cách nộp bài: ảnh, video, ghi âm, viết, làm trên web
   GB.icon(k)    biểu tượng nét mảnh (SVG)
   GB.linkify()  chữ thường → HTML, link bấm được
   GB.files()    HTML xem ảnh / video / ghi âm đã lưu trên Google Drive
   GB.photo()    thu nhỏ ảnh trước khi gửi (≤1600px, JPEG)
   GB.upload()   gửi 1 file lên Drive qua máy chủ → {id, ten, loai} */
(function () {
  const E = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const P = (d) => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICONS = {
    anh: P('<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 9"/>'),
    video: P('<rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/>'),
    ghiam: P('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'),
    viet: P('<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="m14.5 7.5 3 3"/>'),
    web: P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>'),
    img: P('<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 9"/>'),
    lib: P('<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10v16H5.5A1.5 1.5 0 0 1 4 18.5zM10 4h4v16h-4zM14 5l4-1 3 15-4 1z"/>'),
    clock: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    send: P('<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>')
  };
  const GB = {
    E,
    NOP: [
      { k: "anh", t: "Ảnh bài làm", d: "Chụp hoặc chọn nhiều ảnh" },
      { k: "video", t: "Video", d: "Quay hoặc chọn video" },
      { k: "ghiam", t: "Ghi âm", d: "Ghi âm trực tiếp trên web" },
      { k: "viet", t: "Viết câu trả lời", d: "Gõ bài làm vào ô" },
      { k: "web", t: "Làm trên web", d: "Làm xong bấm Nộp" }
    ],
    icon: (k) => ICONS[k] || "",
    /* chữ → HTML có link bấm được, giữ xuống dòng */
    linkify(t) {
      return E(t).replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`).replace(/\n/g, "<br>");
    },
    thumb: (id, w) => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w || 1200}`,
    view: (id) => `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`,
    preview: (id) => `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`,
    /* ảnh / video / ghi âm đã lưu trên Drive */
    files(fs) {
      fs = fs || [];
      const im = fs.filter((f) => f.loai === "anh"), ot = fs.filter((f) => f.loai !== "anh");
      return (im.length ? `<div class="gb-grid">${im.map((f) => `<a href="${GB.view(f.id)}" target="_blank" rel="noopener" title="Mở ảnh lớn"><img src="${GB.thumb(f.id, 800)}" alt="${E(f.ten || "Ảnh")}" loading="lazy"></a>`).join("")}</div>` : "") +
        ot.map((f) => f.loai === "video" ? `<div class="gb-vid"><iframe src="${GB.preview(f.id)}" allow="autoplay" allowfullscreen loading="lazy"></iframe></div>`
          : f.loai === "ghiam" ? `<div class="gb-aud"><iframe src="${GB.preview(f.id)}" loading="lazy"></iframe><a href="${GB.view(f.id)}" target="_blank" rel="noopener">Mở ghi âm ↗</a></div>`
          : `<p><a href="${GB.view(f.id)}" target="_blank" rel="noopener">📎 ${E(f.ten || "File")}</a></p>`).join("");
    },
    read: (blob) => new Promise((ok, no) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(",")[1]); fr.onerror = no; fr.readAsDataURL(blob); }),
    async photo(file, max) {
      max = max || 1600;
      try {
        const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
        const k = Math.min(1, max / Math.max(bmp.width, bmp.height)), c = document.createElement("canvas");
        c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
        const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(bmp, 0, 0, c.width, c.height);
        const b = await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.82));
        return { blob: b, mime: "image/jpeg", ten: (file.name || "anh").replace(/\.\w+$/, "") + ".jpg" };
      } catch (e) { return { blob: file, mime: file.type || "image/jpeg", ten: file.name || "anh.jpg" }; }
    },
    /* o: {blob | data, mime, ten} → {id, ten, loai} */
    async upload(token, o) {
      const data = o.data || await GB.read(o.blob);
      const j = await ST.call("upFile", { token, data, mime: o.mime, ten: o.ten || "" });
      return j.f;
    },
    dt(s) { s = String(s || ""); const d = s.slice(0, 10).split("-"); return d.length < 3 ? s : d[2] + "/" + d[1] + (s.length > 10 ? " " + s.slice(11, 16) : ""); },
    localDate(off) { const d = new Date(Date.now() + (off || 0) * 864e5); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); },
    css: `.gb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;margin:8px 0}
.gb-grid a{display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:#f1efed}.gb-grid img{width:100%;height:100%;object-fit:cover;display:block}
.gb-vid{position:relative;aspect-ratio:16/9;max-width:560px;border-radius:12px;overflow:hidden;background:#111;margin:8px 0}.gb-vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.gb-aud{margin:8px 0;max-width:460px}.gb-aud iframe{width:100%;height:64px;border:0;border-radius:10px;background:#f1efed;display:block}.gb-aud a{font-size:12.5px}`
  };
  const st = document.createElement("style"); st.textContent = GB.css; document.head.appendChild(st);
  window.GB = GB;
})();
