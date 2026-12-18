/* Tuần 14 – Environment. Nguồn: curriculum W14 (texts: Pollution and Its Consequences, Global Warming), Grammar W14 T2 (Concession: although, despite, in spite of, even though), Nghe-đục lỗ W14 Text 1 & 2, Reading W14 T1 & T2 (T/F/NG + Summary completion), Speaking Part 1 Environment; prepositions of time & movement theo curriculum; Writing Task 2: Pollution – causes & solutions. */
window.LT_WEEK = {
  n: 14, topic: "Environment", grammarTitle: "Concession (although, despite) · Prepositions (for, since, during, while…)",
  color: "#2e7d32", color2: "#0288d1", soft: "#e8f5e9",

  vocab: {
    sub: "Pollution, waste, global warming & solutions · 30 từ",
    goal: "Nhớ nghĩa, phát âm và dùng đúng 30 từ/cụm từ về ô nhiễm, rác thải, biến đổi khí hậu và giải pháp để đọc hiểu, nói Part 1 và viết bài nguyên nhân – giải pháp về ô nhiễm.",
    words: [
      { w: "pollution", p: "n", m: "sự ô nhiễm", ex: "No part of our environment has escaped pollution." },
      { w: "contaminate", p: "v", m: "làm ô nhiễm, nhiễm bẩn", ex: "Our land, air and water have been contaminated." },
      { w: "pollutant", p: "n", m: "chất gây ô nhiễm", ex: "Pollutants pose a serious threat to our health." },
      { w: "pose a threat to", p: "v", m: "đe doạ đến", ex: "Plastic waste poses a threat to marine life." },
      { w: "industrial waste", p: "n", m: "chất thải công nghiệp", ex: "Industrial waste often contains toxic substances." },
      { w: "toxic", p: "adj", m: "độc hại", ex: "Toxic chemicals can kill plants and animals." },
      { w: "poisonous fumes", p: "n", m: "khí độc", ex: "Chimneys fill the air with poisonous fumes." },
      { w: "nuclear waste", p: "n", m: "chất thải hạt nhân", ex: "Nuclear waste must be buried deep underground." },
      { w: "radioactive", p: "adj", m: "phóng xạ", ex: "Plutonium waste stays radioactive for 24,000 years." },
      { w: "fossil fuels", p: "n", m: "nhiên liệu hoá thạch", ex: "Oil, coal and gas are fossil fuels." },
      { w: "carbon dioxide", p: "n", m: "khí CO₂", ex: "Burning fossil fuels puts carbon dioxide into the air." },
      { w: "alternative energy", p: "n", m: "năng lượng thay thế", ex: "Solar power is a form of alternative energy." },
      { w: "packaging", p: "n", m: "bao bì", ex: "Almost everything we buy comes in packaging." },
      { w: "dump", p: "n", m: "bãi rác", ex: "Plastic ends up in huge dumps outside cities." },
      { w: "get rid of", p: "v", m: "loại bỏ, vứt bỏ", ex: "Glass and aluminium are hard to get rid of." },
      { w: "recycle", p: "v", m: "tái chế", ex: "We should recycle paper, plastic and cans." },
      { w: "global warming", p: "n", m: "sự nóng lên toàn cầu", ex: "Global warming is causing sea levels to rise." },
      { w: "greenhouse effect", p: "n", m: "hiệu ứng nhà kính", ex: "Carbon dioxide traps heat, causing the greenhouse effect." },
      { w: "climate change", p: "n", m: "biến đổi khí hậu", ex: "Climate change leads to more extreme weather." },
      { w: "atmosphere", p: "n", m: "bầu khí quyển", ex: "Heat is trapped in the Earth's atmosphere." },
      { w: "trap heat", p: "v", m: "giữ nhiệt", ex: "Greenhouse gases trap heat near the Earth's surface." },
      { w: "greenhouse gas", p: "n", m: "khí nhà kính", ex: "Methane is a powerful greenhouse gas." },
      { w: "emissions", p: "n", m: "khí thải", ex: "Cars produce harmful emissions." },
      { w: "deforestation", p: "n", m: "nạn phá rừng", ex: "Deforestation destroys animals' habitats." },
      { w: "single-use plastic", p: "n", m: "nhựa dùng một lần", ex: "Many cafés have stopped using single-use plastic straws." },
      { w: "environmentally friendly", p: "adj", m: "thân thiện với môi trường", ex: "Cycling is an environmentally friendly way to travel." },
      { w: "reduce", p: "v", m: "cắt giảm", ex: "We must reduce the amount of rubbish we produce." },
      { w: "raise awareness", p: "v", m: "nâng cao nhận thức", ex: "Schools should raise awareness of environmental issues." },
      { w: "tackle", p: "v", m: "giải quyết, xử lý (vấn đề)", ex: "Governments must work together to tackle pollution." },
      { w: "impose strict laws", p: "v", m: "áp đặt luật nghiêm ngặt", ex: "Governments should impose strict laws on factories." }
    ],
    sections: [
      { type: "flash", title: "A. Flashcards – học từ", inst: "Đọc to, bấm 🔊 để nghe, bấm thẻ để xem nghĩa." },
      { type: "select", title: "B. Nối nghĩa", inst: "Chọn từ tiếng Anh đúng với nghĩa tiếng Việt.",
        opts: ["contaminate", "toxic", "radioactive", "packaging", "dump", "atmosphere", "emissions", "deforestation", "tackle", "raise awareness"],
        items: [
          { q: "làm ô nhiễm, nhiễm bẩn", a: "contaminate" }, { q: "độc hại", a: "toxic" }, { q: "phóng xạ", a: "radioactive" },
          { q: "bao bì", a: "packaging" }, { q: "bãi rác", a: "dump" }, { q: "bầu khí quyển", a: "atmosphere" },
          { q: "khí thải", a: "emissions" }, { q: "nạn phá rừng", a: "deforestation" }, { q: "giải quyết (vấn đề)", a: "tackle" }, { q: "nâng cao nhận thức", a: "raise awareness" }
        ] },
      { type: "mcq", title: "C. Chọn đáp án đúng", items: [
        { q: "Oil, coal and natural gas are ___ fuels.", o: ["fossil", "nuclear", "alternative"], a: 0 },
        { q: "Pollutants ___ a serious threat to our health.", o: ["pose", "make", "take"], a: 0 },
        { q: "Carbon dioxide ___ heat in the atmosphere.", o: ["traps", "recycles", "reduces"], a: 0 },
        { q: "Plastic, glass and aluminium are very hard to get ___ of.", o: ["rid", "out", "away"], a: 0 },
        { q: "Using reusable bags instead of ___ plastic bags helps the environment.", o: ["single-use", "radioactive", "toxic"], a: 0 },
        { q: "Solar and wind power are examples of ___ energy.", o: ["alternative", "fossil", "industrial"], a: 0 }
      ] },
      { type: "gap", title: "D. Điền từ vào chỗ trống", inst: "Dùng từ trong khung.",
        bank: ["pollution", "industrial waste", "poisonous fumes", "recycle", "global warming", "greenhouse gases", "climate change", "environmentally friendly", "reduce", "impose strict laws"],
        paras: [
          "1. Air [[pollution]] in big cities causes breathing problems.",
          "2. Factories should not dump [[industrial waste]] into rivers.",
          "3. Old factory chimneys fill the air with [[poisonous fumes]].",
          "4. Please [[recycle]] your plastic bottles instead of throwing them away.",
          "5. Rising temperatures around the world are caused by [[global warming]].",
          "6. Methane and carbon dioxide are [[greenhouse gases]].",
          "7. Floods and droughts are becoming more common because of [[climate change]].",
          "8. Electric bikes are an [[environmentally friendly]] way to get around.",
          "9. We can [[reduce]] waste by bringing our own bags when we go shopping.",
          "10. Governments should [[impose strict laws]] on companies that pollute the environment."
        ] }
    ]
  },

  grammar: {
    sub: "Concession: although, even though, despite, in spite of · Prepositions: for, since, during, while, from…to, along, across, over",
    goal: "Nối hai ý trái ngược bằng although/even though + mệnh đề và despite/in spite of + danh từ/V-ing; dùng đúng giới từ chỉ thời gian (for, since, during, while, from…to) và chuyển động (along, across, over, through).",
    sections: [
      { type: "rules", title: "Ghi nhớ nhanh", items: [
        { h: "Mệnh đề nhượng bộ", html: "<ul><li><b>Although / Even though / Though + S + V</b>: <i><b>Although</b> there are rules, they are not always followed.</i></li><li><b>Despite / In spite of + N / V-ing / the fact that + S + V</b>: <i><b>Despite</b> the industrial benefits, CO₂ traps heat.</i> · <i><b>In spite of</b> being tired, he drove home.</i></li><li>❌ although + N · ❌ despite of</li></ul>" },
        { h: "Giới từ thời gian", html: "<ul><li><b>for</b> + khoảng thời gian (for 24,000 years) · <b>since</b> + mốc (since 1950)</li><li><b>during</b> + N (during the night) · <b>while</b> + S + V (while I was walking)</li><li><b>from … to …</b> (from 1990 to 2020)</li></ul>" },
        { h: "Giới từ chuyển động", html: "<ul><li><b>along</b>: dọc theo (walk along the river) · <b>across</b>: băng qua bề mặt (swim across the lake)</li><li><b>over</b>: bên trên, vượt qua (fly over the forest) · <b>through</b>: xuyên qua (go through the tunnel)</li></ul>" }
      ] },
      { type: "select", title: "A. Nối hai vế câu (Text: Global Warming)", inst: "Chọn vế sau (a–e) phù hợp.",
        optsBox: "<b>a</b> their combined effect contributes significantly to global warming. · <b>b</b> hardly anyone knows what they really mean. · <b>c</b> the carbon dioxide level is expected to reach at least 560 parts per million. · <b>d</b> carbon dioxide allows heat to remain trapped, as in a greenhouse. · <b>e</b> they have a significant environmental impact.",
        opts: ["a", "b", "c", "d", "e"], items: [
          { q: "1. Although we benefit from industrial advancements,", a: "c" },
          { q: "2. Although these terms are often used interchangeably,", a: "b" },
          { q: "3. Despite the industrial benefits,", a: "d" },
          { q: "4. Even though these activities are essential to modern life,", a: "e" },
          { q: "5. Despite the natural and human-made sources of these gases,", a: "a" }
        ] },
      { type: "mcq", title: "B. Although hay Despite?", items: [
        { q: "___ there are rules, they are not always followed.", o: ["Although", "Despite", "In spite of"], a: 0 },
        { q: "___ the safety measures, nuclear waste remains a big worry.", o: ["Although", "Despite", "Even though"], a: 1 },
        { q: "___ some cities have smokeless zones, burning fossil fuels is still a major problem.", o: ["In spite of", "Even though", "Despite"], a: 1 },
        { q: "In spite of ___ an umbrella, I got very wet in the rain.", o: ["I had", "having", "have"], a: 1 },
        { q: "They went to the football match despite ___.", o: ["the rain", "it rained", "it was raining"], a: 0 },
        { q: "___ the fact that Tony studied very hard, he failed the test.", o: ["Although", "In spite of", "Even though"], a: 1 }
      ] },
      { type: "mcq", title: "C. Giới từ thời gian và chuyển động", items: [
        { q: "Plutonium waste stays radioactive ___ 24,000 years.", o: ["for", "since", "during"], a: 0 },
        { q: "Four-fifths of the growth has come ___ 1950.", o: ["for", "since", "from"], a: 1 },
        { q: "I fell asleep ___ the documentary about climate change.", o: ["while", "during", "for"], a: 1 },
        { q: "___ I was walking to school, I saw people picking up litter.", o: ["During", "While", "Since"], a: 1 },
        { q: "We walked ___ the river and collected plastic bottles.", o: ["along", "over", "through"], a: 0 },
        { q: "The birds flew ___ the polluted lake without stopping.", o: ["over", "along", "since"], a: 0 },
        { q: "The museum is open ___ 9 a.m. to 5 p.m.", o: ["since", "from", "during"], a: 1 }
      ] },
      { type: "write", title: "D. Viết lại câu", inst: "Viết lại câu bắt đầu bằng từ cho sẵn, nghĩa không đổi. Đối chiếu với câu mẫu sau khi nộp.", items: [
        { cue: "Although I was late, I didn't miss the bus. → In spite of …", a: ["In spite of being late, I didn't miss the bus.", "In spite of being late, I did not miss the bus."] },
        { cue: "In spite of the rain, they went to the football match. → Although …", a: ["Although it rained, they went to the football match.", "Although it was raining, they went to the football match."] },
        { cue: "Kate never learnt Spanish. She lived in Spain for years. → Although …", a: ["Although Kate lived in Spain for years, she never learnt Spanish.", "Although Kate lived in Spain for years, she never learned Spanish."] },
        { cue: "Although the weather was bad, she went to school on time. → In spite of …", a: ["In spite of the bad weather, she went to school on time."] },
        { cue: "They have very little money. They are happy. → Despite …", a: ["Despite having very little money, they are happy.", "Despite having little money, they are happy."] },
        { cue: "In spite of the traffic jam, they arrived on time. → Although …", a: ["Although there was a traffic jam, they arrived on time.", "Although the traffic was heavy, they arrived on time."] }
      ] }
    ]
  },

  nghe: {
    sub: "Gap-filling: Pollution and Its Consequences · Global Warming",
    goal: "Nghe bài nói học thuật về ô nhiễm và hiện tượng nóng lên toàn cầu; điền đúng từ (ONE WORD AND/OR A NUMBER), chú ý số lớn (24,000; 700 million), từ nối nhượng bộ và từ học thuật.",
    note: "Nghe tối đa 2 lần trước khi nộp.",
    sections: [
      { type: "gap", title: "A. Pollution and Its Consequences", inst: "Nghe và điền <b>ONE WORD AND/OR A NUMBER</b>.", audio: "../a/text1.mp3", voice: "bm_george",
        paras: [
          "No part of our environment has escaped the effects of [[pollution]]. All over the world, our land, air, and water have been contaminated by an increasing number of waste materials and substances. These pollutants not only ruin the beauty of our surroundings but also pose a serious threat to our [[health]]. Industrial waste often contains toxic substances that can kill plants and animals. When there is no proper government control, factories let these substances flow into [[rivers]], while their chimneys fill the air with poisonous fumes. Although there are rules, they are not always [[followed]].",
          "Nuclear waste is even more dangerous than industrial waste. Plutonium waste stays dangerously radioactive for [[24,000|24000|twenty-four thousand]] years, and uranium waste stays so for 700 [[million]] years. Despite these safety measures, the potential for long-term environmental damage remains a big [[worry]].",
          "In towns and cities, using fossil fuels for heating puts a lot of carbon dioxide into the air. Although some cities have become smokeless zones, the overall impact of burning fossil fuels is still a major [[problem]]. Even though there are alternative energy sources, they are not used widely enough, and fossil fuels are still very [[common]].",
          "But if we stop to think, each of us is guilty of [[polluting]] our environment in some way. Many packaging materials are very hard to get rid of and end up in huge [[dumps]] on the edges of many cities. Although attempts have been made to encourage factories to [[recycle]] these materials, few have shown much interest. Much more needs to be done to make a big [[difference]]."
        ] },
      { type: "gap", title: "B. Global Warming", inst: "Nghe và điền <b>ONE WORD AND/OR A NUMBER</b>.", audio: "../a/text2.mp3", voice: "bf_emma",
        paras: [
          "It seems as if every time you turn on the television news, you hear one of these catchphrases: global warming, greenhouse effect, climate change. Although these terms are often used interchangeably, hardly anyone knows what they really mean or how they [[relate]] to each other.",
          "In the past 100 years, industrial production has increased by [[fifty|50]] times. Four-fifths of that growth has come since 1950. This production, most of it based on the [[burning]] of wood and fossil fuels, has greatly increased the amount of carbon dioxide in the atmosphere. Despite the industrial [[benefits]], carbon dioxide allows heat that would normally escape from the Earth's atmosphere to remain [[trapped]], as it would in a greenhouse.",
          "Whenever you turn on a light, run an air conditioner, take a hot shower, or make toast, you [[contribute]] to the greenhouse effect. Even though these activities are essential to modern life, they have a significant environmental [[impact]].",
          "However, how can carbon dioxide be bad when human beings [[exhale]] it every time they breathe? In nature, carbon dioxide is necessary and harmless. Yet, people have produced far too [[much]] of it.",
          "Scientists have calculated that the atmosphere before the Industrial Revolution contained about [[280|two hundred and eighty]] parts per million of carbon dioxide. In [[contrast]], the current reading is near 360 parts per million. The carbon dioxide level is expected to [[reach]] at least 560 parts per million in the next 140 years.",
          "Carbon dioxide is not exclusively responsible for the greenhouse problem, however. Other greenhouse gases include chlorofluorocarbons, nitrogen oxides, and [[methane]]. Their combined effect contributes significantly to global [[warming]]."
        ] }
    ]
  },

  doc: {
    sub: "Pollution and Its Consequences · Global Warming · TFNG, Summary completion",
    goal: "Làm True/False/Not Given với các bẫy 'always', 'only', số liệu; Summary completion chọn từ trong khung (chú ý loại từ, số nhiều, cụm từ cố định).",
    passages: [
      { title: "Text 1 · Pollution and Its Consequences", paras: [
        "No part of our environment has escaped the effects of pollution. All over the world, our land, air, and water have been contaminated by an increasing number of waste materials and substances. These pollutants not only ruin the beauty of our surroundings but also pose a serious threat to our health and can result in severe consequences. Industrial waste often contains toxic substances that can kill plants and animals. When there is no proper government control, factories let these substances flow into rivers, while their chimneys fill the air with poisonous fumes, sometimes in areas very close to crowded cities. Although there are rules, they are not always followed, leading to ongoing environmental harm.",
        "Nuclear waste is even more dangerous than industrial waste. Although everything is done to make sure it is buried safely deep underground, plutonium waste stays dangerously radioactive for 24,000 years, and uranium waste stays so for 700 million years. Despite these safety measures, the potential for long-term environmental damage remains a big worry.",
        "In towns and cities, using fossil fuels (oil, coal, and gas) for heating puts a lot of carbon dioxide into the air. Although some cities have become smokeless zones where no coal or oil fires are allowed, the overall impact of burning fossil fuels is still a major problem. Even though there are alternative energy sources, they are not used widely enough, and fossil fuels are still very common.",
        "But if we stop to think, each of us is guilty of polluting our environment in some way. Almost everything we buy comes in some kind of container or packaging, made of paper, plastic, glass, or aluminum, which we usually throw away. Besides being expensive to collect, many of these materials – especially plastic, glass, and aluminum – are very hard to get rid of and end up in huge dumps on the edges of many cities, creating one of the worst types of pollution. Although attempts have been made to encourage factories to recycle these materials, few have shown much interest. While some progress has been made in recycling efforts, much more needs to be done to make a big difference."] },
      { title: "Text 2 · Global Warming", paras: [
        "It seems as if every time you turn on the television news, you hear one or another of the following catchphrases of the 1990s: global warming, greenhouse effect, climate change. Although these terms are often used interchangeably, hardly anyone knows what they really mean or how they relate to each other.",
        "In the past 100 years, in our effort to make the Earth a more civilized place, industrial production has increased by fifty times. Four-fifths of that growth has come since 1950. This production, most of it based on the burning of wood and fossil fuels like coal, oil, and natural gas, has greatly increased the amount of carbon dioxide in the atmosphere. When fossil fuels are burned, they release carbon into the air in the form of carbon dioxide. Despite the industrial benefits, carbon dioxide allows heat that would normally escape from the Earth's atmosphere to remain trapped, as it would in a greenhouse – thus the greenhouse effect.",
        "Whenever you turn on a light, run an air conditioner, take a hot shower, or make toast, you contribute to the greenhouse effect. It is a by-product of the use of energy – electricity, gasoline, or oil. Even though these activities are essential to modern life, they have a significant environmental impact.",
        "However, how can carbon dioxide be bad when human beings exhale it every time they breathe? Plants need carbon dioxide; they use it to grow. Oceans absorb it. And forests drink it in. Without carbon dioxide, the average surface temperature on Earth would be 0 degrees Fahrenheit, instead of 59 degrees Fahrenheit. In nature, carbon dioxide is necessary and harmless. Yet, in our effort to make the world a more comfortable place, people have produced far too much of it.",
        "By drilling holes into glaciers and testing the air bubbles trapped in ancient ice, by looking at fossilized plant tissues, and even by examining the air sealed in old telescopes, scientists have calculated that the atmosphere before the Industrial Revolution contained about 280 parts per million of carbon dioxide. In contrast, the current reading is near 360 parts per million. The carbon dioxide level is expected to reach at least 560 parts per million in the next 140 years.",
        "We have increased the amount of carbon dioxide in the air by 25 percent in the past century. Carbon dioxide is not exclusively responsible for the greenhouse problem, however. Other greenhouse gases include chlorofluorocarbons, nitrogen oxides, and methane. Their combined effect contributes significantly to global warming."] }
    ],
    sections: [
      { type: "tfng", title: "Text 1 · Questions 1–8", inst: "Do the statements agree with the information in Text 1? Choose <b>TRUE, FALSE</b> or <b>NOT GIVEN</b>.", items: [
        { q: "Pollution has affected every part of our environment.", a: "TRUE", ex: "No part of our environment has escaped the effects of pollution." },
        { q: "Factories always follow the rules about waste.", a: "FALSE", ex: "Although there are rules, they are not always followed." },
        { q: "Nuclear waste is more dangerous than industrial waste.", a: "TRUE", ex: "Nuclear waste is even more dangerous than industrial waste." },
        { q: "Uranium waste stays radioactive for longer than plutonium waste.", a: "TRUE", ex: "Plutonium: 24,000 years; uranium: 700 million years." },
        { q: "Using fossil fuels for heating does not affect the air.", a: "FALSE", ex: "…puts a lot of carbon dioxide into the air." },
        { q: "Alternative energy is now used more widely than fossil fuels.", a: "FALSE", ex: "…they are not used widely enough, and fossil fuels are still very common." },
        { q: "Most packaging is made of plastic.", a: "NOT GIVEN", ex: "Bài liệt kê paper, plastic, glass, aluminium nhưng không nói loại nào nhiều nhất." },
        { q: "Many factories have shown interest in recycling packaging.", a: "FALSE", ex: "…few have shown much interest." }
      ] },
      { type: "gap", title: "Text 1 · Questions 9–19: Summary completion", inst: "Complete the summary using words from the box. Each word/phrase is used once.",
        bank: ["pollutants", "measures", "plants and animals", "alternative energy", "radioactive", "toxic", "dumps", "industrial waste", "fossil fuels", "crowded cities", "carbon dioxide"],
        paras: [
          "Pollution affects every part of our environment, contaminating land, air and water worldwide. [[industrial waste]], full of [[toxic]] substances, can kill [[plants and animals]]. Factories, especially without proper government control, often release these [[pollutants]] into rivers and the air, harming areas near [[crowded cities]].",
          "Nuclear waste stays [[radioactive]] for thousands of years and, despite safety [[measures]], it is still a big worry.",
          "In cities, burning [[fossil fuels]] for heating releases large amounts of [[carbon dioxide]]. [[alternative energy]] sources are not used enough to solve this problem.",
          "Individuals also contribute to pollution through the packaging of almost everything we buy, which often ends up in huge [[dumps]] at the edges of cities."
        ] },
      { type: "tfng", p: 1, title: "Text 2 · Questions 20–27", inst: "Do the statements agree with the information in Text 2? Choose <b>TRUE, FALSE</b> or <b>NOT GIVEN</b>.", items: [
        { q: "Most people understand the difference between global warming and climate change.", a: "FALSE", ex: "…hardly anyone knows what they really mean or how they relate to each other." },
        { q: "Most of the growth in industrial production happened before 1950.", a: "FALSE", ex: "Four-fifths of that growth has come since 1950." },
        { q: "Turning on a light contributes to the greenhouse effect.", a: "TRUE", ex: "Whenever you turn on a light… you contribute to the greenhouse effect." },
        { q: "Without carbon dioxide, the Earth would be colder.", a: "TRUE", ex: "…would be 0 degrees Fahrenheit, instead of 59 degrees." },
        { q: "Scientists studied air from old telescopes to learn about past CO₂ levels.", a: "TRUE", ex: "…even by examining the air sealed in old telescopes." },
        { q: "The amount of carbon dioxide in the air has fallen by 25 percent in the past century.", a: "FALSE", ex: "We have <b>increased</b> the amount… by 25 percent." },
        { q: "Methane is more harmful than carbon dioxide.", a: "NOT GIVEN", ex: "Methane chỉ được liệt kê là một khí nhà kính khác; bài không so sánh mức độ." },
        { q: "Carbon dioxide is the only gas that causes the greenhouse problem.", a: "FALSE", ex: "Carbon dioxide is not exclusively responsible… Other greenhouse gases include…" }
      ] },
      { type: "gap", p: 1, title: "Text 2 · Questions 28–40: Summary completion", inst: "Complete the summary using words from the box. Each word/phrase is used once. There is one extra.",
        bank: ["industrial production", "1950", "carbon dioxide levels", "fossil fuels", "atmosphere", "greenhouse", "electricity", "plants", "temperature", "280", "560", "25", "chlorofluorocarbons", "oceans"],
        paras: [
          "Over the past 100 years, [[industrial production]] has increased fiftyfold, mostly since [[1950]], leading to a significant rise in [[carbon dioxide levels]] from burning [[fossil fuels]] like coal, oil and natural gas. This carbon dioxide traps heat in the [[atmosphere]], creating the [[greenhouse]] effect.",
          "Everyday activities such as using [[electricity]], gasoline or oil contribute to this effect. Although carbon dioxide is necessary for [[plants]] and helps maintain Earth's [[temperature]], we have produced too much of it. Before the Industrial Revolution, the atmosphere had about [[280]] parts per million of carbon dioxide; now it is around 360 and expected to reach [[560]] parts per million in 140 years.",
          "In the past century, we have increased atmospheric carbon dioxide by [[25]]%. Other greenhouse gases, such as [[chlorofluorocarbons]], nitrogen oxides and methane, also contribute to global warming."
        ] }
    ]
  },

  noi: {
    sub: "Part 1: Environment · Part 2: Something you do to protect the environment",
    goal: "Trả lời Part 1 về các vấn đề môi trường và cách bảo vệ môi trường; nói Part 2 về một việc làm bảo vệ môi trường, dùng although/despite để nêu khó khăn.",
    note: "Bấm 🎙 Ghi âm → nói → ⏹ Dừng → nghe lại.",
    sections: [
      { type: "speak", title: "Part 1 – Environment", time: "Answer → Explain → Example (2–4 câu)", items: [
        { q: "What do you do to protect the environment?", ideas: ["recycle", "bring my own bottle", "turn off lights", "single-use plastic"], model: "I try to do small things every day. For example, I bring my own water bottle to school instead of buying plastic ones, and I always turn off the lights when I leave a room. My family also separates rubbish for recycling." },
        { q: "Do you think pollution is a problem today?", ideas: ["definitely", "air pollution in big cities", "plastic in the ocean"], model: "Definitely. In big cities like Hanoi, the air is often polluted because of traffic and factories. Plastic waste is another serious problem, because it ends up in rivers and the ocean and harms marine animals." },
        { q: "Are there any environmental problems in your country?", ideas: ["air pollution", "floods", "deforestation", "rubbish"], model: "Yes, there are quite a few. Air pollution is getting worse in big cities, and many forests have been cut down. Because of climate change, the central region also suffers from more floods and storms than before." },
        { q: "How can we protect the environment?", ideas: ["governments: strict laws", "individuals: reduce, reuse, recycle", "raise awareness"], model: "I think both governments and individuals have a role. Governments should impose strict laws on factories and invest in alternative energy. Individuals can reduce waste, use public transport and recycle. Schools should also raise awareness among young people." }
      ] },
      { type: "speak", title: "Part 2 – Cue card", items: [
        { card: { topic: "Describe something you do to protect the environment.", say: ["what you do", "when and how you started doing it", "whether it is easy or difficult"], end: "and explain why you think it is important." },
          ideas: ["I'd like to talk about…", "I started doing this about… ago, when…", "Although it was difficult at first,…", "Despite…, I…", "It's important because…", "If everyone did this,…"],
          model: "I'd like to talk about something simple I do to protect the environment: I avoid single-use plastic.\nI started doing this about a year ago, after I watched a documentary about plastic in the ocean. It showed turtles and seabirds that had died because they ate plastic bags, and I felt really shocked. Since then, I've carried a reusable water bottle, a cloth shopping bag and a metal straw in my backpack every day.\nAlthough it was quite difficult at first, it has become a habit now. Sometimes I forget my bag, and some shops still give plastic bags automatically, so I have to say \"No, thank you\" quickly. Despite these small problems, I think I've reduced my plastic waste a lot.\nI think it's important because plastic takes hundreds of years to break down and it pollutes our rivers and oceans. One person can't solve the problem alone, but if everyone made small changes like this, it would make a big difference. I've also persuaded my parents and some friends to do the same, so I feel proud that I'm helping to raise awareness." }
      ], phrases: ["Although it was difficult at first,…", "Despite these small problems,…", "Since then, I've…", "single-use plastic", "reusable", "make a big difference", "raise awareness"] }
    ]
  },

  viet: {
    sub: "Writing Task 2 – Causes & Solutions: Pollution",
    goal: "Viết bài Task 2 dạng nguyên nhân – giải pháp (cá nhân và toàn cầu): mở bài paraphrase, đoạn nguyên nhân (2 ý), đoạn giải pháp chia cấp độ cá nhân và chính phủ/quốc tế, kết bài; dùng although/despite để tăng độ đa dạng câu.",
    sections: [
      { type: "rules", title: "Template: Causes & Solutions (individually & globally)", items: [
        { h: "Bố cục 4 đoạn", html: "<ul><li><b>Introduction:</b> paraphrase + <i>This essay will examine the main causes of this problem and suggest what can be done at both individual and global levels.</i></li><li><b>Body 1 – Causes:</b> <i>The main cause is… In addition,…</i> (industrial waste, fossil fuels, packaging/plastic, deforestation)</li><li><b>Body 2 – Solutions:</b> <i>Individually, people can… Globally, governments should…; countries must work together to…</i></li><li><b>Conclusion:</b> <i>In conclusion, although…, if both individuals and governments…, …</i></li></ul>" }
      ] },
      { type: "essay", title: "Bài viết", prompt: "Pollution of air, water and soil has become critical in recent years, and it takes millions of years for the environment to recover. What are the main causes of pollution? How can we tackle this problem individually and globally? <br><span class='msg'>Write at least 250 words.</span>",
        outline: ["Intro: paraphrase + essay will examine causes and individual/global solutions", "Cause 1: industry – factories release toxic waste into rivers, poisonous fumes; rules not always followed", "Cause 2: daily life – burning fossil fuels for transport/heating (CO₂), packaging & single-use plastic → dumps", "Solutions – individually: recycle, avoid single-use plastic, public transport, save electricity", "Solutions – globally: strict laws & fines for factories, invest in alternative energy, international agreements; raise awareness", "Conclusion"],
        useful: ["pollution", "industrial waste", "toxic", "poisonous fumes", "fossil fuels", "carbon dioxide", "packaging", "single-use plastic", "recycle", "alternative energy", "impose strict laws", "tackle", "although", "despite"],
        checks: [
          { t: "Viết ít nhất 250 từ", wc: 250 },
          { t: "Dùng ít nhất 7 từ/cụm từ trong khung", use: 7 },
          { t: "Trả lời đủ 2 câu hỏi: nguyên nhân và giải pháp" },
          { t: "Giải pháp có cả cấp độ cá nhân và toàn cầu" },
          { t: "Có ít nhất 2 câu dùng although / even though / despite / in spite of" },
          { t: "Kết bài tóm tắt, không thêm ý mới" }
        ],
        model: "In recent years, the pollution of our air, water and soil has reached a critical level, and the damage may take millions of years to repair. This essay will examine the main causes of this problem and suggest what can be done at both individual and global levels.\nThe main cause of pollution is industry. Many factories release industrial waste containing toxic substances into rivers, and their chimneys fill the air with poisonous fumes. Although most countries have environmental rules, they are not always followed, especially where government control is weak. Another major cause is our daily lifestyle. We burn huge amounts of fossil fuels for transport, electricity and heating, which puts carbon dioxide into the atmosphere. In addition, almost everything we buy comes in packaging, especially single-use plastic, which ends up in dumps, rivers and oceans.\nThere are several ways to tackle this problem. Individually, people can make small but important changes. They can recycle paper, glass and plastic, carry reusable bags and bottles, and use public transport or bicycles instead of private cars. Despite seeming small, these actions can make a big difference if millions of people take them. Globally, governments should impose strict laws on companies that pollute and fine those that break the rules. They should also invest in alternative energy such as solar and wind power. Since pollution does not stop at national borders, countries must work together through international agreements to reduce emissions.\nIn conclusion, pollution is mainly caused by industrial activities and our dependence on fossil fuels and plastic. Although the problem is serious, it can be reduced if individuals change their habits and governments cooperate to protect the environment." }
    ]
  }
};
