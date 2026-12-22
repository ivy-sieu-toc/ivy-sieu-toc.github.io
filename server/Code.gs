/* IVY Siêu tốc – máy chủ tài khoản (Google Sheet + Apps Script)
 * Dán toàn bộ file này vào Tiện ích mở rộng → Apps Script của Google Sheet, chạy hàm setup một lần,
 * rồi Triển khai → Ứng dụng web (Thực thi: Tôi · Truy cập: Bất kỳ ai). Xem server/HUONG-DAN.md. */

const SHEETS = {
  GiaoVien: ['id', 'ho_ten', 'ten_dn', 'mat_khau', 'ngay_tao'],
  Lop: ['id', 'ten', 'ma_lop', 'gv', 'ngay_tao'],
  HocVien: ['id', 'lop', 'ho_ten', 'ten_dn', 'mat_khau', 'ngay_tao', 'vao_dau', 'vao_cuoi'],
  BaiGiao: ['id', 'lop', 'bai', 'han', 'ghi_chu', 'ngay_giao', 'ten', 'link', 'huong_dan', 'nop', 'anh_hd'],
  BaiNop: ['id', 'bai', 'hv', 'lop', 'ho_ten', 'viet', 'files', 'web', 'ngay', 'so_lan', 'diem', 'nhan_xet', 'ngay_cham'],
  KetQua: ['hv', 'lop', 'ho_ten', 'bai', 'dung', 'tong', 'phan_tram', 'chi_tiet', 'so_lan', 'lan_dau', 'lan_cuoi'],
  GhiAm: ['id', 'hv', 'lop', 'ho_ten', 'bai', 'cau', 'cau_hoi', 'giay', 'file', 'transcript', 'nhan_xet', 'diem', 'ngay']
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
    if (sh.getLastRow() === 0) sh.appendRow(SHEETS[n]); else hdr_(n);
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
  if (UP_[req.action]) { /* tải ảnh/video/ghi âm bài giao lên Drive: chạy lâu, không giữ khoá Sheet */
    try { const o = UP_[req.action](req) || {}; o.ok = true; return json_(o); }
    catch (x) { return json_({ ok: false, error: String(x && x.message || x) }); }
  }
  if (REC_[req.action]) { /* ghi âm Nói: lưu Drive + chấm AI, chạy lâu nên tự giữ khoá khi ghi Sheet */
    try { const o = REC_[req.action](req) || {}; o.ok = true; return json_(o); }
    catch (x) { return json_({ ok: false, error: String(x && x.message || x) }); }
  }
  if (req.action === 'grade' || req.action === 'gradeW' || req.action === 'aiStatus') { /* chấm AI: chạy lâu, không giữ khoá Sheet */
    try { const o = (req.action === 'grade' ? grade_ : req.action === 'gradeW' ? gradeW_ : aiStatus_)(req) || {}; o.ok = true; return json_(o); }
    catch (x) { return json_({ ok: false, error: String(x && x.message || x) }); }
  }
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
    const cls = rows_('Lop').filter((c) => t.admin || gvs_(c).indexOf(t.id) >= 0), ids = cls.map((c) => c.id);
    const mine = (x) => ids.indexOf(x.lop) >= 0;
    const out = { me: { id: t.id, admin: !!t.admin }, classes: cls, students: withSeen_(rows_('HocVien').filter(mine)), vao_tu: seenFrom_(), asg: rows_('BaiGiao').filter(mine), results: rows_('KetQua').filter(mine).map(slim_) };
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
    if (rows_('Lop').some((c) => gvs_(c).indexOf(r.id) >= 0)) throw new Error('Giáo viên còn lớp. Bỏ giáo viên này khỏi các lớp (bảng Lớp của từng giáo viên) trước nhé.');
    del_('GiaoVien', (x) => x.id === r.id); return {};
  },
  /* một lớp có thể có nhiều giáo viên: cột gv của trang Lop lưu các id cách nhau bằng dấu phẩy */
  setClassTeachers(r) {
    admin_(r);
    if (!rows_('Lop').some((c) => c.id === r.id)) throw new Error('Không thấy lớp.');
    const all = rows_('GiaoVien').map((g) => g.id), ids = [];
    (r.gvs || []).map(String).forEach((x) => { if (ids.indexOf(x) < 0) ids.push(x); });
    if (ids.some((x) => all.indexOf(x) < 0)) throw new Error('Không thấy giáo viên. Tải lại trang rồi thử lại nhé.');
    upd_('Lop', r.id, { gv: ids.join(',') }); return { gv: ids.join(',') };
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
    const t = own_(r, r.id), c = rows_('Lop').find((x) => x.id === r.id);
    if (!t.admin && c && gvs_(c).length > 1) throw new Error('Lớp đang có nhiều giáo viên nên chỉ quản trị xoá được.');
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
    seen_(hv, true);
    return { token: sign_({ r: 'hv', id: hv.id, lop: cls.id, exp: Date.now() + 120 * 864e5 }), id: hv.id, ho_ten: hv.ho_ten, lop: cls.ten };
  },
  hvData(r) {
    const t = hv_(r), now = now_();
    seen_(t.hv);
    const kq = rows_('KetQua').filter((x) => x.hv === t.hv.id);
    const np = rowsIf_('BaiNop').filter((x) => x.hv === t.hv.id);
    const asg = rows_('BaiGiao').filter((a) => a.lop === t.hv.lop && !(a.ngay_giao > now)).map((a) => {
      const k = kq.find((x) => x.bai === a.bai), n = np.find((x) => x.bai === a.bai);
      return { id: a.id, bai: a.bai, han: a.han, ghi_chu: a.ghi_chu, ngay_giao: a.ngay_giao, ten: a.ten || '', nop: a.nop || '',
        kq: k ? { dung: k.dung, tong: k.tong, phan_tram: k.phan_tram, lan_cuoi: k.lan_cuoi } : null,
        np: n ? { ngay: n.ngay, diem: n.diem, nhan_xet: n.nhan_xet ? 1 : 0 } : null };
    });
    return { ho_ten: t.hv.ho_ten, lop: t.cls ? t.cls.ten : '', asg: asg };
  },
  /* ----- bài giao kiểu mới (form "Giao bài mới"): tên, link, hướng dẫn, cách nộp, ảnh hướng dẫn, giờ giao ----- */
  saveTask(r) {
    own_(r, r.lop);
    const ten = String(r.ten || '').replace(/\s+/g, ' ').trim().slice(0, 200); if (!ten) throw new Error('Chưa nhập tên bài.');
    const nop = String(r.nop || '').split(',').filter((x) => NOP_.indexOf(x) >= 0).join(','); if (!nop) throw new Error('Chọn ít nhất một cách nộp bài.');
    const ngay = /^\d{4}-\d{2}-\d{2}$/.test(r.ngay || '') ? r.ngay : now_().slice(0, 10), gio = /^\d{2}:\d{2}$/.test(r.gio || '') ? r.gio : '';
    const ngay_giao = !gio && ngay <= now_().slice(0, 10) ? now_() : ngay + ' ' + (gio || '00:00');
    const f = { ten: ten, link: String(r.link || '').trim().slice(0, 500), huong_dan: String(r.huong_dan || '').slice(0, 5000), nop: nop,
      anh_hd: (r.anh_hd || []).slice(0, 10).map(String).join(','), han: String(r.han || ''), ngay_giao: ngay_giao, ghi_chu: '' };
    const kho = String(r.bai || '').trim();
    if (r.id) {
      const a = rows_('BaiGiao').find((x) => x.id === r.id); if (!a || a.lop !== r.lop) throw new Error('Không thấy bài giao.');
      upd_('BaiGiao', a.id, f); return { id: a.id };
    }
    const old = kho && rows_('BaiGiao').find((a) => a.lop === r.lop && a.bai === kho);
    if (old) { upd_('BaiGiao', old.id, f); return { id: old.id, updated: true }; }
    const id = id_();
    add_('BaiGiao', Object.assign({ id: id, lop: r.lop, bai: kho || 'rieng/' + id }, f)); return { id: id };
  },
  /* học viên (hoặc giáo viên xem thử) mở 1 bài giao */
  task(r) {
    const tk = verify_(r.token); let hv = null, a;
    if (tk && tk.r === 'gv') { a = rows_('BaiGiao').find((x) => x.id === r.id); if (!a) throw new Error('Không thấy bài.'); own_(r, a.lop); }
    else { hv = hv_(r).hv; a = rows_('BaiGiao').find((x) => x.id === r.id && x.lop === hv.lop && !(x.ngay_giao > now_())); if (!a) throw new Error('Bài này chưa được giao cho em.'); }
    const n = hv && rowsIf_('BaiNop').find((x) => x.hv === hv.id && x.bai === a.bai), k = hv && rows_('KetQua').find((x) => x.hv === hv.id && x.bai === a.bai);
    return { a: a, np: n ? pubNop_(n) : null, kq: k && k.phan_tram !== '' ? { dung: k.dung, tong: k.tong, phan_tram: k.phan_tram } : null };
  },
  submitTask(r) {
    const hv = hv_(r).hv;
    const a = rows_('BaiGiao').find((x) => x.id === r.id && x.lop === hv.lop); if (!a) throw new Error('Không thấy bài.');
    ensureSheet_('BaiNop');
    const old = rows_('BaiNop').find((x) => x.hv === hv.id && x.bai === a.bai);
    if (old && old.diem !== '') throw new Error('Cô đã chấm bài này nên không nộp lại được.');
    const before = old ? JSON.parse(old.files || '[]') : [], cache = CacheService.getScriptCache();
    const files = (r.files || []).slice(0, 30).filter((f) => f && f.id && (before.some((b) => b.id === f.id) || cache.get('up-' + f.id) === hv.id))
      .map((f) => ({ id: String(f.id), ten: String(f.ten || '').slice(0, 120), loai: String(f.loai || '').slice(0, 20) }));
    const viet = String(r.viet || '').slice(0, 20000), web = r.web ? '1' : '';
    if (!files.length && !viet.trim() && !web) throw new Error('Em chưa có bài làm để nộp.');
    before.filter((b) => !files.some((f) => f.id === b.id)).forEach((b) => { try { DriveApp.getFileById(b.id).setTrashed(true); } catch (x) {} });
    const row = { bai: a.bai, hv: hv.id, lop: hv.lop, ho_ten: hv.ho_ten, viet: viet, files: JSON.stringify(files), web: web, ngay: now_() };
    if (old) { row.so_lan = (+old.so_lan || 1) + 1; updWhere_('BaiNop', (x) => x.id === old.id, row); row.id = old.id; }
    else { row.id = id_(); row.so_lan = 1; add_('BaiNop', row); }
    if (!rows_('KetQua').some((x) => x.hv === hv.id && x.bai === a.bai))
      add_('KetQua', { hv: hv.id, lop: hv.lop, ho_ten: hv.ho_ten, bai: a.bai, dung: '', tong: '', phan_tram: '', chi_tiet: 'Đã nộp bài, chờ cô chấm.', so_lan: 1, lan_dau: now_(), lan_cuoi: now_() });
    else if (/^rieng\//.test(a.bai)) updWhere_('KetQua', (x) => x.hv === hv.id && x.bai === a.bai, { so_lan: row.so_lan, lan_cuoi: now_() });
    return { np: pubNop_(row) };
  },
  /* giáo viên: bài nộp của cả lớp cho 1 bài */
  gvSubs(r) {
    own_(r, r.lop);
    return { subs: rowsIf_('BaiNop').filter((x) => x.lop === r.lop && x.bai === r.bai).map(pubNop_) };
  },
  gradeTask(r) {
    ownHv_(r, r.hv); ensureSheet_('BaiNop');
    const n = rows_('BaiNop').find((x) => x.hv === r.hv && x.bai === r.bai); if (!n) throw new Error('Em này chưa nộp bài.');
    let d = String(r.diem == null ? '' : r.diem).replace(',', '.').trim();
    if (d !== '') { d = Math.round(Math.max(0, Math.min(10, +d || 0)) * 10) / 10; }
    updWhere_('BaiNop', (x) => x.id === n.id, { diem: d, nhan_xet: String(r.nhan_xet || '').slice(0, 5000), ngay_cham: d === '' && !r.nhan_xet ? '' : now_() });
    if (/^rieng\//.test(r.bai)) updWhere_('KetQua', (x) => x.hv === r.hv && x.bai === r.bai,
      d === '' ? { dung: '', tong: '', phan_tram: '', chi_tiet: 'Đã nộp bài, chờ cô chấm.' } : { dung: d, tong: 10, phan_tram: Math.round(d * 10), chi_tiet: 'Cô chấm ' + d + '/10' + (r.nhan_xet ? '\n' + r.nhan_xet : '') });
    return {};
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

const NOP_ = ['anh', 'video', 'ghiam', 'viet', 'web'];
function pubNop_(n) { let f = []; try { f = JSON.parse(n.files || '[]'); } catch (x) {} const v = (k) => (n[k] == null ? '' : String(n[k])); return { hv: v('hv'), ho_ten: v('ho_ten'), viet: v('viet'), files: f, web: v('web'), ngay: v('ngay'), so_lan: v('so_lan'), diem: v('diem'), nhan_xet: v('nhan_xet'), ngay_cham: v('ngay_cham') }; }
function rowsIf_(n) { return SpreadsheetApp.getActive().getSheetByName(n) ? rows_(n) : []; }

/* ---------- tải file bài giao / bài nộp lên Google Drive ----------
 * Thư mục "IVY Siêu tốc – Bài giao" (ảnh hướng dẫn của cô) và "IVY Siêu tốc – Bài nộp / <tên lớp>" (bài học viên nộp).
 * File được chia sẻ "Ai có đường liên kết đều xem được" để hiện ảnh/video trên web. */
const UP_ = {
  upFile(r) {
    const tk = verify_(r.token); let who, folder;
    const data = String(r.data || ''); if (!data) throw new Error('File trống.');
    if (data.length > 36e6) throw new Error('File quá lớn (tối đa khoảng 25 MB).');
    const mime = String(r.mime || 'application/octet-stream').slice(0, 80), loai = /^image\//.test(mime) ? 'anh' : /^video\//.test(mime) ? 'video' : /^audio\//.test(mime) ? 'ghiam' : 'file';
    if (tk && tk.r === 'gv') { who = 'gv'; folder = upFolder_('IVY Siêu tốc – Bài giao', 'UP_GV_FOLDER', ''); }
    else { const t = hv_(r); who = t.hv.id; folder = upFolder_('IVY Siêu tốc – Bài nộp', 'UP_HV_FOLDER', (t.cls && t.cls.ten) || t.hv.lop); }
    const name = (who === 'gv' ? '' : (rows_('HocVien').find((h) => h.id === who) || {}).ho_ten + ' · ') + String(r.ten || loai).slice(0, 100);
    const file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(data), mime, name));
    try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (x) {}
    CacheService.getScriptCache().put('up-' + file.getId(), who, 21600);
    return { f: { id: file.getId(), ten: String(r.ten || '').slice(0, 120), loai: loai } };
  }
};
function upFolder_(rootName, prop, sub) {
  const P = PropertiesService.getScriptProperties();
  let root; try { root = DriveApp.getFolderById(P.getProperty(prop)); } catch (x) { root = null; }
  if (!root || root.isTrashed()) { root = DriveApp.createFolder(rootName); P.setProperty(prop, root.getId()); }
  if (!sub) return root;
  const it = root.getFoldersByName(sub); return it.hasNext() ? it.next() : root.createFolder(sub);
}

