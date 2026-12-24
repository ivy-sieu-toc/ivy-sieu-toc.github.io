module.exports = [
T("Hiện tại hoàn thành, quá khứ đơn và các từ nối", [
 ["say", "", "Chào các em! Đây là video ngữ pháp tuần 3, chủ đề động vật có nguy cơ tuyệt chủng. Hôm nay có ba phần."],
 ["li", "Present perfect hay Past simple?", "Một, phân biệt hiện tại hoàn thành và quá khứ đơn."],
 ["li", "Từ nối nguyên nhân – kết quả", "Hai, từ nối chỉ nguyên nhân và kết quả."],
 ["li", "Mệnh đề thời gian", "Ba, mệnh đề thời gian."]]),
S("Present perfect hay Past simple?", "", [
 ["tl", "ppvsps", "Quá khứ đơn nói về việc đã kết thúc. Hiện tại hoàn thành nói về việc còn liên quan tới bây giờ."],
 ["form", "Past simple: S + V2/ed", "Quá khứ đơn dùng động từ cột hai."],
 ["sig", "yesterday, last year, in 2010, ten years ago", "Dấu hiệu là một thời điểm đã qua, như {last year}, {in 2010}, {ten years ago}."],
 ["form", "Present perfect: S + have / has + V3/ed", "Hiện tại hoàn thành dùng {have} hoặc {has}, cộng cột ba."],
 ["sig", "since 1990, for ten years, recently, so far, already", "Dấu hiệu là {since} cộng mốc thời gian, {for} cộng khoảng thời gian, {recently}, {so far}, {already}."]]),
S("So sánh hai câu", "Cùng nói về gấu trúc", [
 ["ex", "In 2014, scientists *counted* more than 1,800 wild pandas.|Năm 2014, các nhà khoa học đếm được hơn 1.800 con gấu trúc hoang dã.", "Câu thứ nhất: @ Có {in 2014}, thời điểm đã qua, nên dùng quá khứ đơn."],
 ["ex", "The number of pandas *has increased* since 2014.|Số lượng gấu trúc đã tăng từ năm 2014 đến nay.", "Câu thứ hai: @ Có {since}, việc tăng kéo dài đến nay, nên dùng hiện tại hoàn thành."],
 ["bad", "The number of pandas have increased.|The number of pandas *has* increased.", "Chú ý: {the number of} cộng danh từ số nhiều vẫn đi với động từ số ít. Ta nói: @"]]),
Q("Hunters ____ many rhinos in the 1980s.", ["killed", "have killed", "has killed"], 0, "Đáp án A. {in the 1980s} là khoảng thời gian đã kết thúc, nên dùng quá khứ đơn.", "Em thử một câu. Tìm dấu hiệu thời gian trước nhé."),
S("Nguyên nhân – kết quả", "Nhìn xem phía sau là gì", [
 ["form", "because / since / as + S + V", "{because}, {since} và {as} đều nghĩa là bởi vì. Sau chúng là một mệnh đề có chủ ngữ và động từ."],
 ["ex", "Whales are in danger *because* people hunt them.|Cá voi gặp nguy hiểm vì con người săn bắt chúng.", "Ví dụ: @"],
 ["form", "because of / due to + danh từ", "Còn {because of} và {due to} thì đi với danh từ, không có động từ chia thì."],
 ["ex", "Whales are in danger *because of* hunting.|Cá voi gặp nguy hiểm vì nạn săn bắt.", "Cùng ý đó, ta viết: @"]]),
S("Từ nối chỉ kết quả", "so · therefore · as a result", [
 ["ex", "The river was polluted, *so* the fish died.|Con sông bị ô nhiễm nên cá chết.", "{so} nối hai vế trong cùng một câu, đứng sau dấu phẩy: @"],
 ["ex", "The river was polluted. *As a result*, the fish died.|Con sông bị ô nhiễm. Kết quả là cá chết.", "{therefore} và {as a result} thường mở đầu câu mới, và có dấu phẩy theo sau: @"],
 ["bad", "Because the ice melts, so bears lose their home.|*Because* the ice melts, bears lose their home.", "Lỗi rất hay gặp do dịch từ tiếng Việt là dùng cả {because} và {so} trong một câu. Tiếng Anh chỉ dùng một từ thôi: @"]]),
Q("Many birds died ____ the forest fire.", ["because", "because of", "so"], 1, "Đáp án B. {the forest fire} là danh từ, không có động từ, nên dùng {because of}.", "Em nhìn xem sau chỗ trống là mệnh đề hay danh từ."),
S("Mệnh đề thời gian", "Time clauses", [
 ["pairs", [["when", "khi"], ["while", "trong khi"], ["before / after", "trước khi / sau khi"], ["until", "cho đến khi"], ["as soon as", "ngay khi"], ["as long as", "chừng nào còn"]], "Đây là các từ nối thời gian. {when} có nghĩa là khi. {while} có nghĩa là trong khi. {before} và {after} là trước khi và sau khi. {until} có nghĩa là cho đến khi. {as soon as} có nghĩa là ngay khi. Và {as long as} có nghĩa là chừng nào còn."],
 ["note", "Nói về tương lai: mệnh đề thời gian dùng *hiện tại đơn*, mệnh đề chính dùng *will*", "Quy tắc quan trọng: khi nói về tương lai, mệnh đề thời gian dùng hiện tại đơn, không dùng {will}."],
 ["bad", "When the park will open, the pandas will be safe.|When the park *opens*, the pandas *will be* safe.", "Vì vậy ta không nói {will open} sau {when}. Câu đúng là: @"]]),
Q("We will protect these animals until their number ____ again.", ["will rise", "rises", "rose"], 1, "Đáp án B. Sau {until}, dù nói về tương lai, ta vẫn dùng hiện tại đơn.", "Câu cuối. Chú ý từ {until} nhé."),
E([
 ["li", "Có thời điểm đã qua → *V2/ed* · since, for → *have / has + V3*", "Tóm tắt lại. Có thời điểm đã qua, dùng quá khứ đơn. Có {since} hoặc {for}, dùng hiện tại hoàn thành."],
 ["li", "because + *S + V* · because of, due to + *danh từ*", "{because} cộng mệnh đề. {because of} và {due to} cộng danh từ."],
 ["li", "Không dùng *because* và *so* trong cùng một câu", "Không dùng {because} và {so} trong cùng một câu."],
 ["li", "Mệnh đề thời gian nói về tương lai → *hiện tại đơn*", "Mệnh đề thời gian nói về tương lai thì dùng hiện tại đơn."],
 ["cta", "Bây giờ em làm bài luyện tập bên dưới nhé!", "Bây giờ em làm bài luyện tập bên dưới nhé. Chúc em học tốt!"]])
];
