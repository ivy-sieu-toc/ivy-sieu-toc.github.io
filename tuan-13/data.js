/* Tuần 13 – Food & Drink. Nguồn: curriculum W13 (texts: School Cooking Competition, I Love Coffee!, Balancing Your Diet), Grammar W13 T1 & T2 (Quantifiers, too/enough), Nghe-đục lỗ W13 Text 1 & 2, Reading W13 T1 & T2 (Matching information), Food Speaking Part 2 (favourite food), Writing Task 1 Fast food (line graph – số liệu tự thiết kế). Phần nghe "Cookery classes" viết mới theo dạng form completion. */
window.LT_WEEK = {
  n: 13, topic: "Food & Drink", grammarTitle: "Quantifiers · too / enough",
  color: "#e65100", color2: "#2e7d32", soft: "#fff3e0",

  vocab: {
    sub: "Food, drinks, healthy diet & cooking · 30 từ",
    goal: "Nhớ nghĩa, phát âm và dùng đúng 30 từ/cụm từ về đồ ăn, đồ uống, chế độ ăn cân bằng và nấu ăn để nói về món ăn yêu thích và mô tả biểu đồ về thức ăn nhanh.",
    words: [
      { w: "aroma", p: "n", m: "mùi thơm", ex: "The aroma of fresh coffee is so inviting." },
      { w: "bitter", p: "adj", m: "đắng", ex: "I add milk so my coffee doesn't taste too bitter." },
      { w: "flavour", p: "n", m: "hương vị", ex: "This soup has a rich flavour." },
      { w: "caffeine", p: "n", m: "chất caffeine", ex: "There is caffeine in coffee and tea." },
      { w: "restless", p: "adj", m: "bồn chồn, không yên", ex: "Caffeine keeps me awake and restless." },
      { w: "soothing", p: "adj", m: "dịu nhẹ, làm dễ chịu", ex: "A warm glass of milk is soothing before bed." },
      { w: "smoothie", p: "n", m: "sinh tố", ex: "I love mango smoothies in summer." },
      { w: "energy balance", p: "n", m: "cân bằng năng lượng", ex: "Eating the right amount of food keeps your energy balance." },
      { w: "calorie", p: "n", m: "calo", ex: "Fat is very high in calories." },
      { w: "put on weight", p: "v", m: "tăng cân", ex: "If you eat too much, you will put on weight." },
      { w: "fibre", p: "n", m: "chất xơ", ex: "Wholemeal bread is a good source of fibre." },
      { w: "nutrient", p: "n", m: "chất dinh dưỡng", ex: "Vegetables are full of nutrients." },
      { w: "wholemeal bread", p: "n", m: "bánh mì nguyên cám", ex: "Wholemeal bread is healthier than white bread." },
      { w: "underrated", p: "adj", m: "bị đánh giá thấp", ex: "Potatoes are an underrated healthy food." },
      { w: "fatty food", p: "n", m: "đồ ăn nhiều chất béo", ex: "Eat fewer fatty foods like cakes and chocolate." },
      { w: "fast food", p: "n", m: "đồ ăn nhanh", ex: "Teenagers eat a lot of fast food." },
      { w: "ingredient", p: "n", m: "nguyên liệu", ex: "Banh chung's main ingredients are sticky rice, pork and beans." },
      { w: "recipe", p: "n", m: "công thức nấu ăn", ex: "My grandma's recipe for spring rolls is a family secret." },
      { w: "main course", p: "n", m: "món chính", ex: "We had grilled fish as the main course." },
      { w: "dessert", p: "n", m: "món tráng miệng", ex: "We made several desserts for the children." },
      { w: "bake", p: "v", m: "nướng (bánh)", ex: "We're planning to bake a lot of cakes tomorrow." },
      { w: "fry", p: "v", m: "chiên, rán", ex: "Don't fry potatoes in too much oil." },
      { w: "grill", p: "v", m: "nướng (vỉ)", ex: "Grilled pork is delicious with rice noodles." },
      { w: "vegetarian", p: "adj/n", m: "ăn chay / người ăn chay", ex: "The restaurant has many vegetarian dishes." },
      { w: "street food", p: "n", m: "đồ ăn đường phố", ex: "Hanoi is famous for its street food." },
      { w: "home-cooked meal", p: "n", m: "bữa ăn nấu tại nhà", ex: "Home-cooked meals are healthier than takeaways." },
      { w: "mouth-watering", p: "adj", m: "ngon đến chảy nước miếng", ex: "The smell of pho is mouth-watering." },
      { w: "consumption", p: "n", m: "sự tiêu thụ", ex: "Fast food consumption rose sharply." },
      { w: "raise money", p: "v", m: "gây quỹ", ex: "We sold cakes to raise money for a school trip." },
      { w: "judge", p: "n", m: "giám khảo", ex: "The judges liked our pizzas." }
    ],
    sections: [
      { type: "flash", title: "A. Flashcards – học từ", inst: "Đọc to, bấm 🔊 để nghe, bấm thẻ để xem nghĩa." },
      { type: "select", title: "B. Nối nghĩa", inst: "Chọn từ tiếng Anh đúng với nghĩa tiếng Việt.",
        opts: ["aroma", "bitter", "restless", "fibre", "nutrient", "underrated", "recipe", "dessert", "consumption", "mouth-watering"],
        items: [
          { q: "mùi thơm", a: "aroma" }, { q: "đắng", a: "bitter" }, { q: "bồn chồn, không yên", a: "restless" },
          { q: "chất xơ", a: "fibre" }, { q: "chất dinh dưỡng", a: "nutrient" }, { q: "bị đánh giá thấp", a: "underrated" },
          { q: "công thức nấu ăn", a: "recipe" }, { q: "món tráng miệng", a: "dessert" }, { q: "sự tiêu thụ", a: "consumption" }, { q: "ngon chảy nước miếng", a: "mouth-watering" }
        ] },
      { type: "mcq", title: "C. Chọn đáp án đúng", items: [
        { q: "If you eat too much and don't exercise, you will ___ on weight.", o: ["put", "take", "get"], a: 0 },
        { q: "Fat is very high in ___.", o: ["calories", "fibre", "flavour"], a: 0 },
        { q: "Wholemeal bread is a cheap ___ of fibre.", o: ["source", "recipe", "judge"], a: 0 },
        { q: "My sister doesn't eat meat. She's a ___.", o: ["vegetarian", "vegetable", "chef"], a: 0 },
        { q: "We sold cakes to ___ money for charity.", o: ["raise", "rise", "make up"], a: 0 },
        { q: "A warm glass of milk is ___ and helps me fall asleep.", o: ["soothing", "restless", "bitter"], a: 0 }
      ] },
      { type: "gap", title: "D. Điền từ vào chỗ trống", inst: "Dùng từ trong khung.",
        bank: ["caffeine", "smoothie", "energy balance", "fatty food", "fast food", "ingredients", "main course", "bake", "street food", "home-cooked meal"],
        paras: [
          "1. I can't sleep if I drink coffee late because of the [[caffeine]].",
          "2. For breakfast, I often have a banana [[smoothie]].",
          "3. Eating the right amount of food for the exercise you do is called the [[energy balance]].",
          "4. Cakes, chips and chocolate are examples of [[fatty food]].",
          "5. Burgers and fried chicken are popular [[fast food]] dishes.",
          "6. Rice, eggs and spring onions are the only [[ingredients]] you need for fried rice.",
          "7. After the soup, the waiter brought the [[main course]]: grilled salmon.",
          "8. My mum likes to [[bake]] bread at the weekend.",
          "9. Banh mi is a famous Vietnamese [[street food]].",
          "10. Nothing is better than a [[home-cooked meal]] with my family."
        ] }
    ]
  },

  grammar: {
    sub: "Quantifiers (some, any, many, much, a few, a little, a lot of, few, little, fewer, less) · too / enough",
    goal: "Phân biệt danh từ đếm được và không đếm được để dùng đúng lượng từ; dùng too + adj, too much/many + N, (not) adj + enough, enough + N để nói về chế độ ăn.",
    sections: [
      { type: "rules", title: "Ghi nhớ nhanh", items: [
        { h: "Lượng từ", html: "<table class='mini'><tr><th></th><th>Đếm được (số nhiều)</th><th>Không đếm được</th></tr><tr><td>nhiều</td><td>many, a lot of</td><td>much, a lot of</td></tr><tr><td>một ít (đủ dùng)</td><td>a few</td><td>a little</td></tr><tr><td>rất ít (gần như không)</td><td>few</td><td>little</td></tr><tr><td>ít hơn</td><td>fewer</td><td>less</td></tr></table><ul><li><b>some</b>: câu khẳng định, lời mời · <b>any</b>: câu phủ định, câu hỏi</li></ul><p class='ex'>They have <b>many</b> fresh fruits. · I add <b>a little</b> sugar and <b>some</b> milk.</p>" },
        { h: "too / enough", html: "<ul><li><b>too + adj</b>: quá… – <i>too bitter</i> · <b>too much + N không đếm được</b> / <b>too many + N đếm được</b></li><li><b>too little / too few</b>: quá ít – <i>We eat too little fibre.</i></li><li><b>adj + enough</b>: <i>not big enough</i> · <b>enough + N</b>: <i>enough energy</i></li></ul>" }
      ] },
      { type: "mcq", title: "A. Chọn lượng từ đúng (Text 1: I Love Coffee!)", items: [
        { q: "They have ___ fresh fruits and vegetables.", o: ["any", "a little", "many", "much"], a: 2 },
        { q: "I like to add ___ sugar to my coffee.", o: ["any", "a little", "many", "a few"], a: 1 },
        { q: "…and ___ milk so it doesn't taste too bitter.", o: ["any", "little", "many", "some"], a: 3 },
        { q: "I try not to drink ___ coffee.", o: ["enough", "a few", "too many", "too much"], a: 3 },
        { q: "One of my friends drinks three or four ___ of coffee every day.", o: ["cup", "cups", "much"], a: 1 },
        { q: "Do you have ___ tea? – Sorry, we don't have any.", o: ["some", "any", "many"], a: 1 }
      ] },
      { type: "mcq", title: "B. Chọn đáp án đúng (Text 2: Balancing Your Diet)", items: [
        { q: "It's important for people to eat the right amount of food to give them ___ energy.", o: ["few", "any", "enough", "many"], a: 2 },
        { q: "If they eat ___ food or the wrong types of food, they won't have enough energy.", o: ["too much", "too little", "many", "enough"], a: 1 },
        { q: "Eating ___ fat doesn't help in maintaining energy balance.", o: ["too much", "many", "a few", "fewer"], a: 0 },
        { q: "Many experts believe that eating ___ fat would help to reduce the risk of heart disease.", o: ["more", "a few", "much less", "many"], a: 2 },
        { q: "There's no doubt that ___ sugar makes you fat.", o: ["any", "a few", "too much", "enough"], a: 2 },
        { q: "Fibre is something that we eat ___ of.", o: ["too little", "too many", "many", "a few"], a: 0 },
        { q: "One of the simplest ways to eat ___ fibre is to consume more bread.", o: ["few", "more", "many", "too many"], a: 1 },
        { q: "So, eat ___ fatty foods and eat more fibre-rich foods.", o: ["some", "much", "fewer", "less"], a: 2 }
      ] },
      { type: "gap", title: "C. too / enough", inst: "Điền <b>too, too much, too many</b> hoặc <b>enough</b>.", paras: [
        "1. This coffee is [[too]] bitter. Can I have some sugar?",
        "2. I can't eat this pizza – there's [[too much]] cheese on it.",
        "3. There are [[too many]] people in this restaurant. Let's go somewhere else.",
        "4. You aren't eating [[enough]] vegetables. Have some more salad.",
        "5. The soup isn't hot [[enough]]. Could you heat it up?",
        "6. Children who eat [[too many]] sweets often have problems with their teeth."
      ] },
      { type: "write", title: "D. Sắp xếp thành câu hoàn chỉnh", inst: "Đối chiếu với câu mẫu sau khi nộp.", items: [
        { cue: "energy / to / food / It's / right / of / enough / amount / important / the / them / give / people / to / for / eat", a: ["It's important for people to eat the right amount of food to give them enough energy.", "It is important for people to eat the right amount of food to give them enough energy."] },
        { cue: "eat / too / that / we / Fibre / is / little / something / of", a: ["Fibre is something that we eat too little of."] },
        { cue: "nutrients / calories / too / source / good / is / fibre / many / of / cheap / and / a / Bread / without", a: ["Bread is a good, cheap source of fibre and nutrients without too many calories.", "Bread is a good cheap source of fibre and nutrients without too many calories."] },
        { cue: "eat / eat / and / fewer / more / So / foods / fibre-rich / foods / fatty", a: ["So, eat fewer fatty foods and eat more fibre-rich foods.", "So eat fewer fatty foods and eat more fibre-rich foods."] },
        { cue: "(dịch) Tôi thích thêm một chút đường và một ít sữa vào cà phê để nó không quá đắng.", a: ["I like to add a little sugar and some milk to my coffee so it doesn't taste too bitter.", "I like to add a little sugar and some milk to my coffee so that it doesn't taste too bitter.", "I like adding a little sugar and some milk to my coffee so it isn't too bitter.", "I like to add a little sugar and some milk to my coffee so it isn't too bitter."] }
      ] }
    ]
  },

  nghe: {
    sub: "Form completion: Cookery classes · Gap-filling: I Love Coffee! · Balancing Your Diet",
    goal: "Nghe hội thoại hỏi thông tin (form/notes completion): bắt số, giá, ngày, tên riêng đánh vần; nghe bài nói về đồ uống và chế độ ăn, điền đúng từ (ONE WORD).",
    note: "Nghe tối đa 2 lần trước khi nộp.",
    sections: [
      { type: "gap", title: "A. Cookery classes – Notes completion", inst: "Complete the notes. Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.", audio: "../a/cookery.mp3",
        paras: [
          "<b>COOKERY CLASSES FOR VISITORS</b>",
          "<b>Green Kitchen</b> – teaches Vietnamese [[street]] food · Maximum class size: [[8|eight]] people · Price: £[[35|thirty-five]] · Students should bring an [[apron]]",
          "<b>Spice House</b> – specialises in [[Indian]] dishes · Classes every [[Tuesday]] evening · 10% discount for [[students]]",
          "<b>The Kerridge Bakery</b> – spelled K-E-R-R-I-D-G-E · Learn to make bread and [[cakes]] · Location: opposite the [[station]]"
        ],
        tts: [
          "bm_george|Good morning, City Tourist Office. How can I help?",
          "bf_emma|Hi. I'm visiting for a week and I'd like to take a cookery class. Can you recommend any?",
          "bm_george|Certainly. The most popular one is Green Kitchen. They teach Vietnamese street food, like spring rolls and banh mi.",
          "bf_emma|That sounds fun. Are the classes big?",
          "bm_george|No, they're very small. They used to take twelve people, but now the maximum is eight, so everyone gets help from the chef.",
          "bf_emma|And how much does it cost?",
          "bm_george|It's thirty-five pounds for a three-hour class, and that includes all the ingredients. They don't provide aprons, though, so you should bring your own apron.",
          "bf_emma|OK. What else is there?",
          "bm_george|There's Spice House, which specialises in Indian dishes, especially curries. Their classes are every Tuesday evening. Thursday classes have stopped, I'm afraid.",
          "bf_emma|I'm a student. Do they have any discounts?",
          "bm_george|Yes, students get ten percent off if they show their student card.",
          "bf_emma|Great. And is there anything for baking?",
          "bm_george|Yes, the Kerridge Bakery. That's K, E, double R, I, D, G, E. You can learn to make bread and cakes there. It's not by the market, as some people think. It's opposite the station.",
          "bf_emma|Perfect. Thank you very much!"
        ] },
      { type: "gap", title: "B. I Love Coffee!", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text1.mp3", voice: "bf_emma",
        paras: [
          "There's a supermarket in my neighborhood called Tom's Supermarket, and I go [[shopping]] there every week. They have many fresh fruits and vegetables, and I love the coffee they sell. The aroma is so rich and inviting that I look forward to my morning [[cup]] every day.",
          "I always get up early, so I always have a cup of coffee before I go to work. I like to add a little sugar and some [[milk]] to my coffee so it doesn't taste too bitter. Sometimes, if I have a busy day ahead, I might have a second cup at [[work]]. However, I try not to drink too much coffee.",
          "One of my friends likes to drink three or four cups of coffee every day, but not me! I never have more than [[two|2]] cups. If I drink more than two cups of coffee in one day, I can't get to [[sleep]] at night because there is caffeine in drinks like coffee and tea. The caffeine keeps me awake and [[restless]].",
          "Interestingly, even though I love coffee, it's not my favorite [[drink]]. Every night, just before I go to bed, I always have a nice, warm glass of milk. The warmth of the milk is soothing and calming, making it the perfect [[bedtime]] drink.",
          "How about you? Do you enjoy drinking milk, or do you [[dislike]] it? I have friends who prefer tea over coffee, and some who enjoy [[smoothies]]. It's fascinating to hear about different [[preferences]]."
        ] },
      { type: "gap", title: "C. Balancing Your Diet", inst: "Nghe và điền <b>ONE WORD</b> vào mỗi chỗ trống.", audio: "../a/text2.mp3", voice: "bm_george",
        paras: [
          "It's important for people to eat the right amount of food to give them enough [[energy]]. If they eat too much, they will need to do a lot of [[exercise]]; otherwise, they will put on weight. When we eat the correct quantity of food for the exercise we do, we call this the energy [[balance]].",
          "Fat is very high in [[calories]], and eating too much fat doesn't help in maintaining energy balance. Fat has also been linked with heart [[disease]], and many experts believe that eating much less fat would help to reduce the [[risk]].",
          "There's no doubt that too much sugar makes you fat, and it doesn't do your [[teeth]] much good either.",
          "One of the simplest ways to eat more fibre is to consume more [[bread]], particularly wholemeal or high-fibre bread. Potatoes are good too. Like bread, they are [[underrated]], but they are excellent for filling you up without making you fat, especially if you don't cover them with [[butter]] or fry them in fat."
        ] }
    ]
  },

  doc: {
    sub: "I Love Coffee! · Balancing Your Diet · School Cooking Competition · Matching information, Matching names",
    goal: "Làm Matching information (đoạn nào chứa thông tin – đọc tìm ý được diễn đạt lại, một đoạn có thể dùng nhiều lần) và Matching names (so sánh thông tin của 3 người).",
    passages: [
      { title: "Text 1 · I Love Coffee!", paras: [
        "<span class='pl'>A</span> There's a supermarket in my neighborhood called Tom's Supermarket, and I go shopping there every week. They have many fresh fruits and vegetables, and I love the coffee they sell. It's called 'Tom's Brazilian Coffee,' and it tastes amazing! The aroma is so rich and inviting that I look forward to my morning cup every day.",
        "<span class='pl'>B</span> I always get up early, so I always have a cup of coffee before I go to work. It helps me wake up and start my day with energy. I like to add a little sugar and some milk to my coffee so it doesn't taste too bitter. The combination of the smooth milk and the sweet sugar with the robust coffee flavor is perfect. Sometimes, if I have a busy day ahead, I might have a second cup at work. However, I try not to drink too much coffee.",
        "<span class='pl'>C</span> One of my friends likes to drink three or four cups of coffee every day, but not me! I never have more than two cups. If I drink more than two cups of coffee in one day, I can't get to sleep at night because there is caffeine in drinks like coffee and tea. The caffeine keeps me awake and restless. So, I have learned to limit my coffee intake to ensure I get a good night's sleep.",
        "<span class='pl'>D</span> Interestingly, even though I love coffee, it's not my favorite drink. You might think that coffee is my number one choice, but you're wrong! Every night, just before I go to bed, I always have a nice, warm glass of milk. It's very healthy, and it helps me fall asleep. The warmth of the milk is soothing and calming, making it the perfect bedtime drink.",
        "<span class='pl'>E</span> How about you? Do you enjoy drinking milk, or do you dislike it? What's your favorite drink? I have friends who prefer tea over coffee, and some who enjoy smoothies. It's fascinating to hear about different preferences."] },
      { title: "Text 2 · Balancing Your Diet", paras: [
        "<span class='pl'>A</span> It's important for people to eat the right amount of food to give them enough energy. If they eat too little food or the wrong types of food, they won't have enough energy. If they eat too much, they will need to do a lot of exercise; otherwise, they will put on weight. When we eat the correct quantity of food for the exercise we do, we call this the energy balance.",
        "<span class='pl'>B</span> Fat is very high in calories, and eating too much fat doesn't help in maintaining energy balance. Fat has also been linked with heart disease, and many experts believe that eating much less fat would help to reduce the risk.",
        "<span class='pl'>C</span> Sugar isn't good for the energy balance either. The only value of sugar in the diet is to provide energy, and you can get that from other foods. There's no doubt that too much sugar makes you fat, and it doesn't do your teeth much good either.",
        "<span class='pl'>D</span> Fibre, on the other hand, is something that we eat too little of. One of the simplest ways to eat more fibre is to consume more bread, particularly wholemeal, granary, or high-fibre bread. It's a good, cheap source of fibre and nutrients without too many calories. Potatoes are good too. Like bread, they are underrated, but they are excellent for filling you up without making you fat, especially if you don't cover them with butter or fry them in fat.",
        "<span class='pl'>E</span> So, eat fewer fatty foods (sweets, chocolate, cakes, puddings, jam) and eat more fibre-rich foods (bread, potatoes, pasta, fresh fruit, and vegetables)."] },
      { title: "Text 3 · School Cooking Competition", paras: [
        "<b>Alice</b> – Our class has just won a prize in a cooking competition, and we're going to be on the local TV news tonight. The judges liked our pizzas because they were delicious. We also made pasta with sauce and several desserts for some of the children in our school for lunch yesterday. Our teacher is married to a chef who helped us with our main course. We're planning to bake a lot of cakes tomorrow and sell them. We want to raise enough money to pay for a school trip.",
        "<b>Eva</b> – Our class teacher heard about the cooking competition on the local TV news and told us about it. We decided to enter and won second prize! We made rice and vegetables, lemonade, and a few desserts for our parents. We turned the school hall into a restaurant for one evening. Our prize is a visit to the kitchens of a famous restaurant in our city – Gigi's. My cousin works there and she says the food is amazing.",
        "<b>Jenny</b> – The food our class made for the cooking competition was amazing. We baked many cakes – chocolate, orange, lemon, and honey. We also used vegetables from the school garden to make steak with a little vegetable salad for the class below us, and everyone said it was fantastic. It was an interesting project and we learned a lot about food. We won third prize for our cakes and took some of them to a home for elderly people near our school."] }
    ],
    sections: [
      { type: "select", title: "Text 1 · Questions 1–7: Matching information", inst: "Which paragraph, <b>A–E</b>, contains the following information? You may use any letter more than once.",
        opts: ["A", "B", "C", "D", "E"], items: [
          { q: "1. the reason why the writer adds sugar and milk to coffee", a: "B" },
          { q: "2. the name of a shop", a: "A" },
          { q: "3. drinks that other people prefer", a: "E" },
          { q: "4. a drink that helps the writer sleep well", a: "D" },
          { q: "5. when the writer might drink more than one cup of coffee", a: "B" },
          { q: "6. the name of a coffee the writer enjoys", a: "A" },
          { q: "7. why too much coffee stops the writer from sleeping", a: "C" }
        ] },
      { type: "select", p: 1, title: "Text 2 · Questions 8–14: Matching information", inst: "Which paragraph, <b>A–E</b>, contains the following information? You may use any letter more than once.",
        opts: ["A", "B", "C", "D", "E"], items: [
          { q: "8. a health problem connected with eating too much fat", a: "B" },
          { q: "9. a food whose only value is to give energy", a: "C" },
          { q: "10. a definition of energy balance", a: "A" },
          { q: "11. what happens if people eat too much and do not exercise", a: "A" },
          { q: "12. a summary of which foods to eat less and more of", a: "E" },
          { q: "13. two cheap foods that people do not value enough", a: "D" },
          { q: "14. a food that can damage your teeth", a: "C" }
        ] },
      { type: "select", p: 2, title: "Text 3 · Questions 15–22: Matching names", inst: "Which student's class (<b>A</b> Alice, <b>B</b> Eva, <b>C</b> Jenny)… You may use any letter more than once.",
        optsBox: "<b>A</b> Alice · <b>B</b> Eva · <b>C</b> Jenny",
        opts: ["A", "B", "C"], items: [
          { q: "15. won first prize?", a: "A" },
          { q: "16. will appear on TV?", a: "A" },
          { q: "17. cooked for their parents?", a: "B" },
          { q: "18. won a trip to a restaurant kitchen?", a: "B" },
          { q: "19. used vegetables grown at school?", a: "C" },
          { q: "20. gave some food to old people?", a: "C" },
          { q: "21. got help from a professional cook?", a: "A" },
          { q: "22. is going to sell food to pay for a trip?", a: "A" }
        ] }
    ]
  },

  noi: {
    sub: "Part 1: Food & drink · Part 2: Your favourite food",
    goal: "Trả lời Part 1 về thói quen ăn uống, dùng lượng từ và too/enough chính xác; nói Part 2 về món ăn yêu thích: lần đầu ăn, nguyên liệu, cách làm, cảm nhận và mong muốn trong tương lai.",
    note: "Bấm 🎙 Ghi âm → nói → ⏹ Dừng → nghe lại.",
    sections: [
      { type: "speak", title: "Part 1 – Food & drink", time: "Answer → Explain → Example (2–4 câu)", items: [
        { q: "What's your favourite drink?", ideas: ["milk tea / smoothies / coffee", "a little sugar", "too much caffeine"], model: "My favourite drink is mango smoothie. It's fresh and sweet, and it's healthier than milk tea because it doesn't have too much sugar. I usually have one after school on hot days." },
        { q: "Do you prefer eating at home or eating out?", ideas: ["home-cooked meals", "healthier", "eat out at weekends"], model: "I prefer eating at home because home-cooked meals are healthier and cheaper. My mum is a great cook. But at weekends, my family sometimes eats out at a street food stall or a restaurant." },
        { q: "Do you think you have a healthy diet?", ideas: ["fairly healthy", "plenty of vegetables", "too many snacks"], model: "Fairly healthy, I think. I eat plenty of rice, vegetables and fish. However, I sometimes eat too many snacks when I study late at night, so I should cut down on them." },
        { q: "Can you cook?", ideas: ["a few simple dishes", "fried rice", "not very well"], model: "Yes, but only a few simple dishes, like fried rice and omelettes. I'd like to learn how to cook more traditional Vietnamese dishes, such as spring rolls." }
      ] },
      { type: "speak", title: "Part 2 – Cue card", items: [
        { card: { topic: "Talk about your favourite food.", say: ["what the food is", "what it is made of", "when you first tried it"], end: "and explain why it is your favourite food." },
          ideas: ["When it comes to this topic, the first thing on my mind is…", "I first tried it when… at…", "It is made from…", "To cook it, you…", "What I like the most is…", "I hope that one day I will…"],
          model: "Well, when it comes to this topic, the first thing on my mind is bun cha, a famous dish from Hanoi.\nI first tried it when I was about seven, at a small street food stall near my grandparents' house. I still remember the mouth-watering smell of the grilled pork as we walked past.\nBun cha is made of three main parts: grilled pork, rice noodles and a bowl of dipping sauce. The pork is marinated with fish sauce, sugar, garlic and a little pepper, then grilled over charcoal. The sauce is a mix of fish sauce, vinegar, sugar and water, with some slices of green papaya and carrot. It's served with plenty of fresh herbs and lettuce. I've cooked it once with my mum, and it was harder than I expected, because it's not easy to grill the meat without burning it.\nWhat I like the most about bun cha is the balance of flavours: the smoky meat, the sweet and sour sauce and the fresh herbs. It's also not too heavy, so it's perfect for lunch.\nI hope that one day in the near future, I will have the chance to take my foreign friends to Hanoi to try it. Thanks for listening!" }
      ], phrases: ["When it comes to this topic…", "It is made of…", "is marinated with…", "served with plenty of…", "the balance of flavours", "mouth-watering"] }
    ]
  },

  viet: {
    sub: "Writing Task 1 – Line graph: Fast food consumption",
    goal: "Viết Task 1 cho biểu đồ đường: overview nêu xu hướng chính (tăng/giảm, món nào phổ biến nhất), body mô tả điểm đầu – điểm cuối – điểm giao nhau, so sánh số liệu chính xác với đơn vị (grams).",
    sections: [
      { type: "rules", title: "Gợi ý cho biểu đồ đường có nhiều đường", items: [
        { h: "Bố cục", html: "<ul><li><b>Introduction:</b> <i>The line graph illustrates the amount of… (in grams per person per week) in… between… and…</i></li><li><b>Overview:</b> <i>Overall, the consumption of… and… increased, while… declined. By the end of the period, … had become the most popular.</i></li><li><b>Body 1:</b> đường giảm (fried chicken) – điểm đầu cao nhất, giảm đều.</li><li><b>Body 2:</b> đường tăng (pizza, burgers) – tăng mạnh, vượt (overtake) fried chicken, so sánh năm cuối.</li></ul>" },
        { h: "Ngôn ngữ", html: "<ul><li><i>the amount of + N không đếm được (fast food, pizza)</i> · <i>the number of + N đếm được</i></li><li><i>rose from 20 to 270 grams · fell by half · overtook · was the same as · peaked at</i></li></ul>" }
      ] },
      { type: "essay", title: "Bài viết", prompt: "The graph below shows the amount of three kinds of fast food eaten per person per week in a European country between 1980 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. <br><span class='msg'>Write at least 150 words.</span>" +
          "<svg viewBox='0 0 540 320' style='max-width:540px;width:100%;display:block;margin:12px 0;background:#fff;border:1px solid #ddd;border-radius:8px;font:12px sans-serif'>" +
          "<text x='270' y='18' text-anchor='middle' font-weight='bold'>Fast food eaten per person per week (grams)</text>" +
          "<g stroke='#e5e5e5'><line x1='60' y1='250' x2='500' y2='250'/><line x1='60' y1='176.7' x2='500' y2='176.7'/><line x1='60' y1='103.3' x2='500' y2='103.3'/><line x1='60' y1='30' x2='500' y2='30'/></g>" +
          "<g fill='#555' text-anchor='end'><text x='52' y='254'>0</text><text x='52' y='180.7'>100</text><text x='52' y='107.3'>200</text><text x='52' y='34'>300</text></g>" +
          "<g fill='#555' text-anchor='middle'><text x='60' y='270'>1980</text><text x='167.5' y='270'>1990</text><text x='275' y='270'>2000</text><text x='382.5' y='270'>2010</text><text x='490' y='270'>2020</text></g>" +
          "<polyline fill='none' stroke='#6d4c41' stroke-width='3' points='60,30 167.5,59.3 275,88.7 382.5,118 490,140'/>" +
          "<polyline fill='none' stroke='#e65100' stroke-width='3' points='60,191.3 167.5,169.3 275,132.7 382.5,96 490,81.3'/>" +
          "<polyline fill='none' stroke='#2e7d32' stroke-width='3' stroke-dasharray='7 4' points='60,235.3 167.5,206 275,162 382.5,81.3 490,52'/>" +
          "<g font-size='11'><text x='66' y='26' fill='#6d4c41'>300</text><text x='470' y='156' fill='#6d4c41'>150</text><text x='66' y='186' fill='#e65100'>80</text><text x='470' y='97' fill='#e65100'>230</text><text x='66' y='230' fill='#2e7d32'>20</text><text x='470' y='46' fill='#2e7d32'>270</text></g>" +
          "<g><rect x='100' y='290' width='14' height='4' fill='#6d4c41'/><text x='120' y='296'>Fried chicken</text><rect x='230' y='290' width='14' height='4' fill='#e65100'/><text x='250' y='296'>Burgers</text><rect x='330' y='290' width='14' height='4' fill='#2e7d32'/><text x='350' y='296'>Pizza</text></g></svg>" +
          "<p class='msg'>Số liệu (gram/người/tuần) – 1980, 1990, 2000, 2010, 2020: Fried chicken 300, 260, 220, 180, 150 · Burgers 80, 110, 160, 210, 230 · Pizza 20, 60, 120, 230, 270.</p>",
        outline: ["Intro: The line graph illustrates how much fried chicken, burgers and pizza a person ate per week in a European country from 1980 to 2020.", "Overview: burgers & pizza ↑ significantly, fried chicken ↓; fried chicken most popular at first, pizza at the end.", "Body 1: Fried chicken 300 g in 1980 (highest) → fell steadily → 150 g in 2020 (halved).", "Body 2: Burgers 80 → 230 g; overtook chicken between 2000 and 2010. Pizza lowest at 20 g → rose dramatically, overtook chicken and burgers (230 g in 2010, same as burgers in 2020) → 270 g in 2020, highest."],
        useful: ["the line graph illustrates", "the amount of", "overall", "rose", "increased", "fell", "steadily", "dramatically", "overtook", "the most popular", "by contrast", "grams", "per week", "halved"],
        checks: [
          { t: "Viết ít nhất 150 từ", wc: 150 },
          { t: "Dùng ít nhất 7 từ/cụm từ trong khung", use: 7 },
          { t: "Có Overview nêu 2 xu hướng chính, không có số liệu" },
          { t: "Số liệu chính xác, có đơn vị (grams)" },
          { t: "Có so sánh giữa các đường (overtook, higher than, the same as…)" },
          { t: "Dùng đúng thì quá khứ và the amount of" }
        ],
        model: "The line graph illustrates the amount of fried chicken, burgers and pizza eaten per person per week in a European country between 1980 and 2020.\nOverall, the consumption of burgers and pizza increased significantly over the period, while fried chicken became less popular. Fried chicken was the most popular fast food at the beginning, but pizza had taken its place by the end.\nIn 1980, people ate 300 grams of fried chicken a week, far more than the other two foods. However, this figure fell steadily over the next forty years and had halved to 150 grams by 2020.\nBy contrast, burger consumption rose from 80 grams in 1980 to 160 grams in 2000, and it overtook fried chicken between 2000 and 2010, reaching 230 grams in 2020. The most dramatic change was in pizza consumption. In 1980, people ate only 20 grams of pizza a week, but this amount grew rapidly, reaching 230 grams in 2010. By 2020, it had risen to 270 grams, making pizza the most popular of the three fast foods." }
    ]
  }
};