/* ---------- quyền ---------- */
function gv_(r) { const t = verify_(r.token); if (!t || t.r !== 'gv') throw new Error('Phiên giáo viên đã hết hạn, đăng nhập lại nhé.'); return t; }
function admin_(r) { const t = gv_(r); if (!t.admin) throw new Error('Chỉ tài khoản quản trị làm được việc này.'); return t; }
function gvs_(c) { return String(c.gv || '').split(',').map((x) => x.trim()).filter(Boolean); }
function own_(r, lop) {
  const t = gv_(r); if (t.admin) return t;
  const c = rows_('Lop').find((x) => x.id === lop); if (!c || gvs_(c).indexOf(t.id) < 0) throw new Error('Lớp này không thuộc tài khoản của cô.'); return t;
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

/* ---------- học viên đã vào web chưa: cột vao_dau, vao_cuoi của trang HocVien ---------- */
function seen_(hv, login) { /* mở web khi đã đăng nhập sẵn thì chỉ ghi 1 lần mỗi ngày */
  try {
    const now = now_();
    if (!login && String(hv.vao_cuoi || '').slice(0, 10) === now.slice(0, 10)) return;
    seenFrom_();
    upd_('HocVien', hv.id, hv.vao_dau ? { vao_cuoi: now } : { vao_dau: now, vao_cuoi: now });
  } catch (x) {} /* không ghi được thì em vẫn vào học bình thường */
}
function seenFrom_() { /* thời điểm bắt đầu ghi nhận: các lần đăng nhập trước đó không có dữ liệu */
  const p = PropertiesService.getScriptProperties(); let v = p.getProperty('VAO_TU');
  if (!v) { v = now_(); p.setProperty('VAO_TU', v); }
  return v;
}
function withSeen_(hvs) { /* em có ghi âm từ trước khi ghi nhận đăng nhập cũng là đã vào */
  const ga = hvs.some((h) => !h.vao_dau) ? rowsIf_('GhiAm') : [];
  return hvs.map((h) => {
    const g = h.vao_dau ? [] : ga.filter((x) => x.hv === h.id).map((x) => x.ngay).sort();
    return Object.assign({}, h, { vao_dau: h.vao_dau || g[0] || '', vao_cuoi: h.vao_cuoi || g[g.length - 1] || '' });
  });
}

/* ---------- bảng tính ---------- */
function sh_(n) { const s = SpreadsheetApp.getActive().getSheetByName(n); if (!s) throw new Error('Chưa chạy setup (thiếu trang ' + n + ').'); return s; }
function rows_(n) {
  const v = sh_(n).getDataRange().getDisplayValues(); const h = v.shift() || [];
  return v.filter((r) => r.some(String)).map((r) => { const o = {}; h.forEach((k, i) => (o[k] = r[i])); return o; });
}
function hdr_(n) { /* thêm cột mới (bản Code.gs mới) vào trang cũ */
  const s = sh_(n), h = s.getRange(1, 1, 1, Math.max(1, s.getLastColumn())).getDisplayValues()[0].filter(String);
  const miss = SHEETS[n].filter((k) => h.indexOf(k) < 0);
  if (miss.length) { s.getRange(1, h.length + 1, 1, miss.length).setValues([miss]).setFontWeight('bold'); h.push.apply(h, miss); }
  return h;
}
function add_(n, o) { const s = sh_(n), h = hdr_(n); s.getRange(s.getLastRow() + 1, 1, 1, h.length).setNumberFormat('@').setValues([h.map((k) => (o[k] == null ? '' : String(o[k])))]); }
function upd_(n, id, patch) { updWhere_(n, (x) => x.id === id, patch); }
function updWhere_(n, pred, patch) {
  hdr_(n);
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
function slim_(k) { return { hv: k.hv, lop: k.lop, bai: k.bai, dung: k.dung, tong: k.tong, phan_tram: k.phan_tram, so_lan: k.so_lan, lan_dau: k.lan_dau, lan_cuoi: k.lan_cuoi }; }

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


/* ---------- chấm Speaking bằng AI (Gemini) ----------
 * Bật: Apps Script → ⚙️ Cài đặt dự án → Thuộc tính tập lệnh → thêm GEMINI_KEY = khoá lấy ở https://aistudio.google.com/apikey
 * (tuỳ chọn) GEMINI_MODEL, mặc định gemini-flash-latest; AI_LIMIT = số lần chấm mỗi tài khoản mỗi ngày, mặc định 30. */
function aiStatus_() { return { ai: !!PropertiesService.getScriptProperties().getProperty('GEMINI_KEY') }; }

const BANDS_ = 'IELTS Speaking band descriptors (public version), summarised:\n' +
  'FLUENCY AND COHERENCE (fc): 9 fluent, rare self-correction, fully coherent, topics fully developed. 8 fluent, occasional repetition/self-correction, develops topics coherently. 7 speaks at length without noticeable effort or loss of coherence; some language-related hesitation, repetition and/or self-correction; uses a range of connectives and discourse markers with some flexibility. 6 willing to speak at length, but may lose coherence at times due to occasional repetition, self-correction or hesitation; uses a range of connectives but not always appropriately. 5 usually maintains flow of speech but uses repetition, self-correction and/or slow speech to keep going; may over-use certain connectives; simple speech fluent but more complex communication causes fluency problems. 4 cannot respond without noticeable pauses, may speak slowly with frequent repetition and self-correction; links basic sentences with repetitious simple connectives; some breakdowns in coherence. 3 long pauses, limited ability to link sentences, gives only simple responses, frequently unable to convey basic message. 2 pauses lengthily before most words, little communication possible.\n' +
  'LEXICAL RESOURCE (lr): 9 full flexibility and precision, idiomatic language naturally and accurately. 8 wide resource used readily and flexibly, skilful use of less common and idiomatic vocabulary with occasional inaccuracies, paraphrases effectively. 7 uses vocabulary flexibly on a variety of topics, uses some less common and idiomatic vocabulary, shows awareness of style and collocation with some inappropriate choices, paraphrases effectively. 6 wide enough vocabulary to discuss topics at length and make meaning clear despite inappropriacies, generally paraphrases successfully. 5 manages to talk about familiar and unfamiliar topics but limited flexibility, attempts paraphrase with mixed success. 4 able to talk about familiar topics but only basic meaning on unfamiliar topics, frequent errors in word choice, rarely attempts paraphrase. 3 simple vocabulary for personal information, insufficient for less familiar topics. 2 only isolated words or memorised utterances.\n' +
  'GRAMMATICAL RANGE AND ACCURACY (gra): 9 full range of structures naturally and appropriately, consistently accurate apart from native-speaker-like slips. 8 wide range of structures flexibly, majority of sentences error-free, occasional inappropriacies or basic/non-systematic errors. 7 range of complex structures with some flexibility, frequently produces error-free sentences though some grammatical mistakes persist. 6 mix of simple and complex structures but limited flexibility, may make frequent mistakes with complex structures though these rarely cause comprehension problems. 5 basic sentence forms with reasonable accuracy, limited range of more complex structures which usually contain errors and may cause some comprehension problems. 4 basic sentence forms and some correct simple sentences but subordinate structures are rare, errors are frequent and may lead to misunderstanding. 3 attempts basic sentence forms with limited success or relies on memorised utterances, numerous errors except memorised expressions. 2 cannot produce basic sentence forms.\n' +
  'PRONUNCIATION (p): 9 full range of features with precision and subtlety, effortless to understand. 8 wide range of features, sustains flexible use with only occasional lapses, easy to understand throughout, L1 accent has minimal effect. 7 all positive features of 6 and some (not all) of the positive features of 8. 6 range of features with mixed control, some effective use of features but not sustained, can generally be understood throughout though mispronunciation of individual words or sounds reduces clarity at times. 5 all positive features of 4 and some (not all) of 6. 4 limited range of features, attempts to control features but lapses are frequent, mispronunciations are frequent and cause some difficulty for the listener. 3 some features of 2 and some of 4. 2 speech is often unintelligible.\n';

function grade_(r) {
  let who;
  const t = verify_(r.token);
  if (t && t.r === 'gv') who = 'gv-' + t.id; else who = 'hv-' + hv_(r).hv.id;
  const P = PropertiesService.getScriptProperties(), key = P.getProperty('GEMINI_KEY');
  if (!key) throw new Error('Cô chưa bật chấm AI (thiếu GEMINI_KEY).');
  const lim = +(P.getProperty('AI_LIMIT') || 30), cache = CacheService.getScriptCache(), ck = 'ai-' + who + '-' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd');
  const used = +(cache.get(ck) || 0); if (used >= lim) throw new Error('Hôm nay em đã chấm AI ' + used + ' lần (tối đa ' + lim + '). Mai thử lại nhé.');
  cache.put(ck, String(used + 1), 21600);

  const part = +r.part, items = (r.items || []).slice(0, 12);
  if (!items.length) throw new Error('Chưa có bài nói.');
  const head = 'You are a strict, experienced IELTS Speaking examiner. Grade this candidate exactly as in a real IELTS test: do NOT be generous, never round up, and judge only what you actually hear in the audio. ' +
    'The candidate is a Vietnamese teenager. ' + BANDS_ +
    'Rules: give each criterion a WHOLE band 0-9 for this Part only. A criterion can reach a band only if ALL its descriptors are met. ' +
    'Very short answers (much shorter than the time allowed), long silences, memorised-sounding speech or answers off the question lower FC and limit the evidence for LR/GRA (cap at 4 when there is almost no speech). Silence or no English = 0-1. ' +
    (part === 2 ? 'This is PART 2: the candidate had 1 minute to prepare and should speak for up to 2 minutes (under 1 minute is a serious fluency/coherence problem; check that all cue-card points are covered). ' :
      part === 1 ? 'This is PART 1: short answers of about 20 seconds each are expected; a good answer gives the answer + reason/example, not one word. ' :
      'This is PART 3: answers of about 40 seconds with opinions, reasons and examples are expected. ') +
    'Transcribe each recording yourself, word for word, including hesitations like "uh", "um" and repetitions (the browser transcript given is often wrong; use it only as a hint). ' +
    'Write all feedback in VIETNAMESE (keep English words/examples in English), short and concrete, quoting the candidate. ' +
    'For each answer: list real grammar/vocabulary mistakes (wrong -> correct, short Vietnamese reason), list words that were clearly mispronounced (word + what was wrong, e.g. missing final sound /s/, wrong stress), and write "better": an improved version of THE CANDIDATE\'S OWN answer (keep their ideas, fix errors, add a reason/example and 1-2 less common words or collocations; about band 6.5-7, natural spoken English, same length as the time allows). ' +
    'Return JSON only.';
  const parts = [{ text: head }];
  if (part === 2 && r.card) parts.push({ text: 'CUE CARD: ' + String(r.card).slice(0, 600) });
  items.forEach((it, i) => {
    parts.push({ text: '--- Answer ' + (i + 1) + ' --- Question: ' + String(it.q || '').slice(0, 400) + ' | recorded ' + (+it.dur || 0) + ' s of ' + (+it.max || 0) + ' s allowed | browser transcript (hint): ' + String(it.tr || '(none)').slice(0, 3000) });
    if (it.audio) parts.push({ inline_data: { mime_type: it.mime || 'audio/mp3', data: String(it.audio) } });
    else parts.push({ text: '(no recording – candidate said nothing)' });
  });
  const S = (t, o) => Object.assign({ type: t }, o || {});
  const crit = S('INTEGER'), note = S('STRING');
  const schema = S('OBJECT', { properties: {
    fc: crit, lr: crit, gra: crit, p: crit, fc_note: note, lr_note: note, gra_note: note, p_note: note,
    items: S('ARRAY', { items: S('OBJECT', { properties: {
      transcript: S('STRING'),
      errors: S('ARRAY', { items: S('OBJECT', { properties: { sai: S('STRING'), dung: S('STRING'), vi: S('STRING') }, required: ['sai', 'dung', 'vi'] }) }),
      pron: S('ARRAY', { items: S('OBJECT', { properties: { tu: S('STRING'), loi: S('STRING') }, required: ['tu', 'loi'] }) }),
      better: S('STRING') }, required: ['transcript', 'errors', 'pron', 'better'] }) }),
    tom_tat: S('STRING') }, required: ['fc', 'lr', 'gra', 'p', 'fc_note', 'lr_note', 'gra_note', 'p_note', 'items', 'tom_tat'] });
  const model = P.getProperty('GEMINI_MODEL') || 'gemini-flash-latest';
  const call = (gc) => UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: { 'x-goog-api-key': key },
    payload: JSON.stringify({ contents: [{ role: 'user', parts: parts }], generationConfig: gc })
  });
  const gc = { temperature: 0.2, responseMimeType: 'application/json', responseSchema: schema };
  let res = call(Object.assign({ thinkingConfig: { thinkingLevel: 'low' } }, gc)); /* nghĩ ít cho nhanh (Apps Script chờ tối đa ~60 giây) */
  if (res.getResponseCode() === 400 && /thinking/i.test(res.getContentText())) res = call(gc);
  const code = res.getResponseCode(), body = res.getContentText();
  if (code !== 200) { cache.put(ck, String(used), 21600); throw new Error('AI chưa chấm được (' + code + '): ' + body.slice(0, 200)); }
  const j = JSON.parse(body), txt = (((j.candidates || [])[0] || {}).content || {}).parts;
  const out = JSON.parse((txt || []).map((x) => x.text || '').join(''));
  ['fc', 'lr', 'gra', 'p'].forEach((k) => (out[k] = Math.max(0, Math.min(9, Math.round(+out[k] || 0)))));
  out.model = model;
  return { kq: out };
}


