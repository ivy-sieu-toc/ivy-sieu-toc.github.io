/* Đề 3: Doc "Fridge Repair Report - Listening" + ảnh đề Part 1 cô gửi (30/12/2026). Đáp án Part 1 đối chiếu 3 trang đáp án cùng đề. */
/* 3 ô transcript đối chiếu với audio (31/12/2026). */
const CHO = { ngayGiao: "January 15|January the 15th|January 15th|15 January|15th January|15th of January|the 15th of January|January fifteenth|January the fifteenth", tienRau: "50|fifty", hoaDon: "water" };
const W = "Khách", K = "Tiệm";
const D = [
  [K, "Good morning. Ken's Appliance. Can I help you?"],
  [W, "Yes. I'm ringing about my [[fridge]]. It's not working at the moment."],
  [K, "I'd like to find out a few more **details**, if I may."],
  [W, "Yes. Sure."],
  [K, "First, I need to make sure if your fridge is still covered by **warranty**."],
  [W, "Oh, right. I bought it just last week, and it **originally** came with two years of warranty **coverage**. But I've **extended** the period to three years, so it's **definitely** under warranty."],
  [K, "Right. Now what model is it?"],
  [W, "Let me take a look. It should be somewhere on this warranty card. Oh, here on the top right hand corner. It's a top mount."],
  [K, "And the color of the fridge?"],
  [W, "It's a [[silver]] one. It is really modern and perfectly matches the whole decor of my kitchen."],
  [K, "I've made a note of that. So can you tell me the exact date you purchased the fridge?"],
  [W, `I remember it was delivered on [[${CHO.ngayGiao}]]. I must have bought it a couple of days earlier. Right. It was on the twelfth.`],
  [K, "Okay. Then what is the problem with the fridge?"],
  [W, "Oh, it's a complete disaster. First, there's something wrong with the alarm. I mean, it's **beeping** continuously even when the door is shut. It's really annoying. And there's also a problem with its [[temperature]] control. It's now 10 degrees, but I set it to be minus eight. It seemed to be working fine for the first couple of days."],
  [K, "Sorry about that. But rest assured, madam, we'll fix it all."],
  [W, "Where is your maintenance center?"],
  [K, "Ken's appliance is located on Elm Street, just a few steps up from the [[station]]. And did the broken fridge cause any loss to you?"],
  [W, "Yes, actually. It was used to store food for my [[sandwich]] shop."],
  [K, "Any idea of the total value of the loss?"],
  [W, `Let me make an estimate here. The vegetables in the fridge cost me around $[[${CHO.tienRau}]], and the meat cost more than $[[100|hundred|a hundred|one hundred]]. So the overall loss is about $[[180|a hundred and eighty|one hundred and eighty|a hundred eighty|one hundred eighty|hundred and eighty]]. I didn't notice the **abnormal** temperature until something inside went bad, and the whole fridge smelled terrible. I had to **toss** everything away. Luckily, no one ate the food inside and got sick.`],
  [K, "That's a **relief**."],
  [W, `But the damage has really caused me great **inconvenience**. I've nowhere to put the raw materials and thus could not open for business these days. The longer it takes to fix the fridge, the more it will cost me. You know, I have a whole bunch of **bills** to pay like [[${CHO.hoaDon}]], electricity, rent.`],
  [K, "Don't worry. We'll attend to your problems as soon as possible."],
  [W, "I need to know **precisely** when you can send a guy to fix all the problems. It is very **urgent**. Is there anyone who can keep me posted on the latest information?"],
  [K, "How about this? I'll have the [[manager]] ring you later. Does that work for you?"],
  [W, "Okay. I'll be expecting his call then. Do you know what exactly is wrong with the fridge?"],
  [K, "For your case, we'll assume it's the door that has to be fixed. The abnormal temperature and the noisy alarm both indicate that."],
  [W, "Yes, indeed. I've just noticed that the door is **dented**."],
  [K, "It may have to be replaced then, but we'll have to check the availability of our **repair** guy first. We'll phone you back later."],
  [W, "Okay. Thank you."],
  [K, "You're welcome. Bye."]
];
const dlg = '<div class="dlg">' + D.map(([s, t]) => `<p><b class="sp">${s}</b>${t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p>`).join("") + "</div>";
const V = [
  ["details", "n", "thông tin chi tiết", "I'd like to find out a few more details."],
  ["warranty", "n", "bảo hành; giấy bảo hành", "Is your fridge still covered by warranty?"],
  ["originally", "adv", "lúc đầu, ban đầu", "It originally came with two years of warranty."],
  ["coverage", "n", "phạm vi, thời hạn được bảo hành", "two years of warranty coverage"],
  ["extend", "v", "kéo dài, gia hạn (extended: đã gia hạn)", "I've extended the period to three years."],
  ["definitely", "adv", "chắc chắn", "It's definitely under warranty."],
  ["beep", "v", "kêu bíp bíp (beeping)", "The alarm is beeping continuously."],
  ["abnormal", "adj", "bất thường", "I didn't notice the abnormal temperature."],
  ["toss", "v", "vứt, ném đi", "I had to toss everything away."],
  ["relief", "n", "sự nhẹ nhõm", "That's a relief."],
  ["inconvenience", "n", "sự bất tiện", "The damage has caused me great inconvenience."],
  ["bill", "n", "hóa đơn phải trả", "I have a whole bunch of bills to pay."],
  ["precisely", "adv", "một cách chính xác", "I need to know precisely when you can come."],
  ["urgent", "adj", "khẩn cấp, gấp", "It is very urgent."],
  ["dented", "adj", "bị móp", "The door is dented."],
  ["repair", "n, v", "(sự) sửa chữa", "our repair guy"]
];
module.exports = {
  n: 3, title: "Fridge Repair Report", topic: "Shopping & Services", color: "#0b6e8f", color2: "#c2410c", soft: "#e6f4f9",
  sub: "Bước 1: Part 1 nghe 1 lần như thi thật · Bước 2: transcript đục lỗ, từ vựng, câu hỏi đọc hiểu", types: ["Note completion"], cho: Object.keys(CHO).filter((k) => !CHO[k]),
  vocab: V.map((v) => v[0]),
  goal: "Làm Part 1 đúng như lúc thi: nghe một lần. Sau đó nghe lại từng câu để hiểu hết bài.",
  note: "<b>Bước 1</b> nghe 1 lần, nộp là có điểm và gửi cô ngay. <b>Bước 2</b> mở ra sau đó, được nghe lại thoải mái, không tính điểm nhưng cô xem được bài em làm.",
  sections: [
    { type: "gap", buoc: 1, once: true, audio: "audio.mp3", title: "Bước 1 · Part 1 · Questions 1–10", inst: "Complete the notes below. Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.",
      paras: ["<h4>Damaged fridge report</h4>",
        '<ul class="notes"><li><b>Warranty:</b> 3 years</li><li><b>Model:</b> [[top]] Mount</li><li><b>Colour:</b> [[silver]]</li><li><b>Date of purchase:</b> [[January 12|12 January|January 12th|12th January|12th of January|January the 12th|the 12th of January|January twelfth|12/1|12th|12|the 12th|twelfth|the twelfth]]</li><li><b>Problems:</b><ul class="notes" style="margin:0"><li>the non-stop [[alarm|beeping]]</li><li>[[10|ten]] degrees</li></ul></li><li><b>The repair shop:</b> Ken\'s appliance (near to the [[station]])</li><li>The customer needs to store food for her [[sandwich]] shop.</li><li><b>Total value of loss:</b> $[[180|$180]]</li><li><b>Things to do:</b><ul class="notes" style="margin:0"><li>Ask the [[manager]] to call back</li><li>Replace the damaged [[door]]</li></ul></li></ul>'] },
    { type: "gap", buoc: 2, w: 0, tag: "Transcript", from: 1, audio: "audio.mp3", title: "Bước 2A · Nghe lại, điền transcript", inst: "Nghe lại bao nhiêu lần cũng được, có thể chỉnh tốc độ 0.75× hoặc 0.9×. Điền từ hoặc số còn thiếu. Từ <b>in đậm</b> có nghĩa ở phần 2B.", paras: [dlg] },
    { type: "flash", buoc: 2, title: "Bước 2B · Từ vựng trong bài", inst: "Đoán nghĩa từ câu trong transcript trước, rồi bấm thẻ để kiểm tra.", words: V.map(([w, p, m, ex]) => ({ w, p, m, ex })) },
    { type: "free", buoc: 2, w: 0, tag: "Đọc hiểu", from: 1, ph: "Trả lời bằng tiếng Anh…", title: "Bước 2C · Trả lời câu hỏi đọc hiểu", inst: "Đọc lại transcript và trả lời ngắn gọn bằng câu tiếng Anh của em. Nộp xong em thấy câu trả lời mẫu để tự so.",
      items: [
        ["Why is the woman calling Ken's Appliance?", "Because her fridge isn't working and she wants it repaired."],
        ["How long is the warranty on her fridge now?", "Three years. It was two years at first, but she extended it."],
        ["What colour is the fridge, and why does she like it?", "It's silver. She likes it because it is modern and matches the decor of her kitchen."],
        ["When did she buy the fridge, and when was it delivered?", `She bought it on January 12th, and it was delivered a couple of days later, on January 15th.`],
        ["What is wrong with the alarm?", "It keeps beeping even when the door is shut."],
        ["What is the problem with the temperature?", "It is 10 degrees, but she set it to minus eight."],
        ["Where is Ken's Appliance's maintenance centre?", "It's on Elm Street, just a few steps from the station."],
        ["What did the woman use the fridge for, and how much money did she lose?", "She used it to store food for her sandwich shop. She lost about $180."],
        ["Why is the broken fridge causing her so much trouble?", "She has nowhere to keep her raw materials, so she can't open her shop, but she still has bills to pay."],
        ["What does the shop assistant think is wrong with the fridge, and what will happen next?", "The assistant thinks the problem is the door, which may have to be replaced. The manager will call her back after they check when the repair guy is available."]
      ].map(([q, a]) => ({ q, a })) }
  ]
};
