export const projects = [
  {
    slug: "tep-tin",
    title: "Quản lý tệp và thư mục",
    tool: "File Explorer",
    goal: "Tổ chức tài liệu để dễ tìm, sao chép và khôi phục đúng phiên bản.",
    method:
      "Tôi tạo thư mục thực hành, đổi GhiChu.txt thành GhiChuQuanTrong.txt rồi thử sao chép và di chuyển tệp vào TaiLieu.",
    result:
      "Khi sao chép, bản gốc vẫn ở vị trí cũ. Khi di chuyển, tôi cần kiểm tra thư mục đích trước khi dọn các bản thừa.",
    heading: "Các thao tác trong bài",
    images: [
      ["1-9", "Thư mục TaiLieu và tệp ghi chú"],
      ["1-14", "Di chuyển tệp trong File Explorer"],
    ],
  },
  {
    slug: "tra-cuu",
    title: "Đánh giá nguồn học thuật",
    tool: "Google Scholar",
    goal: "Tìm tài liệu về bảo vệ dữ liệu cá nhân trong thương mại điện tử tại Việt Nam.",
    method:
      "Tôi kết hợp từ khóa bằng toán tử AND rồi xem xét tác giả, nơi xuất bản, phương pháp, trích dẫn và thời điểm công bố.",
    result:
      "Trong 10 nguồn, tôi xếp 5 nguồn ở mức A, 4 ở mức B và 1 ở mức C. Bảng dưới ghi lại đánh giá trong bài tập, cần đối chiếu bản gốc trước khi trích dẫn.",
    heading: "Truy vấn và danh mục trong bài",
    images: [],
  },
  {
    slug: "prompt",
    title: "Viết prompt cho học tập",
    tool: "AI hội thoại",
    goal: "Thử ba mức độ chi tiết của câu lệnh khi tóm tắt, giải thích khái niệm và tạo câu hỏi ôn tập.",
    method:
      "Tôi bắt đầu bằng một yêu cầu ngắn, sau đó bổ sung đối tượng đọc, tiêu chí và ví dụ đầu ra.",
    result:
      "Yêu cầu nêu cả phương pháp và hạn chế giúp tôi dễ nhận ra phần nào còn thiếu trong bản tóm tắt.",
    heading: "Từ yêu cầu ngắn đến hướng dẫn cụ thể",
    images: [
      ["3-2", "Phản hồi của AI khi thử câu lệnh"],
      ["3-3", "Đối chiếu cách viết prompt"],
    ],
  },
  {
    slug: "hop-tac",
    title: "Điều phối dự án nhóm",
    tool: "Trello · Google Drive",
    goal: "Cùng năm thành viên chuẩn bị nội dung truyền thông cho chiến dịch ra mắt sản phẩm trong một tuần.",
    method:
      "Tôi phụ trách điều phối tiến độ, quản lý kho tài liệu và biên tập nội dung chính. Nhóm dùng bảng công việc để theo dõi từng đầu việc.",
    result:
      "Việc tách trạng thái công việc giúp tôi biết nội dung nào đang chờ góp ý và nội dung nào có thể chuyển sang biên tập.",
    heading: "Phần việc cá nhân",
    images: [["4-2", "Bảng theo dõi tiến độ nhóm trên Trello"]],
  },
  {
    slug: "sang-tao",
    title: "Cẩm nang pháp luật",
    tool: "Gemini · ChatGPT · Canva",
    goal: "Giúp sinh viên phân biệt cầm cố, thế chấp và cầm giữ tài sản qua một ấn phẩm trực quan.",
    method:
      "Tôi so sánh hai bản thảo AI, chọn thuật ngữ, tạo minh họa và chỉnh bố cục trên Canva.",
    result:
      "Tôi dùng ba tình huống minh họa để người đọc dễ nhận ra ai đang giữ tài sản trong mỗi trường hợp.",
    heading: "Nhật ký biên tập",
    images: [
      ["5-6", "Cẩm nang pháp luật trên Canva"],
      ["5-3", "Ba tình huống minh họa"],
    ],
  },
  {
    slug: "liem-chinh",
    title: "Liêm chính khi dùng AI",
    tool: "Google Gemini",
    goal: "Xác định giới hạn hỗ trợ của AI khi nghiên cứu và viết bài luật.",
    method:
      "Tôi đối chiếu câu trả lời về các biện pháp bảo đảm với văn bản luật, sửa thuật ngữ và ghi lại phần AI hỗ trợ.",
    result:
      "Tôi đúc kết sáu nguyên tắc cá nhân để áp dụng cho các bài nghiên cứu sau.",
    heading: "Sáu nguyên tắc của tôi",
    images: [["6-2", "Infographic về sử dụng AI có trách nhiệm"]],
  },
].map((p, i) => ({
  ...p,
  id: i + 1,
  number: "0" + (i + 1),
}));
export type Project = (typeof projects)[number];
