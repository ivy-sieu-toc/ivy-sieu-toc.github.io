module.exports = [
T("Mệnh đề quan hệ và cách rút gọn", [
 ["say", "", "Chào các em! Đây là video ngữ pháp tuần 6, chủ đề lễ hội. Hôm nay có ba phần."],
 ["li", "who, which, that, whose, when, where", "Một, chọn đại từ quan hệ."],
 ["li", "Có dấu phẩy hay không có dấu phẩy?", "Hai, khi nào có dấu phẩy."],
 ["li", "Rút gọn mệnh đề quan hệ", "Ba, rút gọn mệnh đề quan hệ."]]),
S("Mệnh đề quan hệ là gì?", "Relative clauses", [
 ["note", "Ghép hai câu, thêm thông tin cho *danh từ đứng trước*", "Mệnh đề quan hệ giúp ghép hai câu làm một, để nói rõ hơn về danh từ đứng ngay trước nó."],
 ["ex", "I met a dancer. She performs at festivals.|Tôi gặp một vũ công. Cô ấy biểu diễn ở các lễ hội.", "Ta có hai câu: @"],
 ["ex", "I met a dancer *who* performs at festivals.|Tôi gặp một vũ công biểu diễn ở các lễ hội.", "{she} chỉ người, nên thay bằng {who}: @"],
 ["bad", "I met a dancer who she performs at festivals.|I met a dancer *who* performs at festivals.", "Chú ý: đã có {who} thì bỏ {she} đi nhé. Câu đúng là: @"]]),
S("Chọn từ nào?", "Nhìn danh từ đứng trước", [
 ["pairs", [["who", "người"], ["which", "vật, hoặc cả ý phía trước"], ["that", "người hoặc vật"], ["whose + N", "của người / vật đó"], ["when", "thời gian"], ["where", "nơi chốn"]], "Em nhìn vào danh từ đứng trước. {who} cho người. {which} cho vật, hoặc cho cả ý phía trước. {that} cho cả người và vật. {whose} cộng danh từ để chỉ sở hữu. {when} cho thời gian. {where} cho nơi chốn."],
 ["ex", "The boy *whose* kite won the prize is my friend.|Cậu bé có con diều đoạt giải là bạn tôi.", "Ví dụ với {whose}: @ {whose kite} nghĩa là con diều của cậu bé."],
 ["ex", "This is the village *where* the festival started.|Đây là ngôi làng nơi lễ hội bắt đầu.", "Ví dụ với {where}: @"]]),
S("where hay which?", "Lỗi hay gặp", [
 ["note", "Sau chỗ trống đã *đủ S + V* → where / when · Còn *thiếu* → which / that", "Không phải cứ thấy nơi chốn là chọn {where}. Nếu phía sau đã đủ chủ ngữ và động từ, dùng {where} hoặc {when}. Nếu còn thiếu chủ ngữ hoặc tân ngữ, dùng {which} hoặc {that}."],
 ["ex", "Hoi An is a town *where* people release lanterns.|Hội An là một thị trấn nơi mọi người thả đèn hoa đăng.", "So sánh nhé: @ {people release lanterns} đã đủ ý, nên dùng {where}."],
 ["ex", "Hoi An is a town *which* attracts many tourists.|Hội An là một thị trấn thu hút nhiều du khách.", "Còn câu này: @ Động từ {attracts} chưa có chủ ngữ, nên dùng {which}."]]),
Q("Mid-Autumn is a night ____ children carry lanterns.", ["which", "who", "when"], 2, "Đáp án C. {a night} chỉ thời gian, và phía sau đã đủ chủ ngữ, động từ.", "Em thử một câu nhé."),
S("Có dấu phẩy hay không?", "Xác định và không xác định", [
 ["ex", "The cake *that* my mum made was delicious.|Chiếc bánh mẹ tôi làm rất ngon.", "Mệnh đề xác định không có dấu phẩy. Bỏ nó đi thì không biết đang nói về cái nào: @"],
 ["ex", "Halloween, *which* is on 31 October, is popular in the US.|Halloween, diễn ra ngày 31 tháng 10, rất phổ biến ở Mỹ.", "Mệnh đề không xác định có dấu phẩy, chỉ thêm thông tin. Danh từ đã rõ, ví dụ là tên riêng: @"],
 ["bad", "Halloween, that is on 31 October, is popular.|Halloween, *which* is on 31 October, is popular.", "Quy tắc cần nhớ: sau dấu phẩy không dùng {that}. Câu đúng là: @"]]),
S("Rút gọn mệnh đề quan hệ", "Bỏ đại từ quan hệ, đổi động từ", [
 ["form", "Chủ động: who / which + V → V-ing", "Phần ba. Nếu động từ ở dạng chủ động, bỏ đại từ quan hệ và đổi động từ thành {V ing}."],
 ["ex", "People *joining* the parade wear red.|Những người tham gia diễu hành mặc đồ đỏ. (= who join)", "Ví dụ: {people who join} rút gọn thành {people joining}: @"],
 ["form", "Bị động: which + be + V3 → V3/ed", "Nếu động từ ở dạng bị động, bỏ cả đại từ quan hệ và động từ {be}, chỉ giữ lại cột ba."],
 ["ex", "The songs *sung* at Christmas are lovely.|Những bài hát được hát dịp Giáng sinh rất hay. (= which are sung)", "Ví dụ: {songs which are sung} rút gọn thành {songs sung}: @"]]),
Q("The lanterns ____ by the students are beautiful.", ["making", "made", "make"], 1, "Đáp án B. Đèn lồng được làm ra, là bị động, nên rút gọn còn cột ba.", "Câu cuối. Đèn lồng tự làm hay được làm?"),
E([
 ["li", "*who* người · *which* vật · *whose* sở hữu · *when* thời gian · *where* nơi chốn", "Tóm tắt lại. Nhìn danh từ đứng trước để chọn đại từ quan hệ."],
 ["li", "Sau dấu phẩy *không dùng that*", "Sau dấu phẩy không dùng {that}."],
 ["li", "Rút gọn: chủ động → *V-ing* · bị động → *V3/ed*", "Rút gọn: chủ động thành {V ing}, bị động thành cột ba."],
 ["cta", "Bây giờ em làm bài luyện tập bên dưới nhé!", "Bây giờ em làm bài luyện tập bên dưới nhé. Chúc em học tốt!"]])
];
