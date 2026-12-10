// Ngân hàng 100 câu hỏi đầu tiên - Môn Lịch sử Đảng Cộng sản Việt Nam
// answer: chỉ số đáp án đúng trong mảng options (0 = A, 1 = B, 2 = C, 3 = D)

const QUESTIONS_DATA = [
  {
    id: 1,
    question: "Cuối thế kỷ XIX, đầu thế kỷ XX, nhiệm vụ hàng đầu cần phải được giải quyết cấp thiết của cách mạng Việt Nam là gì?",
    options: [
      "Giải phóng dân tộc.",
      "Đấu tranh giai cấp.",
      "Canh tân đất nước.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 0
  },
  {
    id: 2,
    question: "Thực dân Pháp đã thực hiện chính sách cai trị về chính trị ở Việt Nam như thế nào?",
    options: [
      "Áp dụng chính sách “chia để trị”.",
      "Đàn áp phong trào đấu tranh của nhân dân ta.",
      "Áp dụng chính sách “dùng người Việt trị người Việt”.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 3
  },
  {
    id: 3,
    question: "Phong trào yêu nước chống Pháp nào sau đây theo hệ tư tưởng phong kiến?",
    options: [
      "Phong trào Đông Du.",
      "Phong trào Cần Vương.",
      "Phong trào Duy Tân.",
      "Khởi nghĩa Yên Bái."
    ],
    answer: 1
  },
  {
    id: 4,
    question: "Hoàn cảnh quốc tế cuối thế kỷ XIX, đầu thế kỷ XX có những điểm nổi bật nào?",
    options: [
      "Các nước tư bản: bên trong tăng cường bóc lột nhân dân lao động, bên ngoài xâm lược và áp bức nhân dân các dân tộc thuộc địa.",
      "Mâu thuẫn giữa các dân tộc thuộc địa với chủ nghĩa thực dân ngày càng gay gắt.",
      "Phong trào đấu tranh chống xâm lược diễn ra mạnh mẽ ở các nước thuộc địa.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 3
  },
  {
    id: 5,
    question: "Tính chất của xã hội Việt Nam khi trở thành thuộc địa của Pháp là gì?",
    options: [
      "Tư bản chủ nghĩa.",
      "Phong kiến.",
      "Thuộc địa nửa phong kiến.",
      "Xã hội chủ nghĩa."
    ],
    answer: 2
  },
  {
    id: 6,
    question: "Mâu thuẫn cơ bản của xã hội Việt Nam khi trở thành thuộc địa của Pháp là gì?",
    options: [
      "Mâu thuẫn giữa dân tộc ta với thực dân Pháp xâm lược và tay sai; mâu thuẫn giữa nông dân với địa chủ phong kiến.",
      "Mâu thuẫn giữa công nhân với tư bản, mâu thuẫn giữa nông dân với địa chủ phong kiến.",
      "Mâu thuẫn giữa nông dân với địa chủ phong kiến, mâu thuẫn giữa tư sản với vô sản.",
      "Mâu thuẫn giữa nông dân, công nhân với địa chủ phong kiến."
    ],
    answer: 0
  },
  {
    id: 7,
    question: "Sự kiện nào đánh dấu bước ngoặt trong cuộc đời hoạt động cách mạng của Nguyễn Ái Quốc - từ người yêu nước trở thành người cộng sản?",
    options: [
      "Nguyễn Ái Quốc bỏ phiếu tán thành việc gia nhập Quốc tế III và tham gia thành lập Đảng Cộng sản Pháp.",
      "Nguyễn Ái Quốc đọc bản Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của Lênin.",
      "Nguyễn Ái Quốc gửi Bản yêu sách của nhân dân An Nam tới Hội nghị Versailles.",
      "Nguyễn Ái Quốc viết tác phẩm \"Bản án chế độ thực dân Pháp\"."
    ],
    answer: 0
  },
  {
    id: 8,
    question: "Tác phẩm nào của Nguyễn Ái Quốc đã đề cập đến những vấn đề cơ bản của một cương lĩnh chính trị, chuẩn bị về tư tưởng chính trị cho việc thành lập Đảng?",
    options: [
      "Bản án chế độ thực dân Pháp.",
      "Đường Kách mệnh.",
      "Đông Dương.",
      "Thư gởi Quốc tế nông dân."
    ],
    answer: 1
  },
  {
    id: 9,
    question: "Sự kiện nào được Nguyễn Ái Quốc đánh giá “nó chứng tỏ rằng giai cấp vô sản ta đã trưởng thành và đủ sức lãnh đạo cách mạng”?",
    options: [
      "Thành lập Đảng Cộng sản Việt Nam (1930).",
      "Chi bộ cộng sản đầu tiên của Việt Nam ra đời (1929).",
      "Thành lập tổ chức Công hội đỏ Bắc Kỳ (1929).",
      "Sự ra đời của ba tổ chức cộng sản (1929)."
    ],
    answer: 0
  },
  {
    id: 10,
    question: "Hãy cho biết đặc điểm ra đời của giai cấp công nhân Việt Nam?",
    options: [
      "Ra đời trước giai cấp tư sản dân tộc Việt Nam, sớm tiếp thụ ánh sáng cách mạng của chủ nghĩa Mác – Lênin.",
      "Phần lớn xuất thân từ nông dân.",
      "Chịu sự áp bức và bóc lột của đế quốc, phong kiến và tư sản.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 3
  },
  {
    id: 11,
    question: "Cơ quan tuyên truyền của Hội Việt Nam Cách mạng Thanh niên là tờ báo nào?",
    options: [
      "Báo Người cùng khổ.",
      "Báo Lao động.",
      "Báo Công nhân.",
      "Báo Thanh niên."
    ],
    answer: 3
  },
  {
    id: 12,
    question: "Phong trào đình công, bãi công của công nhân Việt Nam trong những năm 1926 - 1929 thuộc khuynh hướng nào?",
    options: [
      "Khuynh hướng phong kiến.",
      "Khuynh hướng dân chủ tư sản.",
      "Khuynh hướng vô sản.",
      "Khuynh hướng vô sản và khuynh hướng dân chủ tư sản."
    ],
    answer: 2
  },
  {
    id: 13,
    question: "Đâu là tổ chức cộng sản đầu tiên ra đời ở Việt Nam?",
    options: [
      "Đảng Cộng sản Việt Nam.",
      "Đông Dương Cộng sản Đảng.",
      "An Nam Cộng sản Đảng.",
      "Đông Dương Cộng sản Liên đoàn."
    ],
    answer: 1
  },
  {
    id: 14,
    question: "Phong trào yêu nước do vua Hàm Nghi và Tôn Thất Thuyết khởi xướng (1885-1896) là:",
    options: [
      "Phong trào Cần Vương.",
      "Khởi nghĩa Yên Thế.",
      "Phong trào Duy Tân.",
      "Phong trào Đông Du."
    ],
    answer: 0
  },
  {
    id: 15,
    question: "Mục tiêu chiến lược của cách mạng Việt Nam được nêu trong Cương lĩnh chính trị đầu tiên của Đảng (1930) là gì?",
    options: [
      "Làm cách mạng tư sản dân quyền và thổ địa cách mạng để đi tới xã hội cộng sản.",
      "Làm cách mạng giải phóng dân tộc sau đó đi lên chủ nghĩa xã hội.",
      "Hoàn thành cách mạng dân tộc dân chủ nhân dân để đi lên chủ nghĩa xã hội.",
      "Cả ba phương án kia đều sai."
    ],
    answer: 0
  },
  {
    id: 16,
    question: "Sự ra đời của Đảng Cộng sản Việt Nam là sự kết hợp của các yếu tố nào?",
    options: [
      "Chủ nghĩa Mác - Lênin kết hợp với phong trào công nhân và phong trào yêu nước Việt Nam.",
      "Chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh với phong trào công nhân Việt Nam.",
      "Chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh với phong trào yêu nước và phong trào công nhân Việt Nam.",
      "Tư tưởng Hồ Chí Minh với phong trào công nhân và phong trào nông dân Việt Nam."
    ],
    answer: 0
  },
  {
    id: 17,
    question: "Sự kiện nào đánh dấu giai cấp công nhân Việt Nam đã bước đầu đi vào đấu tranh tự giác?",
    options: [
      "Cuộc bãi công của công nhân thợ nhuộm Sài Gòn - Chợ Lớn (1922).",
      "Cuộc tổng bãi công của công nhân Bắc Kỳ (1922).",
      "Cuộc bãi công của thợ máy xưởng Ba Son cảng Sài Gòn (1925).",
      "Cuộc bãi công của công nhân nhà máy sợi Nam Định (1925)."
    ],
    answer: 2
  },
  {
    id: 18,
    question: "Chi bộ cộng sản đầu tiên ở nước ta được thành lập ở đâu? Ai làm bí thư chi bộ?",
    options: [
      "Hà Nội - Bí thư Trịnh Đình Cửu.",
      "Sài Gòn - Bí thư Ngô Gia Tự.",
      "Sài Gòn - Bí thư Trịnh Đình Cửu.",
      "Hà Nội - Bí thư Trần Văn Cung."
    ],
    answer: 3
  },
  {
    id: 19,
    question: "Cương lĩnh chính trị đầu tiên của Đảng do ai soạn thảo?",
    options: [
      "Nguyễn Ái Quốc.",
      "Trần Phú.",
      "Lê Hồng Phong.",
      "Hà Huy Tập."
    ],
    answer: 0
  },
  {
    id: 20,
    question: "Cương lĩnh chính trị đầu tiên của Đảng đã xác định giai cấp nào là lực lượng lãnh đạo cách mạng?",
    options: [
      "Giai cấp tư sản.",
      "Giai cấp vô sản.",
      "Giai cấp nông dân.",
      "Giai cấp địa chủ."
    ],
    answer: 1
  },
  {
    id: 21,
    question: "Trong giai đoạn Đảng lãnh đạo giành chính quyền, Ban Chỉ huy ở ngoài của Đảng được thành lập vào năm nào?",
    options: [
      "1932.",
      "1933.",
      "1934.",
      "1935."
    ],
    answer: 2
  },
  {
    id: 22,
    question: "Trong lịch sử Đảng Cộng sản Đông Dương, giai đoạn 1932 – 1935 là giai đoạn:",
    options: [
      "Giai đoạn phục hồi hệ thống tổ chức của Đảng.",
      "Giai đoạn đẩy mạnh phong trào đấu tranh.",
      "Giai đoạn chuẩn bị nền tảng để giành chính quyền.",
      "Giai đoạn tích cực mở rộng quan hệ ngoại giao."
    ],
    answer: 0
  },
  {
    id: 23,
    question: "Việt Nam độc lập đồng minh (Việt Minh) là tổ chức:",
    options: [
      "Đảng chính trị lãnh đạo cách mạng.",
      "Mặt trận dân tộc thống nhất.",
      "Tổ chức chính trị làm nghĩa vụ quốc tế.",
      "Tổ chức chính trị cách mạng của thanh niên."
    ],
    answer: 1
  },
  {
    id: 24,
    question: "Qua Ninh và Vân Đình là các tác giả cuốn “Vấn đề dân cày” (1938) là bút danh của ai?",
    options: [
      "Võ Nguyên Giáp và Nguyễn Văn Cừ.",
      "Trường Chinh và Hà Huy Tập.",
      "Trường Chinh và Võ Nguyên Giáp.",
      "Võ Nguyên Giáp và Nguyễn Thị Minh Khai."
    ],
    answer: 2
  },
  {
    id: 25,
    question: "Chủ trương thành lập Ủy ban giải phóng dân tộc Việt Nam được thông qua tại:",
    options: [
      "Đại hội quốc dân (16/8/1945).",
      "Hội nghị toàn quốc của Đảng (14-15/8/1945).",
      "Hội nghị quân sự cách mạng Bắc Kỳ (15/5/1945).",
      "Hội nghị Ban Thường vụ Trung ương Đảng (9/3/1945)."
    ],
    answer: 0
  },
  {
    id: 26,
    question: "Lời kêu gọi: “Giờ quyết định cho vận mệnh dân tộc ta đã đến. Toàn quốc đồng bào hãy đứng dậy đem sức ta mà tự giải phóng cho ta” là của ai?",
    options: [
      "Hồ Chí Minh.",
      "Trường Chinh.",
      "Võ Nguyên Giáp.",
      "Phạm Văn Đồng."
    ],
    answer: 0
  },
  {
    id: 27,
    question: "“Phải thành thực hợp tác với nước Đại Nhật Bản trong sự kiến thiết nền Đại Đông Á” là tuyên bố của:",
    options: [
      "Chính phủ Bảo Đại - Trần Trọng Kim.",
      "Chính phủ Việt Nam Dân chủ Cộng hòa.",
      "Chính phủ Quốc gia Việt Nam.",
      "Chính phủ Việt Nam Cộng hòa."
    ],
    answer: 0
  },
  {
    id: 28,
    question: "Chủ trương nào KHÔNG CÓ trong Chỉ thị “Nhật – Pháp bắn nhau và hành động của chúng ta” (12/3/1945) của Đảng ta?",
    options: [
      "Thông qua 10 chính sách lớn của Việt Minh.",
      "Thay khẩu hiệu “đánh đuổi phát xít Nhật - Pháp” bằng khẩu hiệu “đánh đuổi phát xít Nhật”.",
      "Nêu khẩu hiệu “thành lập chính quyền cách mạng của nhân dân”.",
      "Phát động một cao trào kháng Nhật cứu nước."
    ],
    answer: 0
  },
  {
    id: 29,
    question: "Cao trào kháng Nhật cứu nước có đặc điểm:",
    options: [
      "Góp phần cùng phe Đồng minh tiêu diệt chủ nghĩa phát xít.",
      "Có chiến tranh du kích cục bộ và khởi nghĩa từng phần.",
      "Thúc đẩy lực lượng trung gian ngả hẳn về phía cách mạng.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 3
  },
  {
    id: 30,
    question: "Khẩu hiệu nào được nêu ra trong cao trào kháng Nhật cứu nước?",
    options: [
      "Đánh đuổi phát xít Nhật.",
      "Đánh đuổi Nhật, Pháp.",
      "Đánh đuổi Pháp, Nhật.",
      "Đánh đuổi đế quốc Pháp."
    ],
    answer: 0
  },
  {
    id: 31,
    question: "Trong cao trào kháng Nhật cứu nước, phong trào “Phá kho thóc, giải quyết nạn đói” đã diễn ra mạnh mẽ ở đâu?",
    options: [
      "Bắc bộ và Bắc Trung bộ.",
      "Trung du và miền núi Bắc bộ.",
      "Nam Trung bộ và Tây Nguyên.",
      "Đông Nam bộ và Tây Nam bộ."
    ],
    answer: 0
  },
  {
    id: 32,
    question: "Cao trào kháng Nhật cứu nước ở vùng thượng du và Trung du Bắc kỳ chủ yếu diễn ra với hình thức nào?",
    options: [
      "Chiến tranh du kích cục bộ.",
      "Tổng khởi nghĩa.",
      "Tổng công kích.",
      "Tổng tiến công và nổi dậy."
    ],
    answer: 0
  },
  {
    id: 33,
    question: "Cao trào kháng Nhật cứu nước ở các đô thị chủ yếu diễn ra với hình thức nào?",
    options: [
      "Vũ trang tuyên truyền, diệt ác trừ gian.",
      "Phá kho thóc của Nhật.",
      "Khởi nghĩa vũ trang.",
      "Biểu tình, bãi công, đình công."
    ],
    answer: 0
  },
  {
    id: 34,
    question: "Quốc dân Đại hội Tân Trào (8/1945) được triệu tập bởi:",
    options: [
      "Tổng bộ Việt Minh.",
      "Đảng Cộng sản Đông Dương.",
      "Hồ Chí Minh.",
      "Quốc tế Cộng sản."
    ],
    answer: 0
  },
  {
    id: 35,
    question: "Quốc dân Đại hội Tân Trào (8/1945) không quyết định nội dung nào?",
    options: [
      "Ban hành Lệnh Khởi nghĩa (Quân lệnh số I).",
      "Thông qua 10 chính sách lớn của Việt Minh.",
      "Lập Ủy ban giải phóng dân tộc Việt Nam.",
      "Quy định Quốc kỳ là cờ đỏ, sao vàng 5 cánh, Quốc ca là bài “Tiến quân ca”."
    ],
    answer: 0
  },
  {
    id: 36,
    question: "Đáp án nào sau đây KHÔNG PHẢI là điều kiện tạo nên thời cơ cách mạng chín muồi của Tổng khởi nghĩa Tháng Tám năm 1945 ở Việt Nam?",
    options: [
      "Phát xít Nhật đảo chính lật đổ Pháp ở Đông Dương.",
      "Đảng và quần chúng nhân dân đã sẵn sàng hành động.",
      "Lực lượng trung gian đã ngả hẳn về phía cách mạng.",
      "Phát xít Nhật đầu hàng quân Đồng minh không điều kiện."
    ],
    answer: 0
  },
  {
    id: 37,
    question: "Những địa phương giành được chính quyền sớm nhất trong Cách mạng Tháng Tám 1945 ở Việt Nam là:",
    options: [
      "Hải Dương, Bắc Giang, Hà Tĩnh, Quảng Nam.",
      "Cao Bằng, Bắc Cạn, Thái Nguyên, Tuyên Quang.",
      "Hải Dương, Bắc Giang, Thừa Thiên - Huế, Yên Bái.",
      "Bắc Giang, Hà Tĩnh, Hà Nội, Sài Gòn."
    ],
    answer: 0
  },
  {
    id: 38,
    question: "Khởi nghĩa thắng lợi ở đâu đã tạo điều kiện thuận lợi lớn cho quá trình Tổng khởi nghĩa Cách mạng Tháng Tám 1945 trên phạm vi cả nước?",
    options: [
      "Ở Hà Nội.",
      "Ở Thừa Thiên – Huế.",
      "Ở Sài Gòn.",
      "Ở Thái Nguyên."
    ],
    answer: 0
  },
  {
    id: 39,
    question: "Sau Cách mạng Tháng Tám năm 1945, Chủ tịch Hồ Chí Minh đánh giá tình hình Việt Nam như thế nào?",
    options: [
      "Vận mệnh dân tộc có những thách thức to lớn.",
      "Vận mệnh dân tộc \"như ngàn cân treo sợi tóc\".",
      "Vận mệnh dân tộc vô cùng khó khăn, nguy hiểm.",
      "Vận mệnh dân tộc vô cùng hiểm nghèo."
    ],
    answer: 1
  },
  {
    id: 40,
    question: "Điền từ còn trống trong Tuyên ngôn độc lập của nước Việt Nam Dân chủ Cộng hòa: “Pháp ….., Nhật ….., vua Bảo Đại …... Dân ta đã đánh đổ các xiềng xích thực dân gần 100 năm nay để gây nên nước Việt Nam độc lập. Dân ta lại đánh đổ chế độ quân chủ mấy mươi thế kỷ mà lập nên chế độ Dân chủ Cộng hòa”?",
    options: [
      "Chạy/ hàng/ thoái vị.",
      "Hàng/ chạy/ thoái vị.",
      "Thua/ đầu hàng/ thoái vị.",
      "Bại/ đầu hàng/ thoái vị."
    ],
    answer: 0
  },
  {
    id: 41,
    question: "Chủ trương và nhận thức mới của Đảng trong những năm 1936 - 1939 xác định kẻ thù nguy hại trước mắt của nhân dân Đông Dương là ai?",
    options: [
      "Chủ nghĩa phát xít.",
      "Chủ nghĩa đế quốc.",
      "Phong kiến.",
      "Bọn phản động thuộc địa và tay sai."
    ],
    answer: 3
  },
  {
    id: 42,
    question: "Phong trào đấu tranh sôi nổi nhất trong giai đoạn 1936 – 1939 là gì?",
    options: [
      "Đông Dương Đại hội.",
      "Xô Viết Nghệ Tĩnh.",
      "Phá kho thóc Nhật.",
      "Đòi Quyền sống đồng bào."
    ],
    answer: 0
  },
  {
    id: 43,
    question: "Để phù hợp với yêu cầu tập hợp lực lượng cách mạng trong những năm 1936-1939, Ban Chấp hành Trung ương Đảng quyết định thành lập mặt trận nào?",
    options: [
      "Mặt trận Liên Việt.",
      "Mặt trận Dân chủ Đông Dương.",
      "Mặt trận Việt Minh.",
      "Mặt trận dân tộc thống nhất phản đế Đông Dương."
    ],
    answer: 1
  },
  {
    id: 44,
    question: "Luận cương chính trị tháng 10/1930 xác định điều kiện cốt yếu cho thắng lợi của cách mạng Việt Nam là gì?",
    options: [
      "Sự lãnh đạo của Đảng Cộng sản.",
      "Chuẩn bị “võ trang bạo động” cho quần chúng.",
      "Tinh thần đoàn kết gắn bó với giai cấp vô sản thế giới.",
      "Lấy giai cấp vô sản là động lực chính của cách mạng."
    ],
    answer: 0
  },
  {
    id: 45,
    question: "Trong các điểm sau, điểm khác nhau giữa Cương lĩnh chính trị đầu tiên (tháng 2-1930) của Đảng và Luận cương chính trị tháng 10/1930 là gì?",
    options: [
      "Phương hướng chiến lược của cách mạng.",
      "Chủ trương tập hợp lực lượng cách mạng.",
      "Vai trò lãnh đạo cách mạng.",
      "Phương pháp cách mạng."
    ],
    answer: 1
  },
  {
    id: 46,
    question: "Văn kiện nào của Đảng xác định: Vạch ra nhiệm vụ đấu tranh trước mắt để khôi phục hệ thống tổ chức của Đảng và phong trào cách mạng, đặc biệt cần phải “gây dựng một đoàn thể bí mật, có kỷ luật nghiêm ngặt, cứng như sắt, vững như đồng, tức Đảng Cộng sản để hướng đạo quần chúng trên con đường giai cấp chiến đấu”?",
    options: [
      "Chương trình hành động của Đảng Cộng sản Đông Dương (6/1932).",
      "Cương lĩnh chính trị đầu tiên (2/1930).",
      "Luận cương chính trị (10/1930).",
      "Chỉ thị Nhật Pháp bắn nhau và hành động của chúng ta (3/1945)."
    ],
    answer: 0
  },
  {
    id: 47,
    question: "Hình thức tổ chức và đấu tranh trong giai đoạn 1936-1939 ở nước ta?",
    options: [
      "Công khai, hợp pháp.",
      "Nửa công khai, nửa hợp pháp.",
      "Bí mật, bất hợp pháp.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 3
  },
  {
    id: 48,
    question: "Đại hội lần thứ VII của Quốc tế Cộng sản (7/1935) bàn về vấn đề gì?",
    options: [
      "Giải quyết hậu quả của cuộc khủng hoảng kinh tế 1929-1933.",
      "Tiêu diệt chủ nghĩa đế quốc.",
      "Ngăn chặn chủ nghĩa phát xít.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 2
  },
  {
    id: 49,
    question: "Chủ trương chuyển hướng chỉ đạo chiến lược đặt nhiệm vụ giải phóng dân tộc lên hàng đầu của Đảng được bắt đầu từ Hội nghị Trung ương nào?",
    options: [
      "Hội nghị Trung ương lần thứ 5 (3/1938).",
      "Hội nghị Trung ương lần thứ 6 (11/1939).",
      "Hội nghị Trung ương lần thứ 7 (7/1940).",
      "Hội nghị Trung ương lần thứ 8 (5/1941)."
    ],
    answer: 1
  },
  {
    id: 50,
    question: "Từ tháng 9/1940, tại sao nhân dân Việt Nam rơi vào tình cảnh “một cổ hai tròng”?",
    options: [
      "Thực dân Pháp đầu hàng và câu kết với Nhật để thống trị và bóc lột nhân dân Đông Dương.",
      "Thực dân Pháp câu kết với thế lực phong kiến trong nước để thống trị và bóc lột nhân dân Đông Dương.",
      "Thực dân Pháp đầu hàng và câu kết với Mỹ để thống trị và bóc lột nhân dân Đông Dương.",
      "Thực dân Pháp câu kết với Anh để thống trị và bóc lột nhân dân Đông Dương."
    ],
    answer: 0
  },
  {
    id: 51,
    question: "Hội nghị toàn quốc của Đảng (8/1945) xác định nguyên tắc để chỉ đạo khởi nghĩa là gì?",
    options: [
      "Chiến tranh du kích, giải phóng từng vùng.",
      "Đánh nhanh, thắng nhanh.",
      "Đánh chiếm vùng thành thị, sau đó mở rộng đến vùng nông thôn.",
      "Tập trung, thống nhất và kịp thời, đánh chiếm những nơi chắc thắng."
    ],
    answer: 3
  },
  {
    id: 52,
    question: "Trước Cách mạng Tháng Tám 1945, tổ chức nào thực hiện nhiệm vụ của một Chính phủ lâm thời?",
    options: [
      "Ủy ban khởi nghĩa toàn quốc.",
      "Đảng Cộng sản Đông Dương.",
      "Ủy ban dân tộc giải phóng Việt Nam.",
      "Mặt trận Việt Minh."
    ],
    answer: 2
  },
  {
    id: 53,
    question: "Bài học nào được xác định là nguồn gốc sức mạnh của Cách mạng Tháng Tám năm 1945?",
    options: [
      "Lợi dụng mâu thuẫn trong hàng ngũ kẻ thù.",
      "Nắm vững nghệ thuật khởi nghĩa, nghệ thuật chọn đúng thời cơ.",
      "Toàn dân nổi dậy trên nền tảng khối liên minh công - nông.",
      "Giương cao ngọn cờ độc lập dân tộc, kết hợp đúng đắn hai nhiệm vụ chống đế quốc và chống phong kiến."
    ],
    answer: 2
  },
  {
    id: 54,
    question: "Tên gọi của các tổ chức quần chúng trong Mặt trận Việt Minh?",
    options: [
      "Hội Dân chủ.",
      "Hội Cứu quốc.",
      "Hội Phản đế.",
      "Hội Giải phóng."
    ],
    answer: 1
  },
  {
    id: 55,
    question: "Trước năm 1945, cùng với các cuộc khởi nghĩa Bắc Sơn và binh biến Đô Lương, cuộc đấu tranh nào là “tiếng súng báo hiệu cho cuộc khởi nghĩa toàn quốc, là bước đầu đấu tranh bằng võ lực của các dân tộc ở một nước Đông Dương”?",
    options: [
      "Khởi nghĩa Yên Thế.",
      "Khởi nghĩa Nam kỳ.",
      "Đông Dương Đại hội.",
      "Khởi nghĩa Thái Nguyên."
    ],
    answer: 1
  },
  {
    id: 56,
    question: "Hội nghị quân sự cách mạng Bắc Kỳ (4/1945) quyết định thống nhất các lực lượng vũ trang và lấy tên là gì?",
    options: [
      "Cứu quốc quân.",
      "Việt Nam giải phóng quân.",
      "Quân đội nhân dân Việt Nam.",
      "Vệ quốc quân."
    ],
    answer: 1
  },
  {
    id: 57,
    question: "Chỉ thị “Nhật – Pháp bắn nhau và hành động của chúng ta” dự kiến thời cơ tổng khởi nghĩa là khi nào?",
    options: [
      "Khi quân Đồng minh kéo vào Đông Dương.",
      "Trước khi kết thúc Chiến tranh thế giới thứ II.",
      "Sau khi kết thúc Chiến tranh thế giới thứ II.",
      "Trước khi quân Đồng minh kéo vào Đông Dương."
    ],
    answer: 0
  },
  {
    id: 58,
    question: "Để làm tiền đề cho cuộc Tổng khởi nghĩa Tháng 8 năm 1945, Chỉ thị “Nhật - Pháp bắn nhau và hành động của chúng ta” đã đề ra chủ trương gì?",
    options: [
      "Phát động tổng khởi nghĩa.",
      "Phát động khởi nghĩa từng phần.",
      "Phát động cao trào kháng Nhật cứu nước.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 2
  },
  {
    id: 59,
    question: "Bài học kinh nghiệm hàng đầu trong đường lối cách mạng của Đảng được rút ra từ Cách mạng Tháng Tám năm 1945?",
    options: [
      "Lợi dụng mâu thuẫn trong hàng ngũ kẻ thù.",
      "Nắm vững nghệ thuật khởi nghĩa, nghệ thuật chọn đúng thời cơ.",
      "Toàn dân nổi dậy trên nền tảng khối liên minh công - nông.",
      "Giương cao ngọn cờ độc lập dân tộc, kết hợp và giải quyết đúng đắn hai nhiệm vụ chống đế quốc và chống phong kiến."
    ],
    answer: 3
  },
  {
    id: 60,
    question: "Mục đích chính của quân Anh vào miền Nam Việt Nam năm 1945 là gì?",
    options: [
      "Xâm lược Việt Nam.",
      "Đánh quân Pháp.",
      "Giúp thực dân Pháp quay trở lại xâm lược nước ta.",
      "Giải tán chính quyền thân Nhật Trần Trọng Kim."
    ],
    answer: 2
  },
  {
    id: 61,
    question: "Quyết định đặt tên nước là Việt Nam Dân chủ Cộng hòa, quy định quốc kỳ, quốc ca được đưa ra tại hội nghị/đại hội nào?",
    options: [
      "Hội nghị mở rộng của Ban Thường vụ Trung ương Đảng (9/3/1945).",
      "Hội nghị toàn quốc của Đảng (từ 13 đến 15/8/1945).",
      "Hội nghị quân sự cách mạng Bắc Kỳ (15/4/1945).",
      "Đại hội đại biểu quốc dân (còn gọi là Quốc dân đại hội) (16/8/1945)."
    ],
    answer: 3
  },
  {
    id: 62,
    question: "Hiệp ước Hoa – Pháp (28/2/1946) được ký kết ở đâu?",
    options: [
      "Paris.",
      "Trùng Khánh.",
      "Hương Cảng.",
      "Ma Cao."
    ],
    answer: 1
  },
  {
    id: 63,
    question: "Sự kiện nào mở đầu cho sự hoà hoãn giữa Việt Nam và Pháp sau Cách mạng Tháng Tám năm 1945?",
    options: [
      "Pháp ngừng bắn ở miền Nam.",
      "Việt Nam nhân nhượng với Pháp một số quyền lợi ở miền Bắc.",
      "Hồ Chí Minh sang thăm nước Pháp.",
      "Ký kết Hiệp định Sơ bộ ngày 6-3-1946 giữa Việt Nam với Pháp."
    ],
    answer: 3
  },
  {
    id: 64,
    question: "Trong chỉ thị Kháng chiến kiến quốc, Đảng ta đưa ra nguyên tắc gì để đấu tranh với thực dân Pháp?",
    options: [
      "Độc lập về chính trị, nhân nhượng về kinh tế, văn hóa.",
      "Độc lập về chính trị, nhân nhượng về văn hóa.",
      "Độc lập về kinh tế, nhân nhượng về chính trị.",
      "Độc lập về chính trị, nhân nhượng về kinh tế."
    ],
    answer: 3
  },
  {
    id: 65,
    question: "Kết quả lớn nhất mà quân dân ta đạt được trong chiến dịch Việt Bắc – Thu Đông năm 1947 là:",
    options: [
      "Tiêu diệt nhiều sinh lực địch.",
      "Làm phá sản kế hoạch “đánh nhanh thắng nhanh”, buộc địch chuyển sang đánh lâu dài với ta.",
      "Bộ đội chủ lực của ta trưởng thành hơn trong chiến đấu.",
      "Bảo vệ vững chắc căn cứ địa Việt Bắc."
    ],
    answer: 1
  },
  {
    id: 66,
    question: "Sắc lệnh số 17/SL (ngày 8/9/1945) thành lập Nha Bình dân học vụ nhằm:",
    options: [
      "Chăm lo đời sống nhân dân.",
      "Giáo dục tinh thần yêu nước và ý thức cách mạng cho nhân dân.",
      "Chống các tệ nạn xã hội như rượu chè, cờ bạc, nghiện hút…",
      "Chăm lo công cuộc chống nạn mù chữ."
    ],
    answer: 3
  },
  {
    id: 67,
    question: "Phong trào mà Đảng ta đã vận động nhân dân thực hiện để chống nạn mù chữ sau Cách mạng Tháng Tám năm 1945 là gì?",
    options: [
      "Xây dựng nếp sống văn hóa mới.",
      "Bình dân học vụ.",
      "Bài trừ các tệ nạn xã hội.",
      "Xoá bỏ văn hóa thực dân nô dịch phản động."
    ],
    answer: 1
  },
  {
    id: 68,
    question: "Ngày 23/9/1945, nhân dân Nam Bộ đứng lên kháng chiến với tinh thần gì?",
    options: [
      "“Thà chết tự do còn hơn sống nô lệ”.",
      "“Quyết tử cho Tổ quốc quyết sinh”.",
      "Vì miền Nam “Thành đồng Tổ quốc”.",
      "“Dậy mà đi hỡi đồng bào ơi!”."
    ],
    answer: 0
  },
  {
    id: 69,
    question: "Để gạt mũi nhọn tấn công của kẻ thù, Đảng ta đã tuyên bố tự giải tán vào thời gian nào và lập ra tổ chức gì để tiếp tục công khai tuyên truyền đường lối của Đảng?",
    options: [
      "02/09/1945 - Hội Nghiên cứu Chủ nghĩa Mác.",
      "25/11/1945 - Hội Nghiên cứu Chủ nghĩa Mác - Lênin.",
      "03/02/1946 - Hội Nghiên cứu Chủ nghĩa Mác – Lênin ở Đông Dương.",
      "11/11/1945 - Hội Nghiên cứu Chủ nghĩa Mác ở Đông Dương."
    ],
    answer: 3
  },
  {
    id: 70,
    question: "Khó khăn nào đe dọa trực tiếp đến nền độc lập của Việt Nam sau Cách mạng Tháng Tám năm 1945?",
    options: [
      "Chính quyền cách mạng non trẻ.",
      "Kinh tế kiệt quệ và nạn đói hoành hành.",
      "Hơn 90% dân số không biết chữ.",
      "Các thế lực đế quốc và phản động bao vây, chống phá."
    ],
    answer: 3
  },
  {
    id: 71,
    question: "Kế hoạch Đơ Lat Đơ Tátxinhi (Jean de Lattre de Tassigny) đã làm cho cuộc kháng chiến của ta gặp khó khăn ở khu vực nào?",
    options: [
      "Căn cứ địa Việt Bắc.",
      "Vùng tự do.",
      "Vùng sau lưng địch.",
      "Liên khu V và Nam bộ."
    ],
    answer: 2
  },
  {
    id: 72,
    question: "Điểm mấu chốt của Kế hoạch Nava năm 1953 của thực dân Pháp là:",
    options: [
      "Binh lực mạnh.",
      "Binh lực mạnh kết hợp với không quân.",
      "Dàn đều lực lượng khắp Việt Nam.",
      "Tập trung binh lực."
    ],
    answer: 3
  },
  {
    id: 73,
    question: "Âm mưu của Pháp – Mỹ khi xây dựng tập đoàn cứ điểm Điện Biên Phủ là gì?",
    options: [
      "Thu hút và tiêu diệt bộ đội chủ lực của Việt Nam.",
      "Bảo vệ vùng Tây Bắc.",
      "Giành lại thế chủ động tại rừng núi Tây Bắc.",
      "Ngăn chặn sự liên lạc giữa Việt Nam với Lào."
    ],
    answer: 0
  },
  {
    id: 74,
    question: "Phương châm tác chiến của ta trong chiến dịch Điện Biên Phủ là gì?",
    options: [
      "Đánh nhanh, thắng nhanh.",
      "Đánh thần tốc, táo bạo, chắc thắng.",
      "Đánh thần tốc, táo bạo.",
      "Đánh chắc, tiến chắc."
    ],
    answer: 3
  },
  {
    id: 75,
    question: "Sự kiện nào trong năm 1945 – 1946 khẳng định chính quyền dân chủ nhân dân được củng cố, nền móng của chế độ mới được xây dựng ở nước ta?",
    options: [
      "Tổng tuyển cử trong cả nước 6/1/1946.",
      "Bầu cử Hội đồng nhân dân các cấp.",
      "Thành lập Ủy ban hành chính các cấp.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 3
  },
  {
    id: 76,
    question: "Chính phủ ta đã đồng ý nhân nhượng thêm cho Pháp một số quyền lợi nào khi ký Tạm ước 14/9/1946?",
    options: [
      "Một số quyền lợi về kinh tế và văn hoá.",
      "Chấp nhận cho Pháp đưa 15.000 quân ra Bắc.",
      "Một số quyền lợi về chính trị và quân sự.",
      "Một số quyền lợi về kinh tế và quân sự."
    ],
    answer: 0
  },
  {
    id: 77,
    question: "Chính phủ ta đã nhân nhượng với quân đội và tay sai của Tưởng sau Cách mạng Tháng Tám 1945 như thế nào?",
    options: [
      "Chấp nhận tiêu tiền Trung Quốc; cung cấp lương thực, thực phẩm cần thiết cho 20 vạn quân Tưởng.",
      "Chấp nhận mở rộng thành phần đại biểu Quốc hội, đồng ý bổ sung thêm 70 đại biểu Quốc hội không qua bầu cử cho những người thuộc tổ chức tay sai của quân Tưởng.",
      "Cải tổ, mở rộng thành phần Chính phủ liên hiệp, trong đó có nhiều ghế Bộ trưởng cho những người thuộc tổ chức tay sai của quân Tưởng.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 3
  },
  {
    id: 78,
    question: "Lời kêu gọi nào dưới đây của Chủ tịch Hồ Chí Minh nhằm giải quyết nạn đói sau Cách mạng Tháng Tám 1945?",
    options: [
      "Không một tấc đất bỏ hoang.",
      "Tấc đất, tấc vàng.",
      "Tăng gia sản xuất! Tăng gia sản xuất ngay! Tăng gia sản xuất nữa!",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 3
  },
  {
    id: 79,
    question: "Nhằm khắc phục khó khăn về tài chính sau Cách mạng Tháng Tám 1945, Chính phủ và Chủ tịch Hồ Chí Minh đã tổ chức, phát động nhân dân tham gia phong trào nào?",
    options: [
      "“Ngày đồng tâm”.",
      "“Tuần lễ vàng”.",
      "“Tấc đất, tấc vàng”.",
      "“Nhường cơm, xẻ áo”."
    ],
    answer: 1
  },
  {
    id: 80,
    question: "“Quyết tử cho Tổ quốc quyết sinh” là lời khen ngợi của Chủ tịch Hồ Chí Minh đối với tổ chức nào?",
    options: [
      "Trung đoàn Thủ đô.",
      "Vệ quốc quân.",
      "Việt Nam giải phóng quân.",
      "Đội cứu quốc quân."
    ],
    answer: 0
  },
  {
    id: 81,
    question: "Điền từ còn thiếu trong “Lời kêu gọi toàn quốc kháng chiến” của Chủ tịch Hồ Chí Minh (19/12/1946): “Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng ….., thực dân Pháp càng ….., vì chúng quyết tâm ….. một lần nữa!”?",
    options: [
      "Nhân nhượng/ lấn tới/ cướp nước ta.",
      "Nhân nhượng/ sấn tới/ chiếm nước ta.",
      "Nhẫn nhịn/ lấn tới/ chiếm nước ta.",
      "Nhẫn nhịn/ sấn tới/ cướp nước ta."
    ],
    answer: 0
  },
  {
    id: 82,
    question: "Đường lối kháng chiến chống Pháp “toàn dân, toàn diện, trường kì, tự lực cánh sinh và tranh thủ sự ủng hộ của quốc tế” đề ra trong văn kiện nào?",
    options: [
      "Chỉ thị “Toàn dân kháng chiến” của Ban Thường vụ Trung ương Đảng (12/12/1946).",
      "“Lời kêu gọi toàn quốc kháng chiến” của Chủ tịch Hồ Chí Minh (19/12/1946).",
      "Tác phẩm “Kháng chiến nhất định thắng lợi” của Trường Chinh (8/1947).",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 3
  },
  {
    id: 83,
    question: "Để ghi nhận tinh thần chiến đấu quả cảm của nhân dân Nam Bộ sau ngày 2/9/1945, Chủ tịch Hồ Chí Minh đã thay mặt Chính phủ phong tặng danh hiệu gì cho đồng bào miền Nam?",
    options: [
      "“Thành đồng Tổ quốc”.",
      "“Miền Nam gian khổ anh hùng”.",
      "“Chân đồng vai sắt, đánh giỏi, bắn trúng”.",
      "“Miền Nam đi trước về sau”."
    ],
    answer: 0
  },
  {
    id: 84,
    question: "Đảng ta đã phát động phong trào gì để ủng hộ nhân lực cho Nam Bộ kháng chiến chống Pháp từ ngày 23/9/1945?",
    options: [
      "“Vì miền Nam anh dũng”.",
      "“Tất cả vì miền Nam ruột thịt”.",
      "“Thóc không thiếu một cân, quân không thiếu một người”.",
      "“Xẻ dọc Trường Sơn đi cứu nước”."
    ],
    answer: 1
  },
  {
    id: 85,
    question: "Tổng chỉ huy quân đội Việt Nam trong chiến dịch Điện Biên Phủ năm 1954 là:",
    options: [
      "Võ Nguyên Giáp.",
      "Nguyễn Tuân.",
      "Hồ Chí Minh.",
      "Trường Chinh."
    ],
    answer: 0
  },
  {
    id: 86,
    question: "Theo Hiệp định Giơ-ne-vơ năm 1954 về Đông Dương, Việt Nam sẽ thống nhất đất nước bằng con đường:",
    options: [
      "Tổng tuyển cử tự do trong cả nước dưới sự giám sát của một Ủy ban quốc tế.",
      "Thỏa thuận giữa chính quyền hai bên để sát nhập 2 miền sau khi Pháp rút hết.",
      "Trưng cầu dân ý hai miền để xác định việc thống nhất sẽ diễn ra bằng cách thức nào.",
      "Trưng cầu ý kiến của nhân dân Nam Bộ để xác định tương lai của miền Nam Việt Nam."
    ],
    answer: 0
  },
  {
    id: 87,
    question: "Ai là trưởng đoàn đại biểu Việt Nam đến dự Hội nghị Giơ-ne-vơ năm 1954 về Đông Dương?",
    options: [
      "Nguyễn Duy Trinh.",
      "Phạm Văn Đồng.",
      "Xuân Thuỷ.",
      "Nguyễn Thị Bình."
    ],
    answer: 1
  },
  {
    id: 88,
    question: "Sau thất bại ở Biên giới Thu - Đông năm 1950, thực dân Pháp đã:",
    options: [
      "Nhờ Mỹ can thiệp vào Đông Dương.",
      "Rút quân đội khỏi Đông Dương.",
      "Thực hiện kế hoạch Đờ Lát đơ Tátxinhi.",
      "Tiếp tục đánh lên Việt Bắc."
    ],
    answer: 2
  },
  {
    id: 89,
    question: "Mục tiêu chủ yếu của Pháp khi thực hiện kế hoạch Đờ Lát đơ Tátxinhi (1950) là:",
    options: [
      "Tiêu diệt nhanh chóng quân chủ lực của ta.",
      "Nhanh chóng kết thúc chiến tranh ở Đông Dương.",
      "Củng cố cho chính quyền thực dân Pháp ở Đông Dương.",
      "Giữ vững thế chủ động của Pháp trên chiến trường Đông Dương."
    ],
    answer: 1
  },
  {
    id: 90,
    question: "Sự kiện nào sau đây khiến Đảng ta thay đổi chiến lược từ hoà hoãn với Tưởng để chống Pháp sang hòa hoãn với Pháp để đuổi Tưởng?",
    options: [
      "Pháp mở đầu chiến tranh xâm lược Việt Nam lần hai (23/9/1945).",
      "Hiệp ước Hoa - Pháp được kí kết (28/2/1946).",
      "Hiệp định Sơ bộ Việt - Pháp được kí kết (6/3/1946).",
      "Tạm ước Việt - Pháp được kí kết (14/9/1946)."
    ],
    answer: 1
  },
  {
    id: 91,
    question: "Từ sau chiến dịch Việt Bắc Thu - Đông 1947, thực dân Pháp tăng cường thực hiện chính sách gì ở Việt Nam?",
    options: [
      "Mở rộng địa bàn chiếm đóng khắp cả nước.",
      "Phòng ngự đồng bằng Bắc Bộ.",
      "Dùng người Việt đánh người Việt, lấy chiến tranh nuôi chiến tranh.",
      "Tập trung quân Âu Phi, mở cuộc tấn công lên Việt Bắc lần thứ hai."
    ],
    answer: 2
  },
  {
    id: 92,
    question: "Chiến thắng nào trong kháng chiến chống thực dân Pháp (1945-1954) có ý nghĩa làm xoay chuyển cục diện Đông Dương?",
    options: [
      "Chiến dịch Hòa Bình (1951 – 1952).",
      "Chiến dịch Việt Bắc thu - đông 1947.",
      "Chiến dịch Điện Biên Phủ 1954.",
      "Chiến dịch Biên giới thu - đông 1950."
    ],
    answer: 2
  },
  {
    id: 93,
    question: "Những câu thơ sau nói đến chiến thắng lịch sử nào của dân tộc trong cuộc kháng chiến chống Pháp (1945-1954): \"Năm mươi sáu ngày đêm khoét núi, ngủ hầm/ mưa dầm, cơm vắt/ Máu trộn bùn non/ Gan không núng, chí không mòn!\"?",
    options: [
      "Chiến dịch Việt Bắc Thu - Đông năm 1947.",
      "Chiến dịch Biên giới Thu - Đông năm 1950.",
      "Cuộc tiến công chiến lược Đông - Xuân 1953-1954.",
      "Chiến dịch Điện Biên Phủ năm 1954."
    ],
    answer: 3
  },
  {
    id: 94,
    question: "Điểm tương đồng về mục tiêu mở các chiến dịch trong kháng chiến chống thực dân Pháp (1945-1954) của quân và dân Việt Nam là:",
    options: [
      "Mở rộng căn cứ địa Việt Bắc.",
      "Tiêu diệt một bộ phận quan trọng sinh lực địch.",
      "Giành quyền chủ động trên chiến trường chính Bắc Bộ.",
      "Phá vỡ âm mưu bình định, lấn chiếm của Pháp."
    ],
    answer: 1
  },
  {
    id: 95,
    question: "Sau Hội nghị Bộ Chính trị đặc biệt (3/1964), một phong trào thi đua của nhân dân miền Bắc để hưởng ứng Lời kêu gọi của Chủ tịch Hồ Chí Minh đã ra đời, đó là:",
    options: [
      "Mỗi người làm việc bằng hai để đền đáp lại cho đồng bào miền Nam ruột thịt.",
      "Ba sẵn sàng.",
      "Ba đảm đang.",
      "Thóc không thiếu một cân, quân không thiếu một người."
    ],
    answer: 0
  },
  {
    id: 96,
    question: "Chiến thắng quân sự đầu tiên của Quân Giải phóng miền Nam Việt Nam đánh bại chiến thuật “trực thăng vận” và “thiết xa vận” của đế quốc Mỹ là:",
    options: [
      "Chiến thắng Ấp Bắc (1/1963).",
      "Chiến thắng Bình Giã (12/1964).",
      "Chiến thắng An Lão (12/1964).",
      "Chiến thắng Đồng Xoài (7/1965)."
    ],
    answer: 0
  },
  {
    id: 97,
    question: "Cơ quan trực tiếp lãnh đạo, chỉ đạo phong trào cách mạng miền Nam Việt Nam trong thời kỳ kháng chiến chống Mỹ là:",
    options: [
      "Trung ương Cục miền Nam.",
      "Mặt trận Dân tộc giải phóng miền Nam Việt Nam.",
      "Chính phủ cách mạng lâm thời Cộng hòa miền Nam Việt Nam.",
      "Mặt trận Tổ quốc Việt Nam."
    ],
    answer: 0
  },
  {
    id: 98,
    question: "Phong trào thi đua tiêu biểu cho lòng yêu nước, nhiệt huyết cách mạng của thế hệ thanh niên miền Bắc trong thời kỳ kháng chiến chống Mỹ là:",
    options: [
      "Phong trào “Ba sẵn sàng”.",
      "Phong trào “Năm xung phong”.",
      "Phong trào “Nhằm thẳng quân thù mà bắn”.",
      "Phong trào “Tuổi trẻ giữ nước”."
    ],
    answer: 0
  },
  {
    id: 99,
    question: "Trước cuộc Tổng tiến công và nổi dậy Tết Mậu Thân năm 1968, Quân giải phóng miền Nam Việt Nam đã tiến hành cuộc nghi binh chiến lược tại:",
    options: [
      "Đường 9 Khe Sanh (Quảng Trị).",
      "Vạn Tường (Quảng Ngãi).",
      "Núi Thành (Quảng Nam).",
      "An Lão (Bình Định)."
    ],
    answer: 0
  },
  {
    id: 100,
    question: "Thắng lợi chiến lược mà Việt Nam đạt được trong cuộc Tổng tiến công và nổi dậy Tết Mậu Thân năm 1968 là:",
    options: [
      "Buộc Mỹ phải chấp nhận đàm phán để kết thúc chiến tranh.",
      "Buộc Mỹ phải tuyên bố ngừng ném bom đánh phá miền Bắc.",
      "Thúc đẩy phong trào phản đối chiến tranh Việt Nam ngay tại nước Mỹ.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 3
  }
];
