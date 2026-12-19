/* Ước tính band 4 tiêu chí khi chưa có AI: dựa trên bản ghi chữ của trình duyệt, tốc độ nói, khoảng lặng.
   Chấm chặt: không bao giờ cho quá 7, thiếu bằng chứng thì hạ. */
(function () {
  const BASIC = new Set(("a an the and or but so because if when then than that this these those there here it its i me my mine you your yours he him his she her hers we us our they them their what which who whom whose where why how " +
    "is am are was were be been being do does did done have has had having can could will would shall should may might must not no yes " +
    "to of in on at for with from by about as into like up down out over after before under again very really too also just only quite " +
    "go goes going went gone get gets got make makes made take takes took see saw seen come came know knew think thought want wanted say said tell told " +
    "good bad big small new old young long little many much more most some any all every each other another same different " +
    "one two three four five six seven eight nine ten first second last next lot lots thing things time times day days year years week " +
    "people person man woman boy girl friend friends family mother father mom dad mum parents school class student students teacher " +
    "study studies studying studied learn learning learned like likes liked love loved enjoy play played work works working job jobs " +
    "english language languages subject subjects home house morning afternoon evening night today now usually often sometimes always never " +
    "because well yeah okay ok oh um uh er erm hmm im dont its thats ive id youre theyre cant doesnt didnt isnt arent wasnt " +
    "help need needs use used way ways place easy hard happy nice fun interesting important difficult because best better").split(/\s+/));
  const CONN = ["because", "so", "but", "however", "although", "though", "actually", "for example", "for instance", "such as", "on the other hand", "in addition", "also", "besides", "moreover",
    "first", "firstly", "secondly", "finally", "as a result", "that's why", "to be honest", "i mean", "well", "anyway", "apart from", "as well", "overall", "in my opinion", "i'd say", "while", "whereas", "since", "otherwise", "especially", "all in all"];
  const GRAM = [
    [/\b(because|since|as) \w+/, "mệnh đề nguyên nhân"], [/\b(although|though|even though|while|whereas)\b/, "mệnh đề nhượng bộ/đối lập"],
    [/\b(which|who|whose|where) \w+/, "mệnh đề quan hệ"], [/\b(if|unless) \w+/, "câu điều kiện"], [/\bwhen \w+ \w+/, "mệnh đề thời gian"],
    [/\b(have|has|i've|we've|they've|she's|he's) (been|had|done|learned|learnt|studied|made|seen|gone|got|tried|lived|worked|improved|become|always|never)\b/, "hiện tại hoàn thành"],
    [/\b(will|going to|plan to|planning to|i'll|i'd like to|would like to|hope to)\b/, "thì tương lai / dự định"],
    [/\b(was|were|went|did|had|learned|learnt|started|began|made|got|used to)\b/, "thì quá khứ"],
    [/\b(can|could|should|might|may|must|have to|need to)\b/, "động từ khuyết thiếu"],
    [/\b(\w+er than|more \w+ than|the most \w+|the \w+est)\b/, "so sánh"],
    [/\b(is|are|was|were|be|been) (\w+ed|taught|spoken|written|known|made|given|done)\b/, "bị động"],
    [/\b(what i like|the thing (that|which)|it is \w+ (to|that)|it's \w+ (to|that))\b/, "cấu trúc nhấn mạnh"],
    [/\b(enjoy|like|love|prefer|hate|avoid|keep|finish) \w+ing\b/, "V-ing"], [/\b(in order to|so that|so as to)\b/, "mệnh đề mục đích"]];
  const ERR = [
    [/\b(he|she|it) (have|do|go|like|want|study|live|work|make|play|think|need|get|say)\b/, "Ngôi thứ 3 số ít: động từ thêm -s/-es"],
    [/\b(i|you|we|they) (has|does|is|was not)\b/, "Chia sai động từ với chủ ngữ"],
    [/\bpeople (is|was|has)\b/, "people là số nhiều → are/were/have"],
    [/\bmore (better|easier|harder|bigger|faster|cheaper|good|worse)\b/, "So sánh kép: bỏ more"],
    [/\b(am|is|are) (agree|like|want|go|study|enjoy|have|think|need)\b/, "Thừa động từ to be trước động từ thường"],
    [/\bvery (like|love|enjoy|want|prefer)\b/, "very không đứng trước động từ → really like / like … very much"],
    [/\b(can|should|must|will|could|would|might) to\b/, "Sau động từ khuyết thiếu dùng V nguyên mẫu, không có to"],
    [/\b(enjoy|finish|avoid|mind|practise|practice) to\b/, "Sau enjoy/finish/avoid/practise dùng V-ing"],
    [/\b(doesn't|don't|didn't) (\w+s|went|had|did)\b/, "Sau don't/doesn't/didn't dùng V nguyên mẫu"],
    [/\ban (very|good|big|new|job|student|school|book|little|lot|great|useful|university)\b/, "Dùng a trước phụ âm"],
    [/\ba (apple|hour|english|interesting|important|easy|old|amazing|excellent|ideal|engineer|interest)\b/, "Dùng an trước nguyên âm"],
    [/\b(discuss|married) (about|with)\b/, "discuss/marry không đi với about/with"],
    [/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday|the weekend)\b/, "on Monday / at the weekend"],
    [/\b(i|we|they) (am|are) (study|go|work|learn)\b/, "Thiếu -ing (am studying) hoặc bỏ am"],
    [/\bmy (mother|father|friend|teacher) (say|go|like|want|have|do|work|teach)\b/, "Ngôi thứ 3 số ít: động từ thêm -s/-es"]];
  const UP = { "very good": "excellent / brilliant", "good": "beneficial / rewarding / valuable", "bad": "harmful / unpleasant", "very important": "essential / crucial / vital", "important": "essential / significant",
    "difficult": "challenging / tricky", "easy": "straightforward / manageable", "interesting": "fascinating / engaging", "boring": "dull / monotonous", "happy": "delighted / thrilled",
    "a lot of": "a wide range of / plenty of", "many": "numerous / a variety of", "big": "huge / significant", "i think": "I'd say / In my opinion / Personally, I believe", "very like": "really enjoy / be keen on",
    "i like": "I'm really into / I'm keen on", "help": "enable / allow", "get": "gain / obtain", "learn": "pick up / master", "job": "career / profession", "money": "income / salary", "make friends": "socialise / build relationships" };
  const FILL = /\b(uh|um|er|erm|ah|hmm|mm)\b/g;

  const words = (t) => (String(t || "").toLowerCase().replace(/[’']/g, "'").match(/[a-z']+/g) || []);
  function mattr(ws, w = 40) {
    if (ws.length < 8) return ws.length ? new Set(ws).size / ws.length : 0;
    if (ws.length <= w) return new Set(ws).size / ws.length;
    let s = 0, n = 0; for (let i = 0; i + w <= ws.length; i += 5) { s += new Set(ws.slice(i, i + w)).size / w; n++; } return s / n;
  }
  const cap = (x, c) => Math.min(x, c), clamp = (x) => Math.max(0, Math.min(9, Math.round(x)));

  /* items: [{tr, dur, max, voiced, pauses, conf}] */
  function estimate(part, items) {
    const all = items.map((x) => x.tr || "").join(" "), ws = words(all), W = ws.filter((w) => !/^(uh|um|er|erm|ah|hmm|mm)$/.test(w)).length;
    const T = items.reduce((a, x) => a + (x.dur || 0), 0), V = items.reduce((a, x) => a + (x.voiced || 0), 0), n = items.length || 1;
    const hasTr = items.some((x) => x.tr != null && x.tr !== false);
    const out = { notes: {} };
    if (!hasTr) return null;
    const low = " " + ws.join(" ") + " ";
    /* FC */
    const wpm = T ? W / (T / 60) : 0, pauses = items.reduce((a, x) => a + (x.pauses || 0), 0), ppm = T ? pauses / (T / 60) : 0;
    const fill = (low.match(FILL) || []).length, conns = CONN.filter((c) => low.includes(" " + c + " ")), per = W / n;
    let fc = wpm < 40 ? 3 : wpm < 60 ? 4 : wpm < 80 ? 5 : wpm < 100 ? 6 : wpm < 125 ? 7 : 8;
    if (ppm > 8) fc -= 2; else if (ppm > 4) fc -= 1;
    if (W >= 60 && wpm >= 40) fc = Math.max(fc, 3);
    if (W && fill / W > 0.08) fc -= 1;
    fc = cap(fc, conns.length < 2 ? 5 : conns.length < 4 ? 6 : 7);
    if (part === 1) fc = cap(fc, per < 12 ? 4 : per < 22 ? 5 : 9);
    if (part === 2) fc = cap(fc, T < 60 ? 4 : T < 90 ? 5 : 9);
    if (part === 3) fc = cap(fc, per < 20 ? 4 : per < 40 ? 5 : 9);
    out.fc = clamp(fc);
    out.notes.fc = `Tốc độ ${Math.round(wpm)} từ/phút, ${pauses} lần ngừng lâu (>2s), từ nối: ${conns.slice(0, 8).join(", ") || "gần như không có"}.`;
    /* LR */
    const content = ws.filter((w) => w.length > 3), adv = content.filter((w) => !BASIC.has(w.replace(/'/g, "")) && !BASIC.has(w.replace(/(s|es|ed|ing)$/, ""))), advR = content.length ? adv.length / content.length : 0, m = mattr(ws);
    let lr = advR < 0.1 ? 4 : advR < 0.18 ? 5 : advR < 0.26 ? 6 : 7;
    if (m < 0.55) lr -= 1;
    if (W < 40) lr = cap(lr, 4);
    out.lr = clamp(lr);
    const uniq = [...new Set(adv)].slice(0, 10);
    out.notes.lr = `Từ ít phổ biến em dùng: ${uniq.join(", ") || "chưa có"}. Độ đa dạng từ: ${Math.round(m * 100)}%.`;
    /* GRA */
    const got = GRAM.filter(([re]) => re.test(low)).map((g) => g[1]), errs = [];
    ERR.forEach(([re, why]) => { const g = new RegExp(re.source, "g"); let mm; while ((mm = g.exec(low))) errs.push({ sai: mm[0], vi: why }); });
    let gra = got.length < 2 ? 4 : got.length < 4 ? 5 : got.length < 6 ? 6 : 7;
    const epw = W ? errs.length / W * 100 : 0; if (epw > 6) gra -= 2; else if (epw > 3) gra -= 1;
    if (W < 40) gra = cap(gra, 4);
    out.gra = clamp(gra);
    out.notes.gra = `Cấu trúc đã dùng: ${got.join(", ") || "chỉ câu đơn"}. Lỗi máy phát hiện: ${errs.length}.`;
    /* P */
    const confs = items.map((x) => x.conf).filter((c) => c > 0), conf = confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : 0;
    if (V > 3) {
      const r = (W / V) / 2.3;
      let p = r < 0.35 ? 3 : r < 0.55 ? 4 : r < 0.7 ? 5 : r < 0.85 ? 6 : 7;
      if (conf && conf < 0.6) p -= 1;
      out.p = clamp(cap(p, Math.max(out.fc, out.lr, out.gra) + 1));
      out.notes.p = `Máy nhận ra ${Math.round(Math.min(1, r) * 100)}% lời em nói${conf ? `, độ tin cậy ${Math.round(conf * 100)}%` : ""}. Từ nào máy nghe sai thường là từ em phát âm chưa rõ.`;
    } else { out.p = clamp(Math.min(out.fc, 4)); out.notes.p = "Máy không đo được giọng nói rõ ràng."; }
    if (W >= 60) { out.lr = Math.max(out.lr, 4); if (got.length >= 2) out.gra = Math.max(out.gra, 4); }
    if (W < 15) ["fc", "lr", "gra", "p"].forEach((k) => (out[k] = Math.min(out[k], W ? 3 : 1)));
    out.errs = dedupe(errs);
    return out;
  }
  function upgrades(tr) {
    const low = " " + words(tr).join(" ") + " ";
    return Object.keys(UP).filter((k) => low.includes(" " + k + " ")).sort((a, b) => b.length - a.length).filter((k, i, a) => !a.slice(0, i).some((x) => x.includes(k))).map((k) => ({ tu: k, thay: UP[k] }));
  }
  function dedupe(a) { return a.filter((e, i) => !a.some((o, j) => j !== i && o.sai.length > e.sai.length && o.sai.includes(e.sai))); }
  function itemErrors(tr) {
    const low = " " + words(tr).join(" ") + " ", out = [];
    ERR.forEach(([re, why]) => { const g = new RegExp(re.source, "g"); let m; while ((m = g.exec(low))) out.push({ sai: m[0], dung: "", vi: why }); });
    return dedupe(out);
  }
  /* gộp 3 phần → band từng tiêu chí (số nguyên, làm tròn xuống khi lưng chừng) và overall kiểu IELTS */
  function combine(parts) {
    const w = window.SC_W || { 1: 0.3, 2: 0.4, 3: 0.3 }, keys = ["fc", "lr", "gra", "p"], out = {};
    keys.forEach((k) => {
      let s = 0; [1, 2, 3].forEach((p) => { s += (parts[p] && +parts[p][k] || 0) * w[p]; }); /* bỏ phần nào = 0 điểm phần đó */
      out[k] = Math.max(0, Math.ceil(s - 0.5));
    });
    const avg = (out.fc + out.lr + out.gra + out.p) / 4;
    out.overall = Math.round(avg * 2) / 2;
    return out;
  }
  window.SC = { estimate, upgrades, itemErrors, combine, words };
})();
