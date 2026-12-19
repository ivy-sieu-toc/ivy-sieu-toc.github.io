module.exports = {
  n: 11, week: 13, topic: "Food & Drink", title: "A Meal in Three Minutes",
  color: "#e65100", color2: "#2e7d32", soft: "#fff3e0",
  paras: [
    "A| Every year, people around the world eat more than 100 billion servings of instant noodles. They are sold in supermarkets, school canteens and petrol stations, and eaten by students, office workers and even astronauts. Yet this hugely successful product is less than seventy years old.",
    "B| Instant noodles were invented in Japan by a businessman, Momofuku Ando, in 1958. Japan at that time was still recovering from the Second World War, and food was often in short supply. Ando is said to have been moved by the sight of people standing in long queues in the cold to buy bowls of noodle soup from street stalls. He wanted to create a noodle product that was cheap, could be stored at home for a long time, and could be prepared quickly.",
    "C| He worked on the idea for about a year in a small shed behind his house. The breakthrough came, according to the company's story, when he watched his wife cooking tempura, a Japanese dish in which food is fried in hot oil. He realised that frying would remove the water from noodles, leaving tiny holes. When hot water was added later, it would flow into these holes and soften the noodles within minutes. His first product, which had a chicken flavour, went on sale in 1958. At first it was considered expensive, costing more than fresh noodles in a shop, but it soon became popular.",
    "D| The process that Ando developed is still used today. First, wheat flour is mixed with water, salt and other ingredients to form a dough. The dough is rolled into thin sheets, which are cut into long strips. These noodles are then steamed, which cooks them, and shaped into blocks. Next, the blocks are fried in oil for a short time to dry them. Finally, they are cooled and packed together with small bags of flavouring.",
    "E| In 1971, Ando introduced another invention: noodles sold in a cup made of foam, which could act as both the packaging and the bowl. The idea is said to have come from a visit to the United States, where he saw people breaking noodles into cups because they had no bowls. Cup noodles made the product even more convenient and helped it to spread around the world.",
    "F| Today, instant noodles are especially popular in Asia. China is by far the largest market, and Vietnam has one of the highest rates of consumption per person in the world. Manufacturers have adapted the product to local tastes, producing flavours such as spicy beef, shrimp and sour fish soup.",
    "G| However, instant noodles are often criticised by nutritionists. They are usually high in salt and fat, partly because of the frying process, and low in fibre, vitamins and protein. Eating them occasionally is unlikely to cause harm, experts say, but relying on them as a main source of food is not a healthy choice. Some manufacturers have responded by producing noodles that are air-dried rather than fried, or that contain less salt."
  ],
  q: [
    { t: "tfng", items: [
      ["Instant noodles have been eaten in space.", "TRUE", "A: …eaten by students, office workers and even astronauts."],
      ["Ando had worked as a chef before he invented instant noodles.", "NOT GIVEN", "B chỉ nói Ando là 'a businessman', không nói ông từng làm đầu bếp hay không."],
      ["Ando developed his idea in a large factory.", "FALSE", "C: He worked on the idea… in a small shed behind his house."],
      ["The first instant noodles were chicken-flavoured.", "TRUE", "C: His first product, which had a chicken flavour…"],
      ["Vietnam eats more instant noodles in total than any other country.", "FALSE", "F: China is by far the largest market (Việt Nam cao nhất tính theo đầu người, không phải tổng)."]
    ] },
    { t: "gap", kind: "flow", limit: "ONE WORD ONLY", h: "How instant noodles are made", paras: [
      "Flour is mixed with water, salt and other ingredients to make a dough.<br>↓<br>The dough is rolled into thin [[sheets]] and cut into strips.<br>↓<br>The noodles are [[steamed]] to cook them, then shaped into blocks.<br>↓<br>The blocks are [[fried]] in oil to dry them.<br>↓<br>The blocks are cooled and packed with small bags of [[flavouring|flavoring]]."
    ] },
    { t: "info", items: [
      ["an explanation of why frying helps noodles cook quickly", "C", "C: frying would remove the water… leaving tiny holes. When hot water was added later…"],
      ["the reason for the design of a later product", "E", "E: …he saw people breaking noodles into cups because they had no bowls."],
      ["ways in which companies have tried to make the product healthier", "G", "G: …air-dried rather than fried, or that contain less salt."],
      ["the situation in a country that inspired the invention", "B", "B: Japan… still recovering from the Second World War… long queues in the cold."]
    ] }
  ]
};
