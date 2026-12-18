/* Tuần 9 – Travel & Transport. Nguồn: Vocab list W9 T1 & T2, Grammar W9 T1 (Straphanger – to V/V-ing/bare V) & T2 (Traffic Jams – No End in Sight), Nghe đục lỗ W9 Text 1 & 2, [Reading] W9 text 1 & 2; curriculum: future tense (be going to / be V-ing / will), Listening Part 2 MCQ, Speaking Part 2 trip plan, Writing Task 2 Opinion (public transport vs private vehicles). */
window.LT_WEEK = {
  n: 9, topic: "Travel & Transport", grammarTitle: "Future forms · To V / V-ing / bare V",
  color: "#0277bd", color2: "#ff7043", soft: "#e1f5fe",

  vocab: {
    sub: "Public transport, traffic congestion & solutions · 30 từ",
    goal: "Nhớ nghĩa, phát âm và dùng đúng 30 từ/cụm từ về giao thông công cộng, tắc đường và giải pháp để đọc hiểu, nói về chuyến đi và viết bài Task 2 về phương tiện giao thông.",
    words: [
      { w: "public transportation", p: "n", m: "giao thông công cộng (= public transport)", ex: "Most of the world's population uses public transportation." },
      { w: "subway system", p: "n", m: "hệ thống tàu điện ngầm", ex: "Tokyo has one of the busiest subway systems in the world." },
      { w: "passenger", p: "n", m: "hành khách", ex: "The bus can carry 60 passengers." },
      { w: "get around", p: "v", m: "đi lại", ex: "I use buses to get around the city." },
      { w: "crowded", p: "adj", m: "đông đúc", ex: "Buses are very crowded in the morning." },
      { w: "fuel", p: "n", m: "nhiên liệu", ex: "One bus uses much less fuel than twenty cars." },
      { w: "pollution", p: "n", m: "sự ô nhiễm", ex: "Fewer cars mean less pollution." },
      { w: "cleaner air", p: "n", m: "không khí sạch hơn", ex: "Public transport helps create cleaner air." },
      { w: "community", p: "n", m: "cộng đồng", ex: "Taking the bus helps people become part of their community." },
      { w: "cooperate", p: "v", m: "hợp tác", ex: "Public transport teaches us to cooperate with other people." },
      { w: "public space", p: "n", m: "không gian công cộng", ex: "We should behave politely in a public space." },
      { w: "traffic jam", p: "n", m: "tắc đường", ex: "I was stuck in a traffic jam for an hour." },
      { w: "traffic congestion", p: "n", m: "ùn tắc giao thông", ex: "Traffic congestion affects people throughout the world." },
      { w: "smog", p: "n", m: "khói bụi, sương khói ô nhiễm", ex: "Traffic jams cause smog in many cities." },
      { w: "commuter", p: "n", m: "người đi làm/đi học hằng ngày", ex: "Commuters spend hours sitting in traffic." },
      { w: "alternative ways to get around", p: "n", m: "các cách đi lại thay thế", ex: "Cycling and walking are alternative ways to get around." },
      { w: "privacy", p: "n", m: "sự riêng tư", ex: "Many people drive because they want privacy." },
      { w: "toll", p: "n", m: "phí cầu đường", ex: "Drivers pay a toll to enter the city centre." },
      { w: "congestion pricing", p: "n", m: "thu phí chống ùn tắc", ex: "London reduced traffic thanks to congestion pricing." },
      { w: "rush hour", p: "n", m: "giờ cao điểm", ex: "Avoid travelling during rush hour." },
      { w: "flextime", p: "n", m: "giờ làm việc linh hoạt", ex: "Flextime lets employees avoid the rush hour." },
      { w: "off-peak", p: "adj", m: "ngoài giờ cao điểm", ex: "Tickets are cheaper at off-peak times." },
      { w: "car sharing", p: "n", m: "đi chung xe", ex: "Car sharing keeps more cars off the road." },
      { w: "telecommute", p: "v", m: "làm việc từ xa (= work from home)", ex: "My mum telecommutes on Fridays." },
      { w: "urban planner", p: "n", m: "nhà quy hoạch đô thị", ex: "Urban planners design roads and parks." },
      { w: "ease traffic congestion", p: "v", m: "giảm ùn tắc giao thông", ex: "Building more roads does not really ease traffic congestion." },
      { w: "private vehicle", p: "n", m: "phương tiện cá nhân", ex: "Private vehicles cause a lot of pollution." },
      { w: "capacity", p: "n", m: "sức chứa, công suất", ex: "The city plans to increase the capacity of its metro." },
      { w: "convenient", p: "adj", m: "thuận tiện", ex: "Motorbikes are convenient in narrow streets." },
      { w: "reliable", p: "adj", m: "đáng tin cậy, đúng giờ", ex: "A reliable bus service encourages people to leave their cars." }
    ],
    sections: [
      { type: "flash", title: "A. Flashcards – học từ", inst: "Đọc to, bấm 🔊 để nghe, bấm thẻ để xem nghĩa." },
      { type: "select", title: "B. Nối nghĩa", inst: "Chọn từ tiếng Anh đúng với nghĩa tiếng Việt.",
        opts: ["commuter", "rush hour", "smog", "toll", "flextime", "telecommute", "urban planner", "capacity", "crowded", "cooperate"],
        items: [
          { q: "người đi làm/đi học hằng ngày", a: "commuter" }, { q: "giờ cao điểm", a: "rush hour" }, { q: "khói bụi ô nhiễm", a: "smog" },
          { q: "phí cầu đường", a: "toll" }, { q: "giờ làm việc linh hoạt", a: "flextime" }, { q: "làm việc từ xa", a: "telecommute" },
          { q: "nhà quy hoạch đô thị", a: "urban planner" }, { q: "sức chứa, công suất", a: "capacity" }, { q: "đông đúc", a: "crowded" }, { q: "hợp tác", a: "cooperate" }
        ] },
      { type: "mcq", title: "C. Chọn đáp án đúng", items: [
        { q: "A person who travels to work or school every day is a ___.", o: ["commuter", "passenger only", "urban planner"], a: 0 },
        { q: "Cities can charge a ___ to enter the city centre at busy times.", o: ["fuel", "toll", "capacity"], a: 1 },
        { q: "If you work at home and send your work by computer, you ___.", o: ["telecommute", "commute", "cooperate"], a: 0 },
        { q: "Tickets are cheaper at ___ times, when fewer people travel.", o: ["rush", "off-peak", "crowded"], a: 1 },
        { q: "Twenty people on one bus use much less ___ than twenty people in twenty cars.", o: ["fuel", "privacy", "smog"], a: 0 },
        { q: "Most people still drive because they are looking for convenience, comfort and ___.", o: ["privacy", "pollution", "capacity"], a: 0 }
      ] },
      { type: "gap", title: "D. Điền từ vào chỗ trống", inst: "Dùng từ trong khung.",
        bank: ["traffic jam", "public transportation", "get around", "pollution", "subway system", "car sharing", "ease traffic congestion", "private vehicles", "reliable", "convenient"],
        paras: [
          "1. I was late for school because I was stuck in a [[traffic jam]].",
          "2. In Tokyo, millions of people use [[public transportation]] every day.",
          "3. Tourists often rent bicycles to [[get around]] the old town.",
          "4. Exhaust fumes from cars cause air [[pollution]].",
          "5. Hanoi's new metro line is the start of a modern [[subway system]].",
          "6. Three colleagues use one car to go to work: this is called [[car sharing]].",
          "7. Some planners think building more roads will [[ease traffic congestion]], but it only brings more cars.",
          "8. The government wants to reduce the number of [[private vehicles]] in the city centre.",
          "9. People will only leave their cars if the bus service is [[reliable]] and arrives on time.",
          "10. Motorbikes are very [[convenient]] for travelling in narrow streets."
        ] }
    ]
  },

  grammar: {
    sub: "Future: be going to · present continuous · will/won't · To V / V-ing / bare V",
    goal: "Phân biệt be going to (dự định), hiện tại tiếp diễn (kế hoạch đã sắp xếp), will/won't (quyết định tức thì, dự đoán) để nói về chuyến đi; dùng đúng to V, V-ing và động từ nguyên mẫu (bare V) sau động từ, giới từ, help/make/let/modal.",
    sections: [
      { type: "rules", title: "Ghi nhớ nhanh", items: [
        { h: "Thì tương lai", html: "<ul><li><b>be going to + V</b>: dự định đã có từ trước; dự đoán có căn cứ: <i>I'm going to visit Da Lat this summer. Look at those clouds – it's going to rain.</i></li><li><b>be + V-ing</b> (hiện tại tiếp diễn): kế hoạch đã sắp xếp (vé, giờ, người): <i>We're flying to Hue on Friday.</i></li><li><b>will / won't + V</b>: quyết định ngay lúc nói, lời hứa, dự đoán theo ý kiến: <i>I'm tired. I'll take a taxi. I think the trip will be fun.</i></li></ul>" },
        { h: "To V / V-ing / bare V", html: "<ul><li><b>to V</b> sau: choose, decide, want, plan, manage, continue, allow sb, it is + adj; chỉ mục đích</li><li><b>V-ing</b> sau giới từ (by, of, instead of, to trong <i>answer to / look forward to</i>), làm chủ ngữ, sau enjoy, avoid, mind</li><li><b>bare V</b> sau modal (can, will, should), <b>make/let sb do</b>, <b>help (to) do</b>, <i>Let's</i></li></ul><p class='ex'><b>Using</b> public transport helps <b>reduce</b> pollution. · Cities charge a toll <b>to reduce</b> traffic.</p>" }
      ] },
      { type: "mcq", title: "A. Chọn thì tương lai phù hợp", items: [
        { q: "I've already booked the tickets. We ___ to Da Nang next Saturday.", o: ["are flying", "will fly", "fly"], a: 0 },
        { q: "A: The bus is very crowded. B: OK, I ___ a taxi then.", o: ["am going to take", "'ll take", "am taking"], a: 1 },
        { q: "My sister has decided on her summer plan. She ___ a gap year in Australia.", o: ["will take", "is going to take", "takes"], a: 1 },
        { q: "Look at all those cars! We ___ late for the train.", o: ["are going to be", "are being", "be"], a: 0 },
        { q: "I think more people ___ electric buses in the future.", o: ["are using", "will use", "use"], a: 1 },
        { q: "Don't worry, I ___ forget to bring the passports.", o: ["won't", "am not going", "don't"], a: 0 },
        { q: "What ___ this weekend? – I'm meeting my cousins at the station at 10.", o: ["will you do", "are you doing", "do you do"], a: 1 }
      ] },
      { type: "gap", title: "B. To V / V-ing / bare V (Text 1: Straphanger)", inst: "Viết dạng đúng của động từ trong ngoặc.", paras: [
        "1. Most of the world's population chooses [[to use]] (use) public transportation to get around.",
        "2. Subway systems worldwide continue [[to carry|carrying]] (carry) 155 million passengers each day.",
        "3. Many people see public transportation as a way [[to get]] (get) to work or school.",
        "4. The number of people deciding [[to use]] (use) public transportation continues to rise.",
        "5. Twenty people riding one bus use much less fuel than twenty people [[driving]] (drive) twenty cars.",
        "6. Public transportation can help [[create|to create]] (create) cleaner cities.",
        "7. Grescoe claims it is actually cheaper than [[driving]] (drive) a car.",
        "8. In six months, each person managed [[to lose]] (lose) an average of six pounds.",
        "9. When you are alone in your car, you don't talk to anyone. Public transport makes you [[cooperate]] (cooperate) with other people."
      ] },
      { type: "mcq", title: "C. Chọn dạng đúng (Text 2: Traffic Jams – No End in Sight)", items: [
        { q: "There are no easy answers to ___ the problems of traffic congestion.", o: ["solve", "solving", "to solve"], a: 1 },
        { q: "Some drivers will cancel their trips or decide ___ by bus or train.", o: ["going", "to go", "go"], a: 1 },
        { q: "Another way to reduce rush hour traffic is for employers ___ flextime.", o: ["to implement", "implementing", "implement"], a: 0 },
        { q: "Most people still choose their cars instead of ___ public transportation.", o: ["using", "use", "to use"], a: 0 },
        { q: "Cities charge a toll to ___ certain parts of town at certain times of day.", o: ["enter", "entering", "entered"], a: 0 },
        { q: "Employers can also allow more staff ___ from home.", o: ["work", "working", "to work"], a: 2 },
        { q: "Such techniques do not really ___ cars off the road.", o: ["to keep", "keeping", "keep"], a: 2 }
      ] },
      { type: "write", title: "D. Viết câu hoàn chỉnh", inst: "Sắp xếp/hoàn thành câu với dạng đúng của động từ. Đối chiếu với câu mẫu sau khi nộp.", items: [
        { cue: "People / decide / take / public transportation", a: ["People decided to take public transportation.", "People decide to take public transportation."] },
        { cue: "It / important / reduce / pollution / in our cities", a: ["It is important to reduce pollution in our cities."] },
        { cue: "Use / public transportation / help / reduce / fuel consumption", a: ["Using public transportation helps reduce fuel consumption.", "Using public transportation helps to reduce fuel consumption."] },
        { cue: "By / take / the subway / you / can / avoid / traffic jams", a: ["By taking the subway, you can avoid traffic jams."] },
        { cue: "Grescoe / make / people / realize / the benefits of / public transportation", a: ["Grescoe made people realize the benefits of public transportation.", "Grescoe makes people realize the benefits of public transportation."] },
        { cue: "(kế hoạch đã định) I / visit / Hue / with my family / next month", a: ["I am going to visit Hue with my family next month.", "I'm going to visit Hue with my family next month.", "I am visiting Hue with my family next month.", "I'm visiting Hue with my family next month."] }
      ] }
    ]
  },

  nghe: {
    sub: "Part 2 MCQ: A city day trip · Gap-filling: Straphanger · Traffic Jams",
    goal: "Nghe độc thoại kiểu IELTS Part 2 (MCQ): đọc trước câu hỏi, nhận ra thông tin bị thay đổi/bẫy; nghe bài nói học thuật về giao thông và điền từ chính xác.",
    note: "Nghe tối đa 2 lần trước khi nộp. Phần A: đọc kỹ câu hỏi trước khi bấm nghe.",
    sections: [
      { type: "mcq", title: "A. A day trip by public transport – Part 2 MCQ", inst: "Choose the correct letter, <b>A, B or C</b>.", audio: "../a/trip.mp3", voice: "bf_emma",
        tts: [
          "Good morning, everyone, and welcome to our city day trip. My name is Sarah and I'll be your guide today. Before we set off, let me tell you about the plan.",
          "Today we're not going to use a coach. Instead, we're going to travel around the city by public transport, so you can see how local people get around. We'll take the metro first, and later a river boat.",
          "Your day pass is in the envelope I gave you. It covers the metro, the buses and the river boat, but not the cable car, so if you'd like to go up the mountain at the end of the day, you'll need to buy a separate ticket there.",
          "We were going to start at the old market, but it's closed today for cleaning, so our first stop will be the history museum. We'll spend about an hour and a half there.",
          "Lunch is at twelve thirty in a small restaurant near the river. It's included in the price of the trip, but drinks are not, so please bring a little cash.",
          "In the afternoon, we'll take the river boat to the botanical gardens. The boat leaves at two fifteen, so please don't be late. If you miss it, the next one isn't until three o'clock.",
          "Finally, a few tips. The metro gets very crowded at rush hour, which starts at about five, so we're going to return to the hotel at half past four. And please keep your bags in front of you on the metro.",
          "Right, if there are no questions, let's walk to the station."
        ],
        items: [
          { q: "How will the group travel around the city today?", o: ["by coach", "by public transport", "on foot only"], a: 1 },
          { q: "The day pass does NOT include…", o: ["the river boat.", "the buses.", "the cable car."], a: 2 },
          { q: "Why will the group visit the museum first?", o: ["The market is closed today.", "The museum opens early.", "It is near the hotel."], a: 0 },
          { q: "What do people need to pay for at lunch?", o: ["the food", "the drinks", "nothing"], a: 1 },
          { q: "What time does the river boat leave?", o: ["2:15", "2:50", "3:00"], a: 0 },
          { q: "Why will the group return to the hotel at 4:30?", o: ["The gardens close early.", "to avoid the rush hour", "The guide has another tour."], a: 1 }
        ] },
      { type: "gap", title: "B. Straphanger – the benefits of public transportation", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text1.mp3", voice: "bm_george",
        paras: [
          "Today, there are 600 million cars in the world. That may seem like a lot. However, with over 7 billion people on our planet, most of the world's population chooses to use public [[transportation]] to get around. The number of people deciding to use public transportation continues to [[rise]]. Subway systems worldwide carry 155 million passengers each day, which is more than 30 times the number carried by all the world's [[airplanes|aeroplanes|planes]].",
          "Yet many people see public transportation as \"a [[depressing]] experience,\" says author Taras Grescoe. They find it slow, crowded, or too [[expensive]]. In fact, Grescoe claims it is actually \"faster, more [[comfortable]], and cheaper\" than driving a car.",
          "Like millions of people, Taras Grescoe is a \"straphanger\" – a person who rides public transportation. Firstly, it is better for the [[environment]]. Using public transportation means using less fuel. Fewer cars mean reducing pollution and creating cleaner [[air]].",
          "Using public transportation can be good for your [[health]] in other ways. In one study, a group of people decided to take public transportation every day for six [[months]]. Each day they walked to a bus stop or a train station. In six months, each person managed to lose an average of six [[pounds]] – almost three kilograms.",
          "Taking public transportation has another benefit. It helps people become part of their [[community]]. One Tokyo straphanger told Grescoe, \"To use public transport is to know how to [[cooperate]] with other people.\" It teaches you \"how to behave in a public [[space]].\" It might also lead to encouraging a healthier – and more [[cooperative]] – world population."
        ] },
      { type: "gap", title: "C. Traffic Jams – No End in Sight", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text2.mp3", voice: "bf_emma",
        paras: [
          "There are no easy answers to solving the problems of traffic [[congestion]]. Traffic jams cause smog in dozens of cities across both the developed and developing [[world]]. While alternative ways to get around are available, most people still choose to drive their cars because they are looking for convenience, comfort, and [[privacy]].",
          "The most promising technique for reducing city traffic is called congestion [[pricing]], whereby cities charge a toll to enter certain parts of town at certain times of day. In theory, if the toll is high enough, some drivers will cancel their trips or decide to go by bus or [[train]].",
          "Another way to reduce rush hour traffic is for employers to implement [[flextime]], which lets employees travel to and from work at off-peak times. Those needing to travel during busy times can do their part by sharing [[cars]]. Employers can also allow more staff to [[telecommute]], that is, work from home.",
          "Some urban planners still believe that the best way to ease traffic congestion is to build more [[roads]]. But such techniques do not really keep cars off the road; they only [[accommodate]] more of them.",
          "The American government has decided to spend some 7 billion dollars to help increase [[capacity]] on public transport systems. But environmentalists complain that such [[funding]] is tiny compared with the 50 billion dollars being spent on building roads and [[bridges]]."
        ] }
    ]
  },

  doc: {
    sub: "Straphanger · Traffic Jams – No End in Sight · MCQ, TFNG, Matching information",
    goal: "Làm MCQ (loại phương án sai bằng chứng cứ trong bài), True/False/Not Given với số liệu, và Matching information (tìm đoạn chứa thông tin).",
    passages: [
      { title: "Text 1 · Straphanger", paras: [
        "Today, there are 600 million cars in the world. That may seem like a lot. However, with over 7 billion people on our planet, most of the world's population chooses to use public transportation to get around. The number of people deciding to use public transportation continues to rise. Subway systems worldwide carry 155 million passengers each day, which is more than 30 times the number carried by all the world's airplanes. Every day in Tokyo, passengers take more than 40 million rides on public transportation.",
        "Yet many people see public transportation as \"a depressing experience,\" says author Taras Grescoe. They find it slow, crowded, or too expensive. In fact, Grescoe claims it is actually \"faster, more comfortable, and cheaper\" than driving a car.",
        "<b>Better by bus</b> – Like millions of people, Taras Grescoe is a \"straphanger\" – a person who rides public transportation. In his book <i>Straphanger: Saving our cities and ourselves from the automobile</i>, Grescoe describes the benefits of using public transportation. Firstly, it is better for the environment. Using public transportation means using less fuel. Twenty people riding one bus use much less fuel than twenty people driving twenty cars. Fewer cars mean reducing pollution and creating cleaner air.",
        "Using public transportation can be good for your health in other ways. It can even help you lose weight. In one study, a group of people decided to take public transportation every day for six months. Each day they walked to a bus stop or a train station. In six months, each person managed to lose an average of six pounds – almost three kilograms.",
        "<b>Hope for cities</b> – Taking public transportation has another benefit, says Grescoe. It helps people become part of their community. When you are alone in your car, you don't talk to anyone. One Tokyo straphanger told Grescoe, \"To use public transport is to know how to cooperate with other people.\" It teaches you \"how to behave in a public space.\"",
        "So, public transportation is more than a way to get to work or school. It can help lead to creating cleaner cities. It might also lead to encouraging a healthier – and more cooperative – world population."] },
      { title: "Text 2 · Traffic Jams – No End in Sight", paras: [
        "<span class='pl'>A</span> There are no easy answers to solving the problems of traffic congestion. Traffic congestion affects people throughout the world. Traffic jams cause smog in dozens of cities across both the developed and developing world. In the U.S., commuters spend an average of a full work week each year sitting in traffic, according to the Texas Transportation Institute. While alternative ways to get around are available, most people still choose to drive their cars because they are looking for convenience, comfort, and privacy.",
        "<span class='pl'>B</span> The most promising technique for reducing city traffic is called congestion pricing, whereby cities charge a toll to enter certain parts of town at certain times of day. In theory, if the toll is high enough, some drivers will cancel their trips or decide to go by bus or train. And in practice, it seems to work: Singapore, London, and Stockholm have reduced traffic and pollution in city centers thanks to implementing congestion pricing.",
        "<span class='pl'>C</span> Another way to reduce rush hour traffic is for employers to implement flextime, which lets employees travel to and from work at off-peak traffic times to avoid the rush hour. Those needing to travel during busy times can do their part by sharing cars. Employers can also allow more staff to telecommute (work from home) to keep more cars off the road altogether.",
        "<span class='pl'>D</span> Some urban planners still believe that the best way to ease traffic congestion is to build more roads, especially roads designed to take drivers around or over crowded city streets. But such techniques do not really keep cars off the road; they only accommodate more of them.",
        "<span class='pl'>E</span> Other, more forward-thinking, planners know that more and more drivers and cars are taking to the roads every day, and they are unwilling to encourage more private automobiles when public transport is so much better both for people and the environment. For this reason, the American government has decided to spend some $7 billion to help increase capacity on public transport systems and upgrade them with more efficient technologies. But environmentalists complain that such funding is tiny compared with the $50 billion being spent on building roads and bridges."] }
    ],
    sections: [
      { type: "mcq", title: "Text 1 · Questions 1–5", inst: "Choose the correct letter, <b>A, B or C</b>.", items: [
        { q: "What is the main idea of the passage?", o: ["Public transportation is a depressing experience for most people.", "Public transportation is good for the environment, our health and our communities.", "Cars will soon disappear from big cities."], a: 1 },
        { q: "How many passengers do subway systems around the world carry each day?", o: ["40 million", "155 million", "600 million"], a: 1 },
        { q: "According to Grescoe, compared with driving, public transportation is…", o: ["slower but cheaper.", "faster, more comfortable and cheaper.", "more crowded and more expensive."], a: 1 },
        { q: "In the study, how did people lose weight?", o: ["They walked to bus stops and train stations every day.", "They stopped eating fast food.", "They cycled to work for a year."], a: 0 },
        { q: "What did a Tokyo straphanger say public transport teaches people?", o: ["how to save money", "how to drive safely", "how to behave in a public space"], a: 2 }
      ] },
      { type: "tfng", title: "Text 1 · Questions 6–13", inst: "Do the statements agree with the information in Text 1? Choose <b>TRUE, FALSE</b> or <b>NOT GIVEN</b>.", items: [
        { q: "There are 700 million cars in the world today.", a: "FALSE", ex: "Today, there are 600 million cars in the world." },
        { q: "Airplanes carry more passengers each day than subway systems.", a: "FALSE", ex: "Subway systems carry more than 30 times the number carried by all the world's airplanes." },
        { q: "Every day in Tokyo, over 40 million rides are taken on public transportation.", a: "TRUE", ex: "Every day in Tokyo, passengers take more than 40 million rides." },
        { q: "Grescoe believes public transportation is slower than driving a car.", a: "FALSE", ex: "Grescoe claims it is actually 'faster…' than driving a car." },
        { q: "Using public transportation results in lower fuel consumption.", a: "TRUE", ex: "Using public transportation means using less fuel." },
        { q: "Grescoe's book has been translated into many languages.", a: "NOT GIVEN", ex: "Bài không nói gì về việc dịch cuốn sách." },
        { q: "The study lasted for a year.", a: "FALSE", ex: "…every day for six months." },
        { q: "Every day the people in the study went to a bus stop or a train station on foot.", a: "TRUE", ex: "Each day they walked to a bus stop or a train station." }
      ] },
      { type: "select", p: 1, title: "Text 2 · Questions 14–19: Matching information", inst: "Which paragraph, <b>A–E</b>, contains the following information? You may use any letter more than once.",
        opts: ["A", "B", "C", "D", "E"], items: [
          { q: "14. examples of cities where charging drivers has been successful", a: "B" },
          { q: "15. a comparison of two amounts of government money", a: "E" },
          { q: "16. the reasons why people prefer to drive", a: "A" },
          { q: "17. working from home as a way to reduce traffic", a: "C" },
          { q: "18. an idea which only makes room for more cars", a: "D" },
          { q: "19. how much time American commuters lose in traffic", a: "A" }
        ] },
      { type: "mcq", p: 1, title: "Text 2 · Questions 20–23", inst: "Choose the correct letter, <b>A, B or C</b>.", items: [
        { q: "Congestion pricing means that cities…", o: ["charge drivers a fee to enter some areas at certain times.", "make public transport free.", "close the city centre to all cars."], a: 0 },
        { q: "Flextime allows employees to…", o: ["work fewer hours.", "travel outside the busiest times.", "share cars with colleagues."], a: 1 },
        { q: "Why is building more roads 'a solution which is no solution'?", o: ["It is too expensive.", "It takes many years.", "It does not reduce the number of cars."], a: 2 },
        { q: "What do environmentalists complain about?", o: ["The money for public transport is small compared with the money for roads.", "Public transport uses old technology.", "The government spends nothing on bridges."], a: 0 }
      ] }
    ]
  },

  noi: {
    sub: "Part 1: Transport · Part 2: A trip you plan to go on in the near future",
    goal: "Trả lời Part 1 về phương tiện đi lại; nói Part 2 về một chuyến đi sắp tới, dùng đúng be going to / hiện tại tiếp diễn / will cho kế hoạch, sắp xếp và dự đoán.",
    note: "Bấm 🎙 Ghi âm → nói → ⏹ Dừng → nghe lại.",
    sections: [
      { type: "speak", title: "Part 1 – Transport", time: "Answer → Explain → Example (2–4 câu)", items: [
        { q: "How do you usually get to school?", ideas: ["by bike / by motorbike / by bus", "it takes about…", "convenient"], model: "I usually get to school by bike. It only takes about fifteen minutes and it's quite convenient, because I don't have to wait for a bus. On rainy days, my dad gives me a lift on his motorbike." },
        { q: "Is public transport popular in your city?", ideas: ["not very popular", "most people ride motorbikes", "buses are crowded", "the new metro"], model: "Not really. Most people in my city ride motorbikes because they are cheaper and more convenient. Buses are often crowded and not very reliable. However, I think public transport will become more popular when the new metro lines are finished." },
        { q: "Do you think traffic is a problem where you live?", ideas: ["traffic jams at rush hour", "smog", "narrow streets"], model: "Yes, definitely. During rush hour, there are long traffic jams on the main roads, and the air is full of smog. The streets in the city centre are quite narrow, so it's hard to move quickly." },
        { q: "Are you going to travel anywhere this year?", ideas: ["I'm going to…", "I'm visiting… next month", "I think it will be…"], model: "Yes, I'm going to visit Da Nang with my family in the summer. We've already booked the flights, so we're flying there in early July. I think it will be really relaxing." }
      ] },
      { type: "speak", title: "Part 2 – Cue card", items: [
        { card: { topic: "Describe a trip that you plan to go on in the near future.", say: ["where you are going to go", "who you are going with", "what you are going to do there"], end: "and explain why you want to go on this trip." },
          ideas: ["I'd like to talk about a trip I'm going to take…", "We're leaving on… / We've already booked…", "We're going to travel by train/plane because…", "First, we're going to… Then we'll probably…", "I think it will be…", "I really want to go because…"],
          model: "I'd like to talk about a trip I'm going to take this summer to Hoi An, an ancient town in central Vietnam.\nI'm going with my parents and my younger brother. We've already booked the tickets, so we're leaving on the second of July and we're staying there for four days. We're going to take the overnight train from Hanoi to Da Nang, because my brother has never travelled by train, and then we'll take a taxi to Hoi An.\nWhen we get there, we're going to rent bicycles to get around the old town, because the streets are narrow and cars aren't allowed in the centre. I'm going to visit the Japanese Covered Bridge, try cao lau noodles and take a boat trip on the river in the evening to see the lanterns. If the weather is good, we'll probably spend a day at An Bang beach.\nI want to go on this trip because I've seen so many beautiful photos of Hoi An and I'm interested in its history. Also, my parents work very hard, so it will be a great chance for our family to relax and spend quality time together. I think it will be the best trip of my summer." }
      ], phrases: ["I'm going to…", "We're leaving on…", "We've already booked…", "We'll probably…", "rent bicycles to get around", "I think it will be…"] }
    ]
  },

  viet: {
    sub: "Writing Task 2 – Opinion (Agree/Disagree): Public transport vs private vehicles",
    goal: "Viết bài Task 2 dạng Opinion: mở bài paraphrase + nêu rõ quan điểm, 2 đoạn thân bài mỗi đoạn 1 lý do chính có giải thích và ví dụ (dùng từ vựng Straphanger, Traffic Jams), kết bài nhắc lại quan điểm.",
    sections: [
      { type: "rules", title: "Template: Opinion essay", items: [
        { h: "Bố cục 4 đoạn", html: "<ul><li><b>Introduction:</b> paraphrase đề + <i>I completely agree with this view because…</i> (nêu 2 lý do)</li><li><b>Body 1:</b> <i>The main reason why I believe this is that…</i> → giải thích → <i>For example,…</i></li><li><b>Body 2:</b> <i>Another reason is that…</i> → giải thích → ví dụ/kết quả</li><li><b>Conclusion:</b> <i>In conclusion, I strongly believe that… because…</i></li></ul><p class='ex'>Có thể thêm 1 câu nhượng bộ: <i>Although private vehicles are more convenient, …</i></p>" }
      ] },
      { type: "essay", title: "Bài viết", prompt: "Many people believe that people should use public transportation instead of private vehicles such as cars or motorbikes. Do you agree or disagree? <br><span class='msg'>Write at least 250 words.</span>",
        outline: ["Intro: paraphrase (people should travel by bus/metro rather than cars or motorbikes) + I agree because it reduces traffic congestion/pollution and benefits health & community", "Body 1: environment & traffic – 20 people on one bus use much less fuel than 20 cars → cleaner air, less smog; fewer vehicles → ease traffic congestion, commuters save time", "Body 2: personal benefits – cheaper (no fuel, parking), healthier (walking to stops: study → lost 3 kg in 6 months), part of the community", "Concession: private vehicles convenient, offer privacy; but governments should make public transport reliable", "Conclusion: restate opinion"],
        useful: ["public transportation", "private vehicles", "traffic congestion", "pollution", "fuel", "smog", "rush hour", "commuters", "reliable", "convenient", "get around", "cleaner air", "in conclusion", "for example"],
        checks: [
          { t: "Viết ít nhất 250 từ", wc: 250 },
          { t: "Dùng ít nhất 7 từ/cụm từ trong khung", use: 7 },
          { t: "Mở bài nêu rõ quan điểm (agree / disagree)" },
          { t: "Mỗi đoạn thân bài có 1 ý chính + giải thích + ví dụ" },
          { t: "Dùng đúng to V / V-ing sau động từ và giới từ" },
          { t: "Kết bài nhắc lại quan điểm, không thêm ý mới" }
        ],
        model: "In many cities today, the streets are full of cars and motorbikes. Some people argue that everyone should travel by public transport rather than by private vehicles. I completely agree with this view because public transport is better for our cities and for individuals.\nThe main reason why I believe this is that public transport can reduce traffic congestion and pollution. Twenty people travelling on one bus use much less fuel than twenty people driving twenty cars, so fewer vehicles on the road means less smog and cleaner air. In Hanoi, for example, there are long traffic jams during rush hour every day, and commuters waste hours sitting in traffic. If more people took the bus or the new metro, the roads would be less crowded and everyone would reach their destination more quickly.\nAnother reason is that using public transport brings personal benefits. Firstly, it is often cheaper, because passengers do not have to pay for fuel, repairs or parking. Secondly, it can make people healthier. In one study, people who took public transport every day for six months walked to the bus stop or the station and lost almost three kilograms on average. Moreover, travelling with other people helps us become part of our community.\nAdmittedly, private vehicles are more convenient and offer more privacy, especially in places where buses are not reliable. However, this means that governments should invest in modern public transport systems, not that people should keep using their cars.\nIn conclusion, I strongly believe that people should choose public transport instead of private vehicles because it helps to ease traffic congestion, reduces pollution and brings benefits to our health and wallets." }
    ]
  }
};
