/* Đề 1: Doc "Listening ST (bổ trợ)" trang 1–3 + ảnh đề Part 1 cô gửi (28/12/2026). */
const SENT = ["I'll text you.", "There were too many people on the bus.", "I did the puzzle in just over 10 minutes.", "I went to the cinema.", "I'll give you riding lessons.", "My helmet wasn't big enough.", "I'm getting much better at snowboarding."];
const S = SENT.map((x, i) => i + 1 + ". " + x);
/* câu nghe ở Bài 2: [số câu ở Bài 1, câu đọc]; đổi câu thì tạo lại a/pN.mp3 */
const HEAR = [[6, "My helmet was too small."], [2, "The bus was really crowded."], [4, "I saw a film on the big screen."], [1, "I'll send you a message."], [7, "My snowboarding has improved a lot."], [3, "It took me a little more than ten minutes to finish the puzzle."], [5, "I'll teach you how to ride a horse."]];
module.exports = {
  n: 1, title: "Family Visit", topic: "Travel & City", color: "#8a3ffc", color2: "#0f7b6c", soft: "#f3ecff",
  sub: "Khởi động: nghe paraphrase · Part 1: Note completion, 10 câu",
  types: ["Note completion"],
  hear: HEAR.map((x) => x[1]),
  goal: "Nhận ra câu nói cùng ý nhưng khác từ (paraphrase), rồi dùng kỹ năng đó để điền notes Part 1.",
  note: "Điểm tính ở <b>Part 1 (10 câu)</b>. Ba bài khởi động không tính điểm, nhưng cô vẫn xem được em làm thế nào.",
  sections: [
    { type: "free", w: 0, tag: "Bài 1", from: 2, title: "Khởi động · Bài 1. Viết lại câu bằng lời của em", inst: "Viết câu <b>cùng nghĩa</b> nhưng dùng từ khác. Ví dụ: 1. <b>I'll text you.</b> → <i>I'll send you a message.</i>",
      items: SENT.slice(1).map((q, i) => ({ q, a: HEAR.find((h) => h[0] === i + 2)[1] })) },
    { type: "select", w: 0, tag: "Bài 2", from: 1, title: "Khởi động · Bài 2. Nghe và nối câu cùng nghĩa", inst: "Bấm 🔊 để nghe từng câu, chọn câu ở Bài 1 có <b>cùng nghĩa</b>.", opts: S,
      items: HEAR.map(([k, t], i) => ({ q: `<button class="say inl" type="button" style="display:inline-grid" data-say="${t.replace(/"/g, "&quot;")}" data-a="a/p${i + 1}.mp3" aria-label="Nghe câu ${i + 1}">🔊</button>`, a: S[k - 1], ex: "Em nghe: " + t })) },
    { type: "gap", w: 0, tag: "Bài 3", from: 1, title: "Khởi động · Bài 3. Hoàn thành câu paraphrase", inst: "Điền <b>một từ</b> trong khung vào mỗi ô để câu sau <b>cùng nghĩa</b> với câu trước. Có 2 từ thừa.",
      bank: ["exhibition", "recommend", "fish", "best", "meat", "travel", "close", "open"],
      paras: [
        "One of our recommended trips is a bike tour.<br>→ We [[recommend]] a tour by bike.",
        "You can go to the castle on a boat trip.<br>→ You can [[travel]] to the castle by boat.",
        "The best day of the week to visit this museum is Monday.<br>→ Monday is the [[best]] day to go to this museum.",
        "There's one starting soon on Wildlife, which looks really good.<br>→ An interesting [[exhibition]] about wildlife will [[open]] soon.",
        "I really like all the food stalls at Bo Market. I am a vegetarian and it's one of the best places for that kind of food.<br>→ Bo Market is a great place for people who don't eat [[meat]]."] },
    { type: "gap", from: 1, audio: "audio.mp3", title: "Part 1 · Questions 1–10", inst: "Complete the notes below. Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.",
      paras: [
        "<h4>Accommodation</h4>",
        '<ul class="notes"><li>[[Kings|King\'s]] Hotel on George Street</li><li>cost of family room per night: £[[125|£125|one hundred and twenty-five|one hundred twenty-five]] (approx.)</li></ul>',
        "<h4>Recommended trips</h4>",
        '<ul class="notes"><li>a [[walking]] tour of the city centre (starts in Carlton Square)</li><li>a trip by [[boat]] to the old fort</li></ul>',
        "<h4>Science Museum</h4>",
        '<ul class="notes"><li>best day to visit: [[Tuesday]]</li><li>see the exhibition about [[space]], which opens soon</li></ul>',
        "<h4>Food · Clacton Market</h4>",
        '<ul class="notes"><li>good for [[vegetarian]] food</li><li>need to have lunch before [[2.30|two thirty|half past two|half past 2]] p.m.</li></ul>',
        "<h4>Theatre tickets</h4>",
        '<ul class="notes"><li>save up to [[75|75%|seventy-five|seventy five]] % on ticket prices at bargaintickets.com</li></ul>',
        "<h4>Free activities · Blakewell Gardens</h4>",
        '<ul class="notes"><li>Roots Music Festival</li><li>climb Telegraph Hill to see a view of the [[port]]</li></ul>'] }
  ]
};
