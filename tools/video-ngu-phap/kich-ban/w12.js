module.exports = [
T("Các cách nói về tương lai", [
 ["say", "", "Chào các em! Đây là video ngữ pháp tuần 12, chủ đề giáo dục. Hôm nay có ba phần."],
 ["li", "will và be going to", "Một, ôn lại {will} và {be going to}."],
 ["li", "Tương lai tiếp diễn: will be + V-ing", "Hai, tương lai tiếp diễn."],
 ["li", "Bị động tương lai: will be + V3", "Ba, bị động ở tương lai."]]),
S("will", "Dự đoán, sự thật tương lai, quyết định tức thì", [
 ["tl", "fut", "{will} dùng cho dự đoán theo ý kiến, sự thật trong tương lai, và quyết định ngay lúc nói."],
 ["form", "Khẳng định: S + will + V", "Công thức là {will} cộng động từ nguyên mẫu, giống nhau với mọi chủ ngữ."],
 ["form", "Phủ định: S + won't + V", "Phủ định là {won't}, viết tắt của {will not}."],
 ["form", "Câu hỏi: Will + S + V?", "Câu hỏi thì đưa {will} lên trước chủ ngữ."],
 ["ex", "I think exams *will be* online soon.|Tôi nghĩ các kỳ thi sẽ sớm được tổ chức trực tuyến.", "Ví dụ: @"]]),
S("be going to", "Dự định có sẵn, dự đoán có căn cứ", [
 ["form", "Khẳng định: S + am / is / are + going to + V", "{be going to} dùng cho dự định có sẵn, hoặc dự đoán có căn cứ. Em nhớ chia {am}, {is}, {are} theo chủ ngữ."],
 ["form", "Câu hỏi: Am / Is / Are + S + going to + V?", "Câu hỏi thì đưa {am}, {is}, {are} lên trước chủ ngữ."],
 ["ex", "My cousins *are going to study* in Canada.|Các anh họ tôi dự định du học ở Canada.", "Ví dụ: @"],
 ["bad", "She going to apply to university.|She *is going to* apply to university.", "Lỗi hay gặp là quên động từ {be}. Câu đúng là: @"],
 ["bad", "There is going to be many changes.|There *are going to be* many changes.", "Với {there}, chia {be} theo danh từ phía sau. {many changes} là số nhiều, nên: @"]]),
Q("Lan has saved money for months. She ____ a course in Singapore.", ["will take", "is going to take", "takes"], 1, "Đáp án B. Lan đã tiết kiệm tiền nhiều tháng, nên đây là dự định có sẵn.", "Em thử một câu. Dự định có sẵn, hay quyết định lúc nói?"),
S("Tương lai tiếp diễn", "Future continuous", [
 ["tl", "futcont", "Tương lai tiếp diễn nói về việc sẽ đang diễn ra tại một thời điểm trong tương lai."],
 ["form", "S + will be + V-ing", "Công thức là {will be}, cộng {V ing}."],
 ["sig", "at 9 a.m. tomorrow, this time next year, in 2040", "Dấu hiệu là một thời điểm tương lai, như {this time next year}, hoặc {in} cộng năm."],
 ["ex", "This time next year, I *will be studying* at university.|Giờ này năm sau, tôi sẽ đang học đại học.", "Ví dụ: @"]]),
S("Bị động tương lai", "Future passive", [
 ["form", "S + will be + V3/ed", "Khi chủ ngữ không tự làm mà được làm hoặc bị làm, ta dùng {will be} cộng cột ba."],
 ["ex", "Lessons *will be recorded* for students.|Các bài học sẽ được ghi lại cho học sinh.", "Ví dụ: @ Bài học không tự ghi, mà được ghi lại."],
 ["tbl", [["Hỏi: chủ ngữ tự làm?", "Dạng", "Ví dụ"], ["Tự làm", "will be + V-ing", "Teachers *will be using* AI."], ["Được / bị làm", "will be + V3", "AI *will be used* by teachers."]], "Hai công thức rất giống nhau, chỉ khác phần cuối. Em hỏi: chủ ngữ có tự làm không? {teachers will be using}: giáo viên tự dùng, nên là {V ing}. {AI will be used}: trí tuệ nhân tạo được dùng, nên là cột ba."]]),
Q("In the future, homework ____ by computers.", ["will mark", "will be marking", "will be marked"], 2, "Đáp án C. Bài tập được chấm bởi máy tính, nên dùng bị động.", "Câu tiếp theo. Bài tập tự chấm hay được chấm?"),
Q("At ten o'clock tomorrow, we ____ our English test.", ["will be doing", "will be done", "have done"], 0, "Đáp án A. Tại một thời điểm cụ thể ngày mai, việc làm bài sẽ đang diễn ra.", "Câu cuối. Chú ý thời điểm cụ thể nhé."),
E([
 ["li", "Ý kiến, quyết định tức thì → *will + V*", "Tóm tắt lại. Ý kiến hoặc quyết định tức thì, dùng {will}."],
 ["li", "Dự định, có căn cứ → *am / is / are going to + V*", "Dự định hoặc có căn cứ, dùng {be going to}."],
 ["li", "Đang diễn ra ở một thời điểm tương lai → *will be + V-ing*", "Đang diễn ra ở một thời điểm tương lai, dùng {will be} cộng {V ing}."],
 ["li", "Được / bị làm trong tương lai → *will be + V3*", "Được làm hoặc bị làm trong tương lai, dùng {will be} cộng cột ba."],
 ["cta", "Bây giờ em làm bài luyện tập bên dưới nhé!", "Bây giờ em làm bài luyện tập bên dưới nhé. Chúc em học tốt!"]])
];
