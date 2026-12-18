/* Tuần 12 – Education. Nguồn: curriculum W12 (texts: Where's the classroom gone?, Robot teachers, Choices in Today's Education), Grammar W12 L1 & T2 (will / be going to), Nghe-đục lỗ W12 Text 1 & 2, Reading W12 Text 1 & 2 (Matching headings + Summary completion); Listening Matching features; Speaking P2: favourite subject; Writing Task 2 Opinion: online vs real-life courses. */
window.LT_WEEK = {
  n: 12, topic: "Education", grammarTitle: "Future: will · be going to · future continuous & passive",
  color: "#283593", color2: "#ffb300", soft: "#e8eaf6",

  vocab: {
    sub: "Future classrooms, robot teachers & studying abroad · 30 từ",
    goal: "Nhớ nghĩa, phát âm và dùng đúng 30 từ/cụm từ về giáo dục tương lai, công nghệ trong lớp học và du học để đọc hiểu, nói về môn học yêu thích và viết bài về học trực tuyến.",
    words: [
      { w: "traditional education", p: "n", m: "giáo dục truyền thống", ex: "Traditional education consists of a classroom, a teacher and a book." },
      { w: "interactive", p: "adj", m: "có tính tương tác", ex: "Lessons will be more interactive in the future." },
      { w: "digital tool", p: "n", m: "công cụ số", ex: "Students will carry small digital tools instead of books." },
      { w: "virtual tutor", p: "n", m: "gia sư ảo", ex: "A virtual tutor will monitor students' progress." },
      { w: "monitor progress", p: "v", m: "theo dõi sự tiến bộ", ex: "Teachers use apps to monitor students' progress." },
      { w: "firsthand", p: "adv", m: "trực tiếp, tận mắt", ex: "Students can experience situations firsthand in a virtual world." },
      { w: "facilitator", p: "n", m: "người hướng dẫn, hỗ trợ", ex: "Teachers will become facilitators and mentors." },
      { w: "mentor", p: "n", m: "người cố vấn", ex: "A good mentor guides you through difficulties." },
      { w: "personalized learning", p: "n", m: "học tập cá nhân hoá", ex: "Technology makes personalized learning possible." },
      { w: "lecture", p: "n", m: "bài giảng", ex: "One-size-fits-all lectures will become less common." },
      { w: "a wealth of resources", p: "n", m: "nguồn tài liệu phong phú", ex: "The Internet gives students a wealth of resources." },
      { w: "graduation", p: "n", m: "lễ/việc tốt nghiệp", ex: "After graduation, she wants to work abroad." },
      { w: "underestimate", p: "v", m: "đánh giá thấp", ex: "Don't underestimate what robots can achieve." },
      { w: "outperform", p: "v", m: "làm tốt hơn, vượt trội", ex: "Robots already outperform doctors in some diagnoses." },
      { w: "deliver information", p: "v", m: "truyền đạt thông tin", ex: "Robots may deliver information while teachers assist." },
      { w: "facial expression", p: "n", m: "nét mặt, biểu cảm", ex: "The robot can read students' facial expressions." },
      { w: "empathize", p: "v", m: "đồng cảm", ex: "Robots can't truly empathize with students." },
      { w: "attend school", p: "v", m: "đi học", ex: "Millions of children do not attend school." },
      { w: "overworked", p: "adj", m: "làm việc quá sức", ex: "Many teachers feel overworked." },
      { w: "mark homework", p: "v", m: "chấm bài tập", ex: "Teachers spend 11 hours a week marking homework." },
      { w: "study abroad", p: "v", m: "du học", ex: "Some students are going to study abroad." },
      { w: "international student", p: "n", m: "du học sinh", ex: "There are four million international students." },
      { w: "campus", p: "n", m: "khuôn viên trường", ex: "There are over 160 international campuses around the world." },
      { w: "up-to-date", p: "adj", m: "cập nhật, hiện đại", ex: "Students bring up-to-date ideas back to their countries." },
      { w: "distance learning", p: "n", m: "học từ xa", ex: "Distance learning programmes have become popular." },
      { w: "online course", p: "n", m: "khoá học trực tuyến", ex: "I'm taking an online course in graphic design." },
      { w: "face-to-face", p: "adj", m: "trực tiếp (gặp mặt)", ex: "Face-to-face classes help students communicate better." },
      { w: "self-discipline", p: "n", m: "tính tự giác, kỷ luật bản thân", ex: "Online learning requires a lot of self-discipline." },
      { w: "flexible schedule", p: "n", m: "lịch học linh hoạt", ex: "Online courses offer a flexible schedule." },
      { w: "qualification", p: "n", m: "bằng cấp, chứng chỉ", ex: "A university qualification can help you get a good job." }
    ],
    sections: [
      { type: "flash", title: "A. Flashcards – học từ", inst: "Đọc to, bấm 🔊 để nghe, bấm thẻ để xem nghĩa." },
      { type: "select", title: "B. Nối nghĩa", inst: "Chọn từ tiếng Anh đúng với nghĩa tiếng Việt.",
        opts: ["interactive", "mentor", "graduation", "underestimate", "outperform", "empathize", "overworked", "campus", "self-discipline", "qualification"],
        items: [
          { q: "có tính tương tác", a: "interactive" }, { q: "người cố vấn", a: "mentor" }, { q: "việc tốt nghiệp", a: "graduation" },
          { q: "đánh giá thấp", a: "underestimate" }, { q: "làm tốt hơn, vượt trội", a: "outperform" }, { q: "đồng cảm", a: "empathize" },
          { q: "làm việc quá sức", a: "overworked" }, { q: "khuôn viên trường", a: "campus" }, { q: "tính tự giác", a: "self-discipline" }, { q: "bằng cấp, chứng chỉ", a: "qualification" }
        ] },
      { type: "mcq", title: "C. Chọn đáp án đúng", items: [
        { q: "A virtual tutor will ___ students' progress and inform their parents.", o: ["monitor", "deliver", "attend"], a: 0 },
        { q: "With a VR headset, students can experience a volcano ___.", o: ["firsthand", "face-to-face", "up-to-date"], a: 0 },
        { q: "Teachers spend over 11 hours a week ___ homework.", o: ["marking", "doing", "attending"], a: 0 },
        { q: "Online learning gives you a flexible ___, so you can study at night.", o: ["schedule", "campus", "lecture"], a: 0 },
        { q: "Robots are unlikely to ever truly ___ with humans.", o: ["empathize", "outperform", "graduate"], a: 0 },
        { q: "Many Vietnamese students want to ___ in Australia or Canada.", o: ["study abroad", "attend school", "mark homework"], a: 0 }
      ] },
      { type: "gap", title: "D. Điền từ vào chỗ trống", inst: "Dùng từ trong khung.",
        bank: ["traditional education", "digital tools", "personalized learning", "lecture", "a wealth of resources", "facial expressions", "international students", "distance learning", "face-to-face", "up-to-date"],
        paras: [
          "1. In [[traditional education]], students sit in a classroom and listen to a teacher.",
          "2. Tablets and laptops are [[digital tools]] that many students use today.",
          "3. Apps that adapt to each student's level offer [[personalized learning]].",
          "4. The professor gave a two-hour [[lecture]] on climate change.",
          "5. The school library has [[a wealth of resources]], from books to online journals.",
          "6. The robot reads students' [[facial expressions]] to see if they are confused.",
          "7. The university has more than 3,000 [[international students]] from 80 countries.",
          "8. [[distance learning]] allows people in remote areas to get a degree.",
          "9. I prefer [[face-to-face]] classes because I can ask my teacher questions directly.",
          "10. Textbooks quickly become old, but online materials are more [[up-to-date]]."
        ] }
    ]
  },

  grammar: {
    sub: "will / won't · be going to · future continuous (will be V-ing) · future passive (will be V3)",
    goal: "Dùng will cho dự đoán và sự thật tương lai, be going to cho dự định và dự đoán có căn cứ; nhận biết thì tương lai tiếp diễn (won't be using) và bị động tương lai (will be done) khi mô tả giáo dục trong tương lai.",
    sections: [
      { type: "rules", title: "Ghi nhớ nhanh", items: [
        { h: "will vs be going to", html: "<ul><li><b>will + V</b>: dự đoán theo ý kiến, sự thật tương lai, quyết định tức thì – <i>Technology <b>will change</b> how we learn.</i></li><li><b>be going to + V</b>: dự định có sẵn; dự đoán có căn cứ hiện tại – <i>Some students <b>are going to study</b> abroad.</i></li><li>Câu hỏi: <i>How <b>are</b> students <b>going to learn</b>?</i> · Phủ định: <i>won't = will not</i></li></ul>" },
        { h: "Tương lai tiếp diễn & bị động", html: "<ul><li><b>will be + V-ing</b>: hành động đang diễn ra tại một thời điểm tương lai – <i>Students <b>won't be using</b> books in 2030.</i></li><li><b>will be + V3</b>: bị động tương lai – <i>Much more work <b>will be done</b> in groups.</i></li></ul>" }
      ] },
      { type: "gap", title: "A. Chia động từ (Text 1: Where's the classroom gone?)", inst: "Viết dạng tương lai đúng của động từ trong ngoặc.", paras: [
        "Is traditional education going to be the same in the future? The answer is almost certainly, \"No, it [[won't be|will not be]] (not be).\" So, how are students [[going to learn]] (learn) in the future?",
        "Advances in technology [[will change]] (change) where we learn and how we learn. Education [[will be]] (be) available whenever and wherever it is needed.",
        "Students [[won't be using|will not be using]] (not use) books in 2030; they [[are going to have]] (have) small digital tools to carry all the information they need. These tools [[will function]] (function) as libraries, mobile phones and computers.",
        "They [[won't have|will not have]] (not have) keyboards – students [[will use]] (use) their voices to operate them. Learning [[won't start|will not start]] (not start) in the morning and end in the afternoon.",
        "Some work will be done alone, but much more [[will be done]] (do) in pairs or groups. Students [[will communicate]] (communicate) with others around the world to complete projects."
      ] },
      { type: "gap", title: "B. be going to (Text: Choices in Today's Education)", inst: "Viết dạng đúng của <b>be going to</b> + động từ trong ngoặc.", paras: [
        "1. Some students [[are going to leave]] (leave) their home countries to study abroad.",
        "2. There [[are going to be]] (be) four million international students, and this number [[is going to increase]] (increase) every year.",
        "3. Many international students [[are going to travel]] (travel) to America, Canada, Britain and Australia.",
        "4. They [[are going to look]] (look) for good universities with interesting social lives.",
        "5. International education [[is going to change]] (change) universities too."
      ] },
      { type: "mcq", title: "C. will hay be going to?", items: [
        { q: "I've already registered. I ___ an online English course next month.", o: ["will take", "am going to take", "take"], a: 1 },
        { q: "I think robots ___ teachers in the future, but they won't replace them.", o: ["will help", "are helping", "helped"], a: 0 },
        { q: "Look at the dark clouds! It ___ rain.", o: ["is going to", "will", "is"], a: 0 },
        { q: "A: I don't understand this exercise. B: Don't worry, I ___ you.", o: ["am going to help", "'ll help", "help"], a: 1 },
        { q: "This time next year, I ___ at university in Canada.", o: ["will be studying", "will study to", "am study"], a: 0 },
        { q: "In the future, homework ___ by robots.", o: ["will mark", "will be marked", "is going to mark"], a: 1 }
      ] },
      { type: "write", title: "D. Viết câu trả lời (dựa vào Text 1)", inst: "Trả lời bằng câu đầy đủ với <b>will</b>. Đối chiếu với câu mẫu sau khi nộp.", items: [
        { cue: "How will students interact with teachers and experts in the future? (meet online / have a group of teachers and experts)", a: ["Students will meet online and have a group of teachers and experts to help them with their learning.", "Students will meet online and have a group of teachers and experts to help them.", "They will meet online and have a group of teachers and experts to help them with their learning."] },
        { cue: "What will a virtual tutor do? (monitor progress / inform parents and teachers)", a: ["A virtual tutor will monitor students' progress and inform parents and teachers about how they are doing.", "A virtual tutor will monitor the students' progress and inform parents and teachers about how they are doing.", "It will monitor students' progress and inform parents and teachers."] },
        { cue: "What will teachers become? (facilitators and mentors)", a: ["Teachers will become facilitators and mentors.", "They will become facilitators and mentors."] },
        { cue: "When does Anthony Seldon think robots will take over classrooms? (2027)", a: ["He thinks robots will take over classrooms in 2027.", "Anthony Seldon thinks robots will take over classrooms in 2027.", "He thinks robots will take over classrooms by 2027."] }
      ] }
    ]
  },

  nghe: {
    sub: "Matching features: Study abroad fair · Gap-filling: Where's the classroom gone? · Robot teachers",
    goal: "Nghe Matching features (phân biệt 3 trường được nhắc đến, chú ý từ chỉ sự thay đổi: but, actually, not any more); nghe bài nói học thuật về giáo dục tương lai và điền từ chính xác.",
    note: "Nghe tối đa 2 lần trước khi nộp. Phần A: đọc kỹ câu hỏi và các phương án trước.",
    sections: [
      { type: "select", title: "A. Study abroad fair – Matching features", inst: "Which university does each statement describe? Choose <b>A, B</b> or <b>C</b>. You may use any letter more than once.", audio: "../a/fair.mp3", voice: "bf_emma",
        optsBox: "<b>A</b> Riverside University (Australia) · <b>B</b> Maple College (Canada) · <b>C</b> Northgate University (UK)",
        opts: ["A", "B", "C"],
        tts: [
          "Welcome to the study abroad talk. Today I'm going to introduce three places that are popular with Vietnamese students.",
          "First, Riverside University in Australia. It's a large university with students from over a hundred countries. All first-year students are guaranteed a room on campus, which makes settling in much easier. The courses are three years long.",
          "Next, Maple College in Canada. It's smaller, with classes of about twenty students, so teachers really get to know you. Maple used to offer accommodation on campus, but not any more, so you'll stay with a local family. The good news is that Maple gives scholarships to students with an IELTS score of six point five or above.",
          "Finally, Northgate University in the UK. Northgate is famous for its engineering and computer science courses. Many people think it's very expensive, but actually its fees are the lowest of the three. Northgate also offers online courses, so you can study your first year from home in Vietnam before you move to the UK.",
          "And one more thing: Riverside also offers scholarships, but only for postgraduate students, not for first-year undergraduates."
        ],
        items: [
          { q: "1. Students live with a host family.", a: "B" },
          { q: "2. First-year students get a room on campus.", a: "A" },
          { q: "3. It has the cheapest fees.", a: "C" },
          { q: "4. Students can study the first year online.", a: "C" },
          { q: "5. First-year students can get a scholarship.", a: "B" },
          { q: "6. It has students from more than 100 countries.", a: "A" }
        ] },
      { type: "gap", title: "B. Where's the classroom gone?", inst: "Nghe và điền <b>NO MORE THAN TWO WORDS AND/OR A NUMBER</b>.", audio: "../a/text1.mp3", voice: "bm_george",
        paras: [
          "What is traditional education? Today, it consists of a classroom, a teacher, and a book. But is this going to be the same in the future? So, how are students going to learn? Advances in [[technology]] will change where we learn and how we learn. Education will be available whenever and wherever it is needed, it will be more [[interactive]], and it will be [[cheaper]] than it is now.",
          "Students won't be using books; they are going to have small digital tools to carry all the [[information]] they need. These tools will function as libraries, [[mobile phones]], TVs, computers, and digital recorders. They won't have [[keyboards]] – students will use their [[voices]] to operate them. Students will be able to study and learn [[24|twenty-four]] hours a day, seven days a week. Some work will be done alone, but much more will be done in pairs or [[groups]].",
          "Students will be meeting [[online]] and will have a group of teachers and [[experts]] to help them with their learning. A [[virtual tutor]] – or intelligent program – will monitor the students' progress and inform parents and teachers about how they are doing.",
          "Traditional classrooms will transform into dynamic learning environments that blend physical and [[digital]] spaces. Students will benefit from accessing a wealth of [[resources]] and expertise. Group projects will take place in virtual spaces, allowing students from different parts of the world to [[collaborate]] and learn from each other. This will prepare them for the interconnected world they will enter after [[graduation]]."
        ] },
      { type: "gap", title: "C. Robot teachers", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text2.mp3", voice: "bf_emma",
        paras: [
          "When you think about the jobs robots will never be able to do, doctors and teachers probably come to mind first. It's easy to picture robots cleaning or working in [[factories]], but some jobs will always need a human touch and creativity. However, are we underestimating what robots can [[achieve]]? In some instances, they already outperform doctors in diagnosing [[illnesses]].",
          "British education expert Anthony Seldon believes robots will handle the primary task of [[delivering]] information, while teachers will act as assistants. These intelligent robots will read students' facial [[expressions]], movements, and possibly even brain signals. Robots are unlikely to ever truly [[empathize|empathise]] or connect with humans like another person can.",
          "In some parts of the world, there aren't enough teachers, and 9 to 16 percent of children under 14 are not [[attending]] school. Robots could teach anywhere without getting stressed, tired, or leaving for a better-paying [[job]].",
          "Teachers worldwide are leaving the profession because it is [[challenging]], and they feel overworked. So, perhaps the question is \"How can robots [[assist]] teachers?\" Teachers spend over 11 hours a week marking [[homework]]. If robots could reduce the time teachers spend on these tasks, teachers would have more time and [[energy]] for the parts of the job that require a human touch."
        ] }
    ]
  },

  doc: {
    sub: "Where's the classroom gone? · Robot teachers · Matching headings, Summary completion",
    goal: "Làm Matching headings (tìm ý chính cả đoạn, không chỉ câu đầu; cẩn thận các tiêu đề nhiễu dạng câu hỏi) và Summary completion có khung từ (từ đồng nghĩa, đúng loại từ).",
    passages: [
      { title: "Text 1 · Where's the classroom gone?", paras: [
        "<span class='pl'>A</span> What is traditional education? Today, it consists of a classroom, a teacher, and a book. But is this going to be the same in the future? The answer is almost certainly, \"No, it won't be.\" So, how are students going to learn in the future? Advances in technology will change where we learn and how we learn. Education will be available whenever and wherever it is needed, it will be more interactive, and it will be cheaper than it is now.",
        "<span class='pl'>B</span> Students won't be using books; they are going to have small digital tools to carry all the information they need. These tools will function as libraries, mobile phones, TVs, computers, and digital recorders. They won't have keyboards – students will use their voices to operate them. Learning won't start in the morning and end in the afternoon; students will be able to study and learn 24 hours a day, seven days a week. Some work will be done alone, but much more will be done in pairs or groups. Students will communicate with others around the world to complete projects.",
        "<span class='pl'>C</span> So, what will happen to the teacher and the classroom? Well, we won't be spending a lot of time in traditional classrooms. Students will be meeting online and will have a group of teachers and experts to help them with their learning. A virtual tutor – or intelligent program – will monitor the students' progress and inform parents and teachers about how they are doing. When a student doesn't understand something, the virtual tutor will help them. It will even be able to take students into a virtual world where they can experience situations firsthand. For example, if you are studying volcanoes, you are going to put on your headset, and it will take you to a volcano to see what happens.",
        "<span class='pl'>D</span> In the future, when we ask, \"Where's the classroom gone?\" the answer will be, \"The classroom is all around us.\" Traditional classrooms will transform into dynamic learning environments that blend physical and digital spaces. Teachers will adapt to these changes by becoming facilitators and mentors, guiding students through personalized learning experiences instead of delivering one-size-fits-all lectures. Students will benefit from accessing a wealth of resources and expertise that extend beyond their local environment. Group projects and discussions will take place in virtual spaces, allowing students from different parts of the world to collaborate and learn from each other."] },
      { title: "Text 2 · Robot teachers", paras: [
        "<span class='pl'>A</span> When you think about the jobs robots will never be able to do, doctors and teachers probably come to mind first. It's easy to picture robots cleaning or working in factories, but some jobs will always need a human touch and creativity. However, are we underestimating what robots can achieve? In some instances, they already outperform doctors in diagnosing illnesses. Additionally, some patients might feel more comfortable sharing personal details with a machine rather than a person. So, could robots actually have a place in education?",
        "<span class='pl'>B</span> British education expert Anthony Seldon thinks so, and he has even predicted the year for the robot takeover of classrooms: 2027. He believes robots will handle the primary task of delivering information, while teachers will act as assistants. These intelligent robots will read students' facial expressions, movements, and possibly even brain signals, adapting the information to suit each student. Although this idea isn't widely accepted, and robots are unlikely to ever truly empathize or connect with humans like another person can, it's worth considering.",
        "<span class='pl'>C</span> One thing is certain, though: a robot teacher is better than no teacher at all. In some parts of the world, there aren't enough teachers, and 9–16 percent of children under 14 are not attending school. Robots could help solve this issue because they can teach anywhere without getting stressed, tired, or leaving for a better-paying job.",
        "<span class='pl'>D</span> Everyone agrees on the negative aspects of teaching. Teachers worldwide are leaving the profession because it is challenging, and they feel overworked. So, perhaps the question isn't \"Will robots replace teachers?\" but \"How can robots assist teachers?\" Office workers already use software to organize emails, schedule meetings, and update calendars. Teachers spend a lot of time on non-teaching tasks, including over 11 hours a week marking homework. If robots could reduce the time teachers spend on these tasks, teachers would have more time and energy for the parts of the job that require a human touch.",
        "<p class='msg'>Source: LearnEnglish – British Council</p>"] }
    ],
    sections: [
      { type: "select", title: "Text 1 · Questions 1–4: Matching headings", inst: "Choose the correct heading for each paragraph (i–vi). There are two extra headings.",
        optsBox: "<b>i</b> Digital tools replacing traditional books · <b>ii</b> Is traditional education still relevant? · <b>iii</b> Technology's impact on how and where we learn · <b>iv</b> Will students still use chalkboards? · <b>v</b> Virtual classrooms and intelligent programs · <b>vi</b> Classrooms without walls",
        opts: ["i", "ii", "iii", "iv", "v", "vi"], items: [
          { q: "Paragraph A", a: "iii" }, { q: "Paragraph B", a: "i" }, { q: "Paragraph C", a: "v" }, { q: "Paragraph D", a: "vi" }
        ] },
      { type: "gap", title: "Text 1 · Questions 5–11: Summary completion", inst: "Complete the summary using words from the box. Each word is used once.",
        bank: ["classroom", "digital", "personal help", "online", "teachers", "volcano", "resources"],
        paras: [
          "Classrooms will change into places that mix real and [[digital]] spaces. Students will mostly meet [[online]] and have help from many [[teachers]] and experts. Virtual tutors will watch their progress and help when needed, even taking them to virtual worlds to learn, like visiting a [[volcano]].",
          "Teachers will guide and support students, giving them [[personal help]] instead of one lesson for all. Students will use many [[resources]], work with others from around the world, and learn from different perspectives. The [[classroom]] will be everywhere, not just in one place."
        ] },
      { type: "select", p: 1, title: "Text 2 · Questions 12–15: Matching headings", inst: "Choose the correct heading for each paragraph (i–vi). There are two extra headings.",
        optsBox: "<b>i</b> Can robots replace artists and musicians? · <b>ii</b> The role of robots in healthcare and education · <b>iii</b> Why students prefer human teachers · <b>iv</b> A prediction: robots taking over classrooms · <b>v</b> Robot teachers and the shortage of teachers · <b>vi</b> How robots can reduce teachers' workload",
        opts: ["i", "ii", "iii", "iv", "v", "vi"], items: [
          { q: "Paragraph A", a: "ii" }, { q: "Paragraph B", a: "iv" }, { q: "Paragraph C", a: "v" }, { q: "Paragraph D", a: "vi" }
        ] },
      { type: "gap", p: 1, title: "Text 2 · Questions 16–27: Summary completion", inst: "Complete the summary using words from the box.",
        bank: ["human touch", "classrooms", "assist", "teacher shortages", "non-teaching", "clean", "replace", "lessons", "machine", "diagnoses", "empathize", "11 hours"],
        paras: [
          "When considering jobs that robots can't [[replace]], doctors and teachers often come to mind. While robots can [[clean]] or work in factories, some jobs need a [[human touch]] and creativity. However, robots already outperform doctors in some [[diagnoses]], and patients sometimes prefer sharing with a [[machine]].",
          "Anthony Seldon predicts robots will take over [[classrooms]] by 2027, delivering information while teachers assist. These robots would read students' expressions and adapt [[lessons]] accordingly. Although robots can't truly [[empathize|empathise]], they might still be useful, especially in areas with [[teacher shortages]].",
          "Instead of replacing teachers, robots could [[assist]] them by handling [[non-teaching]] tasks like marking homework, which takes over [[11 hours|eleven hours]] a week."
        ] }
    ]
  },

  noi: {
    sub: "Part 1: Studies · Part 2: Your favourite subject at school",
    goal: "Trả lời Part 1 về việc học và học trực tuyến; nói Part 2 về môn học yêu thích (là môn gì, ai dạy, học gì, vì sao thích), dùng will/be going to khi nói về kế hoạch học tập.",
    note: "Bấm 🎙 Ghi âm → nói → ⏹ Dừng → nghe lại.",
    sections: [
      { type: "speak", title: "Part 1 – Studies & learning", time: "Answer → Explain → Example (2–4 câu)", items: [
        { q: "Do you like your school?", ideas: ["friendly teachers", "modern facilities", "a lot of homework"], model: "Yes, I do. My teachers are friendly and the school has modern facilities, like a computer room and a big library. The only thing I don't like is that we get a lot of homework." },
        { q: "Have you ever taken an online course?", ideas: ["during the pandemic", "flexible", "self-discipline", "face-to-face"], model: "Yes, I took some online classes during the pandemic. They were flexible, but I needed a lot of self-discipline because it was easy to get distracted. To be honest, I prefer face-to-face classes." },
        { q: "Do you think robots will replace teachers in the future?", ideas: ["I don't think so", "can't empathize", "will assist teachers"], model: "I don't think so. Robots can deliver information, but they can't empathize with students or motivate them like a real teacher. I think they will assist teachers, for example by marking homework." },
        { q: "What are you going to study after high school?", ideas: ["I'm going to…", "study abroad", "I think I'll…"], model: "I'm going to study business at university, and if I get a good IELTS score, I'm going to apply for a scholarship to study abroad. I think it will be challenging but exciting." }
      ] },
      { type: "speak", title: "Part 2 – Cue card", items: [
        { card: { topic: "Describe your favourite subject at school.", say: ["what it is", "who teaches it", "what you learn in this subject"], end: "and explain why you like it." },
          ideas: ["My favourite subject is…, which I've studied since…", "It's taught by Ms/Mr…, who…", "In this subject, we learn about…", "The lessons are very interactive…", "I like it because…", "In the future, I'm going to…"],
          model: "My favourite subject at school is geography, which I've been studying since grade six.\nIt's taught by Ms Lan, who is one of the most enthusiastic teachers I've ever had. She always brings maps, videos and sometimes even rocks into the classroom, so her lessons are very interactive.\nIn geography, we learn about the Earth, for example how volcanoes and earthquakes happen, how the climate is changing, and how people live in different countries. Last term, we used a virtual reality headset to 'visit' a volcano in Iceland, which was amazing because we could experience it firsthand.\nI like geography for a few reasons. First, it helps me understand the news, especially about natural disasters and the environment. Second, I love travelling, and geography makes me curious about other cultures. Finally, it's not just about memorising facts; we often work in groups and do projects.\nIn the future, I'm going to study environmental science at university, so I think geography will be really useful for me." }
      ], phrases: ["which I've been studying since…", "It's taught by…, who…", "The lessons are very interactive", "experience it firsthand", "I'm going to study…", "will be really useful"] }
    ]
  },

  viet: {
    sub: "Writing Task 2 – Opinion: Online courses vs real-life courses",
    goal: "Viết bài Task 2 dạng To what extent do you agree or disagree: nêu rõ quan điểm, 2 đoạn thân bài với lý do – giải thích – ví dụ, có nhượng bộ (Admittedly…), dùng will/be going to để dự đoán tương lai giáo dục.",
    sections: [
      { type: "rules", title: "Template: Opinion (có nhượng bộ)", items: [
        { h: "Bố cục 4 đoạn", html: "<ul><li><b>Introduction:</b> paraphrase + quan điểm: <i>I largely agree that online courses will never fully replace…</i></li><li><b>Body 1 – Concession:</b> <i>Admittedly, distance learning has some advantages. … (flexible schedule, cheaper, a wealth of resources)</i></li><li><b>Body 2 – Main argument:</b> <i>However, real-life courses offer… (face-to-face interaction, practical skills, self-discipline, campus life)</i> + ví dụ</li><li><b>Conclusion:</b> <i>In conclusion, although…, I believe that…</i></li></ul>" }
      ] },
      { type: "essay", title: "Bài viết", prompt: "Nowadays, distance-learning programs have become popular, but some people argue that online courses can never replace real-life courses taken at a college or university. To what extent do you agree or disagree? <br><span class='msg'>Write at least 250 words.</span>",
        outline: ["Intro: paraphrase + I largely agree", "Concession: online courses – flexible schedule, cheaper, study anywhere, a wealth of resources, good for working adults", "Main 1: face-to-face interaction – ask teachers, discuss with classmates, build communication and teamwork skills; teachers notice problems", "Main 2: practical subjects (medicine, engineering, chemistry) need labs and hands-on practice; online learning needs strong self-discipline", "Conclusion: online will support, but not replace, real-life courses"],
        useful: ["distance learning", "online courses", "face-to-face", "flexible schedule", "self-discipline", "interactive", "a wealth of resources", "qualification", "campus", "will", "admittedly", "however", "in conclusion"],
        checks: [
          { t: "Viết ít nhất 250 từ", wc: 250 },
          { t: "Dùng ít nhất 7 từ/cụm từ trong khung", use: 7 },
          { t: "Mở bài nêu rõ mức độ đồng ý" },
          { t: "Có đoạn nhượng bộ (Admittedly / Although…) và đoạn lập luận chính" },
          { t: "Mỗi đoạn thân bài có giải thích và ví dụ cụ thể" },
          { t: "Kết bài nhắc lại quan điểm, không thêm ý mới" }
        ],
        model: "In recent years, distance-learning programmes have become increasingly popular. However, some people believe that online courses will never be able to replace traditional courses at colleges and universities. I largely agree with this view.\nAdmittedly, online courses have several advantages. Firstly, they offer a flexible schedule, so students can study whenever and wherever they want. This is especially useful for working adults or people who live far from a university. Secondly, online courses are often cheaper, because students do not have to pay for accommodation or travel. In addition, learners can access a wealth of resources, such as recorded lectures and online libraries.\nHowever, real-life courses provide benefits that online learning cannot. The most important one is face-to-face interaction. In a real classroom, students can ask their teachers questions immediately, discuss ideas with classmates and develop communication and teamwork skills. Teachers can also notice when a student is confused and help them at once. Moreover, many subjects require hands-on practice. Medical students, for example, need to work in hospitals, and chemistry students must do experiments in laboratories, which is impossible at home. Finally, studying online requires a lot of self-discipline, and many young learners find it difficult to stay motivated without a teacher and classmates around them.\nIn conclusion, although online courses are convenient and affordable, I believe they will never completely replace real-life courses at colleges and universities. In the future, technology will probably support traditional education, but campus learning will remain essential for most students." }
    ]
  }
};
