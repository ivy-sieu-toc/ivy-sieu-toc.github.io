/* Tuần 5 – Jobs. Nguồn: [ST] Week 5 Vocab List Jobs – Personality, ST W5 Text 1 "The Right Job for Your Personality" (Listening gap + Reading TFNG/Matching), Grammar Text 1 & Text 2 "Getting a summer job" (Comparisons), Speaking Work/Study (Part 2 future plan); Writing theo curriculum: Task 1 biểu đồ có thời gian – full task. */
window.LT_WEEK = {
  n: 5, topic: "Jobs", grammarTitle: "Comparisons · Articles · Wh-questions",
  color: "#00695c", color2: "#ffb300", soft: "#e0f2f1",

  vocab: {
    sub: "Jobs & personality types · 30 từ",
    goal: "Nhớ nghĩa, phát âm và dùng đúng 30 từ/cụm từ về nghề nghiệp, kiểu tính cách và sự hài lòng trong công việc để đọc bài Holland Code và nói về nghề mơ ước.",
    words: [
      { w: "engineer", p: "n", m: "kỹ sư", ex: "My brother wants to be an engineer and design bridges." },
      { w: "athlete", p: "n", m: "vận động viên", ex: "Professional athletes train every day." },
      { w: "secretary", p: "n", m: "thư ký", ex: "The secretary answers the phone and organises meetings." },
      { w: "psychologist", p: "n", m: "nhà tâm lý học", ex: "A psychologist studies how people think and behave." },
      { w: "accountant", p: "n", m: "kế toán", ex: "An accountant works with numbers every day." },
      { w: "data analyst", p: "n", m: "nhân viên phân tích dữ liệu", ex: "Data analysts help companies make better decisions." },
      { w: "therapist", p: "n", m: "nhà trị liệu", ex: "An art therapist uses painting to help patients." },
      { w: "counselor", p: "n", m: "tư vấn viên", ex: "The school counselor helped me choose a career." },
      { w: "multi-tasking", p: "adj", m: "làm nhiều việc cùng lúc", ex: "A secretary needs to be good at multi-tasking." },
      { w: "nine-to-five job", p: "n", m: "công việc giờ hành chính (9h–17h)", ex: "My dad has a nine-to-five job in a bank." },
      { w: "blue-collar job", p: "n", m: "công việc tay chân", ex: "Builders and mechanics do blue-collar jobs." },
      { w: "white-collar job", p: "n", m: "công việc văn phòng", ex: "Many graduates look for white-collar jobs in big cities." },
      { w: "experience burnout", p: "v", m: "bị kiệt sức (vì công việc)", ex: "People who work too much may experience burnout." },
      { w: "achieve work-life balance", p: "v", m: "cân bằng công việc và cuộc sống", ex: "It is hard to achieve work-life balance in a busy job." },
      { w: "enterprise", p: "n", m: "doanh nghiệp, công ty (= firm, company)", ex: "She works for a large enterprise in Hanoi." },
      { w: "realistic", p: "adj", m: "thực tế", ex: "Realistic people like to work with tools and machines." },
      { w: "investigative", p: "adj", m: "thích tìm tòi, điều tra", ex: "Investigative people enjoy research and study." },
      { w: "artistic", p: "adj", m: "có tính nghệ thuật", ex: "Artistic people like to express themselves." },
      { w: "conventional", p: "adj", m: "truyền thống, theo khuôn phép", ex: "Conventional people appreciate rules and regulations." },
      { w: "enterprising", p: "adj", m: "dám nghĩ dám làm, quyết đoán", ex: "Enterprising people are good at leading teams." },
      { w: "choose a career", p: "v", m: "chọn nghề nghiệp", ex: "Choosing a career is an important life decision." },
      { w: "gain useful experience", p: "v", m: "có được kinh nghiệm hữu ích", ex: "A summer job helps you gain useful experience." },
      { w: "devise", p: "v", m: "nghĩ ra, phát minh (= create)", ex: "Scientists have devised a test to find your dream job." },
      { w: "personality traits", p: "n", m: "đặc điểm tính cách", ex: "Patience is one of the personality traits of a good teacher." },
      { w: "be inclined to", p: "v", m: "có xu hướng (làm gì)", ex: "Realistic people are inclined to solve problems by doing them." },
      { w: "figure out", p: "v", m: "tìm ra, hiểu ra", ex: "Investigative people like to figure out complex problems." },
      { w: "thrive", p: "v", m: "phát triển mạnh, thành công", ex: "Artistic people thrive in a free working environment." },
      { w: "job satisfaction", p: "n", m: "sự hài lòng trong công việc", ex: "Helping others gives teachers great job satisfaction." },
      { w: "serve the community", p: "v", m: "phục vụ cộng đồng", ex: "Social workers want to serve the community." },
      { w: "follow rules and regulations", p: "v", m: "tuân theo quy tắc, quy định", ex: "Employees must follow rules and regulations at work." }
    ],
    sections: [
      { type: "flash", title: "A. Flashcards – học từ", inst: "Đọc to, bấm 🔊 để nghe, bấm thẻ để xem nghĩa." },
      { type: "select", title: "B. Nối nghĩa", inst: "Chọn từ tiếng Anh đúng với nghĩa tiếng Việt.",
        opts: ["accountant", "counselor", "blue-collar job", "experience burnout", "enterprising", "devise", "figure out", "thrive", "job satisfaction", "be inclined to"],
        items: [
          { q: "kế toán", a: "accountant" }, { q: "tư vấn viên", a: "counselor" }, { q: "công việc tay chân", a: "blue-collar job" },
          { q: "bị kiệt sức vì công việc", a: "experience burnout" }, { q: "dám nghĩ dám làm, quyết đoán", a: "enterprising" }, { q: "nghĩ ra, phát minh", a: "devise" },
          { q: "tìm ra, hiểu ra", a: "figure out" }, { q: "phát triển mạnh, thành công", a: "thrive" }, { q: "sự hài lòng trong công việc", a: "job satisfaction" }, { q: "có xu hướng (làm gì)", a: "be inclined to" }
        ] },
      { type: "mcq", title: "C. Vocab Quiz", items: [
        { q: "A nine-to-five job usually refers to…", o: ["an office job from 9 am to 5 pm", "a job that requires physical labour", "a job with flexible working hours"], a: 0 },
        { q: "What type of job commonly requires manual labour and does not need a college degree?", o: ["white-collar job", "blue-collar job", "office job"], a: 1 },
        { q: "Burnout is the feeling when people…", o: ["achieve work-life balance", "are satisfied with their jobs", "experience too much stress and tiredness from work"], a: 2 },
        { q: "To 'thrive' in a career means to…", o: ["experience burnout", "succeed and develop", "lose interest in the job"], a: 1 },
        { q: "Which profession involves studying human behaviour and the mind?", o: ["engineer", "athlete", "psychologist"], a: 2 },
        { q: "Parents sometimes set ___ expectations on their kids, so the kids feel pressured when they can't achieve them.", o: ["achievable", "unrealistic", "available"], a: 1 },
        { q: "It's important to ___ the rules and regulations of the company you work for.", o: ["follow", "break", "violate"], a: 0 },
        { q: "Which word describes someone who prefers traditional methods and values stability?", o: ["artistic", "conventional", "creative"], a: 1 },
        { q: "Which word is NOT a synonym of 'appreciate'?", o: ["value", "be grateful for", "overlook"], a: 2 }
      ] },
      { type: "gap", title: "D. Điền từ vào chỗ trống", inst: "Dùng từ trong khung.",
        bank: ["choose a career", "gain useful experience", "work-life balance", "personality traits", "serve the community", "multi-tasking", "data analyst", "engineer", "secretary", "job satisfaction"],
        paras: [
          "1. Before you [[choose a career]], think about what you enjoy doing.",
          "2. A summer job is a good way to [[gain useful experience]].",
          "3. Working late every night makes it hard to achieve [[work-life balance]].",
          "4. Honesty and patience are important [[personality traits]] for a nurse.",
          "5. Social workers and volunteers want to [[serve the community]].",
          "6. A good receptionist must be [[multi-tasking]]: answering calls, emails and visitors at the same time.",
          "7. A [[data analyst]] studies numbers to help a company understand its customers.",
          "8. My cousin is an [[engineer]] who designs bridges and roads.",
          "9. The [[secretary]] organised the manager's meetings for next week.",
          "10. Teachers often get great [[job satisfaction]] when their students succeed."
        ] }
    ]
  },

  grammar: {
    sub: "Comparatives & superlatives · Articles a/an/the · Wh-questions",
    goal: "So sánh hơn, so sánh nhất, so sánh bằng (as … as) và so sánh tăng tiến (busier and busier, more and more…) để so sánh nghề nghiệp và tính cách; dùng đúng mạo từ a/an/the với tên nghề; đặt câu hỏi Wh- về công việc.",
    sections: [
      { type: "rules", title: "Ghi nhớ nhanh", items: [
        { h: "So sánh hơn / nhất", html: "<ul><li>Tính từ ngắn: <i>busy → busier → the busiest</i></li><li>Tính từ dài: <i>useful → more useful → the most useful</i>; ít hơn: <i>less stressful</i></li><li>Bất quy tắc: <i>good → better → the best · bad → worse → the worst</i></li><li>Danh từ: <i>more energy, less experience</i></li></ul><p class='ex'>Realistic people are <b>more interested</b> in machinery <b>than</b> other types.</p>" },
        { h: "So sánh bằng · tăng tiến", html: "<ul><li><b>as + adj + as</b>: <i>Choosing a career can be as complex as navigating a maze.</i></li><li><b>not as … as</b>: <i>Teens don't have as much experience as adults.</i></li><li>Tăng tiến: <i>busier and busier · more and more difficult</i>; <i>The more you practise, the better you get.</i></li></ul>" },
        { h: "Mạo từ với nghề nghiệp", html: "<ul><li><b>a/an</b> + nghề (số ít): <i>She is <b>a</b> nurse. He wants to be <b>an</b> engineer.</i></li><li><b>the</b>: vật/người đã xác định hoặc duy nhất: <i>the manager of this hotel, the best job</i></li><li>Không mạo từ với danh từ số nhiều/không đếm được nói chung: <i>Teachers help students. Money is not everything.</i></li></ul>" },
        { h: "Wh-questions về công việc", html: "<ul><li><b>What</b> do you do? · <b>What</b> do you want to be?</li><li><b>Where</b> do you work? · <b>When/What time</b> do you start?</li><li><b>Why</b> did you choose this job? · <b>How long</b> have you worked there? · <b>How much</b> do you earn?</li><li><b>Which</b> job do you prefer, A or B? · <b>Who</b> helps you at work?</li></ul>" }
      ] },
      { type: "mcq", title: "A. Chọn đáp án đúng (Text 1: The Right Job for Your Personality)", items: [
        { q: "Realistic people enjoy hands-on tasks the ___.", o: ["more", "most"], a: 1 },
        { q: "Realistic individuals prefer working with tools and machinery ___ than other types.", o: ["more", "most"], a: 0 },
        { q: "Artistic people are ___ than Realistic individuals.", o: ["creative", "more creative"], a: 1 },
        { q: "Realistic individuals are ___ at solving problems by doing rather than discussing.", o: ["better", "best"], a: 0 },
        { q: "Artistic people are ___ suited to traditional office environments than Conventional people.", o: ["less", "least"], a: 0 },
        { q: "Social personalities find the ___ satisfaction in helping others.", o: ["greatest", "greater"], a: 0 },
        { q: "Realistic people are ___ in outdoor work than Social types.", o: ["more interested", "most interested"], a: 0 },
        { q: "Artistic types enjoy new ideas ___ than Realistic individuals.", o: ["more", "most"], a: 0 },
        { q: "Social personalities are ___ at communicating than Realistic types.", o: ["better", "best"], a: 0 },
        { q: "Of all six types, Social people are the ___ community-oriented.", o: ["more", "most"], a: 1 }
      ] },
      { type: "gap", title: "B. Chia dạng so sánh (Text 2: Getting a summer job)", inst: "Viết dạng so sánh hơn / so sánh nhất / tăng tiến của từ trong ngoặc.", paras: [
        "1. Many teenagers think it will be [[more difficult]] (difficult) to find a job than adults because they don't have as much experience.",
        "2. Many employers like to give jobs to young people because they have [[more energy]] (energy) and enthusiasm than older workers.",
        "3. Working as a sports coach gives you [[more useful]] (useful) experience of working with young people than an office job.",
        "4. Working in a designer clothes store is often [[more sociable]] (sociable) than working alone in an office.",
        "5. Working with elderly people is the [[best]] (good) way of helping others while giving something back to the community.",
        "6. In summer, this is the [[most comprehensive]] (comprehensive) training programme offered by the company.",
        "7. That designer clothes store is the [[most fashionable]] (fashionable) in the city.",
        "8. Local swimming pools get [[busier and busier|busier]] (busy) in the summer months.",
        "9. Finding a good job is getting [[more and more difficult|more difficult]] (difficult) for teenagers.",
        "10. Helping elderly people becomes [[more and more rewarding|more rewarding]] (rewarding) the more you get to know them."
      ] },
      { type: "mcq", title: "C. Mạo từ a / an / the / (không mạo từ)", items: [
        { q: "My mother is ___ accountant at a small firm.", o: ["a", "an", "the"], a: 1 },
        { q: "He wants to become ___ psychologist in the future.", o: ["a", "an", "the"], a: 0 },
        { q: "___ manager of our school canteen is very friendly.", o: ["A", "An", "The"], a: 2 },
        { q: "Being a lifeguard is ___ excellent choice if you want to become more confident.", o: ["a", "an", "the"], a: 1 },
        { q: "___ teachers usually get great satisfaction from helping students.", o: ["The", "A", "(không mạo từ)"], a: 2 },
        { q: "Digital design is one of ___ most popular courses these days.", o: ["a", "the", "(không mạo từ)"], a: 1 }
      ] },
      { type: "mcq", title: "D. Wh-questions – phỏng vấn xin việc", inst: "Chọn từ để hỏi đúng.", items: [
        { q: "___ do you want to be when you grow up? – A graphic designer.", o: ["What", "Who", "Where"], a: 0 },
        { q: "___ did you choose this job? – Because I love helping people.", o: ["How", "Why", "When"], a: 1 },
        { q: "___ have you worked at the summer camp? – For two years.", o: ["How long", "How often", "How much"], a: 0 },
        { q: "___ do you start work? – At 9 a.m.", o: ["Where", "What time", "Which"], a: 1 },
        { q: "___ job do you prefer, a lifeguard or a sports coach? – A sports coach.", o: ["Which", "What", "Who"], a: 0 },
        { q: "___ do you earn per hour? – About £8.", o: ["How many", "How much", "How long"], a: 1 }
      ] },
      { type: "write", title: "E. Viết câu hoàn chỉnh có cấu trúc so sánh", inst: "Dùng gợi ý, thêm từ cần thiết. Đối chiếu với câu mẫu sau khi nộp.", items: [
        { cue: "Choosing / career / can / as complex / navigate / maze", a: ["Choosing a career can be as complex as navigating a maze."] },
        { cue: "Realistic people / interested / working with machinery / than / other types", a: ["Realistic people are more interested in working with machinery than other types."] },
        { cue: "Artistic people / less / suited / traditional office environments", a: ["Artistic people are less suited to traditional office environments.", "Artistic individuals are less suited to traditional office environments."] },
        { cue: "summer job / better opportunity / earn money / than / stay at home", a: ["A summer job is a better opportunity to earn money than staying at home.", "A summer job is a better opportunity to earn money than staying home."] },
        { cue: "working with elderly people / rewarding / other types of work", a: ["Working with elderly people is more rewarding than other types of work."] },
        { cue: "This approach / make / career choice process / less / stress", a: ["This approach makes the career choice process less stressful."] }
      ] }
    ]
  },

  nghe: {
    sub: "Table completion: Summer jobs · Gap-filling: The Right Job for Your Personality",
    goal: "Nghe hội thoại và bài nói về nghề nghiệp; hoàn thành bảng (table completion) và điền từ (NO MORE THAN TWO WORDS), chú ý từ đồng nghĩa và chính tả tên nghề.",
    note: "Nghe tối đa 2 lần trước khi nộp. Đọc trước bảng để đoán loại từ cần điền.",
    sections: [
      { type: "gap", title: "A. Summer jobs for teenagers – Table completion", inst: "Complete the table. Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.", audio: "../a/table.mp3",
        paras: [
          "<b>SUMMER JOBS – CAREERS ADVICE</b>",
          "<b>Sports coach</b> – Place: a summer [[camp]] · Good for students who want to study [[teaching]] later",
          "<b>Helping elderly people</b> – Useful to have a [[car]] · Contact: the local care [[home]]",
          "<b>Sales assistant (fashion)</b> – Main skill: talking to [[customers]] · Pay: £[[9|nine]] per hour",
          "<b>Lifeguard</b> – Must pass a swimming [[test]] · Training course: [[3|three]] days",
          "<b>Digital design programme</b> – Run by [[IT]] companies · Starts on [[July]] 15th"
        ],
        tts: [
          "bf_emma|Hi Mr Hughes. Have you got a minute? I'd like some advice about summer jobs.",
          "bm_george|Of course, Lily. Sit down. Do you have any ideas yet?",
          "bf_emma|Not really. I don't have much experience, so I think it will be difficult.",
          "bm_george|Actually, employers often like young people because they have lots of energy. Let's look at a few options. First, sports coach. There are jobs at a summer camp just outside the city. It's ideal if you're thinking of studying teaching later, because you work with young children.",
          "bf_emma|I might do teaching, actually. What else?",
          "bm_george|You could help elderly people in your town. You'd take them shopping, so it's useful to have a car, but you can also help them with computers or gardening. If you're interested, contact the local care home.",
          "bf_emma|I can't drive yet, but I like the idea. What about shops?",
          "bm_george|There's a sales assistant job in a fashion store. The main skill is talking to customers, and you work as part of a team. The pay is eight pounds an hour for under-sixteens, but you're seventeen, so you'd get nine pounds.",
          "bf_emma|That's not bad. And the swimming pool?",
          "bm_george|Lifeguard jobs are great for confidence. You must pass a swimming test first, and then do a training course. It used to be five days, but now it's only three.",
          "bf_emma|Three days is fine. Is there anything with computers?",
          "bm_george|Yes. Some IT companies run a digital design programme for teenagers in the summer. It doesn't start on the first of July as it did last year. This year it starts on July the fifteenth.",
          "bf_emma|Great. Thank you so much, Mr Hughes."
        ] },
      { type: "gap", title: "B. The Right Job for Your Personality", inst: "Nghe và điền <b>NO MORE THAN TWO WORDS</b>.", audio: "../a/text1.mp3", voice: "bm_george",
        paras: [
          "Choosing a career is an important life decision, yet many people settle on one based on the opinions of friends and family. It's very difficult to find something you really enjoy doing, but scientists have devised a test to help people come closer to finding their dream job.",
          "One of the most widely used tests is the Holland Code. Psychologist John Holland worked for more than 50 years to [[develop]] his theories about personality and career choice. He created a set of six [[personality types]] to help people understand what careers might be best for them. Dr. Holland believed that people work best in environments that match their personalities, and the key to finding a [[satisfying]] job is to match your fundamental interests with an occupation.",
          "Realistic. Realistic people like to work with things they can see or touch. They are inclined to [[solve problems]] by doing them, rather than thinking or talking about them. They generally like to work outside and are good with tools, machines, plants, and animals.",
          "Investigative. People of this personality type value ideas and are strong at tasks that allow them to investigate facts and [[figure out]] complex problems. They are better at individual work like research and study. Job matches: [[computer programmer]], historian, psychologist, surgeon.",
          "Artistic. Artists are creative people. They don't work well with structure and rules, and thrive instead in environments that allow [[communication]] and a free flow of ideas.",
          "Social. Social personalities love to work with people. They get the most satisfaction out of teaching and helping others, and are driven to serve the community as opposed to [[making money]].",
          "Enterprising. These are persuasive people who are good at [[making decisions]] and leading teams. They tend to value money, power, and status.",
          "Conventional. Conventional people appreciate rules and regulations, and like having a structure to their lives. They are logical thinkers and have a lot of [[self-control|self control]], making them the perfect people to work with data and details."
        ] }
    ]
  },

  doc: {
    sub: "The Right Job for Your Personality · Getting a summer job · TFNG, Matching information, MCQ",
    goal: "Làm True/False/Not Given (phân biệt FALSE và NOT GIVEN), Matching information (nối kiểu tính cách với mô tả bằng từ đồng nghĩa) và trắc nghiệm A/B/C.",
    passages: [
      { title: "Text 1 · The Right Job for Your Personality", paras: [
        "Choosing a career is an important life decision, yet many people settle on one based on the opinions of friends and family. It's very difficult to find something you really enjoy doing, but scientists have devised a test to help people come closer to finding their dream job.",
        "One of the most widely used tests is the Holland Code. Psychologist John Holland worked for more than 50 years to develop his theories about personality and career choice. He created a set of six personality types to help people understand what careers might be best for them. Dr. Holland believed that people work best in environments that match their personalities, and the key to finding a satisfying job is to match your fundamental interests with an occupation.",
        "Take a look at the six personality types below and see which jobs might be right for you. Most people are a combination of two or three types.",
        "<b>Realistic</b> – Realistic people like to work with things they can see or touch. They are inclined to solve problems by doing them, rather than thinking or talking about them. They generally like to work outside and are good with tools, machines, plants, and animals. <i>Job matches: carpenter, chef, nurse, pilot</i>",
        "<b>Investigative</b> – People of this personality type value ideas and are strong at tasks that allow them to investigate facts and figure out complex problems. They are better at individual work like research and study, rather than leading groups of people or working in teams. <i>Job matches: computer programmer, historian, psychologist, surgeon</i>",
        "<b>Artistic</b> – Artists are creative people. They don't work well with structure and rules, and thrive instead in environments that allow communication and a free flow of ideas. They enjoy tasks that allow them to express themselves and mix with people. <i>Job matches: actor, art therapist, graphic designer, writer</i>",
        "<b>Social</b> – Social personalities love to work with people. They get the most satisfaction out of teaching and helping others, and are driven to serve the community as opposed to making money. <i>Job matches: coach, counselor, social worker, teacher</i>",
        "<b>Enterprising</b> – Many great leaders and business people have enterprising personalities. These are persuasive people who are good at making decisions and leading teams. They tend to value money, power, and status and will work toward achieving them. <i>Job matches: business owner, event manager, lawyer, salesperson</i>",
        "<b>Conventional</b> – Conventional people appreciate rules and regulations, and like having a structure to their lives. They are logical thinkers and have a lot of self-control, making them the perfect people to work with data and details. <i>Job matches: accountant, analyst, editor, librarian</i>"] },
      { title: "Text 2 · Getting a summer job", paras: [
        "A summer job will give you the chance to earn money and get some work experience, as well as learn new skills. Many teenagers think that it will be difficult to find a job because they don't have as much experience as an adult. However, that's not the case at all. Many employers like to give jobs to young people because they have lots of energy and enthusiasm. Before you apply for a job, make a list of the skills you have so you can write them on your application form.",
        "<b>1. Be a sports coach at a summer camp</b> – Can you play football, basketball or tennis? Are you good at teaching people new skills? Then this could be the job for you. Working as a sports coach allows you to spend time outside, play the sports you love and get paid for it! It will give you useful experience of working with young people, which is ideal if you are thinking of doing a teaching course in the future.",
        "<b>2. Help elderly people in your town</b> – Working with elderly people is a really good way of helping others while giving something back to the community. You will help elderly people who can't go to the supermarket, so having a car would be very useful. However, if you don't, there are a lot of other things that you can do. You can help them use computers, clean their homes, do the gardening and simply be there to keep them company.",
        "<b>3. Work in fashion</b> – How about working in a designer clothes store during your summer holiday? You can use your fashion knowledge to help people choose the right outfit or use your knowledge of technology to show people how the latest designer smartwatch works. This type of job is often very sociable as sales assistants will need to speak to customers and with other members of staff.",
        "<b>4. Be a lifeguard at your local swimming pool</b> – Being a lifeguard is an excellent choice if you want to become more confident and develop your decision-making skills. To get a job as a lifeguard, you need to take a swimming test and get a certificate. You also need to do a short training course. In the summer months, local swimming pools are often busier and are open for longer, so there will be a lot of lifeguard jobs available, but you might have to work long hours on some days of the week.",
        "<b>5. Learn to be a digital designer</b> – Are you interested in computers and learning how to design computer games? You probably won't be able to find a job in an IT company, but many of them have training programmes for young people during the summer holidays where they can learn a wide range of IT skills. This is a great choice for anyone who is thinking of studying a computer-related course at university."] }
    ],
    sections: [
      { type: "tfng", title: "Text 1 · Questions 1–8", inst: "Do the statements agree with the information in Text 1? Choose <b>TRUE, FALSE</b> or <b>NOT GIVEN</b>.", items: [
        { q: "Dr. John Holland created the Holland Code test more than 50 years ago.", a: "NOT GIVEN", ex: "Bài chỉ nói ông làm việc hơn 50 năm để phát triển lý thuyết (worked for more than 50 years), không nói bài test được tạo ra cách đây hơn 50 năm." },
        { q: "Realistic people prefer theoretical work to practical work.", a: "FALSE", ex: "They are inclined to solve problems by doing them, rather than thinking or talking about them → thích thực hành." },
        { q: "Investigative personalities enjoy working in teams.", a: "FALSE", ex: "They are better at individual work… rather than leading groups of people or working in teams." },
        { q: "Artistic personalities work best in structured environments with strict rules.", a: "FALSE", ex: "They don't work well with structure and rules." },
        { q: "Social personalities are mainly motivated by making money.", a: "FALSE", ex: "…driven to serve the community as opposed to making money." },
        { q: "Enterprising personalities value money, power, and status.", a: "TRUE", ex: "They tend to value money, power, and status." },
        { q: "Conventional people do not like rules.", a: "FALSE", ex: "Conventional people appreciate rules and regulations." },
        { q: "Most people are a combination of two or three personality types.", a: "TRUE", ex: "Most people are a combination of two or three types." }
      ] },
      { type: "select", title: "Text 1 · Questions 9–14: Matching information", inst: "Match each personality type with the correct description (i–vii). There is one extra description.",
        optsBox: "<b>i</b> Prefer creative activities and enjoy interacting with others. · <b>ii</b> Like structure, rules and working with details. · <b>iii</b> Enjoy hands-on activities and working with objects. · <b>iv</b> Prefer individual tasks that involve exploring ideas and solving complex issues. · <b>v</b> Thrive on interacting with people and helping others. · <b>vi</b> Are natural leaders, enjoy persuading others and aim for high achievements. · <b>vii</b> Enjoy taking risks and often change jobs.",
        opts: ["i", "ii", "iii", "iv", "v", "vi", "vii"], items: [
          { q: "9. Realistic", a: "iii" }, { q: "10. Investigative", a: "iv" }, { q: "11. Artistic", a: "i" },
          { q: "12. Social", a: "v" }, { q: "13. Enterprising", a: "vi" }, { q: "14. Conventional", a: "ii" }
        ] },
      { type: "mcq", p: 1, title: "Text 2 · Questions 15–20", inst: "Choose the correct letter, <b>A, B or C</b>.", items: [
        { q: "According to the writer, many employers like to hire teenagers because they…", o: ["have more experience than adults.", "are full of energy and enthusiasm.", "can work long hours."], a: 1 },
        { q: "What should you do before you apply for a job?", o: ["Write a list of your skills.", "Ask an adult for advice.", "Get a certificate."], a: 0 },
        { q: "Being a sports coach is especially useful for people who…", o: ["want to become professional players.", "plan to study teaching.", "do not like working outside."], a: 1 },
        { q: "To help elderly people, you…", o: ["must have a car.", "can do many tasks even without a car.", "need to work in a supermarket."], a: 1 },
        { q: "What is necessary to become a lifeguard?", o: ["Working long hours every day", "Taking a swimming test and a short course", "Being confident already"], a: 1 },
        { q: "What does the writer say about IT companies?", o: ["They offer many summer jobs to teenagers.", "They only accept university students.", "Many run summer training programmes for young people."], a: 2 }
      ] }
    ]
  },

  noi: {
    sub: "Part 1: Study, Teamwork · Part 2: Your plan for the future · Part 3: Jobs",
    goal: "Trả lời Part 1 về việc học và làm việc nhóm; nói Part 2 về kế hoạch tương lai (be going to / plan to) theo template 3 phần; trả lời Part 3 về nghề phổ biến, dùng so sánh hơn/nhất.",
    note: "Bấm 🎙 Ghi âm → nói → ⏹ Dừng → nghe lại.",
    sections: [
      { type: "speak", title: "Part 1 – Study & Teamwork", time: "Trả lời 2–4 câu: ý chính + lý do + ví dụ", items: [
        { q: "Do you work or are you a student?", ideas: ["I'm a student at…", "in grade…", "my favourite subject is…"], model: "I'm a student. I'm in grade ten at a high school in my hometown. I'm studying lots of subjects, but my favourite one is English because I want to study abroad in the future." },
        { q: "What is the most difficult part of your subject?", ideas: ["vocabulary / grammar / speaking", "more difficult than", "practise every day"], model: "For me, the most difficult part of English is speaking. It's much more difficult than reading because I need to think quickly and pronounce words correctly. So I try to practise speaking a little every day." },
        { q: "Do you prefer to study in the morning or in the afternoon?", ideas: ["more focused", "fresh mind", "sleepy after lunch"], model: "I prefer studying in the morning because my mind is fresher and I'm more focused. In the afternoon I usually feel sleepy, especially after lunch, so it's harder to remember new things." },
        { q: "Do you prefer to work alone or in a group?", ideas: ["share ideas", "learn from each other", "work more quickly"], model: "I prefer working in a group, actually. We can share ideas and learn from each other, and we usually finish the work more quickly. But for difficult homework, I sometimes work alone because it's quieter." }
      ] },
      { type: "speak", title: "Part 2 – Cue card", items: [
        { card: { topic: "Describe your plan for the future (related to work or study).", say: ["what you are going to do", "when you are going to do it", "how you feel about it"], end: "and explain why it is important to you." },
          ideas: ["Today, I would like to talk about my plan for the future, which is…", "I am going to… This includes…", "I plan to start this… It will take about…", "I feel super excited/nervous about this because…", "This is important to me because…", "Overall, I believe… is a challenging yet rewarding opportunity"],
          model: "Today, I would like to talk about my plan for the future, which is studying abroad.\nI am going to pursue a degree in graphic design at a university in Australia. This includes improving my English to get an IELTS score of 6.5 and building a portfolio of my drawings. I plan to start the course after I finish high school, which is in three years, and it will take about four years.\nI feel super excited about it because I will learn a new culture, make new friends and develop new skills. However, it is quite challenging for me, because I will have to live far from my family and manage everything on my own.\nThis plan is important to me because it can provide better career opportunities. I'm an artistic person, so I think I will be happier and more successful in a creative job than in a nine-to-five office job.\nOverall, I believe studying abroad will be a challenging yet rewarding experience, and hopefully my plan will become successful." }
      ], phrases: ["I am going to…", "I plan to…", "It will take about…", "I feel super excited about…", "make my dream come true", "career opportunities", "challenging yet rewarding"] },
      { type: "speak", title: "Part 3 – Jobs", items: [
        { q: "What jobs are most popular in your country?", ideas: ["IT / doctors / teachers", "well-paid", "more and more popular"], model: "I think jobs in IT are the most popular nowadays, because they are well-paid and there are a lot of opportunities. Doctors and teachers are also popular because they are respected in society. In big cities, content creators are becoming more and more popular among young people." },
        { q: "What are some important skills that people need for their future job?", ideas: ["problem-solving skills", "communication", "teamwork", "English"], model: "I believe problem-solving and communication skills are the most important. Employers want people who can figure out problems and work well in a team. English is also necessary, because many companies work with foreign partners." },
        { q: "Do you think students should make decisions by themselves?", ideas: ["know themselves better than anyone", "advice from parents", "job satisfaction"], model: "Partly, yes. Students know their own interests better than anyone, so they should choose their career themselves to get job satisfaction later. However, they should still listen to advice from parents and teachers, because adults have more experience." }
      ] }
    ]
  },

  viet: {
    sub: "Writing Task 1 – Line graph (biểu đồ có thời gian): full task",
    goal: "Viết Task 1 hoàn chỉnh cho biểu đồ đường có mốc thời gian: mở bài paraphrase, overview nêu 2 xu hướng chính, 2 đoạn thân bài mô tả và so sánh số liệu bằng từ chỉ xu hướng (rise, fall, overtake…) và so sánh hơn/nhất.",
    sections: [
      { type: "rules", title: "Template: Task 1 – biểu đồ có thời gian", items: [
        { h: "Bố cục 4 đoạn (≥150 từ)", html: "<ul><li><b>Introduction:</b> <i>The line graph illustrates/shows + what + where + when</i> (paraphrase đề, không chép)</li><li><b>Overview:</b> <i>Overall, … increased, while … decreased. … became the most popular … by the end of the period.</i> (không có số liệu)</li><li><b>Body 1:</b> nhóm các đường giảm / điểm đầu: <i>In 2005, … was the most popular, at 25%, compared with…</i></li><li><b>Body 2:</b> nhóm các đường tăng: <i>In contrast, … rose dramatically, overtaking … and reaching… in 2025.</i></li></ul>" },
        { h: "Từ chỉ xu hướng", html: "<ul><li>Tăng: <i>rise, increase, climb, grow</i> · Giảm: <i>fall, decrease, decline, drop</i></li><li>Mức độ: <i>dramatically, sharply, significantly, steadily, gradually, slightly</i></li><li>Khác: <i>overtake, reach a peak of, remain stable at, be equal to, almost four times higher than</i></li></ul>" }
      ] },
      { type: "essay", title: "Bài viết", prompt: "The graph below shows the percentage of university graduates in a European country who chose careers in IT, teaching and healthcare between 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. <br><span class='msg'>Write at least 150 words.</span>" +
          "<svg viewBox='0 0 540 320' style='max-width:540px;width:100%;display:block;margin:12px 0;background:#fff;border:1px solid #ddd;border-radius:8px;font:12px sans-serif'>" +
          "<text x='270' y='18' text-anchor='middle' font-weight='bold'>Graduates choosing each career (%)</text>" +
          "<g stroke='#e5e5e5'><line x1='60' y1='250' x2='500' y2='250'/><line x1='60' y1='195' x2='500' y2='195'/><line x1='60' y1='140' x2='500' y2='140'/><line x1='60' y1='85' x2='500' y2='85'/><line x1='60' y1='30' x2='500' y2='30'/></g>" +
          "<g fill='#555' text-anchor='end'><text x='52' y='254'>0</text><text x='52' y='199'>10</text><text x='52' y='144'>20</text><text x='52' y='89'>30</text><text x='52' y='34'>40</text></g>" +
          "<g fill='#555' text-anchor='middle'><text x='60' y='270'>2005</text><text x='167.5' y='270'>2010</text><text x='275' y='270'>2015</text><text x='382.5' y='270'>2020</text><text x='490' y='270'>2025</text></g>" +
          "<polyline fill='none' stroke='#1565c0' stroke-width='3' points='60,195 167.5,167.5 275,129 382.5,85 490,41'/>" +
          "<polyline fill='none' stroke='#e65100' stroke-width='3' points='60,112.5 167.5,123.5 275,140 382.5,151 490,167.5'/>" +
          "<polyline fill='none' stroke='#2e7d32' stroke-width='3' stroke-dasharray='7 4' points='60,167.5 167.5,156.5 275,140 382.5,118 490,107'/>" +
          "<g font-size='11'><text x='60' y='188' fill='#1565c0'>10</text><text x='478' y='36' fill='#1565c0'>38</text><text x='60' y='106' fill='#e65100'>25</text><text x='478' y='182' fill='#e65100'>15</text><text x='60' y='182' fill='#2e7d32'>15</text><text x='478' y='100' fill='#2e7d32'>26</text><text x='280' y='134' fill='#555'>20</text></g>" +
          "<g><rect x='120' y='290' width='14' height='4' fill='#1565c0'/><text x='140' y='296'>IT</text><rect x='200' y='290' width='14' height='4' fill='#e65100'/><text x='220' y='296'>Teaching</text><rect x='310' y='290' width='14' height='4' fill='#2e7d32'/><text x='330' y='296'>Healthcare</text></g></svg>" +
          "<p class='msg'>Số liệu: IT 10 → 15 → 22 → 30 → 38 · Teaching 25 → 23 → 20 → 18 → 15 · Healthcare 15 → 17 → 20 → 24 → 26 (2005, 2010, 2015, 2020, 2025).</p>",
        outline: ["Intro: The line graph illustrates the proportion of graduates … who chose careers in IT, teaching and healthcare from 2005 to 2025.", "Overview: IT and healthcare ↑, teaching ↓; IT the most popular by the end.", "Body 1: 2005 teaching highest (25%) vs healthcare 15%, IT 10% → teaching fell steadily to 15% in 2025.", "Body 2: IT rose dramatically, overtook teaching shortly after 2010, reached 38% (≈ 4 times). Healthcare rose gradually, equal to teaching (20%) in 2015, 26% in 2025."],
        useful: ["illustrates", "the proportion of", "overall", "increased", "rose", "fell", "steadily", "dramatically", "gradually", "overtook", "reached", "the most popular", "compared with", "in contrast", "higher than"],
        checks: [
          { t: "Viết ít nhất 150 từ", wc: 150 },
          { t: "Dùng ít nhất 7 từ/cụm từ trong khung", use: 7 },
          { t: "Mở bài paraphrase đề (không chép nguyên văn)" },
          { t: "Có đoạn Overview nêu xu hướng chung, không có số liệu" },
          { t: "Số liệu chính xác, có so sánh giữa các đường (so sánh hơn/nhất)" },
          { t: "Đã soát chính tả, thì quá khứ và dấu câu" }
        ],
        model: "The line graph illustrates the proportion of university graduates in a European country who chose careers in IT, teaching and healthcare between 2005 and 2025.\nOverall, the percentages of graduates choosing IT and healthcare increased over the period, while teaching became less popular. By 2025, IT had become the most popular career of the three.\nIn 2005, teaching was the most popular choice, at 25%, compared with 15% for healthcare and only 10% for IT. Over the following twenty years, the figure for teaching fell steadily, dropping to 20% in 2015 and finally to 15% in 2025.\nIn contrast, the proportion of graduates choosing IT rose dramatically. It overtook teaching shortly after 2010 and climbed to 30% in 2020, before reaching 38% at the end of the period, almost four times higher than in 2005. Healthcare also grew in popularity, although more gradually. It was equal to teaching at 20% in 2015 and then continued to rise, reaching 26% in 2025." }
    ]
  }
};
