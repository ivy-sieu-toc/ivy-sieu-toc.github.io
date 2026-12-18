/* Tuần 10 – Health. Nguồn: Vocab list W10 L1 & L2, [STW10] Grammar Text 1 & 2 (If clause), Nghe-đục lỗ W10 Text 1 & 2, Reading W10 Text 1 & 2 (Matching headings + Summary completion), IELTS speaking health (Part 2: a time you were ill); curriculum: modal verbs, Writing Task 2 Causes & Solutions (children's fitness). */
window.LT_WEEK = {
  n: 10, topic: "Health", grammarTitle: "Conditionals · Modal verbs (should, may, might, must, have to)",
  color: "#558b2f", color2: "#ef6c00", soft: "#f1f8e9",

  vocab: {
    sub: "Diet, exercise, sleep & children's fitness · 30 từ",
    goal: "Nhớ nghĩa, phát âm và dùng đúng 30 từ/cụm từ về chế độ ăn, luyện tập, giấc ngủ và thể lực để đọc hiểu, nói về sức khoẻ và viết bài nguyên nhân – giải pháp.",
    words: [
      { w: "obesity", p: "n", m: "bệnh béo phì", ex: "Obesity levels are rising by the day." },
      { w: "fit and healthy", p: "adj", m: "cân đối và khoẻ mạnh", ex: "Exercise and sleep keep you fit and healthy." },
      { w: "exercise routine", p: "n", m: "lịch/thói quen tập luyện", ex: "Adopt an exercise routine and stick to it." },
      { w: "physically and mentally healthy", p: "adj", m: "khoẻ mạnh về thể chất và tinh thần", ex: "Enough sleep keeps you physically and mentally healthy." },
      { w: "sleep-deprived", p: "adj", m: "thiếu ngủ", ex: "If you are sleep-deprived, you will struggle to concentrate." },
      { w: "diet", p: "n", m: "chế độ ăn", ex: "A balanced diet includes fruit and vegetables." },
      { w: "snacking", p: "n", m: "việc ăn vặt", ex: "Snacking between meals can make you gain weight." },
      { w: "overeating", p: "n", m: "ăn quá nhiều", ex: "Eating small meals helps you avoid overeating." },
      { w: "reduce portion sizes", p: "v", m: "giảm khẩu phần ăn", ex: "Try to reduce portion sizes at dinner." },
      { w: "whole grains", p: "n", m: "ngũ cốc nguyên hạt", ex: "Replace white bread with whole grains." },
      { w: "bad habits", p: "n", m: "thói quen xấu", ex: "Quit your bad habits one by one." },
      { w: "lifestyle", p: "n", m: "lối sống", ex: "A sedentary lifestyle is bad for your heart." },
      { w: "quit smoking", p: "v", m: "bỏ thuốc lá", ex: "My uncle quit smoking last year." },
      { w: "cut back on", p: "v", m: "cắt giảm", ex: "You should cut back on sugary drinks." },
      { w: "seek medical advice", p: "v", m: "tìm lời khuyên của bác sĩ", ex: "If the pain continues, seek medical advice." },
      { w: "physical activities", p: "n", m: "hoạt động thể chất", ex: "Walking and swimming are cheap physical activities." },
      { w: "regular exercise", p: "n", m: "tập thể dục đều đặn", ex: "Regular exercise improves your mood." },
      { w: "cardiovascular exercise", p: "n", m: "bài tập tim mạch", ex: "Jogging is a good cardiovascular exercise." },
      { w: "jogging", p: "n", m: "chạy bộ chậm", ex: "My parents go jogging in the park every morning." },
      { w: "weightlifting", p: "n", m: "cử tạ, tập tạ", ex: "Weightlifting makes your muscles stronger." },
      { w: "fitness levels", p: "n", m: "mức độ thể lực", ex: "Fitness levels in children are lower than 30 years ago." },
      { w: "weight issues", p: "n", m: "vấn đề cân nặng", ex: "Fast food can lead to weight issues." },
      { w: "gain weight", p: "v", m: "tăng cân", ex: "If you eat too much and move too little, you will gain weight." },
      { w: "stay active", p: "v", m: "duy trì vận động", ex: "Kids who enjoy sport are more motivated to stay active." },
      { w: "be prone to", p: "v", m: "dễ mắc, có xu hướng bị", ex: "Unfit people are more prone to heart disease." },
      { w: "heart disease", p: "n", m: "bệnh tim", ex: "Smoking increases the risk of heart disease." },
      { w: "flexible", p: "adj", m: "dẻo dai, linh hoạt", ex: "Gymnasts are very flexible." },
      { w: "symptom", p: "n", m: "triệu chứng", ex: "A sore throat is a common symptom of a cold." },
      { w: "sore throat", p: "n", m: "đau họng", ex: "I had a headache and a sore throat." },
      { w: "recover", p: "v", m: "hồi phục", ex: "Luckily, I quickly recovered after three days." }
    ],
    sections: [
      { type: "flash", title: "A. Flashcards – học từ", inst: "Đọc to, bấm 🔊 để nghe, bấm thẻ để xem nghĩa." },
      { type: "select", title: "B. Nối nghĩa", inst: "Chọn từ tiếng Anh đúng với nghĩa tiếng Việt.",
        opts: ["obesity", "sleep-deprived", "snacking", "overeating", "whole grains", "cut back on", "be prone to", "symptom", "recover", "flexible"],
        items: [
          { q: "bệnh béo phì", a: "obesity" }, { q: "thiếu ngủ", a: "sleep-deprived" }, { q: "việc ăn vặt", a: "snacking" },
          { q: "ăn quá nhiều", a: "overeating" }, { q: "ngũ cốc nguyên hạt", a: "whole grains" }, { q: "cắt giảm", a: "cut back on" },
          { q: "dễ mắc, có xu hướng bị", a: "be prone to" }, { q: "triệu chứng", a: "symptom" }, { q: "hồi phục", a: "recover" }, { q: "dẻo dai, linh hoạt", a: "flexible" }
        ] },
      { type: "mcq", title: "C. Chọn đáp án đúng", items: [
        { q: "Walking and jogging are examples of ___ exercise, which is good for your heart.", o: ["cardiovascular", "mental", "medical"], a: 0 },
        { q: "If you eat small meals throughout the day, you will avoid ___.", o: ["snacking", "overeating", "sleeping"], a: 1 },
        { q: "Try to ___ back on sugary drinks.", o: ["cut", "give", "take"], a: 0 },
        { q: "If the symptoms continue, you should seek medical ___.", o: ["advice", "routine", "lifestyle"], a: 0 },
        { q: "An unfit young person is more ___ to developing heart disease later in life.", o: ["prone", "flexible", "active"], a: 0 },
        { q: "I had a headache, a cough and a sore ___.", o: ["throat", "nose", "heart"], a: 0 }
      ] },
      { type: "gap", title: "D. Điền từ vào chỗ trống", inst: "Dùng từ trong khung.",
        bank: ["diet", "exercise routine", "reduce portion sizes", "bad habits", "quit smoking", "physical activities", "fitness levels", "gain weight", "stay active", "recover"],
        paras: [
          "1. A healthy [[diet]] should include plenty of fruit and vegetables.",
          "2. It's hard at first, but once you adopt an [[exercise routine]], it becomes easy.",
          "3. If you want to lose weight, [[reduce portion sizes]] at every meal.",
          "4. Staying up late and skipping breakfast are [[bad habits]].",
          "5. My grandfather decided to [[quit smoking]] after his doctor warned him.",
          "6. Children should do at least one hour of [[physical activities]] every day.",
          "7. Studies show that children's [[fitness levels]] are lower than 30 years ago.",
          "8. If you eat fast food every day, you will [[gain weight]].",
          "9. Choose sports you enjoy so that you [[stay active]].",
          "10. Get plenty of rest so that you [[recover]] quickly from your cold."
        ] }
    ]
  },

  grammar: {
    sub: "Conditionals (type 0, 1, 2, 3, mixed) · Modal verbs: should, may, might, must, have to",
    goal: "Nhận diện và dùng câu điều kiện loại 0, 1, 2, 3 và hỗn hợp để nói về thói quen sức khoẻ; dùng động từ khuyết thiếu should/shouldn't, may/might, must/have to để đưa lời khuyên, nói khả năng và sự bắt buộc.",
    sections: [
      { type: "rules", title: "Ghi nhớ nhanh", items: [
        { h: "Câu điều kiện", html: "<ul><li><b>Loại 0</b> (sự thật): If + V(s), V(s) – <i>If you don't sleep, you feel tired.</i></li><li><b>Loại 1</b> (có thể xảy ra): If + hiện tại, will + V – <i>If you eat small meals, you <b>will avoid</b> overeating.</i></li><li><b>Loại 2</b> (không có thật ở hiện tại): If + quá khứ (were), would + V – <i>If children <b>were eating</b> healthier, they <b>wouldn't be facing</b> weight issues.</i></li><li><b>Loại 3</b> (không có thật ở quá khứ): If + had V3, would have V3 – <i>If you <b>had started</b> earlier, you <b>would have seen</b> improvements.</i></li><li><b>Hỗn hợp</b> (quá khứ → hiện tại): If + had V3, would + V – <i>If you <b>had made</b> this change earlier, you <b>would</b> already <b>be feeling</b> the benefits.</i></li></ul>" },
        { h: "Modal verbs", html: "<ul><li><b>should / shouldn't</b>: lời khuyên – <i>You should get eight hours of sleep.</i></li><li><b>may / might</b>: khả năng (không chắc) – <i>Too much sugar might cause weight issues.</i></li><li><b>must</b>: bắt buộc từ người nói / quy định mạnh · <b>have to</b>: bắt buộc từ bên ngoài · <b>don't have to</b>: không cần · <b>mustn't</b>: cấm</li><li><b>can / can't</b>: khả năng, sự cho phép</li></ul>" }
      ] },
      { type: "select", title: "A. Nối hai vế câu điều kiện (Text: How to stay fit, happy and healthy)", inst: "Chọn vế sau (a–h) phù hợp.",
        optsBox: "<b>a</b> you would have seen improvements in your overall health by now. · <b>b</b> you would have saved money and improved your health by now. · <b>c</b> you would already be experiencing the benefits. · <b>d</b> you will notice significant improvements. · <b>e</b> keeping a piece of fruit or a few nuts at hand will help. · <b>f</b> you will struggle to maintain good health. · <b>g</b> you will stay fit without spending much money. · <b>h</b> you will avoid overeating.",
        opts: ["a", "b", "c", "d", "e", "f", "g", "h"], items: [
          { q: "1. If you had incorporated regular exercise into your routine earlier,", a: "c" },
          { q: "2. If you eat small meals throughout the day,", a: "h" },
          { q: "3. If you are sleep-deprived,", a: "f" },
          { q: "4. If you are susceptible to snacking,", a: "e" },
          { q: "5. If you quit these bad habits one by one,", a: "d" },
          { q: "6. If you had given up smoking or drinking earlier,", a: "b" },
          { q: "7. If you had started eating healthier foods sooner,", a: "a" },
          { q: "8. If you choose physical activities like walking or swimming,", a: "g" }
        ] },
      { type: "gap", title: "B. Chia động từ trong câu điều kiện", inst: "Viết dạng đúng của động từ trong ngoặc.", paras: [
        "1. If you [[eat]] (eat) too much sugar, you will gain weight.",
        "2. If you get eight hours of sleep, you [[will feel|'ll feel]] (feel) more energetic.",
        "3. If children [[were]] (be) more active, they wouldn't have weight issues.",
        "4. If I had more free time, I [[would go|'d go]] (go) swimming every day.",
        "5. If you [[had started|'d started]] (start) exercising earlier, you would have seen the benefits by now.",
        "6. If she had seen a doctor earlier, she [[would have recovered]] (recover) more quickly.",
        "7. If children continue to gain weight, they [[will face|will likely face]] (face) more health problems in the future.",
        "8. If kids [[choose]] (choose) activities they enjoy, they will be more motivated to stay active."
      ] },
      { type: "mcq", title: "C. Modal verbs – lời khuyên, khả năng, bắt buộc", items: [
        { q: "You look tired. You ___ go to bed earlier.", o: ["should", "mustn't", "might"], a: 0 },
        { q: "Take an umbrella. It ___ rain this afternoon.", o: ["must", "might", "should"], a: 1 },
        { q: "You ___ smoke in the hospital. It's against the rules.", o: ["don't have to", "mustn't", "may"], a: 1 },
        { q: "I ___ take this medicine three times a day – the doctor said so.", o: ["have to", "might", "can't"], a: 0 },
        { q: "It's a free check-up, so you ___ pay anything.", o: ["mustn't", "don't have to", "shouldn't"], a: 1 },
        { q: "Children ___ eat too many sweets; it's bad for their teeth.", o: ["shouldn't", "may", "have to"], a: 0 },
        { q: "Skipping breakfast ___ make you feel hungry and tired before lunch.", o: ["may", "must", "has to"], a: 0 }
      ] },
      { type: "write", title: "D. Sắp xếp thành câu hoàn chỉnh", inst: "Đối chiếu với câu mẫu sau khi nộp.", items: [
        { cue: "are / If / to / sleep-deprived / health / you / you / maintain / will / good / struggle", a: ["If you are sleep-deprived, you will struggle to maintain good health."] },
        { cue: "you / meals / small / throughout / will / eat / If / the / day / you / overeating / avoid", a: ["If you eat small meals throughout the day, you will avoid overeating."] },
        { cue: "you / this / made / change / If / be / feeling / already / benefits / the / earlier / would / you / had", a: ["If you had made this change earlier, you would already be feeling the benefits."] },
        { cue: "facing / be / healthier / such / they / significant / were / wouldn't / eating / and / more / If / exercising / children / issues / weight", a: ["If children were eating healthier and exercising more, they wouldn't be facing such significant weight issues."] },
        { cue: "be / enjoy / stay / If / they / choose / to / activities / will / motivated / kids / a / more / they / variety / active / of / physical", a: ["If kids choose a variety of physical activities they enjoy, they will be more motivated to stay active."] }
      ] }
    ]
  },

  nghe: {
    sub: "Gap-filling: How to stay fit, happy and healthy · Kids are running more slowly",
    goal: "Nghe bài nói về lời khuyên sức khoẻ và một nghiên cứu khoa học; điền đúng từ (ONE WORD), chú ý đuôi -ing, -ed, so sánh hơn (slower, lower) và số liệu.",
    note: "Nghe tối đa 2 lần trước khi nộp.",
    sections: [
      { type: "gap", title: "A. How to stay fit, happy and healthy", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text1.mp3", voice: "bf_emma",
        paras: [
          "If you've been listening to the news, you already know that our national obesity levels are rising by the day. It has never been more important to watch what you are [[eating]] and to get an adequate amount of exercise and sleep to keep yourself fit and healthy. Though it may feel like hard work at first, if you adopt an exercise routine and start to [[adapt]] to a new situation, you'll forget you ever did things differently.",
          "Get more sleep! Sleep is crucial, and almost a third of the US population doesn't get enough to stay physically and mentally healthy. If you are sleep-[[deprived]], you will struggle to maintain good health. Try changing your habits to get a full eight hours every night. If you had made this change earlier, you would already be [[feeling]] the benefits.",
          "Strive for a better diet. If you are susceptible to [[snacking]], keeping a piece of fruit or a few nuts at hand will help. If you eat small meals throughout the day, you will avoid [[overeating]]. Reduce portion sizes, take out white bread and replace it with whole grains, and ensure each meal contains at least one portion of fruit or [[vegetables]].",
          "Stop all those bad habits. If you quit these bad habits one by one, you will notice significant improvements. If you had given up [[smoking]] or drinking earlier, you would have saved money and improved your health by now. If necessary, seek medical advice and assistance to make further steps towards stopping [[completely]].",
          "Exercise, exercise, exercise. We should all be doing at least 30 minutes of exercise, 3 to 4 times a week. If you had incorporated regular exercise into your routine earlier, you would already be experiencing the [[benefits]]. Doing cardiovascular exercises like walking or [[jogging]] a few times a week will do your body and heart good."
        ] },
      { type: "gap", title: "B. Kids today are running more slowly", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text2.mp3", voice: "bm_george",
        paras: [
          "If you've been following the news, you probably know that kids today are running more [[slowly]] than they did 30 years ago. A recent report from the American Heart Association shows that fitness levels in children are [[lower]] now than they were three decades ago. Researchers analyzed data spanning 46 years, covering over 25 million children in 28 [[countries]]. They found that today's kids run a kilometre about one minute [[slower]] than their parents did at the same age. This trend is consistent for both boys and girls, with the distance a child can run [[decreasing]] by around half a percent each year.",
          "One of the main reasons for this decline in running ability is [[obesity]]. If children were eating healthier and exercising more, they wouldn't be facing such significant weight issues. The problem is made worse by kids [[consuming]] too much and not being active enough.",
          "Researchers are [[concerned]] about these findings. Lead researcher Dr. Grant Tomkinson warns that an unfit young person is more [[prone]] to developing heart disease later in life. He stresses the importance of [[inspiring]] children to develop fitness habits that will benefit them now and in the future. If kids choose a variety of physical activities they [[enjoy]], they will be more motivated to stay active. Whether they become strong like a weightlifter, flexible like a gymnast, or [[skillful|skilful]] like a tennis player, the key is to keep moving and stay [[healthy]]."
        ] }
    ]
  },

  doc: {
    sub: "How to stay fit · Kids' fitness levels · Matching headings, Summary completion",
    goal: "Làm Matching headings (chọn tiêu đề tóm ý chính, loại bẫy từ khoá như 'money', 'fast food') và Summary completion có khung từ (xác định loại từ, đọc kỹ ngữ cảnh trước và sau chỗ trống).",
    passages: [
      { title: "Text 1 · How to stay fit, happy and healthy", paras: [
        "<span class='pl'>A</span> If you've been listening to the news, you already know that our national obesity levels are rising by the day. It has never been more important to watch what you are eating and to get an adequate amount of exercise and sleep to keep yourself fit and healthy. Though it may feel like hard work at first, if you adopt an exercise routine and start to adapt to a new situation, you'll forget you ever did things differently.",
        "<span class='pl'>B</span> Sleep is crucial, and almost a third of the US population doesn't get enough to stay physically and mentally healthy. If you are sleep-deprived, you will struggle to maintain good health. Try changing your habits to get a full eight hours every night. If you had made this change earlier, you would already be feeling the benefits.",
        "<span class='pl'>C</span> Look at your diet and what you're eating now, and make changes where you see fit. If you are susceptible to snacking, keeping a piece of fruit or a few nuts at hand will help. If you eat small meals throughout the day, you will avoid overeating. Reduce portion sizes, take out white bread and replace it with whole grains, and ensure each meal contains at least one portion of fruit or vegetables. If you had started eating healthier foods sooner, you would have seen improvements in your overall health by now.",
        "<span class='pl'>D</span> Take a look at your current lifestyle and make a small list of everything you do that is not good for your health. If you quit these bad habits one by one, you will notice significant improvements. If you had given up smoking or drinking earlier, you would have saved money and improved your health by now. Start by cutting back on how many drinks you have or cigarettes you smoke each day. If necessary, seek medical advice and assistance to make further steps towards stopping completely.",
        "<span class='pl'>E</span> We should all be doing at least 30 minutes of exercise, 3 to 4 times a week, to maintain good health and keep fit. If you choose physical activities like walking, cycling, running, swimming, or weightlifting, you will stay fit without spending much money. If you had incorporated regular exercise into your routine earlier, you would already be experiencing the benefits. Most of these exercises are inexpensive, and doing cardiovascular exercises like walking or jogging a few times a week will do your body and heart good."] },
      { title: "Text 2 · Kids are running more slowly", paras: [
        "<span class='pl'>A</span> If you've been following the news, you probably know that kids today are running more slowly than they did 30 years ago. A recent report from the American Heart Association shows that fitness levels in children are lower now than they were three decades ago. Researchers analyzed data spanning 46 years, covering over 25 million children in 28 countries. They found that today's kids run a kilometre about one minute slower than their parents did at the same age. This trend is consistent for both boys and girls, with the distance a child can run decreasing by around half a percent each year.",
        "<span class='pl'>B</span> One of the main reasons for this decline in running ability is obesity. If children were eating healthier and exercising more, they wouldn't be facing such significant weight issues. The problem is exacerbated by kids consuming too much and not being active enough.",
        "<span class='pl'>C</span> Researchers are concerned about these findings. If children continue to gain weight and lose fitness, they will likely face more health problems in the future. Lead researcher Dr. Grant Tomkinson warns that an unfit young person is more prone to developing heart disease later in life. He stresses the importance of inspiring children to develop fitness habits that will benefit them now and in the future. If kids choose a variety of physical activities they enjoy, they will be more motivated to stay active. Whether they become strong like a weightlifter, flexible like a gymnast, or skillful like a tennis player, the key is to keep moving and stay healthy."] }
    ],
    sections: [
      { type: "select", title: "Text 1 · Questions 1–5: Matching headings", inst: "Choose the correct heading for each paragraph from the list (i–vii). There are two extra headings.",
        optsBox: "<b>i</b> Importance of regular exercise for good health · <b>ii</b> Making healthy changes to your diet · <b>iii</b> Importance of maintaining a healthy lifestyle · <b>iv</b> Improving health by eliminating bad habits · <b>v</b> Can money buy you fitness? · <b>vi</b> Can eating fast food every day lead to weight loss? · <b>vii</b> The importance of getting enough sleep",
        opts: ["i", "ii", "iii", "iv", "v", "vi", "vii"], items: [
          { q: "Paragraph A", a: "iii" }, { q: "Paragraph B", a: "vii" }, { q: "Paragraph C", a: "ii" }, { q: "Paragraph D", a: "iv" }, { q: "Paragraph E", a: "i" }
        ] },
      { type: "gap", title: "Text 1 · Questions 6–17: Summary completion", inst: "Complete the summary using words from the box. Each word is used once.",
        bank: ["white bread", "swimming", "heart", "inexpensive", "vegetables", "week", "sleep", "alcohol", "nuts", "30", "eating", "eight", "cycling"],
        paras: [
          "Obesity levels are rising, so it is very important to watch what you eat, exercise, and get enough [[sleep]].",
          "<b>Sleep:</b> Many people do not sleep enough. Try to sleep for [[eight|8]] hours every night.",
          "<b>Diet:</b> Look at what you are [[eating]] and make better choices. Keep fruit or [[nuts]] nearby if you like snacking. Have small meals during the day, remove [[white bread]], and include fruit or [[vegetables]] in every meal.",
          "<b>Lifestyle:</b> Find and stop bad habits like smoking or drinking too much [[alcohol]]. Cut down slowly and ask for help if needed.",
          "<b>Exercise:</b> Do at least [[30|thirty]] minutes of exercise, 3 to 4 times a [[week]]. Activities like walking, [[cycling|swimming]], running, [[swimming|cycling]] or lifting weights are good and [[inexpensive]]. Regular exercise keeps your body and [[heart]] healthy."
        ] },
      { type: "select", p: 1, title: "Text 2 · Questions 18–20: Matching headings", inst: "Choose the correct heading for each paragraph (i–v). There are two extra headings.",
        optsBox: "<b>i</b> The importance of fitness habits for children · <b>ii</b> Are kids running faster than ever before? · <b>iii</b> Decline in fitness levels among children over the past 30 years · <b>iv</b> Can eating more and exercising less improve running performance? · <b>v</b> The impact of obesity on children's running ability",
        opts: ["i", "ii", "iii", "iv", "v"], items: [
          { q: "Paragraph A", a: "iii" }, { q: "Paragraph B", a: "v" }, { q: "Paragraph C", a: "i" }
        ] },
      { type: "gap", p: 1, title: "Text 2 · Questions 21–29: Summary completion", inst: "Complete the summary using words from the box.",
        bank: ["heart disease", "obesity", "28", "25 million", "46", "keep moving", "one minute", "much", "health"],
        paras: [
          "A report from the American Heart Association shows that children's fitness levels are lower now than 30 years ago. Researchers analyzed [[46|forty-six]] years of data from over [[25 million]] children in [[28|twenty-eight]] countries, finding that today's kids run a kilometre about [[one minute|1 minute]] slower than their parents did at the same age.",
          "[[Obesity]] is a key reason for this decline. Children are eating too [[much]] and not exercising enough, leading to weight issues. Researchers are concerned that if this trend continues, kids will face more [[health]] problems in the future. Dr. Grant Tomkinson warns that unfit children are more likely to develop [[heart disease]] later in life. The key is to [[keep moving]] and stay healthy."
        ] }
    ]
  },

  noi: {
    sub: "Part 1: Health & fitness · Part 2: A time when you were ill",
    goal: "Trả lời Part 1 về thói quen sức khoẻ, dùng should/might và câu điều kiện; kể Part 2 về một lần bị ốm theo trình tự thời gian (quá khứ đơn/tiếp diễn), mô tả triệu chứng và bài học.",
    note: "Bấm 🎙 Ghi âm → nói → ⏹ Dừng → nghe lại.",
    sections: [
      { type: "speak", title: "Part 1 – Health & fitness", time: "Answer → Explain → Example (2–4 câu)", items: [
        { q: "What do you do to stay healthy?", ideas: ["go jogging / play badminton", "eat more vegetables", "get enough sleep"], model: "I try to stay active by playing badminton with my friends three times a week. I also eat a lot of vegetables and avoid fast food. Most importantly, I try to get at least eight hours of sleep, because if I'm sleep-deprived, I can't concentrate at school." },
        { q: "Do you think teenagers today are less healthy than in the past?", ideas: ["spend more time on screens", "less physical activity", "fast food", "weight issues"], model: "Yes, I think so. Teenagers today spend hours on their phones and computers, so they do less physical activity than their parents did. They also eat more fast food and sugary drinks, which can lead to weight issues." },
        { q: "What should people do if they want to get fit?", ideas: ["should start slowly", "exercise routine", "cut back on…"], model: "First, they should start slowly and build an exercise routine, for example jogging for twenty minutes three times a week. They should also cut back on snacks and sugary drinks. If they stick to it, they will notice improvements after a few weeks." },
        { q: "How often do you get ill?", ideas: ["rarely", "catch a cold", "when the weather changes"], model: "I rarely get ill, maybe once or twice a year. I usually catch a cold when the weather changes suddenly, but I recover quickly if I rest and drink lots of warm water." }
      ] },
      { type: "speak", title: "Part 2 – Cue card", items: [
        { card: { topic: "Describe a time when you were ill.", say: ["when this was", "what your symptoms were", "how long the illness lasted"], end: "and say how it affected your life at the time." },
          ideas: ["I've never been seriously ill, but I remember that…", "I was walking home when it suddenly started to rain…", "I had a headache, sore throat, cough and blocked nose", "I went to see my doctor for a check-up", "I had no choice but to…", "Luckily, I quickly recovered after…", "After this experience, I realized that…"],
          model: "Well, I've never been seriously ill, but I remember that a couple of weeks ago, I took three days off school because I had a cold.\nI was walking home from school when it suddenly started to rain heavily. Unfortunately, I didn't have a raincoat or an umbrella, so I got soaked. The next morning, I felt a bit sick. I had a headache, a sore throat, a cough and a blocked nose.\nI decided to see my doctor for a check-up. She said I had a bad cold, so I had to take some medicine and get some rest. At that time, I was about to take an important exam. Because I was sick, I had no choice but to stay at home and take the exam later.\nLuckily, I quickly recovered after three days. I felt much better and could go back to school.\nAfter this experience, I realized that health is very important. If I had brought an umbrella that day, I wouldn't have missed the exam. Now, I try to take good care of my health and get enough rest when I feel tired." }
      ], phrases: ["I had a headache / a sore throat", "I got soaked", "see a doctor for a check-up", "had no choice but to…", "recover quickly", "If I had…, I wouldn't have…"] }
    ]
  },

  viet: {
    sub: "Writing Task 2 – Causes & Solutions: Children's fitness",
    goal: "Viết bài Task 2 dạng Causes – Solutions: mở bài paraphrase + nêu bố cục, đoạn nguyên nhân (2 ý), đoạn giải pháp (2 ý tương ứng), kết bài; dùng should/must và câu điều kiện để đưa giải pháp.",
    sections: [
      { type: "rules", title: "Template: Causes & Solutions", items: [
        { h: "Bố cục 4 đoạn", html: "<ul><li><b>Introduction:</b> paraphrase + <i>This essay will discuss the main causes of this problem and suggest some solutions.</i></li><li><b>Body 1 – Causes:</b> <i>There are several reasons for this. The first cause is… Another reason is…</i> (+ giải thích, ví dụ)</li><li><b>Body 2 – Solutions:</b> <i>However, there are some measures that can be taken. Firstly, parents should… Secondly, schools must… If…, children will…</i></li><li><b>Conclusion:</b> <i>In conclusion, … is mainly caused by… and…, but this can be solved if…</i></li></ul>" }
      ] },
      { type: "essay", title: "Bài viết", prompt: "Nowadays, children are not as fit and healthy as children in the past. What are the causes of this problem, and what solutions can you suggest? <br><span class='msg'>Write at least 250 words.</span>",
        outline: ["Intro: paraphrase (kids today are less fit, fitness levels lower than 30 years ago) + this essay will discuss causes and solutions", "Cause 1: unhealthy diet – fast food, sugary drinks, snacking → obesity, weight issues", "Cause 2: lack of physical activity – screen time, video games, less outdoor play, heavy homework", "Solution 1: parents should cook healthy meals, limit fast food, set an example", "Solution 2: schools should include more PE, sports clubs; children choose activities they enjoy → more motivated to stay active", "Conclusion"],
        useful: ["fitness levels", "obesity", "weight issues", "fast food", "physical activities", "stay active", "screen time", "regular exercise", "should", "must", "if", "diet", "in conclusion"],
        checks: [
          { t: "Viết ít nhất 250 từ", wc: 250 },
          { t: "Dùng ít nhất 7 từ/cụm từ trong khung", use: 7 },
          { t: "Có 4 đoạn: mở bài – nguyên nhân – giải pháp – kết bài" },
          { t: "Mỗi giải pháp tương ứng với một nguyên nhân" },
          { t: "Có ít nhất 2 câu điều kiện và 2 modal verbs (should/must…)" },
          { t: "Đã soát chính tả, chia động từ, dấu câu" }
        ],
        model: "It is often said that children today are less fit and healthy than those in previous generations. In fact, research shows that children now run a kilometre about one minute slower than their parents did at the same age. This essay will discuss the main causes of this problem and suggest some solutions.\nThere are two main reasons why children's fitness levels have fallen. The first cause is an unhealthy diet. Fast food and sugary drinks are cheap and easy to buy, so many children eat them every day instead of home-cooked meals. As a result, more and more children are facing weight issues and even obesity. Another reason is a lack of physical activity. Children today spend hours in front of screens playing video games or watching videos, and they also have a lot of homework, so they rarely play outside or do sport.\nHowever, there are some measures that can be taken. Firstly, parents should provide healthy meals with plenty of fruit, vegetables and whole grains, and they should limit fast food at home. If parents set a good example, children will develop better eating habits. Secondly, schools must give physical education more importance by offering more PE lessons and after-school sports clubs. If children can choose activities they enjoy, such as football, swimming or dancing, they will be more motivated to stay active. Parents could also set limits on screen time and encourage outdoor play at weekends.\nIn conclusion, children are less fit than in the past mainly because of unhealthy diets and a lack of exercise. However, if families and schools work together to promote healthy eating and regular exercise, this problem can be solved." }
    ]
  }
};
