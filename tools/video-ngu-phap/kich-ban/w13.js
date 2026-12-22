module.exports = [
T("Lượng từ và too / enough", [
 ["say", "", "Chào các em! Đây là video ngữ pháp tuần 13, chủ đề đồ ăn và thức uống. Hôm nay có ba phần."],
 ["li", "Danh từ đếm được và không đếm được", "Một, danh từ đếm được và không đếm được."],
 ["li", "Lượng từ: many, much, a few, a little…", "Hai, các lượng từ."],
 ["li", "too và enough", "Ba, {too} và {enough}."]]),
S("Đếm được hay không?", "Bước đầu tiên trước khi chọn lượng từ", [
 ["pairs", [["Đếm được", "an egg, two eggs, apples, people"], ["Không đếm được", "rice, water, bread, cheese, advice"]], "Trước khi chọn lượng từ, em hỏi: danh từ này đếm được không? {eggs}, {apples}, {people} đếm được, có dạng số nhiều. {rice}, {water}, {bread}, {cheese} và {advice} không đếm được, không thêm [s|ét]."],
 ["bad", "I'd like two breads.|I'd like *two slices of* bread.", "Muốn đếm danh từ không đếm được, ta dùng đơn vị, như {a slice of}, {a glass of}, {a bowl of}: @"]]),
S("Lượng từ", "Quantifiers", [
 ["tbl", [["Nghĩa", "+ đếm được số nhiều", "+ không đếm được"], ["nhiều", "*many*, a lot of", "*much*, a lot of"], ["một ít, đủ dùng", "*a few*", "*a little*"], ["rất ít, gần như không", "*few*", "*little*"], ["ít hơn", "*fewer*", "*less*"]], "Bảng này là phần quan trọng nhất. {many}, {a few}, {few}, {fewer} đi với danh từ đếm được. {much}, {a little}, {little}, {less} đi với danh từ không đếm được. {a lot of} đi được với cả hai."],
 ["note", "*some*: câu khẳng định, lời mời · *any*: câu phủ định, câu hỏi", "{some} dùng trong câu khẳng định và lời mời. {any} dùng trong câu phủ định và câu hỏi."],
 ["ex", "There aren't *any* eggs, but we have *some* rice.|Không còn quả trứng nào, nhưng chúng ta có ít cơm.", "Ví dụ: @"]]),
S("a few khác few", "Chỉ một chữ a mà nghĩa khác hẳn", [
 ["ex", "I have *a few* friends here, so I'm happy.|Tôi có vài người bạn ở đây nên tôi vui.", "{a few} và {a little} mang nghĩa tích cực, có một ít, đủ dùng: @"],
 ["ex", "He has *few* friends, so he feels lonely.|Cậu ấy có rất ít bạn nên thấy cô đơn.", "{few} và {little} mang nghĩa tiêu cực, gần như không có: @"],
 ["ex", "Hurry up! We have *little* time.|Nhanh lên! Chúng ta có rất ít thời gian.", "Tương tự với danh từ không đếm được: @"]]),
Q("How ____ rice do you eat every day?", ["many", "much", "few"], 1, "Đáp án B. {rice} không đếm được, nên dùng {much}.", "Em thử một câu. Danh từ này đếm được không?"),
Q("There are ____ oranges left, so we can make some juice.", ["a few", "few", "a little"], 0, "Đáp án A. {oranges} đếm được, và vẫn đủ để làm nước ép, nên nghĩa là tích cực.", "Thêm một câu. Vẫn đủ dùng, hay gần như không có?"),
S("too", "Quá, nhiều hơn mức cần", [
 ["form", "too + tính từ", "Phần ba. {too} cộng tính từ, nghĩa là quá, theo hướng không tốt."],
 ["ex", "This soup is *too salty*.|Món canh này mặn quá.", "Ví dụ: @"],
 ["form", "too much + N không đếm được", "Với danh từ, nhớ thêm {much} hoặc {many}. {too much} đi với danh từ không đếm được."],
 ["form", "too many + N đếm được", "{too many} đi với danh từ đếm được."],
 ["ex", "You eat *too much salt* and *too many sweets*.|Bạn ăn quá nhiều muối và quá nhiều kẹo.", "Ví dụ: @ Ngược lại, quá ít là {too little} và {too few}."]]),
S("enough", "Đủ – chú ý vị trí", [
 ["form", "tính từ + enough", "{enough} đứng sau tính từ."],
 ["ex", "The tea isn't *hot enough*.|Trà chưa đủ nóng.", "Ví dụ: @"],
 ["form", "enough + danh từ", "Nhưng {enough} đứng trước danh từ."],
 ["ex", "We have *enough food* for everyone.|Chúng ta có đủ đồ ăn cho mọi người.", "Ví dụ: @"],
 ["bad", "This bag isn't enough big.|This bag isn't *big enough*.", "Lỗi hay gặp là để {enough} trước tính từ. Câu đúng là: @"]]),
Q("I can't drink this coffee. There's ____ sugar in it.", ["too", "too many", "too much"], 2, "Đáp án C. {sugar} là danh từ không đếm được, nên dùng {too much}.", "Câu cuối. Sau chỗ trống là danh từ gì?"),
E([
 ["li", "Đếm được: *many, a few, few, fewer*", "Tóm tắt lại. Danh từ đếm được đi với {many}, {a few}, {few}, {fewer}."],
 ["li", "Không đếm được: *much, a little, little, less*", "Danh từ không đếm được đi với {much}, {a little}, {little}, {less}."],
 ["li", "*too* + tính từ · *too much / too many* + danh từ", "{too} cộng tính từ. {too much} và {too many} cộng danh từ."],
 ["li", "tính từ + *enough* · *enough* + danh từ", "{enough} đứng sau tính từ, nhưng đứng trước danh từ."],
 ["cta", "Bây giờ em làm bài luyện tập bên dưới nhé!", "Bây giờ em làm bài luyện tập bên dưới nhé. Chúc em học tốt!"]])
];
