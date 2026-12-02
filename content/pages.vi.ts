// Nội dung các trang con (tiếng Việt). Chỉ ghi những điều đã được xác minh hoặc nói rõ là chưa có.
// Không có email, số điện thoại, địa chỉ, giá, số liệu khách hàng hay URL Beta: các mục đó chờ Owner cung cấp (D-021-1…4).
import type { Page, PageSlug, PagesCommon } from "./page-types";

export const pagesCommon: PagesCommon = {
  statusLabels: {
    available: "Đang hoạt động",
    closedBeta: "Beta kín",
    comingSoon: "Sắp ra mắt",
    planned: "Đang lên kế hoạch",
    unavailable: "Tạm thời chưa khả dụng",
  },
  statusLegend: {
    available: "Mở cho người dùng theo phạm vi đã công bố.",
    closedBeta: "Đang thử nghiệm có kiểm soát với nhóm được mời; chưa mở công khai.",
    comingSoon: "Đang được hoàn thiện, chưa mở cho người dùng.",
    planned: "Nằm trong định hướng, chưa có bản dùng thử.",
    unavailable: "Từng hoặc sẽ cung cấp nhưng hiện tạm dừng.",
  },
  home: "Về trang chủ",
  skip: "Bỏ qua, tới nội dung chính",
};

