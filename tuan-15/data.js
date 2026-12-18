/* Tuần 15 – City & Town. Nguồn: curriculum W15 (texts: New York City, My Hometown, City or countryside – James & Debbie), Grammar W15 T1 & T2 (Reported speech), comparatives & superlatives (adj/adv) theo curriculum, Nghe-đục lỗ W15 text 1 & 2, Reading W15 T1 & T2 (Matching information, Matching headings, Y/N/NG), Writing task 2 city and town (problems + should governments encourage people to move). */
window.LT_WEEK = {
  n: 15, topic: "City & Town", grammarTitle: "Reported speech · Comparatives & superlatives (adj/adv)",
  color: "#37474f", color2: "#ff7043", soft: "#eceff1",

  vocab: {
    sub: "Cities, hometowns, city vs countryside · 30 từ",
    goal: "Nhớ nghĩa, phát âm và dùng đúng 30 từ/cụm từ về thành phố, thị trấn, quê hương và cuộc sống thành thị – nông thôn để mô tả nơi mình sống và viết bài về vấn đề của thành phố lớn.",
    words: [
      { w: "population", p: "n", m: "dân số", ex: "New York has a population of over seven million." },
      { w: "urban area", p: "n", m: "khu đô thị", ex: "The surrounding urban areas bring the total to 20 million." },
      { w: "global hub", p: "n", m: "trung tâm toàn cầu", ex: "New York is a global hub for finance and media." },
      { w: "settlement", p: "n", m: "khu định cư", ex: "The first permanent settlements were Dutch." },
      { w: "settler", p: "n", m: "người đến định cư", ex: "English settlers renamed the town New York." },
      { w: "immigrant", p: "n", m: "người nhập cư", ex: "Many Irish immigrants settled in New York." },
      { w: "diverse", p: "adj", m: "đa dạng", ex: "London is one of the most diverse cities in the world." },
      { w: "skyline", p: "n", m: "đường chân trời (của toà nhà)", ex: "The city has a dramatic skyline." },
      { w: "skyscraper", p: "n", m: "nhà chọc trời", ex: "It has more skyscrapers than any other city." },
      { w: "landmark", p: "n", m: "công trình biểu tượng", ex: "The Statue of Liberty is a famous landmark." },
      { w: "bustling", p: "adj", m: "nhộn nhịp, náo nhiệt", ex: "Ho Chi Minh City is a bustling, fast-paced city." },
      { w: "fast-paced", p: "adj", m: "nhịp sống nhanh", ex: "Life in big cities is fast-paced." },
      { w: "wealth and poverty", p: "n", m: "giàu và nghèo", ex: "The city shows striking contrasts of wealth and poverty." },
      { w: "resident", p: "n", m: "cư dân", ex: "The residents of Snow Owl are really kind." },
      { w: "local", p: "n/adj", m: "người địa phương / thuộc địa phương", ex: "The locals warn visitors about the wolves." },
      { w: "hometown", p: "n", m: "quê hương", ex: "My hometown is small but beautiful." },
      { w: "peaceful", p: "adj", m: "yên bình", ex: "The countryside is peaceful and calm." },
      { w: "picturesque", p: "adj", m: "đẹp như tranh", ex: "Hoi An is a picturesque old town." },
      { w: "historic", p: "adj", m: "có tính lịch sử", ex: "There is a historic library from the 1800s." },
      { w: "downside", p: "n", m: "mặt trái, nhược điểm", ex: "The downside is that everybody knows everything about everybody." },
      { w: "entertainment options", p: "n", m: "lựa chọn giải trí", ex: "Cities have more entertainment options." },
      { w: "traffic congestion", p: "n", m: "ùn tắc giao thông", ex: "Narrow streets lead to serious traffic congestion." },
      { w: "air pollution", p: "n", m: "ô nhiễm không khí", ex: "Air pollution in the city is getting worse." },
      { w: "cost of living", p: "n", m: "chi phí sinh hoạt", ex: "The cost of living in Hanoi is rising." },
      { w: "lack of space", p: "n", m: "thiếu không gian", ex: "One serious problem in cities is the lack of space." },
      { w: "housing", p: "n", m: "nhà ở", ex: "There is pressure on the housing supply." },
      { w: "metropolis", p: "n", m: "đô thị lớn", ex: "Tokyo is a huge metropolis." },
      { w: "relocate", p: "v", m: "chuyển đến nơi khác", ex: "Some companies relocate to smaller towns." },
      { w: "regional town", p: "n", m: "thị trấn ở tỉnh, vùng", ex: "Governments should encourage people to move to regional towns." },
      { w: "isolated", p: "adj", m: "bị cô lập, hẻo lánh", ex: "In winter, the village is isolated for a few days." }
    ],
    sections: [
      { type: "flash", title: "A. Flashcards – học từ", inst: "Đọc to, bấm 🔊 để nghe, bấm thẻ để xem nghĩa." },
      { type: "select", title: "B. Nối nghĩa", inst: "Chọn từ tiếng Anh đúng với nghĩa tiếng Việt.",
        opts: ["settlement", "immigrant", "skyline", "landmark", "resident", "picturesque", "downside", "cost of living", "relocate", "isolated"],
        items: [
          { q: "khu định cư", a: "settlement" }, { q: "người nhập cư", a: "immigrant" }, { q: "đường chân trời", a: "skyline" },
          { q: "công trình biểu tượng", a: "landmark" }, { q: "cư dân", a: "resident" }, { q: "đẹp như tranh", a: "picturesque" },
          { q: "mặt trái, nhược điểm", a: "downside" }, { q: "chi phí sinh hoạt", a: "cost of living" }, { q: "chuyển đến nơi khác", a: "relocate" }, { q: "hẻo lánh, bị cô lập", a: "isolated" }
        ] },
      { type: "mcq", title: "C. Chọn đáp án đúng", items: [
        { q: "New York has more ___ than any other city in the world.", o: ["skyscrapers", "settlers", "residents"], a: 0 },
        { q: "The city is a global ___ for finance, art and media.", o: ["hub", "hometown", "housing"], a: 0 },
        { q: "Life in big cities is busy and fast-___.", o: ["paced", "moving", "speed"], a: 0 },
        { q: "One ___ of living in a small town is that there is not much to do in the evening.", o: ["downside", "landmark", "skyline"], a: 0 },
        { q: "In winter, heavy snow sometimes leaves the village ___.", o: ["isolated", "bustling", "diverse"], a: 0 },
        { q: "The ___ of living is much higher in Ho Chi Minh City than in my hometown.", o: ["cost", "price", "fee"], a: 0 }
      ] },
      { type: "gap", title: "D. Điền từ vào chỗ trống", inst: "Dùng từ trong khung.",
        bank: ["population", "urban area", "immigrants", "diverse", "bustling", "hometown", "peaceful", "entertainment options", "traffic congestion", "metropolis"],
        paras: [
          "1. The [[population]] of Hanoi is about eight million people.",
          "2. More and more people are moving from the countryside to the [[urban area]].",
          "3. In the 19th century, many Irish [[immigrants]] arrived in New York.",
          "4. People from all over the world live in London, so it is very [[diverse]].",
          "5. The night market is always [[bustling]] with tourists and shoppers.",
          "6. I was born in Thai Binh – it's my [[hometown]].",
          "7. My grandparents' village is quiet and [[peaceful]].",
          "8. Big cities have more [[entertainment options]], like cinemas, theatres and malls.",
          "9. During rush hour, [[traffic congestion]] makes everyone late.",
          "10. Tokyo is a huge [[metropolis]] with more than 13 million people."
        ] }
    ]
  },

  grammar: {
    sub: "Reported speech (say/tell, lùi thì, đổi đại từ & trạng từ) · Comparatives & superlatives of adjectives and adverbs",
    goal: "Chuyển câu trực tiếp sang gián tiếp với động từ tường thuật ở hiện tại (không lùi thì) và quá khứ (lùi thì), đổi đại từ, trạng từ thời gian/nơi chốn; dùng so sánh hơn/nhất của tính từ và trạng từ (more quickly, the most beautifully, harder, better).",
    sections: [
      { type: "rules", title: "Ghi nhớ nhanh", items: [
        { h: "Reported speech", html: "<ul><li>Động từ tường thuật ở <b>hiện tại</b> (say, note, point out, claim): <b>không lùi thì</b> – <i>People say (that) New York's fame <b>extends</b> beyond its architecture.</i></li><li>Động từ tường thuật ở <b>quá khứ</b> (said, told): <b>lùi thì</b> – am/is → was · are → were · V(s) → V2 · will → would · can → could · have V3 → had V3</li><li>Đổi đại từ: I → he/she, my → his/her, we → they · Trạng từ: here → there, now → then, today → that day, tomorrow → the next day</li><li><b>say</b> (that)… · <b>tell</b> + người + (that)…</li></ul><p class='ex'>James: \"I <b>live</b> in the countryside.\" → James said that he <b>lived</b> in the countryside.</p>" },
        { h: "So sánh của tính từ và trạng từ", html: "<ul><li>Tính từ: <i>old → older → the oldest; beautiful → more beautiful → the most beautiful</i></li><li>Trạng từ: <i>fast/hard → faster/harder; quickly → more quickly → the most quickly; well → better → best; badly → worse → worst</i></li><li>Cấu trúc: <i>more … than any other …</i> = so sánh nhất: <i>It has more skyscrapers than any other city.</i></li></ul>" }
      ] },
      { type: "gap", title: "A. Tường thuật với động từ ở hiện tại (Text: New York City)", inst: "Hoàn thành câu tường thuật. Giữ nguyên thì vì động từ tường thuật ở hiện tại.", paras: [
        "1. \"New York City is a global hub.\" → People note that New York City [[is]] a global hub.",
        "2. \"New York was the primary destination for new immigrants.\" → Experts point out that New York [[was]] the primary destination for new immigrants.",
        "3. \"The city's art galleries are world-renowned.\" → Art critics note that the city's art galleries [[are]] world-renowned.",
        "4. \"The town took its name from the snow owls.\" → My grandfather tells me that the town [[took]] its name from the snow owls.",
        "5. \"The town doesn't have a lot of sights.\" → People say that the town [[doesn't have|does not have]] a lot of sights."
      ] },
      { type: "gap", title: "B. Tường thuật với động từ ở quá khứ (James & Debbie)", inst: "Hoàn thành câu tường thuật, nhớ <b>lùi thì</b> và đổi đại từ.", paras: [
        "1. James: \"I live in the countryside.\" → James said that he [[lived]] in the countryside.",
        "2. James: \"The cottage is near a small village.\" → He said that the cottage [[was]] near a small village.",
        "3. James: \"We know all the neighbours.\" → He said that [[they]] knew all the neighbours.",
        "4. James: \"I will never leave this place.\" → He said that he [[would]] never leave that place.",
        "5. Debbie: \"I love the city.\" → Debbie said that she [[loved]] the city.",
        "6. Debbie: \"Children can't play in the streets.\" → She said that children [[couldn't|could not]] play in the streets.",
        "7. Debbie: \"There are lots of youth clubs.\" → She told me that there [[were]] lots of youth clubs.",
        "8. Debbie: \"I have lived here all my life.\" → She said that she [[had lived]] there all her life."
      ] },
      { type: "mcq", title: "C. So sánh của tính từ và trạng từ", items: [
        { q: "New York has more skyscrapers than ___ city in the world.", o: ["any other", "all", "the other"], a: 0 },
        { q: "Compared to other great cities, New York is relatively ___.", o: ["young", "younger", "youngest"], a: 0 },
        { q: "The bridge on the south is the oldest and ___ beautiful.", o: ["more", "most", "much"], a: 1 },
        { q: "People in big cities usually walk ___ than people in the countryside.", o: ["fast", "faster", "fastest"], a: 1 },
        { q: "Of all my friends, Lan speaks English the ___.", o: ["more fluently", "most fluently", "fluentest"], a: 1 },
        { q: "You can sleep ___ in the countryside because there is no noise.", o: ["better", "best", "good"], a: 0 },
        { q: "Traffic moves ___ in the city centre than on the ring road.", o: ["more slowly", "slowlier", "most slowly"], a: 0 }
      ] },
      { type: "write", title: "D. Viết câu tường thuật", inst: "Dùng động từ trong ngoặc. Đối chiếu với câu mẫu sau khi nộp.", items: [
        { cue: "\"My hometown is one of the greatest in the world.\" (Jane said)", a: ["Jane said that her hometown was one of the greatest in the world.", "Jane said her hometown was one of the greatest in the world."] },
        { cue: "\"For most of the year, the town is covered in snow.\" (Jane told her friends)", a: ["Jane told her friends that for most of the year, the town was covered in snow.", "Jane told her friends that the town was covered in snow for most of the year.", "Jane told her friends that for most of the year the town was covered in snow."] },
        { cue: "\"It's a very safe place.\" (James said)", a: ["James said that it was a very safe place.", "James said it was a very safe place."] },
        { cue: "\"I will never move from here.\" (Debbie said)", a: ["Debbie said that she would never move from there.", "Debbie said she would never move from there."] },
        { cue: "\"The city's financial district is among the most important in the US.\" (They claim)", a: ["They claim that the city's financial district is among the most important in the US.", "They claim the city's financial district is among the most important in the US."] }
      ] }
    ]
  },

  nghe: {
    sub: "Gap-filling: New York City · My Hometown",
    goal: "Nghe bài mô tả thành phố và thị trấn; điền đúng danh từ/động từ (ONE WORD), chú ý cấu trúc tường thuật (people say that…, experts point out that…) và từ mô tả địa điểm.",
    note: "Nghe tối đa 2 lần trước khi nộp.",
    sections: [
      { type: "gap", title: "A. New York City", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text1.mp3", voice: "bm_george",
        paras: [
          "New York City, often described as the largest city in the United States, boasts a population of over seven million people, with the surrounding urban areas bringing the total to about 20 million. People frequently note that New York City is not just vast in size but is also a global hub for financial, artistic, and [[media]] activities.",
          "Historians say that compared to other great cities, New York is relatively young, with the first permanent [[settlements]] established by Dutch settlers in the 17th century. They named their town \"New Amsterdam.\" However, English settlers soon took over and [[renamed]] it \"New York.\"",
          "Experts point out that New York was the primary destination for new [[immigrants]] arriving in the United States. In the 19th century, many German and Irish immigrants [[settled]] in New York. In recent decades, immigrants have come from all over the world, further [[diversifying]] the city.",
          "Architects often highlight that a distinctive feature of New York City is its dramatic [[skyline]]. It has more [[skyscrapers]] than any other city in the world. The city is also known for its iconic [[bridges]], such as the Brooklyn Bridge.",
          "People say that the city's financial district, Wall Street, and its theater district, centered on Broadway, are among the most [[important]] in the United States. Diplomats point out that the United Nations headquarters is located in New York City, a testament to its global [[significance]]. Tourists frequently mention iconic [[landmarks]] like the Statue of Liberty and Times Square. Visitors often find New York to be a bustling, fast-paced city with striking contrasts of [[wealth]] and poverty. Many people love the city for its energy and [[diversity]], while others find it an interesting place to visit, even if they wouldn't want to [[live]] there."
        ] },
      { type: "gap", title: "B. My Hometown", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text2.mp3", voice: "bf_emma",
        paras: [
          "My name is Jane. I am 23 years old, and I live in a small town called Snow Owl. My grandfather often tells me that the town took its name from the numerous snow owls found in the nearby mountain and [[forest]].",
          "Snow Owl is located in the northern part of the country, at the base of Sky Mountain and surrounded by the Dark Forest. Although the name might sound scary, locals assure visitors that it is actually very beautiful and [[nice]]. They explain that the trees are so close together that [[sunlight]] cannot penetrate through. A wonderful river descends from the mountain and [[flows]] through the town, splitting it into two. The locals often warn visitors about the [[wolves]], especially in the area near the mountain.",
          "I often tell people that for most of the year, the town is covered in [[snow]]. Not many people know about its existence, and I am really thankful for that. I appreciate the calm and quiet [[atmosphere]].",
          "The residents of Snow Owl are really kind and care about each other. However, people often say that the downside is that everybody knows everything about everybody, making it extremely difficult to keep anything [[hidden]].",
          "People say that the town doesn't have a lot of sights to visit. They often mention a big historic [[library]] from the 1800s, which stands next to the Town Hall. There are also two bridges. The one on the south is frequently noted as the oldest and most [[beautiful]]. I sometimes go and sit by the river just to [[admire]] it.",
          "For entertainment, the townspeople talk about the old theatre, some coffee shops, and [[restaurants]]. I often tell my friends that my hometown is one of the greatest in the world, and I wouldn't [[trade]] it for anything."
        ] }
    ]
  },

  doc: {
    sub: "New York City · My Hometown · Matching headings, Matching information, Yes/No/Not Given",
    goal: "Làm Matching headings và Matching information trên cùng bài đọc (phân biệt ý chính cả đoạn với chi tiết nhỏ); Yes/No/Not Given với thông tin được tường thuật (people say…, experts point out…).",
    passages: [
      { title: "Text 1 · New York City", paras: [
        "<span class='pl'>A</span> New York City, often described as the largest city in the United States and one of the largest in the world, boasts a population of over seven million people, with the surrounding urban areas bringing the total to about 20 million. People frequently note that New York City is not just vast in size but is also a global hub for financial, artistic, and media activities.",
        "<span class='pl'>B</span> Historians say that compared to other great cities, New York is relatively young, with the first permanent settlements established by Dutch settlers in the 17th century. They named their town \"New Amsterdam.\" However, English settlers soon took over and renamed it \"New York.\" The city grew rapidly, and by the 19th century, it had become the largest city in the United States.",
        "<span class='pl'>C</span> Experts point out that New York was the primary destination for new immigrants arriving in the United States. In the 19th century, many German and Irish immigrants settled in New York. By the early 20th century, the city became home to numerous Jewish and Italian immigrants. Additionally, many African Americans from other parts of the U.S. and people from Puerto Rico moved to New York. In recent decades, immigrants have come from all over the world, further diversifying the city.",
        "<span class='pl'>D</span> Architects often highlight that a distinctive feature of New York City is its dramatic skyline. It has more skyscrapers than any other city in the world. They mention that notable buildings like the Woolworth Building, the Chrysler Building, and the Empire State Building were constructed in the early 20th century. The city is also known for its iconic bridges, such as the Brooklyn Bridge, which connects Manhattan to the surrounding areas.",
        "<span class='pl'>E</span> People say that New York's fame extends beyond its architecture. They claim that the city's financial district, Wall Street, and its theater district, centered on Broadway, are among the most important in the United States. Central Park is celebrated as one of the world's great urban parks. Art critics and enthusiasts note that the city's art galleries, museums, and concert halls are also world-renowned.",
        "<span class='pl'>F</span> Diplomats and international officials often point out that the United Nations headquarters is located in New York City, a testament to its global significance. Tour guides and tourists frequently mention iconic landmarks like the Statue of Liberty and Times Square, which are recognized worldwide. Visitors often find New York to be a bustling, fast-paced city with striking contrasts of wealth and poverty. Many people love the city for its energy and diversity, while others find it an interesting place to visit, even if they wouldn't want to live there."] },
      { title: "Text 2 · My Hometown", paras: [
        "<span class='pl'>A</span> My name is Jane. I am 23 years old, and I live in a small town called Snow Owl. My grandfather often tells me that the town took its name from the numerous snow owls found in the nearby mountain and forest.",
        "<span class='pl'>B</span> Snow Owl is located in the northern part of the country, at the base of Sky Mountain and surrounded by the Dark Forest. Although the name might sound scary, locals assure visitors that it is actually very beautiful and nice. They explain that the name comes from the forest's appearance, where the trees are so close together that sunlight cannot penetrate through. A wonderful river descends from the mountain and flows through the town, splitting it into two. The locals often warn visitors about the wolves, especially in the area near the mountain.",
        "<span class='pl'>C</span> I often tell people that for most of the year, the town is covered in snow. Not many people know about its existence, and I am really thankful for that. I appreciate the calm and quiet atmosphere.",
        "<span class='pl'>D</span> The residents of Snow Owl are really kind and care about each other. They always try to find ways to help one another. However, people often say that the downside is that everybody knows everything about everybody, making it extremely difficult to keep anything hidden.",
        "<span class='pl'>E</span> People say that the town itself doesn't have a lot of sights to visit. They often mention a big historic library from the 1800s, which is still functional and stands in the middle of the village, next to the Town Hall. There are also two bridges that connect the town. The one on the south is frequently noted as the oldest and most beautiful. I sometimes go and sit by the river just to admire it.",
        "<span class='pl'>F</span> For entertainment, the townspeople talk about the old theatre, some coffee shops, and restaurants. Younger people, they say, prefer to visit neighboring towns and cities for more entertainment options.",
        "<span class='pl'>G</span> I often tell my friends that my hometown is one of the greatest in the world, and I wouldn't trade it for anything."] }
    ],
    sections: [
      { type: "select", title: "Text 1 · Questions 1–6: Matching headings", inst: "Choose the correct heading for each paragraph (i–viii). There are two extra headings.",
        optsBox: "<b>i</b> A huge city and a global centre · <b>ii</b> From Dutch settlement to the largest US city · <b>iii</b> A home for people from around the world · <b>iv</b> Famous skyscrapers and bridges · <b>v</b> Fame beyond buildings: finance, theatre and art · <b>vi</b> International importance and visitors' impressions · <b>vii</b> The history of the subway system · <b>viii</b> Why New York is smaller than other cities",
        opts: ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii"], items: [
          { q: "Paragraph A", a: "i" }, { q: "Paragraph B", a: "ii" }, { q: "Paragraph C", a: "iii" },
          { q: "Paragraph D", a: "iv" }, { q: "Paragraph E", a: "v" }, { q: "Paragraph F", a: "vi" }
        ] },
      { type: "select", title: "Text 1 · Questions 7–12: Matching information", inst: "Which paragraph, <b>A–F</b>, contains the following information?",
        opts: ["A", "B", "C", "D", "E", "F"], items: [
          { q: "7. examples of buildings and structures in the city", a: "D" },
          { q: "8. the size of the city and its role as a centre of business and the arts", a: "A" },
          { q: "9. something that shows the city's importance to the whole world", a: "F" },
          { q: "10. the former name of the city", a: "B" },
          { q: "11. different groups of people who moved to the city", a: "C" },
          { q: "12. the name of a park in the city", a: "E" }
        ] },
      { type: "tfng", kind: "ynng", title: "Text 1 · Questions 13–18", inst: "Do the statements agree with the claims in Text 1? Choose <b>YES, NO</b> or <b>NOT GIVEN</b>.", items: [
        { q: "Including the surrounding areas, about 20 million people live in and around New York.", a: "YES", ex: "…the surrounding urban areas bringing the total to about 20 million." },
        { q: "New York is one of the oldest cities in the world.", a: "NO", ex: "…compared to other great cities, New York is relatively young." },
        { q: "New York had become the largest US city by the 19th century.", a: "YES", ex: "…by the 19th century, it had become the largest city in the United States." },
        { q: "Most immigrants who arrive in New York today come from Europe.", a: "NOT GIVEN", ex: "Bài chỉ nói 'immigrants have come from all over the world', không nói phần lớn từ châu Âu." },
        { q: "The Brooklyn Bridge was built in the early 20th century.", a: "NOT GIVEN", ex: "Bài nói các toà nhà (Woolworth, Chrysler, Empire State) xây đầu thế kỷ 20, không nói về thời điểm xây cầu Brooklyn." },
        { q: "Everyone who visits New York would like to live there.", a: "NO", ex: "…others find it an interesting place to visit, even if they wouldn't want to live there." }
      ] },
      { type: "tfng", p: 1, kind: "ynng", title: "Text 2 · Questions 19–25", inst: "Do the statements agree with the views/claims of the writer? Choose <b>YES, NO</b> or <b>NOT GIVEN</b>.", items: [
        { q: "Jane's grandfather says the town was named after snow owls.", a: "YES", ex: "My grandfather often tells me that the town took its name from the numerous snow owls." },
        { q: "Snow Owl is in the south of the country.", a: "NO", ex: "Snow Owl is located in the northern part of the country." },
        { q: "Jane wishes more people knew about her town.", a: "NO", ex: "Not many people know about its existence, and I am really thankful for that." },
        { q: "It is easy to keep secrets in Snow Owl.", a: "NO", ex: "…making it extremely difficult to keep anything hidden." },
        { q: "The historic library is still used today.", a: "YES", ex: "…a big historic library from the 1800s, which is still functional." },
        { q: "The Town Hall is the oldest building in Snow Owl.", a: "NOT GIVEN", ex: "Bài chỉ nói thư viện nằm cạnh Town Hall; không nói tuổi của Town Hall." },
        { q: "Jane would like to move to a bigger city.", a: "NO", ex: "…I wouldn't trade it for anything." }
      ] },
      { type: "select", p: 1, title: "Text 2 · Questions 26–31: Matching information", inst: "Which paragraph, <b>A–G</b>, contains the following information?",
        opts: ["A", "B", "C", "D", "E", "F", "G"], items: [
          { q: "26. where the town's name came from", a: "A" },
          { q: "27. a danger near the mountain", a: "B" },
          { q: "28. a fact that few people know about the town", a: "C" },
          { q: "29. a disadvantage of living in a small community", a: "D" },
          { q: "30. places that are interesting to see in the town", a: "E" },
          { q: "31. where young people go to have fun", a: "F" }
        ] }
    ]
  },

  noi: {
    sub: "Part 1: Hometown & cities · Part 2: Describe your hometown · Part 3: City vs countryside",
    goal: "Trả lời Part 1 về quê hương và thành phố; nói Part 2 mô tả quê hương (vị trí, con người, địa điểm, cảm nhận); Part 3 so sánh thành phố – nông thôn bằng so sánh hơn/nhất và tường thuật ý kiến (people say that…).",
    note: "Bấm 🎙 Ghi âm → nói → ⏹ Dừng → nghe lại.",
    sections: [
      { type: "speak", title: "Part 1 – Hometown", time: "Answer → Explain → Example (2–4 câu)", items: [
        { q: "Where is your hometown?", ideas: ["in the north / about … km from Hanoi", "a small city / town", "famous for…"], model: "My hometown is Thai Binh, a small city in the north of Vietnam, about 110 kilometres from Hanoi. It's famous for its rice fields, so people call it the rice capital of the north." },
        { q: "What do you like most about your hometown?", ideas: ["peaceful", "friendly residents", "cheaper cost of living"], model: "What I like most is that it's peaceful and the residents are very friendly. Everyone knows each other, and the cost of living is much lower than in big cities like Hanoi." },
        { q: "Has your hometown changed much in recent years?", ideas: ["more shops / cafés", "wider roads", "busier"], model: "Yes, quite a lot. There are more shopping malls and cafés now, and the roads are wider. However, it's also getting busier and the traffic is worse than before." },
        { q: "Would you prefer to live in a city or in the countryside in the future?", ideas: ["city: more opportunities", "countryside: fresher air", "maybe both"], model: "I think I'd prefer to live in a city when I'm young, because there are more job opportunities and entertainment options. But when I'm older, I'd like to move back to the countryside, where the air is fresher and life is more peaceful." }
      ] },
      { type: "speak", title: "Part 2 – Cue card", items: [
        { card: { topic: "Describe your hometown.", say: ["where it is", "what it is like (places, people)", "what people do there"], end: "and explain how you feel about it." },
          ideas: ["My hometown is…, located in…", "It is famous for…", "The residents are…", "People say that the downside is…", "There are a few sights, such as…", "I wouldn't trade it for anything"],
          model: "I'd like to talk about my hometown, Thai Binh, which is located in the Red River Delta, in the north of Vietnam.\nIt isn't a big city, but it's growing quickly. It's famous for its green rice fields, so people often say that it is the rice capital of the north. There's also a beautiful coastline, and Dong Chau beach is a popular place to visit in summer.\nThe residents are really kind and friendly. They always try to help one another, especially when there's a festival or a family event. However, people often say that the downside of living in a small city is that everybody knows everything about everybody!\nMost people work in agriculture or in the new factories outside the city, and many young people move to Hanoi to study. In the evenings, families usually walk around the lake in the city centre, and teenagers meet their friends in cafés.\nI feel very attached to my hometown. Although it has fewer entertainment options than Hanoi, it's much more peaceful, and the food is the best I've ever had. Even if I study abroad in the future, I wouldn't trade my hometown for anything." }
      ], phrases: ["…, which is located in…", "It is famous for…", "People say that…", "the downside is…", "fewer … than", "the best I've ever had", "I wouldn't trade it for anything"] },
      { type: "speak", title: "Part 3 – City vs countryside", items: [
        { q: "What are the advantages of living in a big city?", ideas: ["more job opportunities", "better schools and hospitals", "entertainment options"], model: "The biggest advantage is that there are more job opportunities, so people can earn higher salaries. Cities also have better schools and hospitals, and many more entertainment options, such as cinemas, theatres and shopping malls." },
        { q: "What problems do people in big cities face?", ideas: ["traffic congestion", "air pollution", "lack of space", "cost of living"], model: "People in big cities face many problems. Traffic congestion is the most serious one, especially during rush hour. Air pollution is getting worse, and housing is very expensive, so many families live in small apartments." },
        { q: "Should governments encourage people to move to smaller towns?", ideas: ["reduce pressure on cities", "create jobs in regional towns", "better transport links"], model: "I think so. If more people moved to smaller towns, there would be less pressure on housing and transport in big cities. However, governments need to create jobs and improve schools and hospitals in regional areas first; otherwise, people won't want to move." }
      ] }
    ]
  },

  viet: {
    sub: "Writing Task 2 – Problems & Opinion: Life in big cities",
    goal: "Viết bài Task 2 hai câu hỏi (What are the problems? Should governments…?): mỗi thân bài trả lời một câu hỏi, có câu chủ đề + 2 ý + giải thích/ví dụ; dùng từ nối (Firstly, In addition, As a result, Consequently).",
    sections: [
      { type: "rules", title: "Template: Two-part question (Problems + Opinion)", items: [
        { h: "Bố cục 4 đoạn", html: "<ul><li><b>Introduction:</b> paraphrase + <i>This essay will discuss two major problems, … and …, which I believe should lead governments to…</i></li><li><b>Body 1 – Problems:</b> topic sentence → <i>One of the most serious problems is…</i> (lack of space → small apartments → stress) → <i>In addition,…</i> (traffic congestion → stuck on the street)</li><li><b>Body 2 – Opinion:</b> <i>In my opinion, governments should… Firstly,… This means that… Secondly,… Consequently,…</i></li><li><b>Conclusion:</b> <i>In conclusion, city residents nowadays have to face… and personally, I believe that…</i></li></ul>" },
        { h: "Thứ tự ý mẫu (bài sắp xếp trên lớp)", html: "<p>G (Intro) → A → F → M → B (problem 1: lack of space) → I → H → C (problem 2: traffic) → E → K → N → D → O (opinion) → L (conclusion)</p>" }
      ] },
      { type: "essay", title: "Bài viết", prompt: "People living in large cities today face many problems in their everyday life. What are these problems? Should governments encourage people to move to smaller regional towns? <br><span class='msg'>Write at least 250 words.</span>",
        outline: ["Intro: paraphrase + two major problems (lack of space, traffic congestion) + governments should encourage people to move", "Body 1 – Problem 1: lack of space → small apartments in tall buildings → stress, depression", "Body 1 – Problem 2: traffic congestion → narrow streets can't handle traffic → stuck for hours → stress", "Body 2 – Opinion: yes. Firstly, less pressure on housing → larger space, more comfortable. Secondly, fewer vehicles in cities → fewer traffic jams (+ governments create jobs in regional towns)", "Conclusion"],
        useful: ["lack of space", "traffic congestion", "small apartments", "metropolis", "housing", "residents", "regional towns", "relocate", "cost of living", "air pollution", "firstly", "in addition", "as a result", "consequently", "in conclusion"],
        checks: [
          { t: "Viết ít nhất 250 từ", wc: 250 },
          { t: "Dùng ít nhất 7 từ/cụm từ trong khung", use: 7 },
          { t: "Trả lời đủ cả hai câu hỏi của đề" },
          { t: "Mỗi thân bài có câu chủ đề rõ ràng và 2 ý có giải thích/ví dụ" },
          { t: "Dùng từ nối mạch lạc (Firstly, In addition, As a result…)" },
          { t: "Kết bài nhắc lại 2 vấn đề và quan điểm" }
        ],
        model: "In recent years, people in big cities have had to cope with a number of everyday problems. This essay will discuss two major problems, the lack of space and traffic congestion, which I believe should lead governments to encourage people to move to regional towns.\nPeople face several problems when large numbers of them live in a limited area. One of the most serious problems is the lack of space. Because there are too many people in metropolises, many families are forced to live in small apartments in tall buildings, and housing is extremely expensive. If people stay in a small space for a long time, they may suffer from mental problems such as stress and depression. In addition, traffic congestion is a difficulty that city residents face every day. Narrow streets in old cities are often unable to handle today's increased traffic, which leads to serious traffic jams. As a result, people feel stressed because they are stuck on the road for hours.\nIn my opinion, governments should do what they can to encourage city residents to move to regional areas. Firstly, the more people move to smaller towns, the less pressure is put on the housing supply. This means that people could live in larger homes and would be more comfortable. Secondly, fewer people living in big cities would reduce the number of vehicles on the roads. Consequently, there would be fewer traffic jams and less air pollution. To make this possible, governments should create jobs and improve schools and hospitals in regional towns.\nIn conclusion, city residents nowadays have to face a lack of space and traffic congestion, and personally, I believe that the authorities should encourage people to relocate to smaller towns." }
    ]
  }
};