/* ---------- chấm Writing bằng AI (Gemini) – trang de-viet/ ---------- */
const WBANDS_ = 'IELTS Writing band descriptors (public version), summarised:\n' +
  'TASK ACHIEVEMENT (Task 1) (ta): 9 fully satisfies all requirements, clearly presents a fully developed response. 8 covers all requirements sufficiently, clearly presents and highlights key features with appropriate data. 7 covers the requirements, presents a clear overview of main trends, differences or stages, clearly highlights and illustrates key features but could be more fully extended. 6 addresses the requirements, presents an overview with information appropriately selected, adequately highlights key features but details may be irrelevant, inappropriate or inaccurate. 5 generally addresses the task, recounts detail mechanically with no clear overview, may focus on details without referring to the bigger picture, inadequately covers key features, may include inaccurate data. 4 attempts to address the task but does not cover all key features, may confuse key features with detail, parts may be unclear or repetitive. 3 does not answer the task, limited ideas which may be irrelevant. Under 150 words is penalised.\n' +
  'TASK RESPONSE (Task 2) (ta): 9 fully addresses all parts with a fully developed position and well-supported ideas. 8 sufficiently addresses all parts, well-developed response with relevant, extended and supported ideas. 7 addresses all parts, presents a clear position throughout, main ideas extended and supported but may over-generalise or lack focus. 6 addresses all parts though some more fully than others, relevant position though conclusions may be unclear or repetitive, main ideas relevant but some insufficiently developed or unclear. 5 addresses the task only partially, format may be inappropriate, position expressed but development not always clear, limited main ideas not sufficiently developed, may be irrelevant detail. 4 responds only minimally or tangentially, position unclear, main ideas difficult to identify, may be repetitive or irrelevant. 3 does not adequately address any part, no clear position, few ideas largely undeveloped or irrelevant. Under 250 words is penalised.\n' +
  'COHERENCE AND COHESION (cc): 9 cohesion attracts no attention, skilful paragraphing. 8 sequences information logically, manages all aspects of cohesion well, paragraphs sufficiently and appropriately. 7 logically organises information, clear progression throughout, uses a range of cohesive devices appropriately with some under-/over-use, (Task 2) clear central topic in each paragraph. 6 arranges information coherently with clear overall progression, uses cohesive devices effectively but cohesion within/between sentences may be faulty or mechanical, may not always use referencing clearly, paragraphing not always logical. 5 some organisation but lack of overall progression, inadequate, inaccurate or over-use of cohesive devices, may be repetitive because of lack of referencing, paragraphing may be inadequate. 4 information not arranged coherently, no clear progression, basic cohesive devices inaccurate or repetitive, may not write in paragraphs. 3 does not organise ideas logically, very limited cohesive devices.\n' +
  'LEXICAL RESOURCE (lr): 9 wide range with very natural, sophisticated control, rare minor slips. 8 wide range used fluently and flexibly, skilful use of uncommon items, occasional inaccuracies in word choice and collocation, rare errors in spelling/word formation. 7 sufficient range for flexibility and precision, uses less common items with awareness of style and collocation, occasional errors in word choice, spelling or word formation. 6 adequate range for the task, attempts less common vocabulary with some inaccuracy, some errors in spelling/word formation that do not impede communication. 5 limited range, minimally adequate, noticeable errors in spelling/word formation that may cause some difficulty. 4 only basic vocabulary used repetitively or inappropriately, limited control of word formation/spelling, errors may cause strain. 3 very limited range, errors may severely distort the message.\n' +
  'GRAMMATICAL RANGE AND ACCURACY (gra): 9 wide range with full flexibility and accuracy, rare minor slips. 8 wide range, majority of sentences error-free, only very occasional errors. 7 variety of complex structures, frequent error-free sentences, good control though a few errors persist. 6 mix of simple and complex sentence forms, some errors in grammar and punctuation but they rarely reduce communication. 5 limited range of structures, attempts complex sentences but these tend to be less accurate than simple sentences, frequent grammatical errors, punctuation may be faulty, errors can cause some difficulty. 4 very limited range, rare subordinate clauses, some accurate structures but errors predominate, punctuation often faulty. 3 attempts sentence forms but errors predominate and distort meaning.\n';

