module.exports = [
T("Câu tường thuật và so sánh", [
 ["say", "", "Chào các em! Đây là video ngữ pháp tuần 15, chủ đề thành phố và thị trấn. Hôm nay có hai phần."],
 ["li", "Reported speech – câu tường thuật", "Một, câu tường thuật, tức là kể lại lời người khác nói."],
 ["li", "So sánh của tính từ và trạng từ", "Hai, so sánh của tính từ và trạng từ."]]),
S("say và tell", "Kể lại lời người khác", [
 ["form", "S + say + (that) + S + V", "Hai động từ hay dùng nhất là {say} và {tell}. {say} không cần nói rõ nói với ai."],
 ["form", "S + tell + người nghe + (that) + S + V", "Còn {tell} bắt buộc phải có người nghe đi sau."],
 ["bad", "He said me that he was busy.|He *told me* that he was busy.", "Vì vậy ta không nói {said me}. Câu đúng là: @"]]),
S("Khi nào phải lùi thì?", "Nhìn động từ tường thuật", [
 ["ex", "Experts *say* that the city *is* growing.|Các chuyên gia nói rằng thành phố đang phát triển.", "Nếu động từ tường thuật ở hiện tại, như {say}, {note}, {claim}, ta giữ nguyên thì: @"],
 ["ex", "Mai *said* that the city *was* noisy.|Mai nói rằng thành phố ồn ào.", "Nếu động từ tường thuật ở quá khứ, như {said} hoặc {told}, ta lùi thì về quá khứ: @"],
 ["tbl", [["Lời nói gốc", "Tường thuật"], ["am / is / are", "was / were"], ["V(s/es)", "V2/ed"], ["will · can", "would · could"], ["have / has + V3 · V2/ed", "had + V3"]], "Lùi thì nghĩa là lùi một bước. {is} thành {was}. Hiện tại đơn thành quá khứ đơn. {will} thành {would}, {can} thành {could}. Hiện tại hoàn thành và quá khứ đơn thành quá khứ hoàn thành."]]),
S("Đổi người và thời gian", "Đứng ở vị trí người kể lại", [
 ["pairs", [["I / my", "he, she / his, her"], ["we / our", "they / their"], ["today", "that day"], ["tomorrow", "the next day"], ["now", "then"], ["here", "there"]], "Ngoài thì, em đổi thêm đại từ và trạng từ. {I} thành {he} hoặc {she}. {we} thành {they}. {today} thành {that day}. {tomorrow} thành {the next day}. {now} thành {then}, và {here} thành {there}."],
 ["ex", "“I will move here tomorrow,” Tom said.|“Ngày mai tôi sẽ chuyển đến đây,” Tom nói.", "Ta làm thử một câu. Lời nói gốc: @"],
 ["ex", "Tom said that *he would* move *there the next day*.|Tom nói rằng hôm sau anh ấy sẽ chuyển đến đó.", "Có bốn chỗ phải đổi. {I} thành {he}, {will} thành {would}, {here} thành {there}, {tomorrow} thành {the next day}: @"]]),
Q("“I can see the river.” → She said that she ____ see the river.", ["can", "could", "will"], 1, "Đáp án B. {said} ở quá khứ, nên {can} lùi thành {could}.", "Em thử một câu. Động từ tường thuật ở thì nào?"),
Q("Minh ____ us that the museum was closed.", ["said", "told", "says"], 1, "Đáp án B. Phía sau có người nghe là {us}, nên dùng {told}.", "Thêm một câu nữa. Chú ý từ {us} phía sau."),
S("So sánh của tính từ", "Ôn nhanh", [
 ["tbl", [["Loại", "So sánh hơn", "So sánh nhất"], ["clean", "clean*er* than", "the clean*est*"], ["crowded", "*more* crowded than", "*the most* crowded"], ["good / bad", "*better* / *worse* than", "*the best* / *the worst*"]], "Phần hai. Tính từ ngắn thêm đuôi, như {cleaner}, {the cleanest}. Tính từ dài dùng {more} và {the most}, như {more crowded}, {the most crowded}. {good} và {bad} là bất quy tắc."],
 ["ex", "Tokyo has *more people than any other* city in Japan.|Tokyo có nhiều dân hơn bất kỳ thành phố nào khác ở Nhật.", "Một cách nói hay cho {IELTS}: so sánh hơn, cộng {than any other}, cộng danh từ số ít, mang nghĩa là nhất: @"]]),
S("So sánh của trạng từ", "Bổ nghĩa cho động từ", [
 ["note", "Tính từ tả *danh từ* · Trạng từ tả *động từ*", "Tính từ mô tả danh từ. Trạng từ mô tả cách một hành động diễn ra."],
 ["tbl", [["Trạng từ", "So sánh hơn", "So sánh nhất"], ["slowly, safely", "*more* slowly", "*the most* slowly"], ["fast, hard, late", "fast*er*, hard*er*, lat*er*", "the fast*est*, the hard*est*"], ["well / badly", "*better* / *worse*", "*the best* / *the worst*"]], "Trạng từ có đuôi [-ly|li] thì dùng {more} và {the most}. Các từ ngắn như {fast}, {hard}, {late} thì thêm đuôi. {well} thành {better}, {badly} thành {worse}."],
 ["bad", "You can travel safelier by train.|You can travel *more safely* by train.", "Ta không thêm đuôi cho trạng từ có [-ly|li]. Câu đúng là: @"]]),
Q("You can get around ____ by bike than by car.", ["more easily", "easier", "the most easily"], 0, "Đáp án A. Ta cần trạng từ tả động từ {get around}, và có {than} nên là so sánh hơn.", "Câu cuối. Cần tính từ hay trạng từ?"),
E([
 ["li", "*say* that… · *tell* + người + that…", "Tóm tắt lại. {tell} luôn có người nghe đi sau, {say} thì không."],
 ["li", "said / told → *lùi thì*, đổi người, đổi thời gian", "{said} và {told} ở quá khứ thì lùi thì, đổi người và đổi thời gian."],
 ["li", "say / note ở hiện tại → *giữ nguyên thì*", "Động từ tường thuật ở hiện tại thì giữ nguyên thì."],
 ["li", "Trạng từ -ly: *more … / the most …*", "Trạng từ có đuôi [-ly|li] dùng {more} và {the most}."],
 ["cta", "Bây giờ em làm bài luyện tập bên dưới nhé!", "Bây giờ em làm bài luyện tập bên dưới nhé. Chúc em học tốt!"]])
];
