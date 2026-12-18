/* IVY Siêu tốc – máy chủ tài khoản (Google Sheet + Apps Script)
 * Dán toàn bộ file này vào Tiện ích mở rộng → Apps Script của Google Sheet, chạy hàm setup một lần,
 * rồi Triển khai → Ứng dụng web (Thực thi: Tôi · Truy cập: Bất kỳ ai). Xem server/HUONG-DAN.md. */

const SHEETS = {
  GiaoVien: ['id', 'ho_ten', 'ten_dn', 'mat_khau', 'ngay_tao'],
  Lop: ['id', 'ten', 'ma_lop', 'gv', 'ngay_tao'],
  HocVien: ['id', 'lop', 'ho_ten', 'ten_dn', 'mat_khau', 'ngay_tao'],
  BaiGiao: ['id', 'lop', 'bai', 'han', 'ghi_chu', 'ngay_giao'],
  KetQua: ['hv', 'lop', 'ho_ten', 'bai', 'dung', 'tong', 'phan_tram', 'chi_tiet', 'so_lan', 'lan_dau', 'lan_cuoi']
};

/* ---------- cài đặt ---------- */
function setup() {
  const ss = SpreadsheetApp.getActive();
  let hd = ss.getSheetByName('HuongDan');
  if (!hd) hd = ss.insertSheet('HuongDan', 0);
  if (!hd.getRange('B2').getValue()) {
    hd.getRange('A1:B1').setValues([['IVY Siêu tốc – máy chủ tài khoản', '']]).setFontWeight('bold');
    hd.getRange('A2:B2').setValues([['Mật khẩu QUẢN TRỊ (tên đăng nhập: quantri)', 'QT-' + rand_(6, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789')]]);
    hd.getRange('A3').setValue('Đổi mật khẩu: sửa ô B2 rồi Enter. Quản trị tạo tài khoản giáo viên trên web (trang Giáo viên → Giáo viên).');
    hd.setColumnWidth(1, 220); hd.setColumnWidth(2, 260);
  }
  Object.keys(SHEETS).forEach((n) => {
    let sh = ss.getSheetByName(n);
    if (!sh) sh = ss.insertSheet(n);
    if (sh.getLastRow() === 0) sh.appendRow(SHEETS[n]);
    sh.setFrozenRows(1); sh.getRange(1, 1, 1, SHEETS[n].length).setFontWeight('bold');
  });
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SECRET')) p.setProperty('SECRET', Utilities.getUuid() + Utilities.getUuid());
  const s1 = ss.getSheetByName('Sheet1') || ss.getSheetByName('Trang tính1');
  if (s1 && s1.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s1);
  return 'OK – mật khẩu quản trị ở ô B2 trang HuongDan';
}

/* ---------- web app ---------- */
function doGet() { return json_({ ok: true, app: 'IVY Siêu tốc' }); }
function doPost(e) {
  let req = {};
  try { req = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (x) { return json_({ ok: false, error: 'Dữ liệu gửi lên không hợp lệ.' }); }
  const fn = API[req.action];
  if (!fn) return json_({ ok: false, error: 'Không có thao tác ' + req.action });
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const out = fn(req) || {};
    out.ok = true;
    return json_(out);
  } catch (x) {
    return json_({ ok: false, error: String(x && x.message || x) });
  } finally { try { lock.releaseLock(); } catch (x) {} }
}

const API = {
  ping() { return { pong: true }; },

  /* ----- giáo viên ----- */
  gvLogin(r) {
    const u = String(r.ten_dn || '').trim().toLowerCase(), p = String(r.pass || '').trim();
    if (u === 'quantri') {
      const pass = String(SpreadsheetApp.getActive().getSheetByName('HuongDan').getRange('B2').getValue()).trim();
      if (!pass || p !== pass) throw new Error('Sai mật khẩu quản trị.');
      return { token: sign_({ r: 'gv', id: 'admin', admin: 1, exp: Date.now() + 30 * 864e5 }), ho_ten: 'Quản trị', admin: true };
    }
    const g = rows_('GiaoVien').find((x) => String(x.ten_dn).toLowerCase() === u);
    if (!g || String(g.mat_khau) !== p) throw new Error('Sai tên đăng nhập hoặc mật khẩu.');
    return { token: sign_({ r: 'gv', id: g.id, exp: Date.now() + 30 * 864e5 }), ho_ten: g.ho_ten, admin: false };
  },
  gvData(r) {
    const t = gv_(r);
    const cls = rows_('Lop').filter((c) => t.admin || c.gv === t.id), ids = cls.map((c) => c.id);
    const mine = (x) => ids.indexOf(x.lop) >= 0;
    const out = { me: { id: t.id, admin: !!t.admin }, classes: cls, students: rows_('HocVien').filter(mine), asg: rows_('BaiGiao').filter(mine), results: rows_('KetQua').filter(mine).map(slim_) };
    const gvs = rows_('GiaoVien');
    if (t.admin) out.teachers = gvs; else out.me.ho_ten = (gvs.find((g) => g.id === t.id) || {}).ho_ten || '';
    out.gvNames = {}; gvs.forEach((g) => (out.gvNames[g.id] = g.ho_ten));
    return out;
  },
  /* ----- quản trị: tài khoản giáo viên ----- */
  addTeacher(r) {
    admin_(r);
    const n = String(r.ho_ten || '').replace(/\s+/g, ' ').trim(); if (!n) throw new Error('Chưa nhập tên giáo viên.');
    const taken = rows_('GiaoVien').map((g) => g.ten_dn).concat(['quantri']);
    const base = 'gv.' + slug_(n); let u = base, k = 1; while (taken.indexOf(u) >= 0) u = base + (++k);
    const row = { id: id_(), ho_ten: n, ten_dn: u, mat_khau: rand_(6, 'abcdefghjkmnpqrstuvwxyz23456789'), ngay_tao: now_() };
    add_('GiaoVien', row); return { gv: row };
  },
  resetTeacher(r) { admin_(r); const p = rand_(6, 'abcdefghjkmnpqrstuvwxyz23456789'); upd_('GiaoVien', r.id, { mat_khau: p }); return { mat_khau: p }; },
  delTeacher(r) {
    admin_(r);
    if (rows_('Lop').some((c) => c.gv === r.id)) throw new Error('Giáo viên còn lớp. Chuyển lớp cho cô khác hoặc xoá lớp trước.');
    del_('GiaoVien', (x) => x.id === r.id); return {};
  },
  moveClass(r) { admin_(r); upd_('Lop', r.id, { gv: r.gv || '' }); return {}; },
  changePass(r) {
    const t = gv_(r); if (t.admin) throw new Error('Mật khẩu quản trị đổi ở ô B2 trang HuongDan của Google Sheet.');
    const p = String(r.moi || '').trim(); if (p.length < 6) throw new Error('Mật khẩu mới cần ít nhất 6 ký tự.');
    const g = rows_('GiaoVien').find((x) => x.id === t.id); if (!g || String(g.mat_khau) !== String(r.cu || '').trim()) throw new Error('Mật khẩu cũ chưa đúng.');
    upd_('GiaoVien', t.id, { mat_khau: p }); return {};
  },
  addClass(r) {
    const t = gv_(r);
    const ten = String(r.ten || '').trim(); if (!ten) throw new Error('Chưa nhập tên lớp.');
    const codes = rows_('Lop').map((c) => c.ma_lop);
    let ma; do { ma = rand_(4, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'); } while (codes.indexOf(ma) >= 0);
    const row = { id: id_(), ten: ten, ma_lop: ma, gv: t.admin ? (r.gv || '') : t.id, ngay_tao: now_() };
    add_('Lop', row); return { cls: row };
  },
  renameClass(r) { own_(r, r.id); upd_('Lop', r.id, { ten: String(r.ten || '').trim() }); return {}; },
  delClass(r) {
    own_(r, r.id);
    del_('Lop', (x) => x.id === r.id); del_('HocVien', (x) => x.lop === r.id); del_('BaiGiao', (x) => x.lop === r.id);
    return {};
  },
  addStudents(r) {
    own_(r, r.lop);
    const cls = rows_('Lop').find((c) => c.id === r.lop); if (!cls) throw new Error('Không thấy lớp.');
    const names = (r.names || []).map((n) => String(n).replace(/\s+/g, ' ').trim()).filter(Boolean);
    if (!names.length) throw new Error('Chưa có tên học viên.');
    const taken = rows_('HocVien').filter((h) => h.lop === r.lop).map((h) => h.ten_dn);
    const out = names.map((n) => {
      const base = slug_(n); let u = base, k = 1;
      while (taken.indexOf(u) >= 0) u = base + (++k);
      taken.push(u);
      const row = { id: id_(), lop: r.lop, ho_ten: n, ten_dn: u, mat_khau: rand_(4, '0123456789'), ngay_tao: now_() };
      add_('HocVien', row); return row;
    });
    return { added: out };
  },
  resetPass(r) { ownHv_(r, r.id); const p = rand_(4, '0123456789'); upd_('HocVien', r.id, { mat_khau: p }); return { mat_khau: p }; },
  delStudent(r) { ownHv_(r, r.id); del_('HocVien', (x) => x.id === r.id); return {}; },
  assign(r) {
    own_(r, r.lop);
    if (!r.lop || !r.bai) throw new Error('Chọn lớp và bài.');
    const old = rows_('BaiGiao').find((a) => a.lop === r.lop && a.bai === r.bai);
    if (old) { upd_('BaiGiao', old.id, { han: r.han || '', ghi_chu: r.ghi_chu || '' }); return { id: old.id, updated: true }; }
    const row = { id: id_(), lop: r.lop, bai: r.bai, han: r.han || '', ghi_chu: r.ghi_chu || '', ngay_giao: now_() };
    add_('BaiGiao', row); return { id: row.id };
  },
  unassign(r) { const a = rows_('BaiGiao').find((x) => x.id === r.id); if (a) own_(r, a.lop); del_('BaiGiao', (x) => x.id === r.id); return {}; },
  detail(r) {
    ownHv_(r, r.hv);
    const k = rows_('KetQua').find((x) => x.hv === r.hv && x.bai === r.bai);
    return { kq: k || null };
  },
  clearResult(r) { ownHv_(r, r.hv); del_('KetQua', (x) => x.hv === r.hv && x.bai === r.bai); return {}; },

  /* ----- học viên ----- */
  hvLogin(r) {
    const ma = String(r.ma_lop || '').trim().toUpperCase(), u = String(r.ten_dn || '').trim().toLowerCase(), p = String(r.mat_khau || '').trim();
    const cls = rows_('Lop').find((c) => String(c.ma_lop).toUpperCase() === ma);
    if (!cls) throw new Error('Sai mã lớp.');
    const hv = rows_('HocVien').find((h) => h.lop === cls.id && String(h.ten_dn).toLowerCase() === u);
    if (!hv || String(hv.mat_khau) !== p) throw new Error('Sai tên đăng nhập hoặc mật khẩu.');
    return { token: sign_({ r: 'hv', id: hv.id, lop: cls.id, exp: Date.now() + 120 * 864e5 }), id: hv.id, ho_ten: hv.ho_ten, lop: cls.ten };
  },
  hvData(r) {
    const t = hv_(r);
    const kq = rows_('KetQua').filter((x) => x.hv === t.hv.id);
    const asg = rows_('BaiGiao').filter((a) => a.lop === t.hv.lop).map((a) => {
      const k = kq.find((x) => x.bai === a.bai);
      return { bai: a.bai, han: a.han, ghi_chu: a.ghi_chu, ngay_giao: a.ngay_giao, kq: k ? { dung: k.dung, tong: k.tong, phan_tram: k.phan_tram, lan_cuoi: k.lan_cuoi } : null };
    });
    return { ho_ten: t.hv.ho_ten, lop: t.cls ? t.cls.ten : '', asg: asg };
  },
  report(r) {
    const t = hv_(r);
    const bai = String(r.bai || ''); if (!bai) throw new Error('Thiếu mã bài.');
    const dung = +r.dung || 0, tong = +r.tong || 0, pct = tong ? Math.round((dung / tong) * 100) : 0;
    const ct = String(r.chi_tiet || '').slice(0, 45000);
    const old = rows_('KetQua').find((x) => x.hv === t.hv.id && x.bai === bai);
    if (old) {
      updWhere_('KetQua', (x) => x.hv === t.hv.id && x.bai === bai, { dung: dung, tong: tong, phan_tram: pct, chi_tiet: ct, so_lan: (+old.so_lan || 1) + 1, lan_cuoi: now_() });
    } else {
      add_('KetQua', { hv: t.hv.id, lop: t.hv.lop, ho_ten: t.hv.ho_ten, bai: bai, dung: dung, tong: tong, phan_tram: pct, chi_tiet: ct, so_lan: 1, lan_dau: now_(), lan_cuoi: now_() });
    }
    return { phan_tram: pct };
  }
};

/* ---------- quyền ---------- */
function gv_(r) { const t = verify_(r.token); if (!t || t.r !== 'gv') throw new Error('Phiên giáo viên đã hết hạn, đăng nhập lại nhé.'); return t; }
function admin_(r) { const t = gv_(r); if (!t.admin) throw new Error('Chỉ tài khoản quản trị làm được việc này.'); return t; }
function own_(r, lop) {
  const t = gv_(r); if (t.admin) return t;
  const c = rows_('Lop').find((x) => x.id === lop); if (!c || c.gv !== t.id) throw new Error('Lớp này không thuộc tài khoản của cô.'); return t;
}
function ownHv_(r, hv) { const h = rows_('HocVien').find((x) => x.id === hv); if (!h) throw new Error('Không thấy học viên.'); return own_(r, h.lop); }
function hv_(r) {
  const t = verify_(r.token); if (!t || t.r !== 'hv') throw new Error('Em đăng nhập lại nhé.');
  const hv = rows_('HocVien').find((h) => h.id === t.id); if (!hv) throw new Error('Tài khoản không còn, em hỏi cô nhé.');
  return { hv: hv, cls: rows_('Lop').find((c) => c.id === hv.lop) };
}
function sign_(o) {
  const p = Utilities.base64EncodeWebSafe(JSON.stringify(o));
  return p + '.' + mac_(p);
}
function verify_(tok) {
  if (!tok) return null; const i = String(tok).lastIndexOf('.'); if (i < 0) return null;
  const p = tok.slice(0, i); if (mac_(p) !== tok.slice(i + 1)) return null;
  let o; try { o = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(p)).getDataAsString()); } catch (x) { return null; }
  return o && o.exp > Date.now() ? o : null;
}
function mac_(s) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(s, PropertiesService.getScriptProperties().getProperty('SECRET'))); }

/* ---------- bảng tính ---------- */
function sh_(n) { const s = SpreadsheetApp.getActive().getSheetByName(n); if (!s) throw new Error('Chưa chạy setup (thiếu trang ' + n + ').'); return s; }
function rows_(n) {
  const v = sh_(n).getDataRange().getDisplayValues(); const h = v.shift() || [];
  return v.filter((r) => r.some(String)).map((r) => { const o = {}; h.forEach((k, i) => (o[k] = r[i])); return o; });
}
function add_(n, o) { const s = sh_(n); s.getRange(s.getLastRow() + 1, 1, 1, SHEETS[n].length).setNumberFormat('@').setValues([SHEETS[n].map((k) => (o[k] == null ? '' : String(o[k])))]); }
function upd_(n, id, patch) { updWhere_(n, (x) => x.id === id, patch); }
function updWhere_(n, pred, patch) {
  const s = sh_(n), v = s.getDataRange().getDisplayValues(), h = v[0];
  for (let i = 1; i < v.length; i++) {
    const o = {}; h.forEach((k, j) => (o[k] = v[i][j]));
    if (pred(o)) Object.keys(patch).forEach((k) => { const j = h.indexOf(k); if (j >= 0) s.getRange(i + 1, j + 1).setNumberFormat('@').setValue(String(patch[k])); });
  }
}
function del_(n, pred) {
  const s = sh_(n), v = s.getDataRange().getDisplayValues(), h = v[0];
  for (let i = v.length - 1; i >= 1; i--) { const o = {}; h.forEach((k, j) => (o[k] = v[i][j])); if (pred(o)) s.deleteRow(i + 1); }
}
function slim_(k) { return { hv: k.hv, lop: k.lop, bai: k.bai, dung: k.dung, tong: k.tong, phan_tram: k.phan_tram, so_lan: k.so_lan, lan_cuoi: k.lan_cuoi }; }

/* ---------- tiện ích ---------- */
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function rand_(n, abc) { let s = ''; for (let i = 0; i < n; i++) s += abc.charAt(Math.floor(Math.random() * abc.length)); return s; }
function id_() { return Utilities.getUuid().slice(0, 8); }
function now_() { return Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HH:mm'); }
function slug_(name) {
  const parts = String(name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().split(/\s+/);
  const last = parts[parts.length - 1] || 'hv';
  const ini = parts.slice(0, -1).map((p) => p[0]).join('');
  return (last + ini).slice(0, 12) || 'hv';
}