function gradeW_(r) {
  let who;
  const t = verify_(r.token);
  if (t && t.r === 'gv') who = 'gv-' + t.id; else who = 'hv-' + hv_(r).hv.id;
  const P = PropertiesService.getScriptProperties(), key = P.getProperty('GEMINI_KEY');
  if (!key) throw new Error('Cô chưa bật chấm AI (thiếu GEMINI_KEY).');
  const lim = +(P.getProperty('AI_LIMIT') || 30), cache = CacheService.getScriptCache(), ck = 'ai-' + who + '-' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd');
  const used = +(cache.get(ck) || 0); if (used >= lim) throw new Error('Hôm nay em đã chấm AI ' + used + ' lần (tối đa ' + lim + '). Mai thử lại nhé.');
  cache.put(ck, String(used + 1), 21600);

  const task = +r.task === 1 ? 1 : 2, essay = String(r.essay || '').slice(0, 8000);
  if (!essay.trim()) throw new Error('Chưa có bài viết.');
  const head = 'You are a strict, experienced IELTS Writing examiner. Grade this Academic Writing Task ' + task + ' answer exactly as in a real IELTS test: do NOT be generous and never round up. ' +
    'The candidate is a Vietnamese teenager at about band 4-5.5. ' + WBANDS_ +
    'Rules: give each criterion a WHOLE band 0-9 (ta = ' + (task === 1 ? 'Task Achievement' : 'Task Response') + '). A criterion reaches a band only if ALL its descriptors are met. ' +
    (task === 1 ? 'Check the data in the chart image (or the chart data given) carefully: wrong figures, no overview, or opinions/reasons not in the chart lower TA. ' :
      'Check that every part of the question is answered and the position is clear and consistent. ') +
    'Under ' + (task === 1 ? 150 : 250) + ' words lowers TA; a memorised or off-topic answer is heavily penalised. ' +
    'Write all feedback in VIETNAMESE (keep English words/examples in English), short and concrete. ' +
    'errors: up to 12 real mistakes in grammar, vocabulary, spelling or punctuation, quoting the exact wrong phrase (sai), the corrected phrase (dung) and a short Vietnamese reason (vi). ' +
    'better: an improved version of THE CANDIDATE\'S OWN essay (keep their ideas and paragraphs, fix all errors, improve the overview/topic sentences and linking, about band 6.5-7, similar length). ' +
    'Return JSON only.';
  const parts = [{ text: head }, { text: 'QUESTION: ' + String(r.prompt || '').slice(0, 1500) }];
  const img = String(r.img || '');
  if (task === 1 && /^https:\/\/ivy-sieu-toc\.github\.io\/de-viet\/i\/[\w-]+\.(jpg|png)$/.test(img)) {
    const ir = UrlFetchApp.fetch(img, { muteHttpExceptions: true });
    if (ir.getResponseCode() === 200) parts.push({ inline_data: { mime_type: /png$/.test(img) ? 'image/png' : 'image/jpeg', data: Utilities.base64Encode(ir.getBlob().getBytes()) } });
  }
  if (r.data) parts.push({ text: String(r.data).slice(0, 2000) });
  parts.push({ text: '--- CANDIDATE ANSWER (' + (+r.words || 0) + ' words) ---\n' + essay });
  const S = (t, o) => Object.assign({ type: t }, o || {});
  const crit = S('INTEGER'), note = S('STRING');
  const schema = S('OBJECT', { properties: {
    ta: crit, cc: crit, lr: crit, gra: crit, ta_note: note, cc_note: note, lr_note: note, gra_note: note,
    errors: S('ARRAY', { items: S('OBJECT', { properties: { sai: S('STRING'), dung: S('STRING'), vi: S('STRING') }, required: ['sai', 'dung', 'vi'] }) }),
    better: S('STRING'), tom_tat: S('STRING') }, required: ['ta', 'cc', 'lr', 'gra', 'ta_note', 'cc_note', 'lr_note', 'gra_note', 'errors', 'better', 'tom_tat'] });
  const model = P.getProperty('GEMINI_MODEL') || 'gemini-flash-latest';
  const call = (gc) => UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: { 'x-goog-api-key': key },
    payload: JSON.stringify({ contents: [{ role: 'user', parts: parts }], generationConfig: gc })
  });
  const gc = { temperature: 0.2, responseMimeType: 'application/json', responseSchema: schema };
  let res = call(Object.assign({ thinkingConfig: { thinkingLevel: 'low' } }, gc));
  if (res.getResponseCode() === 400 && /thinking/i.test(res.getContentText())) res = call(gc);
  const code = res.getResponseCode(), body = res.getContentText();
  if (code !== 200) { cache.put(ck, String(used), 21600); throw new Error('AI chưa chấm được (' + code + '): ' + body.slice(0, 200)); }
  const j = JSON.parse(body), txt = (((j.candidates || [])[0] || {}).content || {}).parts;
  const out = JSON.parse((txt || []).map((x) => x.text || '').join(''));
  ['ta', 'cc', 'lr', 'gra'].forEach((k) => (out[k] = Math.max(0, Math.min(9, Math.round(+out[k] || 0)))));
  out.errors = (out.errors || []).slice(0, 12);
  out.model = model;
  return { kq: out };
}