export const pagesVi: Record<PageSlug, Page> = {
  products: {
    meta: {
      title: "Sản phẩm — Hi Daniel!",
      description:
        "Các sản phẩm trong hệ sinh thái Hi Daniel! và tình trạng hiện tại của từng sản phẩm: Dan Platform (gồm module PLAY) và 05 công cụ lớn: LMS, Insight, Studio, Live, Access.",
    },
    eyebrow: "Hệ sinh thái",
    title: "Các sản phẩm của Hi Daniel!",
    subtitle: "Mỗi sản phẩm có một nhãn tình trạng rõ ràng, để bạn biết cái gì dùng được ngay và cái gì còn đang hoàn thiện.",
    sections: [
      {
        id: "dan-platform",
        title: "Sản phẩm",
        cards: [
          {
            title: "Dan Platform",
            status: "closedBeta",
            text: "Nền tảng quản lý đào tạo và tương tác cho giáo viên, giảng viên và đơn vị đào tạo: lớp học, bài kiểm tra, khảo sát, biểu quyết, thảo luận và trò chơi tương tác.",
            points: ["Dan Training · Dan Survey · Dan Polling · Dan Discussion · Dan Gamification", "Người chơi vào phòng bằng mã PIN hoặc mã QR", "Dan PLAY: module trò chơi tương tác nằm trong Dan Platform (sắp ra mắt)"],
            caption: "Giới hạn hiện tại: chưa mở công khai; chưa kiểm chứng ở quy mô lớp rất đông.",
          },
          {
            title: "Hi Daniel! LIVE",
            status: "comingSoon",
            text: "Hỗ trợ buổi học trực tuyến theo liên kết (Zoom, Google Meet) kèm bảng xếp hạng thời gian thực trong lớp.",
            caption: "Giới hạn hiện tại: LIVE chưa phải nền tảng video riêng; chưa có bảng trắng hay ghi hình tích hợp.",
          },
          {
            title: "Hi Daniel! STUDIO",
            status: "comingSoon",
            text: "Công cụ soạn nội dung có trợ lý AI, bắt đầu từ việc tạo câu hỏi trắc nghiệm.",
            caption: "Giới hạn hiện tại: chưa xuất được gói SCORM hay PDF.",
          },
          {
            title: "Hi Daniel! Insight",
            status: "planned",
            text: "Một trong 05 công cụ lớn: phân tích dữ liệu học tập cho giáo viên và nhà trường. Chưa mở; sẽ chỉ ra mắt sau khi hoàn tất các hạng mục an toàn dữ liệu.",
          },
          {
            title: "Hi Daniel! Access",
            status: "planned",
            text: "Một trong 05 công cụ lớn, đang được hoàn thiện. Chi tiết sẽ được công bố khi sẵn sàng.",
          },
          {
            title: "Hi Daniel! LMS",
            status: "planned",
            text: "Hệ thống quản lý học tập: khóa học, bài học, bài tập và theo dõi tiến độ. Chưa mở công khai.",
            href: "/lms/",
            linkLabel: "Xem trang LMS",
          },
        ],
      },
      {
        title: "Ý nghĩa các nhãn tình trạng",
        cards: [
          { title: "Đang hoạt động", status: "available", text: "Mở cho người dùng theo phạm vi đã công bố." },
          { title: "Beta kín", status: "closedBeta", text: "Đang thử nghiệm có kiểm soát với nhóm được mời; chưa mở công khai." },
          { title: "Sắp ra mắt", status: "comingSoon", text: "Đang được hoàn thiện, chưa mở cho người dùng." },
          { title: "Đang lên kế hoạch", status: "planned", text: "Nằm trong định hướng, chưa có bản dùng thử." },
          { title: "Tạm thời chưa khả dụng", status: "unavailable", text: "Từng hoặc sẽ cung cấp nhưng hiện tạm dừng." },
        ],
      },
    ],
    cta: { label: "Tìm hiểu về Beta", href: "/beta/" },
  },

  solutions: {
    meta: {
      title: "Giải pháp — Hi Daniel!",
      description: "Hi Daniel! hỗ trợ trường học, trung tâm đào tạo, doanh nghiệp và giáo viên tự do tổ chức đào tạo và tương tác lớp học.",
    },
    eyebrow: "Giải pháp",
    title: "Dành cho người dạy và người tổ chức đào tạo.",
    subtitle: "Cùng một hệ sinh thái, nhìn từ nhu cầu của từng nhóm. Tình trạng từng sản phẩm xem ở trang Sản phẩm.",
    sections: [
      {
        cards: [
          {
            title: "Trường học",
            text: "Quản lý lớp, kiểm tra nhanh trên lớp, khảo sát ý kiến và tạo không khí thi đua lành mạnh trong giờ học.",
            points: ["Dan Platform: lớp học, bài kiểm tra, khảo sát", "Dan PLAY: học qua trò chơi, module trong Dan Platform (sắp ra mắt)"],
            href: "/products/",
            linkLabel: "Xem sản phẩm",
          },
          {
            title: "Trung tâm đào tạo",
            text: "Tổ chức khóa học, danh sách học viên và các hoạt động tương tác để giữ học viên tham gia.",
            points: ["Dan Platform: chương trình, lớp, học viên", "LMS: khóa học trực tuyến (đang lên kế hoạch)"],
            href: "/products/",
            linkLabel: "Xem sản phẩm",
          },
          {
            title: "Doanh nghiệp",
            text: "Đào tạo nội bộ có khảo sát, biểu quyết và thảo luận nhóm ngay trong buổi tập huấn.",
            points: ["Dan Platform: khảo sát, biểu quyết, thảo luận"],
            href: "/products/",
            linkLabel: "Xem sản phẩm",
          },
          {
            title: "Giáo viên tự do",
            text: "Công cụ gọn để chạy câu hỏi nhanh và trò chơi tương tác với lớp của riêng bạn.",
            points: ["Dan Platform: Dan Gamification, Dan Polling", "STUDIO: soạn câu hỏi có AI (sắp ra mắt)"],
            href: "/products/",
            linkLabel: "Xem sản phẩm",
          },
        ],
      },
      {
        notice: {
          title: "Triển khai cho tổ chức của bạn",
          text: "Chúng tôi chưa công bố gói dịch vụ hay quy trình triển khai chính thức. Kênh liên hệ sẽ xuất hiện ở trang Liên hệ khi sẵn sàng.",
        },
      },
    ],
    cta: { label: "Xem trang Liên hệ", href: "/contact/" },
  },

  pricing: {
    meta: { title: "Bảng giá — Hi Daniel!", description: "Bảng giá V1.0 của Hi Daniel!: Free, Plus, Pro, Ultra và Enterprise." },
    eyebrow: "Bảng giá",
    title: "Bảng giá V1.0",
    subtitle: "Năm gói: Free, Plus, Pro, Ultra và Enterprise.",
    sections: [
      { id: "plans", cards: [] },
      {
        notice: {
          title: "Quyền lợi chi tiết từng gói",
          text: "Các gói chưa mở đăng ký công khai và chi tiết quyền lợi từng gói chưa được công bố. Nội dung này sẽ được cập nhật tại đây khi sẵn sàng. Giá ghi theo tháng.",
        },
      },
    ],
    cta: { label: "Tìm hiểu về Beta", href: "/beta/" },
  },

  about: {
    meta: {
      title: "Về Hi Daniel!",
      description: "Hi Daniel! xây dựng hệ sinh thái công cụ để việc dạy và học bớt giấy tờ, thêm hứng khởi.",
    },
    eyebrow: "Về chúng tôi",
    title: "Học tập nên giống một cuộc trò chuyện.",
    subtitle:
      "Hi Daniel! gom các công cụ dạy và học về một nơi, để giáo viên dành thời gian cho học trò thay vì cho giấy tờ.",
    sections: [
      {
        title: "Chúng tôi làm gì",
        cards: [
          { title: "Công cụ cho lớp học", text: "Quản lý đào tạo, khảo sát, biểu quyết, thảo luận và trò chơi tương tác trong cùng một nền tảng." },
          { title: "Một hệ sinh thái", text: "Mỗi sản phẩm dùng được riêng; khi kết hợp, chúng chia sẻ cùng trải nghiệm và thương hiệu." },
        ],
      },
      {
        title: "Cách chúng tôi làm việc",
        cards: [
          { title: "Nói đúng tình trạng", text: "Chúng tôi chỉ giới thiệu là “hoạt động” những gì đã kiểm chứng; phần còn lại được gắn nhãn rõ ràng." },
          { title: "Thử nghiệm có kiểm soát", text: "Sản phẩm đi qua Beta kín với nhóm được mời trước khi mở rộng." },
        ],
      },
    ],
    cta: { label: "Xem các sản phẩm", href: "/products/" },
  },

  contact: {
    meta: { title: "Liên hệ — Hi Daniel!", description: "Kênh liên hệ chính thức của Hi Daniel!." },
    eyebrow: "Liên hệ",
    title: "Kênh liên hệ chính thức sẽ sớm có tại đây.",
    subtitle: "Chúng tôi chỉ công bố những kênh liên hệ thật, đã được xác nhận.",
    sections: [
      {
        notice: {
          title: "Chưa công bố kênh liên hệ",
          text: "Địa chỉ email, số điện thoại và các kênh hỗ trợ chính thức sẽ được cập nhật khi được xác nhận. Vui lòng không dùng các kênh không được công bố trên website này.",
        },
      },
      {
        title: "Trong lúc chờ",
        cards: [
          { title: "Trung tâm trợ giúp", text: "Câu hỏi thường gặp về hệ sinh thái và tình trạng sản phẩm.", href: "/help/", linkLabel: "Mở trợ giúp" },
          { title: "Tìm hiểu về Beta", text: "Thông tin về giai đoạn thử nghiệm có kiểm soát.", href: "/beta/", linkLabel: "Xem Beta" },
        ],
      },
    ],
  },

  beta: {
    meta: { title: "Beta — Hi Daniel!", description: "Thông tin về giai đoạn Beta kín của Hi Daniel!: phạm vi, cách tham gia và những điều cần biết." },
    eyebrow: "Beta",
    title: "Beta kín: thử nghiệm có kiểm soát.",
    subtitle: "Hi Daniel! đang thử nghiệm với một nhóm được mời trước khi mở rộng.",
    sections: [
      {
        title: "Những điều cần biết",
        cards: [
          { title: "Chưa mở đăng ký công khai", text: "Hiện chưa có tài khoản tự đăng ký. Quyền truy cập Beta do Hi Daniel! cấp cho nhóm được mời." },
          { title: "Phạm vi thử nghiệm", text: "Beta tập trung vào Dan Platform (gồm module PLAY). Các sản phẩm khác chưa nằm trong phạm vi này." },
          { title: "Dữ liệu thử nghiệm", text: "Vui lòng không đưa dữ liệu quan trọng thật vào giai đoạn Beta." },
        ],
      },
      {
        notice: {
          title: "Đăng ký quan tâm",
          text: "Biểu mẫu đăng ký quan tâm Beta và địa chỉ truy cập sẽ được công bố tại đây khi được phê duyệt. Hiện chưa thu thập thông tin nào qua website.",
        },
      },
    ],
    cta: { label: "Xem tình trạng sản phẩm", href: "/products/" },
  },

  help: {
    meta: { title: "Trợ giúp — Hi Daniel!", description: "Câu hỏi thường gặp về Hi Daniel!: tình trạng sản phẩm, đăng ký, Beta và liên hệ." },
    eyebrow: "Trung tâm trợ giúp",
    title: "Câu hỏi thường gặp",
    subtitle: "Câu trả lời ngắn, đúng với tình trạng hiện tại.",
    sections: [
      {
        faq: [
          { q: "Hi Daniel! là gì?", a: "Là hệ sinh thái công cụ cho việc dạy và học, gồm Dan Platform (gồm module PLAY) và 05 công cụ lớn: LMS, Insight, Studio, Live, Access. Mỗi sản phẩm có tình trạng riêng, xem ở trang Sản phẩm." },
          { q: "Tôi có thể tạo tài khoản ngay không?", a: "Chưa. Hiện không mở đăng ký công khai. Quyền truy cập Beta do Hi Daniel! cấp cho nhóm được mời." },
          { q: "Beta kín là gì?", a: "Là giai đoạn thử nghiệm có kiểm soát với một nhóm người dùng được mời, trước khi mở rộng." },
          { q: "LMS đã sử dụng được chưa?", a: "Chưa. LMS đang được lên kế hoạch và chưa mở công khai; các tính năng ở trang LMS chưa được kiểm chứng trên bản phát hành." },
          { q: "Làm sao truy cập Dan Platform?", a: "Địa chỉ truy cập chưa được công bố. Khi sẵn sàng, địa chỉ sẽ xuất hiện trên website này." },
          { q: "Website có hỗ trợ tiếng Anh không?", a: "Có. Bạn có thể chuyển giữa Tiếng Việt và English ở góc trên của trang." },
          { q: "Tôi liên hệ bằng cách nào?", a: "Kênh liên hệ chính thức sẽ được công bố ở trang Liên hệ khi được xác nhận." },
        ],
      },
    ],
    cta: { label: "Đến trang Liên hệ", href: "/contact/" },
  },

  blog: {
    meta: { title: "Blog — Hi Daniel!", description: "Bài viết và tài nguyên từ Hi Daniel!." },
    eyebrow: "Blog và tài nguyên",
    title: "Chưa có bài viết nào.",
    subtitle: "Bài viết đầu tiên sẽ xuất hiện tại đây.",
    sections: [
      {
        title: "Trong lúc chờ",
        cards: [
          { title: "Sản phẩm", text: "Xem tình trạng từng sản phẩm.", href: "/products/", linkLabel: "Xem sản phẩm" },
          { title: "Trợ giúp", text: "Câu hỏi thường gặp.", href: "/help/", linkLabel: "Mở trợ giúp" },
        ],
      },
    ],
  },
};
