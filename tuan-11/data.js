/* Tuần 11 – Skills & Abilities. Nguồn: curriculum W11 (texts: Jack Riley – famous chef; Do we need teamwork?), Grammar W11 T1 & T2 (Modal verbs), Nghe-đục lỗ W11 Text 1 & 2, Reading W11 Text 1 & 2 (T/F + Matching features); Listening Part 2 MCQ & Matching; Speaking P2: a new skill you learnt; Writing Task 2 Opinion: teamwork. */
window.LT_WEEK = {
  n: 11, topic: "Skills & Abilities", grammarTitle: "Modal verbs: can, could, should, might, must",
  color: "#ad1457", color2: "#00897b", soft: "#fce4ec",

  vocab: {
    sub: "Abilities, learning new skills & teamwork · 30 từ",
    goal: "Nhớ nghĩa, phát âm và dùng đúng 30 từ/cụm từ về kỹ năng, năng lực và làm việc nhóm để nói về một kỹ năng mới và viết bài Task 2 về teamwork.",
    words: [
      { w: "skill", p: "n", m: "kỹ năng", ex: "Cooking is a useful life skill." },
      { w: "ability", p: "n", m: "khả năng, năng lực", ex: "Taking notes improves your ability to listen." },
      { w: "talented", p: "adj", m: "có tài năng", ex: "She is a talented singer." },
      { w: "skilful", p: "adj", m: "khéo léo, điêu luyện", ex: "He is a skilful tennis player." },
      { w: "successful", p: "adj", m: "thành công", ex: "His career is more successful than he imagined." },
      { w: "ingredient", p: "n", m: "nguyên liệu (nấu ăn)", ex: "The chefs made amazing dishes out of simple ingredients." },
      { w: "train as", p: "v", m: "được đào tạo để trở thành", ex: "He moved to London to train as a chef." },
      { w: "apply for a job", p: "v", m: "nộp đơn xin việc", ex: "I applied for jobs in Rome." },
      { w: "fail an exam", p: "v", m: "trượt kỳ thi", ex: "He failed his exams in maths and English." },
      { w: "pass an exam", p: "v", m: "đỗ kỳ thi", ex: "She passed her driving test at the first attempt." },
      { w: "discover", p: "v", m: "khám phá ra", ex: "He discovered his love of cooking in a summer job." },
      { w: "teamwork", p: "n", m: "tinh thần/việc làm việc nhóm", ex: "Meerkats rely on teamwork to survive." },
      { w: "group project", p: "n", m: "dự án nhóm", ex: "We have a group project in our science class." },
      { w: "share ideas", p: "v", m: "chia sẻ ý tưởng", ex: "Group work lets students share ideas." },
      { w: "find solutions", p: "v", m: "tìm ra giải pháp", ex: "Teams can find solutions to problems more effectively." },
      { w: "communication skills", p: "n", m: "kỹ năng giao tiếp", ex: "Presentations help you develop communication skills." },
      { w: "collaborate", p: "v", m: "hợp tác, cộng tác", ex: "It is easier to collaborate with colleagues if you can work in a team." },
      { w: "colleague", p: "n", m: "đồng nghiệp", ex: "My mum gets on well with her colleagues." },
      { w: "workplace skills", p: "n", m: "kỹ năng nơi làm việc", ex: "Different roles help you develop workplace skills." },
      { w: "conduct research", p: "v", m: "tiến hành nghiên cứu", ex: "One member conducts research for the group." },
      { w: "data analysis", p: "n", m: "phân tích dữ liệu", ex: "Research improves your data analysis skills." },
      { w: "dominate", p: "v", m: "lấn át, chi phối", ex: "A talkative person might dominate the group." },
      { w: "contribute", p: "v", m: "đóng góp", ex: "Everyone should contribute to the project." },
      { w: "frustrating", p: "adj", m: "gây bực bội, nản lòng", ex: "Silent members can be frustrating for active participants." },
      { w: "agenda", p: "n", m: "chương trình nghị sự, kế hoạch họp", ex: "Agree on an agenda for each meeting." },
      { w: "deadline", p: "n", m: "hạn chót", ex: "Setting deadlines keeps everyone on track." },
      { w: "stay on track", p: "v", m: "đi đúng tiến độ", ex: "A clear plan helps the team stay on track." },
      { w: "workload", p: "n", m: "khối lượng công việc", ex: "Assign roles so that everyone shares the workload evenly." },
      { w: "practise", p: "v", m: "luyện tập", ex: "I practise the guitar for 30 minutes every day." },
      { w: "make progress", p: "v", m: "tiến bộ", ex: "After a month, I started to make progress." }
    ],
    sections: [
      { type: "flash", title: "A. Flashcards – học từ", inst: "Đọc to, bấm 🔊 để nghe, bấm thẻ để xem nghĩa." },
      { type: "select", title: "B. Nối nghĩa", inst: "Chọn từ tiếng Anh đúng với nghĩa tiếng Việt.",
        opts: ["ingredient", "collaborate", "colleague", "dominate", "contribute", "frustrating", "deadline", "workload", "discover", "make progress"],
        items: [
          { q: "nguyên liệu (nấu ăn)", a: "ingredient" }, { q: "hợp tác, cộng tác", a: "collaborate" }, { q: "đồng nghiệp", a: "colleague" },
          { q: "lấn át, chi phối", a: "dominate" }, { q: "đóng góp", a: "contribute" }, { q: "gây bực bội", a: "frustrating" },
          { q: "hạn chót", a: "deadline" }, { q: "khối lượng công việc", a: "workload" }, { q: "khám phá ra", a: "discover" }, { q: "tiến bộ", a: "make progress" }
        ] },
      { type: "mcq", title: "C. Chọn đáp án đúng", items: [
        { q: "Jack couldn't write very well, so he ___ his exams in maths and English.", o: ["passed", "failed", "took off"], a: 1 },
        { q: "He moved to London to ___ as a chef.", o: ["train", "teach", "learn"], a: 0 },
        { q: "Group projects help students develop their ___ skills.", o: ["communication", "communicate", "communicative"], a: 0 },
        { q: "Setting deadlines helps everyone stay on ___.", o: ["track", "time", "road"], a: 0 },
        { q: "Assigning roles ensures that everyone shares the ___ evenly.", o: ["workload", "workplace", "agenda"], a: 0 },
        { q: "She is a very ___ pianist; she has won many competitions.", o: ["talented", "frustrating", "dominated"], a: 0 }
      ] },
      { type: "gap", title: "D. Điền từ vào chỗ trống", inst: "Dùng từ trong khung.",
        bank: ["teamwork", "group project", "share ideas", "find solutions", "conduct research", "agenda", "apply for a job", "skill", "practise", "successful"],
        paras: [
          "1. Football is a game that depends on [[teamwork]].",
          "2. Our class is doing a [[group project]] about recycling.",
          "3. In a brainstorming session, everyone should [[share ideas]] freely.",
          "4. Engineers work together to [[find solutions]] to technical problems.",
          "5. Before writing the report, we need to [[conduct research]] online and in the library.",
          "6. The leader sent us an [[agenda]] so we knew what to discuss at the meeting.",
          "7. When you [[apply for a job]], you usually send a CV.",
          "8. Swimming is an important [[skill]] that every child should learn.",
          "9. If you want to speak English fluently, you need to [[practise]] every day.",
          "10. Hard work made him one of the most [[successful]] chefs in the country."
        ] }
    ]
  },

  grammar: {
    sub: "Modal verbs: can/could (ability), should (advice), might/may/could (possibility), must/have to (obligation), modal perfect",
    goal: "Dùng đúng động từ khuyết thiếu để nói về khả năng ở hiện tại và quá khứ (can/could), lời khuyên (should), khả năng có thể xảy ra (might/may/could), bắt buộc (must); nhận biết might have/could have + V3; tránh lỗi 'can to', 'must to'.",
    sections: [
      { type: "rules", title: "Ghi nhớ nhanh", items: [
        { h: "Modal + V nguyên mẫu (không 'to')", html: "<ul><li><b>can / can't</b>: khả năng hiện tại – <i>Now I can cook over 100 dishes.</i></li><li><b>could / couldn't</b>: khả năng trong quá khứ – <i>I couldn't speak Italian.</i></li><li><b>should</b>: lời khuyên – <i>Students should set clear rules.</i></li><li><b>might / may / could</b>: khả năng (không chắc) – <i>A talkative person might dominate the group.</i></li><li><b>must</b>: bắt buộc, cần thiết – <i>You must meet the deadline.</i></li></ul><p class='ex'>❌ can to share · must to avoid → ✅ can share · must avoid</p>" },
        { h: "Modal perfect: modal + have + V3", html: "<ul><li><b>might have / may have + V3</b>: có lẽ đã – <i>Most of my friends might have gone to university.</i></li><li><b>could have + V3</b>: đã có thể (nhưng không) – <i>more successful than I could have imagined</i></li><li><b>should have + V3</b>: lẽ ra nên – <i>I should have practised more.</i></li></ul>" }
      ] },
      { type: "mcq", title: "A. Chọn đáp án đúng (Text 1: Jack Riley)", items: [
        { q: "You ___ listen to my cooking show on Mondays at half past seven.", o: ["can", "should to", "can have"], a: 0 },
        { q: "This Wednesday, you ___ see me on the TV show <i>Before They Were Famous</i>.", o: ["should", "can to", "must to"], a: 0 },
        { q: "Most of my friends ___ to university when they were eighteen, but I left school at sixteen.", o: ["must to have gone", "might have gone", "should go"], a: 1 },
        { q: "The chefs there ___ make amazing dishes out of really simple ingredients.", o: ["could", "can to", "should have"], a: 0 },
        { q: "I ___ speak Italian, so I decided to move to London.", o: ["couldn't", "must not to", "shouldn't have"], a: 0 },
        { q: "Today, my career is more successful than I ___ have ever imagined.", o: ["should to", "could", "must to"], a: 1 },
        { q: "Now, I ___ cook over 100 dishes and write books.", o: ["could have", "can", "must to"], a: 1 },
        { q: "I ___ work long hours anymore like I did at The Lemon Grove.", o: ["mustn't to", "can't", "couldn't to"], a: 1 }
      ] },
      { type: "mcq", title: "B. Chọn đáp án đúng (Text 2: Do we need teamwork?)", items: [
        { q: "By participating in group projects, students ___ ideas.", o: ["can share", "should have shared", "must to share"], a: 0 },
        { q: "They ___ also develop their communication skills.", o: ["can to", "might", "must have"], a: 1 },
        { q: "Group work at university ___ be an important experience for future careers.", o: ["could", "should to", "must have"], a: 0 },
        { q: "Sometimes a confident or talkative person ___ the group.", o: ["can to dominate", "might dominate", "must have dominated"], a: 1 },
        { q: "Students ___ these problems by setting clear rules.", o: ["could have avoid", "must to avoid", "should avoid"], a: 2 },
        { q: "They ___ on an agenda for each meeting.", o: ["should agree", "must have agree", "can to agree"], a: 0 }
      ] },
      { type: "gap", title: "C. Điền modal verb phù hợp", inst: "Dùng <b>can, can't, could, couldn't, should, shouldn't, must, might</b>. Mỗi từ dùng một lần.", paras: [
        "1. When I was five, I [[could]] swim, but I couldn't ride a bike.",
        "2. My little brother is only two, so he [[can't]] read yet.",
        "3. You look tired. You [[should]] take a break.",
        "4. Take your notes to the meeting – we [[might]] need them.",
        "5. Students [[must]] hand in their project before Friday. It's the rule.",
        "6. I [[couldn't]] finish the test yesterday because I ran out of time.",
        "7. You [[shouldn't]] let one person do all the work in a group.",
        "8. Now I [[can]] play three songs on the guitar."
      ] },
      { type: "write", title: "D. Sắp xếp thành câu hoàn chỉnh", inst: "Đối chiếu với câu mẫu sau khi nộp.", items: [
        { cue: "out / dishes / simple / there / chefs / ingredients / really / make / The / could / amazing / of", a: ["The chefs there could make amazing dishes out of really simple ingredients."] },
        { cue: "dishes / Now / I / write / cook / and / books / 100 / can / over", a: ["Now I can cook over 100 dishes and write books.", "Now, I can cook over 100 dishes and write books."] },
        { cue: "still / maths / can't / I / do / And", a: ["And I still can't do maths."] },
        { cue: "several / can / group / present / However / challenges / work", a: ["However, group work can present several challenges."] },
        { cue: "rules / Students / setting / by / problems / these / could / avoid / clear", a: ["Students could avoid these problems by setting clear rules."] },
        { cue: "at / an / experience / careers / future / Moreover / important / university / group / work / be / for / could", a: ["Moreover, group work at university could be an important experience for future careers."] }
      ] }
    ]
  },

  nghe: {
    sub: "Part 2 Matching: Summer skills courses · Gap-filling: Jack Riley · Do we need teamwork?",
    goal: "Nghe độc thoại Part 2 dạng Matching (thông tin được nói bằng từ đồng nghĩa, có phương án nhiễu); nghe bài nói về tiểu sử và làm việc nhóm, điền đúng từ (ONE WORD).",
    note: "Nghe tối đa 2 lần trước khi nộp. Phần A: đọc kỹ các phương án A–F trước khi nghe.",
    sections: [
      { type: "select", title: "A. Summer skills courses – Part 2 Matching", inst: "What does the speaker say about each course? Choose <b>FIVE</b> answers from the box, <b>A–F</b>.", audio: "../a/courses.mp3", voice: "bm_george",
        optsBox: "<b>A</b> It is already full. · <b>B</b> Students must bring their own equipment. · <b>C</b> It is free for under-16s. · <b>D</b> It only takes place at weekends. · <b>E</b> Students receive a certificate. · <b>F</b> It is taught by a famous person.",
        opts: ["A", "B", "C", "D", "E", "F"],
        tts: [
          "Hello everyone, and thanks for coming to the youth centre open day. I'm going to tell you about the five skills courses we're running this summer.",
          "Let's start with cooking. This is always popular, and I'm afraid all the places were taken last week, so if you're interested, please put your name on the list for next year.",
          "Next, photography. Some people think we provide cameras, but we don't have enough, so you'll need to bring your own camera or phone to every lesson.",
          "Our coding course is for complete beginners. It usually costs forty pounds, but this year a local company is paying for it, so it won't cost anything if you're under sixteen. Older students pay half price.",
          "Then there's first aid. It's run on weekdays, in the mornings, and at the end, everyone who passes the test gets an official certificate, which looks great on your CV.",
          "Finally, public speaking. We hoped to have a famous TV presenter as the teacher, but unfortunately she's too busy, so one of our own staff will teach it. Because most of you have school or other activities during the week, this course runs on Saturdays and Sundays only.",
          "So, there's something for everyone. Any questions?"
        ],
        items: [
          { q: "1. Cooking", a: "A" }, { q: "2. Photography", a: "B" }, { q: "3. Coding", a: "C" }, { q: "4. First aid", a: "E" }, { q: "5. Public speaking", a: "D" }
        ] },
      { type: "gap", title: "B. Jack Riley – Before They Were Famous", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text1.mp3", voice: "bm_george",
        paras: [
          "Good evening! Hello, my name's Jack Riley. I used to work in a [[restaurant]] when I was younger, but now I'm a famous chef. You can listen to my cooking show on Mondays at half past seven. This Wednesday, you should see me on the TV show Before They Were [[Famous]]. You can watch the programme on channel three; it will be shown at eight o'clock.",
          "People often ask me how I managed to become so [[successful]], and I tell them that it wasn't always that way. Most of my friends might have gone to university when they were eighteen, but I left [[school]] when I was sixteen. At school, I must admit, I was a really bad student. I only passed my exams in History and French. I couldn't write very well, so I [[failed]] my exams in both maths and English.",
          "I always enjoyed trying different foods, but I first [[discovered]] my love of cooking when I got a summer job working in the kitchen of an Italian restaurant near my home. The chefs there could make amazing dishes out of really simple [[ingredients]]. I applied for jobs in Rome, but since I couldn't speak Italian, I decided to move to London and [[train]] to be a chef.",
          "Today, my career is more successful than I could have ever [[imagined]]. I first appeared on TV in The Food Show in 2005. I wrote my first bestselling [[cookbook]], Jack's Best Dishes, in 2004. I'm married with two beautiful children, and my third child will be born in [[December]]!",
          "When I was 16, I could only cook soup from a tin and I couldn't write a sentence without making lots of [[mistakes]]. Now, I can cook over 100 dishes and write books. However, I can't work long hours anymore like I did at The Lemon Grove. That was the hardest I have ever worked in my [[life]]! And I still can't do [[maths|math]]!"
        ] },
      { type: "gap", title: "C. Do we need teamwork?", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text2.mp3", voice: "bf_emma",
        paras: [
          "Students often have to work in groups at university because many lecturers believe there are significant [[advantages]]. By participating in group projects, students can share ideas and might find solutions to problems more effectively. They may also develop their communication [[skills]]. Furthermore, working in groups might help students learn about different cultures and improve their [[English]], especially in an international environment.",
          "Moreover, group work at university could be an important experience for future [[careers]]. If you work well in a group, you are likely to find it easier to [[collaborate]] with colleagues professionally. Taking notes improves your ability to listen and summarize information, conducting research enhances your data-gathering and [[analysis]] skills, and creating presentations hones your ability to [[communicate]] clearly.",
          "However, group work can present several [[challenges]]. Sometimes a confident or talkative person might [[dominate]] the group, preventing others from contributing. Occasionally, people may only want to talk and not [[listen]], possibly because they believe they are always right.",
          "Students could avoid these problems by setting clear [[rules]]. For instance, they might agree on an agenda for each meeting and decide how often the group will [[meet]]. Setting deadlines is essential to ensure everyone stays on [[track]]. Assigning specific roles can help ensure everyone contributes and shares the [[workload]] evenly."
        ] }
    ]
  },

  doc: {
    sub: "Jack Riley · Do we need teamwork? · TFNG, Matching features",
    goal: "Làm True/False/Not Given (đặc biệt câu có 'never', 'always', 'most' – kiểm tra kỹ thông tin), Matching features với mốc thời gian và vai trò – kỹ năng.",
    passages: [
      { title: "Text 1 · Jack Riley – Before They Were Famous", paras: [
        "Good evening! Hello, my name's Jack Riley. I used to work in a restaurant when I was younger, but now I'm a famous chef. You can listen to my cooking show on Mondays at half past seven. This Wednesday, you should see me on the TV show <i>Before They Were Famous</i>. I will be telling you about my life before I became a TV chef. You can watch the programme on channel three; it will be shown at eight o'clock.",
        "People often ask me how I managed to become so successful, and I tell them that it wasn't always that way. Most of my friends might have gone to university when they were eighteen, but I left school when I was sixteen. At school, I must admit, I was a really bad student. I only passed my exams in History and French. I couldn't write very well, so I failed my exams in both maths and English.",
        "I always enjoyed trying different foods, especially on holidays in Spain with my family, but I first discovered my love of cooking when I got a summer job working in the kitchen of an Italian restaurant near my home. The chefs there could make amazing dishes out of really simple ingredients. I wanted to be like them, but since I lived in a small village near Cambridge, it wasn't possible to train as a chef there. I applied for jobs in Rome, but since I couldn't speak Italian, I decided to move to London and train to be a chef.",
        "Today, my career is more successful than I could have ever imagined. I first appeared on TV in <i>The Food Show</i> in 2005, and started presenting my radio show, <i>Dinner with Jack</i>, in 2006. I wrote my first bestselling cookbook, <i>Jack's Best Dishes</i>, in 2004. I also worked as head chef at two top London restaurants: The Olive Tree in 2001, and The Lemon Grove between 2002 and 2005. I'm married with two beautiful children, and my third child will be born in December!",
        "When I was 16, I could only cook soup from a tin and I couldn't write a sentence without making lots of mistakes. Now, I can cook over 100 dishes and write books. However, I can't work long hours anymore like I did at The Lemon Grove. That was the hardest I have ever worked in my life! And I still can't do maths!"] },
      { title: "Text 2 · Do we need teamwork?", paras: [
        "Students often have to work in groups at university because many lecturers believe there are significant advantages. By participating in group projects, students can share ideas and might find solutions to problems more effectively. They may also develop their communication skills, which could be beneficial in both academic and professional settings. Furthermore, working in groups might help students learn about different cultures and improve their English, especially in an international environment.",
        "Moreover, group work at university could be an important experience for future careers. If you work well in a group, you are likely to find it easier to collaborate with colleagues professionally. Taking on different roles within the group will help you develop a range of valuable workplace skills. For example, taking notes improves your ability to listen and summarize information, conducting research enhances your data-gathering and analysis skills, and creating presentations hones your ability to communicate clearly.",
        "However, group work can present several challenges. Sometimes a confident or talkative person might dominate the group, preventing others from contributing. Some group members might remain silent, which could be frustrating for more active participants. Occasionally, people may only want to talk and not listen, possibly because they believe they are always right.",
        "Students could avoid these problems by setting clear rules. For instance, they might agree on an agenda for each meeting and decide how often the group will meet. Setting deadlines is essential to ensure everyone stays on track. Assigning specific roles, such as one person taking notes, another conducting research, and another producing PowerPoint slides, can help ensure everyone contributes and shares the workload evenly."] }
    ],
    sections: [
      { type: "tfng", title: "Text 1 · Questions 1–8", inst: "Do the statements agree with the information in Text 1? Choose <b>TRUE, FALSE</b> or <b>NOT GIVEN</b>.", items: [
        { q: "Jack worked in a restaurant before he became famous.", a: "TRUE", ex: "I used to work in a restaurant when I was younger." },
        { q: "The TV programme on Wednesday will be shown on channel eight.", a: "FALSE", ex: "…on channel three; it will be shown at eight o'clock." },
        { q: "Jack went to university at the age of eighteen.", a: "FALSE", ex: "…but I left school when I was sixteen." },
        { q: "Jack passed his History and French exams.", a: "TRUE", ex: "I only passed my exams in History and French." },
        { q: "Jack learned to cook from his mother.", a: "NOT GIVEN", ex: "Bài chỉ nói anh phát hiện niềm yêu thích nấu ăn khi làm thêm ở nhà hàng Ý; không nhắc đến mẹ." },
        { q: "When he was young, Jack could speak Italian.", a: "FALSE", ex: "…since I couldn't speak Italian, I decided to move to London." },
        { q: "Jack's cookbook sold more copies than any other cookbook in the UK.", a: "NOT GIVEN", ex: "Bài chỉ nói 'bestselling cookbook', không so sánh với mọi sách khác." },
        { q: "Jack can now work longer hours than he did at The Lemon Grove.", a: "FALSE", ex: "I can't work long hours anymore like I did at The Lemon Grove." }
      ] },
      { type: "select", title: "Text 1 · Questions 9–14: Matching features (timeline)", inst: "Match each event with the correct time, <b>A–F</b>.",
        optsBox: "<b>A</b> at the age of sixteen · <b>B</b> 2001 · <b>C</b> 2004 · <b>D</b> 2005 · <b>E</b> 2006 · <b>F</b> between 2002 and 2005",
        opts: ["A", "B", "C", "D", "E", "F"], items: [
          { q: "9. Jack first appeared on TV in <i>The Food Show</i>.", a: "D" },
          { q: "10. Jack left school.", a: "A" },
          { q: "11. Jack worked as head chef at The Olive Tree.", a: "B" },
          { q: "12. Jack's first bestselling cookbook was published.", a: "C" },
          { q: "13. Jack worked as head chef at The Lemon Grove.", a: "F" },
          { q: "14. Jack started presenting his radio show.", a: "E" }
        ] },
      { type: "tfng", p: 1, title: "Text 2 · Questions 15–22", inst: "Do the statements agree with the information in Text 2? Choose <b>TRUE, FALSE</b> or <b>NOT GIVEN</b>.", items: [
        { q: "Many lecturers believe that group work has important benefits.", a: "TRUE", ex: "…many lecturers believe there are significant advantages." },
        { q: "Group work can help students improve their English in an international environment.", a: "TRUE", ex: "…improve their English, especially in an international environment." },
        { q: "Most students prefer working alone to working in groups.", a: "NOT GIVEN", ex: "Bài không nói sinh viên thích làm một mình hay làm nhóm hơn." },
        { q: "Taking notes helps you listen and summarise information.", a: "TRUE", ex: "Taking notes improves your ability to listen and summarize information." },
        { q: "Confident group members always help quieter members to contribute.", a: "FALSE", ex: "A confident or talkative person might dominate the group, preventing others from contributing." },
        { q: "Silent members can annoy more active members.", a: "TRUE", ex: "Some group members might remain silent, which could be frustrating for more active participants." },
        { q: "The writer suggests that groups should meet every day.", a: "NOT GIVEN", ex: "Chỉ nói 'decide how often the group will meet', không đề xuất họp mỗi ngày." },
        { q: "Deadlines are unnecessary if every member has a role.", a: "FALSE", ex: "Setting deadlines is essential to ensure everyone stays on track." }
      ] },
      { type: "select", p: 1, title: "Text 2 · Questions 23–25: Matching features", inst: "Which skill does each group role develop? Choose from <b>A–D</b>. There is one extra option.",
        optsBox: "<b>A</b> communicating clearly · <b>B</b> listening and summarising · <b>C</b> data-gathering and analysis · <b>D</b> leading a team",
        opts: ["A", "B", "C", "D"], items: [
          { q: "23. taking notes", a: "B" }, { q: "24. conducting research", a: "C" }, { q: "25. creating presentations", a: "A" }
        ] }
    ]
  },

  noi: {
    sub: "Part 1: Skills · Part 2: A new skill you learnt",
    goal: "Trả lời Part 1 về kỹ năng và khả năng, dùng can/could/should; nói Part 2 về một kỹ năng mới đã học: học khi nào, như thế nào, khó khăn và vì sao quan trọng.",
    note: "Bấm 🎙 Ghi âm → nói → ⏹ Dừng → nghe lại.",
    sections: [
      { type: "speak", title: "Part 1 – Skills & abilities", time: "Answer → Explain → Example (2–4 câu)", items: [
        { q: "What skills are you good at?", ideas: ["I can…", "I'm good at…", "since I was…"], model: "I'm quite good at drawing. I've been drawing since I was a small child, so I can draw people and animals quite well. I'm also good at using computers, for example I can design slides very quickly." },
        { q: "Is there a skill you would like to learn in the future?", ideas: ["I'd love to learn…", "I can't… yet", "useful for…"], model: "I'd love to learn how to swim properly. I can't swim very well yet, which is a bit embarrassing. It's also an important life skill, so I think I should take some lessons this summer." },
        { q: "Do you prefer to work alone or in a team?", ideas: ["share ideas", "share the workload", "dominate", "it depends"], model: "It depends on the task. For big projects, I prefer working in a team because we can share ideas and share the workload. But for homework that needs concentration, I prefer working alone because it's quieter." },
        { q: "Could you do anything when you were a child that you can't do now?", ideas: ["I could…", "but now I can't…"], model: "Yes, actually. When I was a child, I could do the splits because I did gymnastics. But I stopped training a few years ago, so now I can't do it anymore." }
      ] },
      { type: "speak", title: "Part 2 – Cue card", items: [
        { card: { topic: "Describe a new skill that you learnt and you think is important.", say: ["what the skill is", "when and how you learnt it", "whether it was difficult to learn"], end: "and explain why you think it is important." },
          ideas: ["I'd like to talk about…, which I learnt…", "At first, I couldn't…", "My teacher showed me how to…", "I practised… every day", "After a few weeks, I could…", "It's important because…"],
          model: "I'd like to talk about cooking, which is a skill I learnt last summer.\nBefore that, I couldn't cook anything except instant noodles. During the summer holiday, my mother was very busy, so she decided to teach me how to cook some simple Vietnamese dishes. Every afternoon, she showed me how to choose fresh ingredients at the market, and then I practised cooking dishes like fried eggs with tomatoes, vegetable soup and fried rice.\nIt was quite difficult at first. I often added too much salt, and once I burned the rice so badly that we couldn't eat it. However, my mother was very patient, and I also watched some cooking videos online. After about a month, I could cook a whole family meal by myself.\nI think cooking is an important skill for several reasons. Firstly, it means I can look after myself when I study abroad in the future. Secondly, home-cooked food is much healthier and cheaper than fast food. Finally, I really enjoy cooking for my family, and it makes me feel proud when they say my food is delicious." }
      ], phrases: ["At first, I couldn't…", "showed me how to…", "I practised… every day", "After a month, I could…", "It was quite difficult at first", "look after myself"] }
    ]
  },

  viet: {
    sub: "Writing Task 2 – Opinion: Teamwork in modern society",
    goal: "Viết bài Task 2 dạng To what extent do you agree or disagree: nêu rõ mức độ đồng ý ngay mở bài, 2 đoạn thân bài có lý do – giải thích – ví dụ (học tập và công việc), có thể nêu 1 hạn chế, kết bài nhắc lại quan điểm; dùng modal verbs để lập luận.",
    sections: [
      { type: "rules", title: "Template: To what extent do you agree?", items: [
        { h: "Bố cục 4 đoạn", html: "<ul><li><b>Introduction:</b> paraphrase + <i>I strongly agree / I partly agree that… because…</i></li><li><b>Body 1:</b> lợi ích 1 (học tập: share ideas, find solutions, communication skills) + ví dụ</li><li><b>Body 2:</b> lợi ích 2 (công việc: collaborate with colleagues, workplace skills, share the workload) + ví dụ. Có thể thêm: <i>Admittedly, … might dominate…, but this can be avoided if…</i></li><li><b>Conclusion:</b> <i>In conclusion, I firmly believe that…</i></li></ul>" }
      ] },
      { type: "essay", title: "Bài viết", prompt: "Teamwork offers a lot of benefits in modern society. To what extent do you agree or disagree? <br><span class='msg'>Write at least 250 words.</span>",
        outline: ["Intro: paraphrase (working in teams brings many advantages today) + I strongly agree: education & workplace", "Body 1 – education: share ideas, find solutions more effectively, develop communication skills, learn about other cultures (example: group project at school)", "Body 2 – work: collaborate with colleagues, roles develop workplace skills, share the workload → big projects finished faster (example: doctors & nurses, engineers)", "Concession: a talkative person might dominate / silent members → can be solved by clear rules, roles, deadlines", "Conclusion"],
        useful: ["teamwork", "share ideas", "find solutions", "communication skills", "collaborate", "colleagues", "workplace skills", "workload", "deadline", "dominate", "contribute", "can", "might", "should"],
        checks: [
          { t: "Viết ít nhất 250 từ", wc: 250 },
          { t: "Dùng ít nhất 7 từ/cụm từ trong khung", use: 7 },
          { t: "Mở bài nêu rõ mức độ đồng ý" },
          { t: "Mỗi đoạn thân bài có ý chính + giải thích + ví dụ" },
          { t: "Dùng đúng modal verbs (không 'can to', 'must to')" },
          { t: "Kết bài nhắc lại quan điểm, không thêm ý mới" }
        ],
        model: "In today's world, people are often expected to work in teams, both at school and in the workplace. I strongly agree that teamwork offers many benefits in modern society, especially in education and at work.\nFirstly, teamwork can improve the way students learn. When students work on a group project, they can share ideas and find solutions to problems more effectively than if they worked alone. They may also develop their communication skills, because they have to explain their opinions and listen to others. For example, in my English class, we prepared a presentation about recycling in groups of four, and I learnt a lot from my classmates' ideas. In international schools, group work might also help students learn about different cultures.\nSecondly, teamwork is essential in the modern workplace. Most jobs today are too complex for one person, so employees must collaborate with colleagues. Doctors and nurses, for instance, have to work closely together to save patients' lives. When each member takes on a different role, such as conducting research or giving presentations, the team can share the workload and finish big projects faster. These roles also help people develop valuable workplace skills.\nAdmittedly, teamwork can sometimes be difficult. A talkative person might dominate the group, while some members may not contribute at all. However, these problems can be avoided if the team sets clear rules, assigns specific roles and agrees on deadlines.\nIn conclusion, I firmly believe that teamwork brings a lot of benefits in modern society because it helps students learn more effectively and allows workers to complete tasks successfully. Therefore, schools should give students more opportunities to work in teams." }
    ]
  }
};