/* ---------- lưu ghi âm Nói vào Google Drive + bản ghi chữ, sửa lỗi, điểm 4 tiêu chí ----------
 * File mp3 nằm trong thư mục Drive "IVY Siêu tốc – Ghi âm" / <tên lớp> của tài khoản chạy Apps Script.
 * Mỗi học viên giữ 1 bản ghi mới nhất cho mỗi câu (ghi lại thì bản cũ vào Thùng rác). Danh sách ở trang GhiAm. */
const REC_ = {
  saveRec(r) {
    const t = hv_(r), hv = t.hv;
    const bai = String(r.bai || '').slice(0, 80), cau = String(r.cau || '').slice(0, 40);
    if (!bai || !cau) throw new Error('Thiếu mã bài / câu.');
    const audio = String(r.audio || ''); if (!audio) throw new Error('Không có file ghi âm.');
    if (audio.length > 12e6) throw new Error('File ghi âm quá dài.');
    const cls = rows_('Lop').find((c) => c.id === hv.lop) || {};
    const name = [hv.ho_ten, bai.replace(/\//g, '-'), cau, Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HHmm')].join(' · ') + '.mp3';
    const file = recFolder_(cls.ten || hv.lop).createFile(Utilities.newBlob(Utilities.base64Decode(audio), 'audio/mpeg', name));
    let kq = null, tr = String(r.tr || '').slice(0, 5000), nx = String(r.nhan_xet || '').slice(0, 8000), diem = String(r.diem || '').slice(0, 200);
    if (r.grade && PropertiesService.getScriptProperties().getProperty('GEMINI_KEY')) {
      try { kq = gradeOne_(r, 'hv-' + hv.id, audio); } catch (x) { kq = { loi: String(x && x.message || x) }; }
      if (kq && !kq.loi) {
        tr = kq.transcript || tr; diem = 'FC ' + kq.fc + ' · LR ' + kq.lr + ' · GRA ' + kq.gra + ' · P ' + kq.p;
        nx = [(kq.errors || []).map((e) => '✗ ' + e.sai + ' → ' + e.dung + ' (' + e.vi + ')').join('\n'), (kq.pron || []).map((e) => '🔈 ' + e.tu + ': ' + e.loi).join('\n'), kq.better ? 'Bản nâng cấp: ' + kq.better : '', kq.nhan_xet || ''].filter(Boolean).join('\n');
      }
    }
    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      ensureSheet_('GhiAm');
      const old = rows_('GhiAm').find((x) => x.hv === hv.id && x.bai === bai && x.cau === cau);
      const row = { hv: hv.id, lop: hv.lop, ho_ten: hv.ho_ten, bai: bai, cau: cau, cau_hoi: String(r.cau_hoi || '').slice(0, 600), giay: +r.giay || 0, file: file.getId(), transcript: tr, nhan_xet: nx, diem: diem, ngay: now_() };
      if (old) { try { DriveApp.getFileById(old.file).setTrashed(true); } catch (x) {} updWhere_('GhiAm', (x) => x.id === old.id, row); row.id = old.id; }
      else { row.id = id_(); add_('GhiAm', row); }
      return { id: row.id, kq: kq };
    } finally { lock.releaseLock(); }
  },
  /* giáo viên: danh sách ghi âm của 1 học viên (cả bài hoặc mọi bài) */
  gvRecs(r) {
    ownHv_(r, r.hv); ensureSheet_('GhiAm');
    return { recs: rows_('GhiAm').filter((x) => x.hv === r.hv && (!r.bai || x.bai === r.bai)) };
  },
  /* giáo viên: lấy file ghi âm để nghe */
  gvAudio(r) {
    ensureSheet_('GhiAm'); const x = rows_('GhiAm').find((y) => y.id === r.id); if (!x) throw new Error('Không thấy bản ghi.');
    ownHv_(r, x.hv);
    return { mime: 'audio/mpeg', audio: Utilities.base64Encode(DriveApp.getFileById(x.file).getBlob().getBytes()) };
  }
};
function ensureSheet_(n) {
  const ss = SpreadsheetApp.getActive(); if (ss.getSheetByName(n)) return;
  const sh = ss.insertSheet(n); sh.appendRow(SHEETS[n]); sh.setFrozenRows(1); sh.getRange(1, 1, 1, SHEETS[n].length).setFontWeight('bold');
}
function recFolder_(lop) {
  const P = PropertiesService.getScriptProperties();
  let root; try { root = DriveApp.getFolderById(P.getProperty('GHIAM_FOLDER')); } catch (x) { root = null; }
  if (!root || root.isTrashed()) { root = DriveApp.createFolder('IVY Siêu tốc – Ghi âm'); P.setProperty('GHIAM_FOLDER', root.getId()); }
  const it = root.getFoldersByName(lop); return it.hasNext() ? it.next() : root.createFolder(lop);
}
/* chấm 1 câu trả lời Nói: bản ghi chữ, lỗi ngữ pháp/từ vựng, phát âm, 4 tiêu chí */
function gradeOne_(r, who, audio) {
  const P = PropertiesService.getScriptProperties(), key = P.getProperty('GEMINI_KEY');
  const lim = +(P.getProperty('AI_LIMIT') || 30), cache = CacheService.getScriptCache(), ck = 'ai-' + who + '-' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd');
  const used = +(cache.get(ck) || 0); if (used >= lim * 3) throw new Error('Hôm nay em đã dùng hết lượt chấm AI. Mai thử lại nhé.');
  cache.put(ck, String(used + 1), 21600);
  const head = 'You are a strict, experienced IELTS Speaking examiner. A Vietnamese teenager recorded ONE answer to a speaking practice question. Grade it exactly as in a real IELTS test: do NOT be generous, never round up, judge only what you actually hear. ' + BANDS_ +
    'Give each criterion a WHOLE band 0-9 based on this answer only (a very short answer gives little evidence: FC/LR/GRA at most 4-5; silence = 0-1). ' +
    'Transcribe the recording yourself word for word, including hesitations like "uh", "um" and repetitions (the browser transcript is only a hint). ' +
    'Write feedback in VIETNAMESE (keep English examples in English), short and concrete, quoting the student: errors = real grammar/vocabulary mistakes (sai -> dung, vi = short reason); pron = words clearly mispronounced (tu + loi, e.g. thiếu âm cuối /s/, sai trọng âm); better = an improved version of THE STUDENT\'S OWN answer (keep their ideas, fix errors, add a reason/example, band 6.5-7, natural spoken English); nhan_xet = 1-2 sentences overall comment. Return JSON only.';
  const parts = [{ text: head }, { text: 'Question: ' + String(r.cau_hoi || '').slice(0, 600) + ' | recorded ' + (+r.giay || 0) + ' s | browser transcript (hint): ' + String(r.tr || '(none)').slice(0, 3000) }, { inline_data: { mime_type: 'audio/mp3', data: audio } }];
  const S = (t, o) => Object.assign({ type: t }, o || {}), crit = S('INTEGER');
  const schema = S('OBJECT', { properties: { fc: crit, lr: crit, gra: crit, p: crit, transcript: S('STRING'),
    errors: S('ARRAY', { items: S('OBJECT', { properties: { sai: S('STRING'), dung: S('STRING'), vi: S('STRING') }, required: ['sai', 'dung', 'vi'] }) }),
    pron: S('ARRAY', { items: S('OBJECT', { properties: { tu: S('STRING'), loi: S('STRING') }, required: ['tu', 'loi'] }) }),
    better: S('STRING'), nhan_xet: S('STRING') }, required: ['fc', 'lr', 'gra', 'p', 'transcript', 'errors', 'pron', 'better', 'nhan_xet'] });
  const model = P.getProperty('GEMINI_MODEL') || 'gemini-flash-latest';
  const call = (gc) => UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: { 'x-goog-api-key': key },
    payload: JSON.stringify({ contents: [{ role: 'user', parts: parts }], generationConfig: gc })
  });
  const gc = { temperature: 0.2, responseMimeType: 'application/json', responseSchema: schema };
  let res = call(Object.assign({ thinkingConfig: { thinkingLevel: 'low' } }, gc));
  if (res.getResponseCode() === 400 && /thinking/i.test(res.getContentText())) res = call(gc);
  if (res.getResponseCode() !== 200) { cache.put(ck, String(used), 21600); throw new Error('AI chưa chấm được (' + res.getResponseCode() + ')'); }
  const j = JSON.parse(res.getContentText()), txt = (((j.candidates || [])[0] || {}).content || {}).parts;
  const out = JSON.parse((txt || []).map((x) => x.text || '').join(''));
  ['fc', 'lr', 'gra', 'p'].forEach((k) => (out[k] = Math.max(0, Math.min(9, Math.round(+out[k] || 0)))));
  return out;
}
