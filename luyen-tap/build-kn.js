/* Tạo các phần luyện kỹ theo kỹ năng (Từ vựng, Pre-, Shadowing, Post-) cho mọi tuần từ tuan-XX/data.js + kn-src.js.
   Ghi: tuan-XX/kn.js (nội dung), khối KN_PLAN trong lt.js (số câu từng phần), và danh sách audio cần có (--audio file.json). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, ".."), SRC = require("./kn-src.js"), CAU = require("./kn-cau.js"), pad = (n) => String(n).padStart(2, "0");
const load = (f, k) => { const w = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), "utf8"), { window: w }); return w[k]; };
const slug = (s) => String(s).toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
const plain = (s) => String(s).replace(/\[\[(.+?)\]\]/g, (_, a) => a.split("|")[0]).replace(/<(span|b) class=['"]pl['"]>.*?<\/\1>/g, "").replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/^[a-z]{2}_[a-z]+\|/, "").replace(/\s+/g, " ").trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/* xáo trộn cố định theo chuỗi mầm để lần nào build cũng ra như nhau */
function rng(seed) { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
const shuffle = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* biểu thức tìm một từ/cụm từ trong câu, chấp nhận chia đuôi */
const IRR = { rise: "rose|risen", fall: "fell|fallen", take: "took|taken", get: "got", grow: "grew|grown", give: "gave|given|gives", pay: "paid", overtake: "overtook", be: "is|are|was|were|am|been", die: "died|dying", make: "made|making", have: "has|had", keep: "kept", leave: "left", break: "broke|broken", spend: "spent", put: "putting", set: "setting", get2: "" };
function rx(w) {
  const toks = w.replace(/\(.*?\)/g, "").trim().split(/\s+/);
  const be = toks.length > 1 && /^be$/i.test(toks[0]) && toks.shift(); /* "be home to" khớp cả "is home to" lẫn "home to" */
  const p = (be ? "(?:(?:be|is|are|was|were|am|been)\\s+(?:now\\s+)?)?" : "") + toks.map((t) => {
    const l = t.toLowerCase(), b = esc(l);
    if (l === "one's" || l === "my") return "(?:my|your|his|her|our|their|one's)";
    const e = l.replace(/e$/, ""), forms = [b + "(?:s|es|d|ed|ing)?"];
    if (l.length > 3 && /e$/.test(l)) forms.push(esc(e) + "(?:ing|ed)");
    if (l.length > 3 && /y$/.test(l)) forms.push(esc(l.slice(0, -1)) + "(?:ies|ied)");
    if (/[^aeiou][aeiou][bdgmnpt]$/.test(l)) forms.push(b + l.slice(-1) + "(?:ing|ed)");
    if (IRR[l]) forms.unshift(...IRR[l].split("|"));
    return "(?:" + forms.join("|") + ")";
  }).join("\\s+");
  return new RegExp("(?<![A-Za-z'-])" + p + "(?![A-Za-z'-])", "i");
}
const find = (w, text) => { for (const a of w.split("/")) { const m = rx(a.trim()).exec(text); if (m) return m; } return null; };
const sents = (t) => plain(t).split(/(?<=[.!?])\s+(?=[A-Z"“‘'])/).map((s) => s.trim()).filter(Boolean);
/* cắt từ khỏi câu thành ô trống; chấp nhận cả dạng gốc viết hoa/thường */
const blank = (s, m) => s.slice(0, m.index) + "[[" + m[0] + "]]" + s.slice(m.index + m[0].length);
const parse = (t) => String(t || "").split("\n").filter((l) => l.trim()).map((l) => { const [w, p, m, ex] = l.split("|").map((x) => x.trim()); if (!ex || !find(w, ex)) throw new Error("Ví dụ không chứa từ: " + l); return { w, p, m, ex, x: 1 }; });
/* câu viết từ gợi ý: từ trong gợi ý phải xuất hiện đúng thứ tự trong mọi đáp án (động từ bất quy tắc, be… thì bỏ qua) */
const IRV = { ...IRR, become: "became|become", teach: "taught", choose: "chose|chosen|choosing", eat: "ate|eaten", can: "can|cannot", honour: "honor", forget: "forgot", practise: "practic", use: "using" };
/* "help [to/] keep" → "help to keep", "help keep" */
const moRong = (s) => { const m = /\[([^\]]*)\]/.exec(s); return m ? m[1].split("/").flatMap((x) => moRong(s.slice(0, m.index) + x + s.slice(m.index + m[0].length))) : [s.replace(/\s+/g, " ").trim()]; };
const parseCau = (t) => String(t || "").split("\n").filter((l) => l.trim()).map((l) => { const [cue, vi, ...a0] = l.split("|").map((x) => x.trim()), a = a0.flatMap(moRong); if (!vi || !a.length) throw new Error("Thiếu nghĩa/đáp án: " + l);
  a.forEach((s) => { let at = 0; const low = s.toLowerCase().replace(/[,.]/g, "").replace(/-/g, " "), skip = /^(be|not)$/;
    for (const w of cue.toLowerCase().split(/[\s/-]+/).filter((x) => x && !skip.test(x))) { const e = w.length > 3 ? w.slice(0, w.length - 1) : w, alt = [e].concat((IRV[w] || "").split("|").filter(Boolean)), hit = alt.map((x) => low.indexOf(x, at)).filter((i) => i >= 0); if (!hit.length) throw new Error(`Đáp án thiếu "${w}": ${s}`); at = Math.min(...hit) + 1; } });
  return { cue, vi, a }; });
const STOP = new Set("about after again because before being could every other should there these they their those through under until where which while would people really things something".split(" "));

const PLAN = {}, AUDIO = [], say = (n, file, text) => { if (!AUDIO.some((a) => a.f === `tuan-${pad(n)}/kn/${file}.mp3`)) AUDIO.push({ f: `tuan-${pad(n)}/kn/${file}.mp3`, t: text }); return "kn/" + file + ".mp3"; };
const weeks = load("luyen-tap/weeks.js", "LT_WEEKS").filter((w) => w.ready).map((w) => w.n);
const LES = load("lessons.js", "ST_LESSONS");

for (const n of weeks) {
  const W = load(`tuan-${pad(n)}/data.js`, "LT_WEEK"), out = {}, plan = (PLAN[n] = {}), src = SRC[n] || {};
  const KE = ["nghe", "nghe2", "nghe3"].filter((k) => W[k]);
  const lisSecs = KE.flatMap((k) => W[k].sections);
  const passages = W.doc.passages, models = W.noi.sections.flatMap((s) => (s.items || []).map((i) => i.model).filter(Boolean));
  const essay = W.viet.sections.find((s) => s.type === "essay");
  const TXT = {
    nghe: lisSecs.flatMap((s) => [...(s.script || s.tts || []), ...(s.paras || [])]).map(plain).join("\n"),
    doc: passages.flatMap((p) => p.paras).map(plain).join("\n"),
    noi: models.map(plain).join("\n") + "\n" + W.noi.sections.flatMap((s) => (s.items || []).flatMap((i) => i.ideas || [])).join("\n"),
    viet: plain(essay.model || "") + "\n" + (essay.useful || []).join("\n")
  };
  const used = new Set();
  const wordsOf = (k) => {
    const extra = parse(src[k]), have = new Set(extra.map((x) => x.w.toLowerCase()));
    let hit = W.vocab.words.filter((v) => !have.has(v.w.toLowerCase()) && find(v.w, TXT[k]));
    if (k === "doc") hit = [...hit.filter((v) => !used.has(v.w)), ...hit.filter((v) => used.has(v.w))]; /* từ chưa gặp ở phần Nghe lên trước */
    const L = [...hit.slice(0, 14 - Math.min(extra.length, 12)), ...extra];
    L.forEach((v) => used.add(v.w));
    return L.map((v) => ({ w: v.w, p: v.p, m: v.m, ex: v.ex, ...(v.ipa ? { ipa: v.ipa } : {}), a: v.x ? say(n, slug(v.w), v.w.replace(/\(.*?\)/g, "")) : "vocab/v/" + slug(v.w) + ".mp3" }));
  };
  const clean = (m) => m.replace(/\s*\(=.*?\)/g, "").trim();
  const bankGap = (words, title, inst, r) => { const L = shuffle(words.filter((v) => v.ex && find(v.w, v.ex)), r).slice(0, 10);
    return { type: "gap", title, inst, bank: shuffle(L.map((v) => v.w), r), paras: L.map((v) => blank(v.ex, find(v.w, v.ex))) }; };
  /* đoạn văn đục lỗ: mỗi từ trong danh sách 1 lần, thiếu thì thêm từ nội dung dài */
  const cloze = (paras, words, max, avoid, r, fill) => {
    const spots = [], done = new Set(); const P = paras.map(plain);
    const free = (i, a, b) => !spots.some((s) => s.i === i && a < s.b + 12 && b > s.a - 12);
    words.forEach((v) => { if (spots.length >= max) return; for (let i = 0; i < P.length; i++) { const m = find(v.w, P[i]); if (m && !avoid.has(m[0].toLowerCase()) && free(i, m.index, m.index + m[0].length)) { spots.push({ i, a: m.index, b: m.index + m[0].length, t: m[0] }); done.add(m[0].toLowerCase()); return; } } });
    if (fill) for (const i of shuffle(P.map((_, i) => i), r).concat(P.map((_, i) => i), P.map((_, i) => i))) {
      if (spots.length >= fill) break;
      const c = [...P[i].matchAll(/(?<=[a-z,] )[a-z]{5,11}(?=[ .,])/g)].filter((m) => !STOP.has(m[0]) && !done.has(m[0]) && !avoid.has(m[0]) && free(i, m.index, m.index + m[0].length));
      if (c.length) { const m = c[Math.floor(r() * c.length)]; spots.push({ i, a: m.index, b: m.index + m[0].length, t: m[0] }); done.add(m[0]); }
    }
    return { n: spots.length, ans: spots.map((s) => s.t), paras: P.map((t, i) => { spots.filter((s) => s.i === i).sort((x, y) => y.a - x.a).forEach((s) => { t = t.slice(0, s.a) + "[[" + s.t + "]]" + t.slice(s.b); }); return t; }) };
  };
  const count = (S) => S.sections.reduce((a, s) => a + ((s.items || []).length || ((s.paras || []).join("").match(/\[\[/g) || []).length), 0);
  const add = (k, b, S) => { out[k][b] = S; plan[k][b] = count(S); };

  for (const k of ["nghe", "doc", "noi", "viet"]) { const words = wordsOf(k); out[k] = { words }; plan[k] = { tu: words.length }; }

  /* đoán loại thông tin cần nghe ở phiếu/bảng (form, table, notes), không cho biết đáp án */
  const guess = (list) => { const T = ["tên riêng", "con số, ngày giờ hoặc giá tiền", "danh từ (đồ vật, nơi chốn, hoạt động…)"], items = [];
    for (const s of list) { if (!/form|table|note/i.test(s.title || "") || /điền chi tiết/.test(s.title)) continue;
      const seen = [];
      for (const p of s.paras || []) for (const x of p.split(/<\/?(?:tr|li|div|p|h\d)[^>]*>/)) { const g = [...x.matchAll(/\[\[(.+?)\]\]/g)]; if (g.length !== 1) continue;
        const a = g[0][1].split("|")[0], line = x.replace(/\[\[.+?\]\]/, " ______ ").replace(/<\/t[dh]>/g, " · ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").replace(/( · )+/g, " · ").replace(/^ · | · $/g, "").trim();
        const type = /\d/.test(a) || /\b(?:six|eight|midnight|\w+days?)\b/i.test(a) ? 1 : /^[A-Z]/.test(a) ? 0 : 2;
        if (line.replace(/_/g, "").trim().length > 5 && !/^Address/.test(line)) seen.push({ q: line, o: T, a: type }); }
      items.push(...seen.slice(0, 6)); }
    return items.length >= 3 ? [{ type: "mcq", title: "C. Đoán trước: chỗ trống cần loại thông tin nào?", inst: "Nhìn từ đứng trước và sau chỗ trống. Đoán đúng loại từ thì lúc nghe sẽ bắt được nhanh hơn.", items: items.slice(0, 8) }] : []; };
  /* ---- Listening ---- */
  { const r = rng(n + "nghe"), V = out.nghe.words, D = shuffle(V, r).slice(0, 10), S = shuffle(V.filter((v) => find(v.w, v.ex)), r).slice(0, 8);
    add("nghe", "pre", { goal: "Nhận ra và viết đúng chính tả các từ sẽ nghe trong bài.", sections: [
      { type: "dict", title: "A. Nghe từ, gõ lại đúng chính tả", inst: "Bấm 🔊 để nghe, bấm lại nếu cần. Gõ từ/cụm từ em nghe được.", items: D.map((v) => ({ a: v.a, k: v.w.replace(/\(.*?\)/g, "").trim(), h: clean(v.m) })) },
      { type: "dict", title: "B. Nghe câu, điền từ còn thiếu", inst: "Chú ý đuôi <b>-s, -ed, -ing</b> khi nghe trong câu.", items: S.map((v) => { const m = find(v.w, v.ex); return { a: say(n, "s-" + slug(v.ex), v.ex), k: m[0], q: [v.ex.slice(0, m.index), v.ex.slice(m.index + m[0].length)], say: v.ex }; }) }
    ].concat(guess(lisSecs)) });
    const secs = [];
    for (const s of lisSecs) {
      const audio = s.audio; if (!audio || secs.length >= 2 || /numbers\.mp3/.test(audio)) continue;
      const lines = (s.script || s.tts || s.paras || []);
      if (lines.map(plain).join(" ").length < 400) continue;
      const avoid = new Set((s.paras || []).flatMap((p) => [...p.matchAll(/\[\[(.+?)\]\]/g)].flatMap((m) => m[1].toLowerCase().split("|"))));
      const c = cloze(lines, V, 6, avoid, r, 12);
      if (c.n >= 6) secs.push({ type: "gap", title: String.fromCharCode(65 + secs.length) + ". Nghe lại, chép từ còn thiếu – " + s.title.replace(/^[A-Z]\.\s*/, ""), inst: "Nghe lại bài với tốc độ 0.9× hoặc 0.75×. Mỗi ô điền <b>từ/cụm từ</b> nghe được; các ô này khác bài chính.", audio: "tuan-" + pad(n) + "/" + audio.replace("../", ""), paras: c.paras });
    }
    if (secs.length) add("nghe", "post", { goal: "Nghe kỹ lại bài, bắt được cả những từ đã bỏ lỡ.", sections: secs });
  }
  /* ---- Reading ---- */
  { const r = rng(n + "doc"), V = out.doc.words, inP = [];
    V.forEach((v) => { for (const p of passages) for (const s of p.paras.flatMap(sents)) { const m = find(v.w, s); if (m && s.length < 260) { inP.push({ v, s, m }); return; } } });
    const A = shuffle(inP, r).slice(0, 8), secs = [];
    secs.push({ type: "mcq", title: "A. Đoán nghĩa từ trong câu", inst: "Các câu lấy từ bài đọc. Đọc cả câu rồi chọn nghĩa của phần in đậm.", items: A.map(({ v, s, m }) => { const ok = clean(v.m), core = (x) => x.toLowerCase().replace(/^(sự|nạn|việc|bị|có) /, ""), pool = (same) => shuffle([...new Set(W.vocab.words.concat(V).filter((x) => !same || (x.p || "")[0] === (v.p || "")[0]).map((x) => clean(x.m)))].filter((x) => !core(x).includes(core(ok)) && !core(ok).includes(core(x))), r);
      const o = shuffle([ok, ...[...new Set([...pool(true), ...pool(false)])].slice(0, 2)], r); return { q: s.slice(0, m.index) + "<b><u>" + m[0] + "</u></b>" + s.slice(m.index + m[0].length), o, a: o.indexOf(ok) }; }) });
    /* scanning: cụm chỉ xuất hiện ở đúng 1 đoạn của bài đầu tiên đủ dài */
    const pi = passages.findIndex((p) => p.paras.length >= 4), pas = passages[pi];
    let show;
    if (pas) {
      const lab = pas.paras.map((t, i) => { const m = /class=['"]pl['"]>\s*([A-Z])/.exec(t); return m ? "Đoạn " + m[1] : /class=['"]pl['"]/.test(pas.paras.join("")) ? "Mở bài" : "Đoạn " + (i + 1); });
      const txt = pas.paras.map(plain), cand = [];
      V.concat(W.vocab.words.filter((v) => !V.some((x) => x.w === v.w))).forEach((v) => { const at = txt.map((t, i) => find(v.w, t) ? i : -1).filter((i) => i >= 0); if (at.length === 1) cand.push({ w: find(v.w, txt[at[0]])[0], i: at[0] }); });
      const pick = []; shuffle(cand, r).forEach((c) => { if (pick.length < 6 && pick.filter((x) => x.i === c.i).length < 2 && !pick.some((x) => x.w === c.w)) pick.push(c); });
      if (pick.length >= 4) {
        secs.push({ type: "select", title: "B. Scanning – tìm nhanh trong 2 phút", inst: "Không đọc từng chữ. Lướt mắt tìm cụm từ xem nằm ở <b>đoạn nào</b> của bài.", opts: lab, items: pick.map((c) => ({ q: "“<b>" + c.w + "</b>”", a: lab[c.i] })) });
        show = [{ title: pas.title, paras: pas.paras.map((t, i) => (/class=['"]pl['"]/.test(t) ? "" : "<span class='pl'>" + (i + 1) + "</span>") + t) }];
      }
    }
    add("doc", "pre", { goal: "Làm quen từ khó và tập lướt tìm thông tin trước khi đọc.", sections: secs, ...(show ? { passages: show } : {}) });
    const ps = [];
    passages.slice(0, 2).forEach((p) => { const c = cloze(p.paras, V, 8, new Set(), r, 8); if (c.n < 4) return; ps.push({ type: "gap", title: String.fromCharCode(65 + ps.length) + ". " + p.title, inst: "Đọc lại bài và điền từ trong khung vào đúng chỗ. Không mở lại bài gốc.", bank: shuffle(c.ans.map((x) => x.toLowerCase()), r), paras: c.paras }); });
    add("doc", "post", { goal: "Nhớ từ vựng trong ngữ cảnh của bài đọc.", sections: ps });
  }
  /* ---- Speaking ---- */
  { const V = out.noi.words, all = models.flatMap(sents).filter((s) => { const c = s.split(" ").length; return c >= 7 && c <= 20; });
    const hit = all.filter((s) => V.some((v) => find(v.w, s))), pick = [...new Set([...hit, ...all])].slice(0, 8).sort((a, b) => a.split(" ").length - b.split(" ").length);
    add("noi", "shadow", { goal: "Nói theo giọng mẫu: đúng âm cuối, trọng âm và nhịp câu.", sections: [{ type: "shadow", title: "Nghe và nói theo", inst: "Với mỗi câu: bấm 🔊 nghe 2 lần, nói theo cùng lúc với giọng mẫu, rồi bấm 🎙 ghi âm câu của em. Máy cho biết từ nào chưa nghe rõ.", items: pick.map((s) => ({ t: s, a: say(n, "n-" + slug(s), s) })) }] });
  }
  /* ---- Writing ---- */
  { const r = rng(n + "viet"), V = out.viet.words, secs = [bankGap(V, "A. Dùng từ trong câu", "Điền từ trong khung, chia dạng đúng nếu cần.", r)];
    const lab = (s) => { const m = /^(Topic sentence|Concluding sentence|Intro(?:duction)?|Overview|Body \d|Problem \d|Cause \d|Solutions?(?: \d)?|Advantages|Disadvantages|Concession|Main \d|Conclusion)(?:\s*[–-]\s*(?:Cause|Solution|Problem|Reason)\s*\d)?\s*:\s*(.+)$/i.exec(plain(s)); if (!m || m[2].length <= 15) return null;
      let l = m[1].replace(/^(Problem|Cause|Solution|Main) \d$/i, (_, a) => (a === "Main" ? "Main ideas" : a + "s")); /* không bắt đoán thứ tự các ý ngang hàng */
      if (/^Body \d$/i.test(l) && !BODY) l = "Body"; return { l, t: m[2] }; };
    const BODY = /Causes|Problems|Advantages|Two-part/i.test(W.viet.sub);
    const O = (essay.outline || []).map(lab).filter(Boolean), opts = [...new Set(O.map((o) => o.l))];
    if (O.length >= 3 && opts.length >= 3) secs.push({ type: "select", title: "B. Lập dàn ý – ý này thuộc phần nào?", inst: "Đọc đề, rồi chọn phần của bài viết phù hợp với từng ý. <br><b>Đề:</b> " + plain(essay.prompt), opts, items: shuffle(O, r).map((o) => ({ q: o.t, a: o.l })) });
    add("viet", "pre", { goal: "Có sẵn từ vựng và dàn ý trước khi viết.", sections: secs });
    const cau = parseCau(CAU[n]); /* bài riêng, không gộp vào "pre": Pre-Writing đã giao cho học viên */
    if (cau.length) add("viet", "pre2", { goal: "Viết đúng những câu sẽ dùng trong bài viết của tuần.", sections: [[0, 8, "A. Viết câu từ gợi ý", "Dùng các từ gợi ý <b>theo đúng thứ tự</b> để viết câu hoàn chỉnh. Em tự thêm mạo từ, giới từ, từ nối và chia động từ. Câu khác câu mẫu chưa chắc sai: em so lại từng từ rồi hỏi cô nếu chưa rõ."], [8, 99, "B. Viết thêm câu cho từng phần của bài", "Cách làm như phần A. Các câu đi theo thứ tự bài viết: mở bài, thân bài, kết bài."]].map(([a, b, title, inst]) => ({ type: "write", title, inst, items: cau.slice(a, b) })).filter((x) => x.items.length) });
    if (essay.model) { const c = cloze(essay.model.split("\n"), V, 10, new Set(), r, 10); add("viet", "post", { goal: "Học cách dùng từ và nối ý từ bài mẫu.", sections: [{ type: "gap", title: "Hoàn thành bài mẫu", inst: "Điền từ trong khung vào bài mẫu, rồi đọc lại bài của em xem có thể dùng từ nào.", bank: shuffle(c.ans.map((x) => x.toLowerCase()), r), paras: c.paras }] }); }
  }
  for (const k in plan) { plan[k].test = 12; plan[k].main = k === "nghe" ? KE : [k]; }
  plan.doc.thi = LES.filter((l) => l.skill === "Luyện thi cuối khóa · Reading · Tuần " + n).map((l) => ({ id: l.id, t: l.title.replace(/^Reading /, "") }));
  fs.writeFileSync(path.join(ROOT, `tuan-${pad(n)}/kn.js`), `/* Tạo bởi luyen-tap/build-kn.js – không sửa tay */\nwindow.LT_KN = ${JSON.stringify(out, null, 1)};\n`);
}
const ltf = path.join(__dirname, "lt.js"), lt = fs.readFileSync(ltf, "utf8");
const re = /(\/\* >>> KN_PLAN[^\n]*\n)[\s\S]*?(  \/\* <<< KN_PLAN \*\/)/;
if (re.test(lt)) fs.writeFileSync(ltf, lt.replace(re, (_, a, b) => a + "  const KN_PLAN = " + JSON.stringify(PLAN) + ";\n" + b));
/* lessons.js: mỗi phần luyện kỹ là 1 bài giao riêng được (mã tuan-XX/<kỹ năng>-<phần>, mở bằng url) */
const lsf = path.join(ROOT, "lessons.js"), ls = fs.readFileSync(lsf, "utf8"), EN = { nghe: "Listening", doc: "Reading", noi: "Speaking", viet: "Writing" };
const KNL = Object.keys(PLAN).flatMap((n) => { const w = LES.find((l) => l.id === `tuan-${pad(n)}/vocab`).skill;
  return Object.keys(EN).flatMap((k) => { const e = EN[k], S = PLAN[n][k];
    return [["tu", "📗", e + " – Từ vựng", " từ"], ["pre", "✏️", "Pre-" + e, " câu"], ["pre2", "🖊️", "Pre-" + e + " 2", " câu"], ["shadow", "🎙️", e + " – Shadowing", " câu"], ["post", "📝", "Post-" + e, " câu"], ["test", "🧪", e + " – Vocabulary Test", " câu"]].filter((x) => S[x[0]])
      .map(([p, ic, t, u]) => `  { id: "tuan-${pad(n)}/${k}-${p}", url: "luyen-ky-nang/?t=${n}&k=${k}&p=${p}", skill: ${JSON.stringify(w)}, ic: "${ic}", title: "Tuần ${n} · ${t}", sub: "${S[p]}${u}" }`); }); });
const lre = /(\/\* >>> Phần luyện kỹ[^\n]*\n)[\s\S]*?(  \/\* <<< Phần luyện kỹ \*\/)/;
fs.writeFileSync(lsf, ls.replace(lre, (_, a, b) => a + KNL.join(",\n") + "\n" + b));
const ai = process.argv.indexOf("--audio"); if (ai > 0) fs.writeFileSync(process.argv[ai + 1], JSON.stringify(AUDIO, null, 1));
for (const n in PLAN) console.log(n, JSON.stringify(PLAN[n]).replace(/"thi":\[.*?\]/, "thi"));
console.log("audio:", AUDIO.length);
