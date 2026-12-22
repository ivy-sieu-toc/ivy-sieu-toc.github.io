/* Bước 0: kich-ban/wXX.js + màu, chủ đề trong tuan-XX/data.js -> <tạm>/XX/kich-ban.json
   Dùng: node kich-ban.js <tuần> <thư mục tạm> */
const fs = require("fs"), path = require("path"), [, , W, TMP] = process.argv;
global.window = {}; require(path.join(__dirname, "../../tuan-" + W, "data.js"));
const L = window.LT_WEEK, it = (a) => a.map(([k, d, say]) => ({ k, d, say }));
/* T: mở đầu · S: slide giảng · Q: câu hỏi nhanh · E: tổng kết */
global.T = (h, items) => ({ k: "title", h, items: it(items) });
global.S = (h, vi, items) => ({ k: "slide", h, vi, items: it(items) });
global.Q = (q, o, a, why, ask) => ({ k: "quiz", q, o, a, why, ask, full: /[à-ỹđ]/i.test(q) ? "" : q.replace(/_{2,}/, o[a]).replace(/ '(ll|m|re|s)\b/, "'$1").replace(/\s*\(.*?\)\s*$/, "") });
global.E = (items) => ({ k: "end", h: "Tóm tắt", vi: "Ghi lại vào vở trước khi làm bài", items: it(items) });
const out = { n: L.n, topic: L.topic, color: L.color, color2: L.color2, soft: L.soft, scenes: require(path.join(__dirname, "kich-ban", "w" + W + ".js")) };
fs.mkdirSync(path.join(TMP, W), { recursive: true });
fs.writeFileSync(path.join(TMP, W, "kich-ban.json"), JSON.stringify(out));
