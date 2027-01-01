// 新HSK教程 3 contents. A lesson with `ready: true` has an interactive lesson at public/lessons/<file>.
const zhNum = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八"];
const topics = [
  ["我们去机场接你们", "We will pick you up at the airport", "Chúng tôi ra sân bay đón các bạn"],
  ["你们想吃什么就点什么", "You can order whatever you feel like", "Các bạn muốn ăn gì thì gọi nấy"],
  ["这个小区挺好的", "This neighborhood is pretty nice", "Khu dân cư này khá tốt"],
  ["这家宾馆跟别的都不一样", "This hotel is unlike any other", "Khách sạn này không giống những nơi khác"],
  ["这样的照片才好看", "Photos like these are the best", "Ảnh như thế này mới đẹp"],
  ["高铁上还可以点外卖", "You can even order takeout on a high-speed train", "Trên tàu cao tốc còn có thể gọi đồ ăn"],
  ["那条裙子比短裤更好看", "That skirt looks better than the shorts", "Chiếc váy đó đẹp hơn quần đùi"],
  ["今天我出院了", "Today I was discharged from the hospital", "Hôm nay tôi ra viện rồi"],
  ["打不好没关系", "It doesn't matter if you don't play well", "Chơi không giỏi cũng không sao"],
  ["你明天再把书还给我", "You can return the book to me tomorrow", "Ngày mai bạn trả sách cho tôi nhé"],
  ["看来我没办法解决这个问题", "It seems I can't solve this problem", "Xem ra tôi không giải quyết được vấn đề này"],
  ["这个季节天气变化很快", "The weather changes rapidly in this season", "Mùa này thời tiết thay đổi rất nhanh"],
  ["我的新邻居来自英国", "My new neighbors come from the UK", "Hàng xóm mới của tôi đến từ Anh"],
  ["这本书被别人借走了", "This book is checked out", "Cuốn sách này đã bị người khác mượn rồi"],
  ["我是半个南京人", "I am basically half a Nanjing local", "Tôi là nửa người Nam Kinh"],
  ["我听说有的熊猫出国了", "I heard that some pandas have gone abroad", "Tôi nghe nói có những chú gấu trúc đã ra nước ngoài"],
  ["我要多向认真的人学习", "I will learn from people who are careful", "Tôi phải học hỏi nhiều từ những người nghiêm túc"],
  ["我学会了包饺子", "I've learned how to make jiaozi", "Tôi đã học được cách gói sủi cảo"],
];
const hsk3Lessons = topics.map(([topicZh, topicEn, topicVi], i) => ({
  id: i + 1,
  file: `hsk3-${String(i + 1).padStart(2, "0")}.html`,
  ready: true,
  titleZh: `第${zhNum[i]}课`,
  titleEn: `Lesson ${i + 1}`,
  topicZh, topicEn, topicVi,
}));

export default hsk3Lessons;
