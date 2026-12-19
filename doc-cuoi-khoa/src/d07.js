module.exports = {
  n: 7, week: 9, topic: "Travel & Transport", title: "The Comeback of the Sleeper Train",
  color: "#283593", color2: "#ffab40", soft: "#e8eaf6",
  paras: [
    "For much of the twentieth century, overnight trains were a normal way to travel long distances in Europe. Passengers boarded in the evening, slept in small cabins with fold-down beds, and woke up in another country. But from the 1990s onwards, many routes were cancelled. Low-cost airlines were offering flights for less than the price of a train ticket, and new high-speed railways meant that some journeys could be made in a few hours during the day. Night trains began to seem old-fashioned, slow and expensive to run.",
    "In the last decade, however, sleeper trains have started to return. Several national railway companies and a number of small private operators have launched new overnight routes, linking cities such as Vienna, Paris, Berlin and Amsterdam. Many of these trains are sold out weeks in advance, particularly during the summer holidays.",
    "The main reason for this revival is concern about climate change. A passenger travelling by train produces far less carbon dioxide than one making the same journey by plane – according to some estimates, up to ninety per cent less on certain routes. Some travellers, especially younger ones, have decided to avoid flying whenever they can, and a few governments have encouraged the change. One country has even banned some short domestic flights on routes where a train journey of under two and a half hours is available.",
    "Supporters also point out that a night train can save time. Although the journey itself may last twelve hours, passengers travel while they sleep, so they do not lose a day. They also avoid the time spent getting to airports, which are often far from city centres, and waiting at security. A sleeper train, by contrast, usually leaves from a central station and arrives in the heart of another city early in the morning.",
    "Running night trains, however, is far from easy. Each carriage carries far fewer passengers than a daytime train, because beds take up more space than seats, so tickets must be relatively expensive to cover the costs. Trains that cross borders must deal with different electrical systems, safety rules and track charges in each country. Operators have also struggled to find enough modern sleeping carriages, since very few have been built in recent years, and some companies have had to use old carriages that are uncomfortable and unreliable.",
    "Whether the revival will last depends largely on price. Surveys suggest that many travellers like the idea of a sleeper train but choose to fly when they compare ticket prices. Some experts argue that governments should reduce the fees charged for using railway tracks at night, when the lines are otherwise empty, or tax aviation fuel more heavily. Without such support, they warn, night trains may remain a pleasant but expensive option for a small number of travellers."
  ],
  q: [
    { t: "tfng", items: [
      ["Many overnight train routes in Europe were cancelled from the 1990s.", "TRUE", "Đoạn 1: But from the 1990s onwards, many routes were cancelled."],
      ["High-speed railways made all long journeys possible in a few hours.", "FALSE", "Đoạn 1: …some journeys could be made in a few hours → không phải 'all'."],
      ["The new night trains are especially popular in summer.", "TRUE", "Đoạn 2: …sold out weeks in advance, particularly during the summer holidays."],
      ["Travelling by train always produces ninety per cent less carbon dioxide than flying.", "FALSE", "Đoạn 3: up to ninety per cent less on certain routes → không phải 'always'."],
      ["Most passengers on night trains are travelling for business.", "NOT GIVEN", "Bài không nói mục đích chuyến đi của hành khách."],
      ["Cabins on night trains are more comfortable than seats on planes.", "NOT GIVEN", "Bài không so sánh độ thoải mái giữa giường tàu và ghế máy bay."]
    ] },
    { t: "gap", kind: "sentence", limit: "NO MORE THAN TWO WORDS", paras: [
      "Night-train passengers do not lose a day because they travel while they [[sleep]].",
      "Airports are often a long way from [[city centres|city centers]].",
      "Night trains carry fewer passengers because [[beds]] take up more space than seats.",
      "Trains crossing borders face different electrical systems, safety rules and [[track charges]] in each country."
    ] },
    { t: "mcq", items: [
      { q: "What is the main reason for the return of night trains?", o: ["cheaper tickets", "new, modern carriages", "concern about the environment", "faster journey times"], a: 2, ex: "Đoạn 3: The main reason for this revival is concern about climate change." },
      { q: "Why have some operators used old carriages?", o: ["They are cheaper to repair.", "Passengers prefer them.", "Very few new ones have been built.", "New ones are too heavy for the tracks."], a: 2, ex: "Đoạn 5: …since very few have been built in recent years." },
      { q: "What do some experts suggest in the last paragraph?", o: ["building more airports", "reducing the fees for using tracks at night", "banning all short flights", "making night trains faster"], a: 1, ex: "Đoạn 6: …governments should reduce the fees charged for using railway tracks at night." }
    ] }
  ]
};
