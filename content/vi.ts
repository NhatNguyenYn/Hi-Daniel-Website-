// Toàn bộ nội dung tiếng Việt của landing page.
// Sửa chữ ở đây là trang tự cập nhật — không cần đụng vào component.
// File en.ts phải có cùng cấu trúc (TypeScript sẽ báo lỗi nếu thiếu).

const vi = {
  meta: {
    title: "Hi Daniel! — Nền tảng học tập thế hệ mới",
    description:
      "Hệ sinh thái LMS trẻ trung, thông minh cho trường học, trung tâm và doanh nghiệp: quản lý học tập, lớp học trực tuyến, soạn bài bằng AI và phân tích dữ liệu.",
  },

  nav: {
    links: [
      { label: "Sản phẩm", href: "#products" },
      { label: "Tính năng", href: "#features" },
      { label: "Giải pháp", href: "/solutions/" },
      { label: "LMS", href: "/lms/" },
      { label: "Bảng giá", href: "#pricing" },
      { label: "Blog", href: "/blog/" },
    ],
    login: "Đăng nhập",
    danLogin: "Đăng nhập Dan Platform",
    // Đăng ký tài khoản công khai chưa được phê duyệt: nút chính dẫn tới trang Liên hệ.
    cta: "Liên hệ tư vấn",
    ctaHref: "/contact/",
    menu: "Menu",
  },

  // Dan Platform: hệ thống độc lập, chỉ giới thiệu chức năng; không công bố số liệu chưa kiểm chứng.
  danPlatform: {
    eyebrow: "Dịch vụ · Nền tảng quản lý đào tạo và tương tác",
    title: "Dan Platform",
    summary:
      "Giải pháp All-in-One giúp tổ chức, quản lý và triển khai các hoạt động đào tạo, khảo sát, thảo luận và tương tác trực tiếp trên một nền tảng thống nhất.",
    detail:
      "Dan Platform là nền tảng dành cho giáo viên, giảng viên, doanh nghiệp và đơn vị đào tạo. Hệ thống hỗ trợ quản lý lớp học, tổ chức bài kiểm tra, khảo sát, biểu quyết, thảo luận và trò chơi tương tác trong quá trình giảng dạy. Mục tiêu là đơn giản hóa công việc của người tổ chức đào tạo, đồng thời tạo trải nghiệm học tập thuận tiện và sinh động.",
    modules: [
      { icon: "training", name: "Dan Training", text: "Quản lý chương trình, khóa đào tạo, lớp học, học viên và nội dung đào tạo." },
      { icon: "survey", name: "Dan Survey", text: "Thiết kế, phát hành và tổng hợp kết quả khảo sát." },
      { icon: "polling", name: "Dan Polling", text: "Tổ chức biểu quyết, lấy ý kiến và trả lời câu hỏi nhanh trong thời gian thực." },
      { icon: "discussion", name: "Dan Discussion", text: "Tổ chức hoạt động thảo luận nhóm và tổng hợp ý kiến." },
      { icon: "game", name: "Dan Gamification", text: "Tạo và tổ chức trò chơi tương tác nhằm tăng sự tham gia của học viên." },
    ],
    visit: "Truy cập Dan Platform",
    login: "Đăng nhập hệ thống",
    notLive: "Dan Platform chưa có địa chỉ truy cập công khai. Các nút truy cập sẽ xuất hiện tại đây khi hệ thống sẵn sàng.",
  },

  hero: {
    badgeTag: "Beta",
    badge: "Hi Daniel! đang trong giai đoạn Beta Demo",
    badgeHref: "/demo/",
    titleLines: ["Học tập bừng sáng.", "Giảng dạy nhẹ tênh."],
    subtitle:
      "Một hệ sinh thái để tạo khóa học, giao bài, chấm điểm và theo dõi tiến bộ của từng học viên — đang mở rộng sang lớp học trực tuyến, soạn bài với AI và phân tích dữ liệu học tập.",
    primary: "Khám phá giải pháp",
    primaryHref: "/solutions/",
    secondary: "Tìm hiểu Beta Demo",
    secondaryHref: "/demo/",
    note: "Giai đoạn Beta Demo · Chưa mở đăng ký tài khoản công khai",
  },

  mock: {
    greeting: "Chào buổi sáng, Minh Anh",
    sub: "Hôm nay bạn có 2 buổi học và 1 bài tập.",
    nav: ["Tổng quan", "Khóa học", "Lịch học", "Bài tập", "Thành tích"],
    weekly: "Thời gian học tuần này",
    days: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
    continue: "Tiếp tục học",
    streak: "ngày liên tiếp",
    upcoming: "Sắp diễn ra",
    liveNow: "Đang trực tiếp",
    chips: {
      xp: "+120 XP",
      assignment: "Bài tập đã được chấm: 9.5",
      live: "Lớp IELTS bắt đầu sau 5 phút",
    },
    studioPrompt: "Tạo bài kiểm tra 10 câu về thì hiện tại hoàn thành",
    studioGenerating: "AI đang soạn câu hỏi…",
    insightsKpi: ["Học viên hoạt động", "Tỉ lệ hoàn thành", "Điểm TB"],
    chat: ["Cô ơi em hỏi câu 3 ạ", "Slide rõ lắm ạ!", "Em hiểu rồi ạ 🎉"],
  },

  manifesto: {
    eyebrow: "Vì sao là Hi Daniel!",
    text: "Chúng tôi tin rằng học tập nên giống một cuộc trò chuyện — gần gũi, hứng khởi và không bao giờ nhàm chán. Hi Daniel! gom mọi công cụ dạy và học về một nơi, để giáo viên dành thời gian cho học trò thay vì cho giấy tờ.",
    highlight: ["cuộc trò chuyện", "một nơi", "học trò"],
  },

  stats: {
    items: [
      // Chỉ những con số kiểm chứng được từ chính sản phẩm (không có số liệu người dùng, khách hàng hay hiệu quả).
      { value: 4, suffix: "", label: "Nhóm sản phẩm trong hệ sinh thái Hi Daniel!" },
      { value: 7, suffix: "", label: "Nhóm chức năng của Hi Daniel! LMS (Beta)" },
      { value: 5, suffix: "", label: "Module trong Dan Platform (Beta)" },
      { value: 2, suffix: "", label: "Ngôn ngữ giao diện: Tiếng Việt và English" },
    ],
    trustedBy: "Được thiết kế cho",
    logos: [
      "Trường học",
      "Trung tâm ngoại ngữ",
      "Trung tâm tin học",
      "Trung tâm kỹ năng",
      "Doanh nghiệp",
      "Phòng đào tạo nội bộ",
      "Giáo viên độc lập",
      "Chuyên gia đào tạo",
    ],
  },

  products: {
    eyebrow: "Hệ sinh thái sản phẩm",
    title: "Một nền tảng. Bốn siêu năng lực.",
    subtitle: "Hi Daniel! LMS đang trong giai đoạn Beta; Live, Studio và Insights đang được phát triển.",
    items: [
      {
        key: "lms",
        name: "Hi Daniel! LMS",
        tagline: "Quản lý học tập trọn gói",
        description:
          "Tạo khóa học, phân lớp, giao bài và theo dõi tiến độ từng học viên trên một bảng điều khiển trực quan.",
        points: ["Khóa học, bài học và bài tập", "Chấm điểm và bảng điểm", "Theo dõi tiến độ từng học viên"],
      },
      {
        key: "live",
        name: "Hi Daniel! Live",
        tagline: "Lớp học trực tuyến sống động",
        description:
          "Video HD, bảng trắng tương tác, chia nhóm thảo luận và điểm danh tự động — không cần cài thêm phần mềm.",
        points: ["Bảng trắng cộng tác", "Ghi hình & phụ đề tự động", "Chia phòng thảo luận"],
      },
      {
        key: "studio",
        name: "Hi Daniel! Studio",
        tagline: "Soạn bài cùng trợ lý AI",
        description:
          "Biến một ý tưởng thành bài giảng, slide và đề kiểm tra hoàn chỉnh chỉ trong vài phút với trợ lý AI.",
        points: ["Gợi ý câu hỏi trắc nghiệm", "Thư viện mẫu bài giảng", "Xuất bài giảng ra tệp"],
      },
      {
        key: "insights",
        name: "Hi Daniel! Insights",
        tagline: "Phân tích dữ liệu học tập",
        description:
          "Báo cáo thời gian thực giúp phát hiện sớm học viên cần hỗ trợ và đo hiệu quả từng khóa học.",
        points: ["Cảnh báo học viên tụt lại", "Báo cáo cho phụ huynh", "Dashboard cho ban giám hiệu"],
      },
    ],
    learnMore: "Tìm hiểu thêm",
    comingSoon: "Sắp ra mắt",
  },

  features: {
    roadmapLabel: "Định hướng",
    eyebrow: "Tính năng",
    title: "Mọi thứ bạn cần. Không thừa một cú nhấp.",
    items: [
      // `roadmap: true` = đang phát triển, hiển thị nhãn "Định hướng".
      {
        icon: "bot",
        title: "Trợ giảng AI",
        text: "Giải đáp thắc mắc, gợi ý bài tập và tóm tắt bài giảng cho từng học viên — luôn dưới sự kiểm duyệt của giáo viên.",
        roadmap: true,
      },
      {
        icon: "trophy",
        title: "Trò chơi tương tác",
        text: "Dan Gamification giúp tổ chức trò chơi trong buổi học; huy hiệu và bảng xếp hạng trong LMS đang được phát triển.",
        roadmap: false,
      },
      {
        icon: "check",
        title: "Chấm bài trắc nghiệm tự động",
        text: "Bài trắc nghiệm được chấm ngay trên máy chủ khi học viên nộp bài.",
        roadmap: false,
      },
      {
        icon: "phone",
        title: "Học mọi lúc",
        text: "Dùng ngay trên trình duyệt của điện thoại, máy tính bảng và máy tính.",
        roadmap: false,
      },
      {
        icon: "plug",
        title: "Tích hợp",
        text: "Kết nối với các công cụ học tập và làm việc phổ biến, đăng nhập một lần (SSO).",
        roadmap: true,
      },
      {
        icon: "shield",
        title: "Phân quyền rõ ràng",
        text: "Không gian riêng cho học viên, giáo viên và quản trị viên; nhật ký các thay đổi quan trọng.",
        roadmap: false,
      },
    ],
  },

  // Khóa học MẪU (minh họa giao diện): không giảng viên, học viên, đánh giá hay giá bán.
  courses: {
    eyebrow: "Khóa học mẫu",
    title: "Ví dụ khóa học bạn có thể xây dựng.",
    sampleLabel: "Khóa học mẫu · minh họa",
    structure: "Video · Bài đọc · Trắc nghiệm · Bài tập",
    items: [
      { title: "IELTS 7.0+ Cấp tốc", summary: "Luyện bốn kỹ năng theo tuần, kèm bài trắc nghiệm ôn tập và bài viết để giáo viên chấm.", tag: "Tiếng Anh", hue: "flame" },
      { title: "Lập trình Python cho người mới", summary: "Video hướng dẫn từng bước và bài thực hành nộp bằng tệp.", tag: "Công nghệ", hue: "sky" },
      { title: "Thiết kế UI/UX thực chiến", summary: "Dự án nhỏ theo chương, nhận xét của giảng viên sau mỗi bài nộp.", tag: "Thiết kế", hue: "mint" },
      { title: "Toán tư duy lớp 6–9", summary: "Bài giảng ngắn, bài luyện tập chấm ngay và bảng điểm theo học sinh.", tag: "Phổ thông", hue: "sun" },
      { title: "Marketing số 2026", summary: "Tình huống thực tế, bài đọc chọn lọc và bài tập phân tích.", tag: "Kinh doanh", hue: "violet" },
      { title: "Giao tiếp tiếng Nhật N4", summary: "Từ vựng, mẫu câu theo chủ đề và bài trắc nghiệm củng cố.", tag: "Ngoại ngữ", hue: "sky" },
    ],
    viewAll: "Xem khóa học trên LMS",
    viewAllFallback: "Tìm hiểu Hi Daniel! LMS",
  },

  // Tình huống sử dụng MINH HỌA — không phải đánh giá hay trích dẫn của khách hàng.
  testimonials: {
    eyebrow: "Tình huống sử dụng",
    title: "Hi Daniel! được xây dựng cho những nhu cầu này.",
    note: "Các tình huống dưới đây mang tính minh họa, không phải đánh giá của khách hàng.",
    items: [
      { quote: "Giáo viên muốn rút ngắn thời gian giao bài và chấm bài để dành nhiều thời gian hơn cho học sinh.", name: "Giáo viên phổ thông", role: "Tình huống minh họa" },
      { quote: "Trung tâm cần theo dõi tiến độ của từng học viên mà không phải tổng hợp thủ công từ nhiều bảng tính.", name: "Quản lý trung tâm", role: "Tình huống minh họa" },
      { quote: "Doanh nghiệp muốn nhân sự mới nắm quy trình nhanh và kiểm tra được mức độ hiểu bài.", name: "Phụ trách đào tạo", role: "Tình huống minh họa" },
      { quote: "Giảng viên muốn buổi học sôi nổi hơn với khảo sát, biểu quyết và trò chơi tương tác.", name: "Giảng viên", role: "Tình huống minh họa" },
      { quote: "Học viên muốn biết mình đã học đến đâu và bài nào nên học tiếp.", name: "Học viên", role: "Tình huống minh họa" },
      { quote: "Nhà trường muốn nắm tình hình học tập chung để hỗ trợ học sinh kịp thời.", name: "Cán bộ quản lý", role: "Tình huống minh họa" },
    ],
  },

  pricing: {
    eyebrow: "Bảng giá",
    title: "Đơn giản, minh bạch, phù hợp mọi quy mô.",
    monthly: "Theo tháng",
    yearly: "Theo năm",
    save: "Tiết kiệm 20%",
    perMonth: "/tháng",
    popular: "Phổ biến nhất",
    note: "Bảng giá tham khảo trong giai đoạn Beta Demo, chưa áp dụng đăng ký hay thanh toán trực tuyến. Giá và gói dịch vụ chính thức được xác nhận khi trao đổi với từng đơn vị.",
    plans: [
      {
        name: "Starter",
        desc: "Cho giáo viên và lớp học nhỏ",
        monthly: "0đ",
        yearly: "0đ",
        cta: "Tìm hiểu giải pháp",
        href: "/solutions/teachers/",
        features: ["Tối đa 50 học viên", "3 khóa học", "Chấm bài trắc nghiệm tự động", "Dùng trên trình duyệt di động"],
      },
      {
        name: "Pro",
        desc: "Cho trung tâm đang phát triển",
        monthly: "499.000đ",
        yearly: "399.000đ",
        cta: "Liên hệ tư vấn",
        href: "/contact/#consulting",
        features: ["Không giới hạn học viên", "Hi Daniel! Live (sắp ra mắt)", "Trợ giảng AI (đang phát triển)", "Báo cáo nâng cao (định hướng)", "Tên miền riêng (theo thỏa thuận)"],
      },
      {
        name: "Enterprise",
        desc: "Cho trường học và doanh nghiệp",
        monthly: "Liên hệ",
        yearly: "Liên hệ",
        cta: "Nói chuyện với chúng tôi",
        href: "/contact/#consulting",
        features: ["Toàn bộ tính năng Pro", "SSO & phân quyền nâng cao (định hướng)", "Triển khai riêng (theo thỏa thuận)", "Hỗ trợ ưu tiên, cam kết dịch vụ theo hợp đồng"],
      },
    ],
  },

  cta: {
    title: "Sẵn sàng nói “Hi” với cách học mới?",
    subtitle: "Hi Daniel! đang trong giai đoạn Beta Demo. Hãy cho chúng tôi biết nhu cầu của đơn vị bạn để được giới thiệu giải pháp phù hợp.",
    primary: "Tìm hiểu Beta Demo",
    primaryHref: "/demo/",
    secondary: "Đề nghị trình diễn",
    secondaryHref: "/contact/#demo",
  },

  // Trang giới thiệu Hi Daniel! LMS (/lms/). Chỉ mô tả chức năng đã có và đã được kiểm thử.
  lmsPage: {
    meta: {
      title: "Hi Daniel! LMS — Hệ thống quản lý học tập",
      description:
        "Tạo khóa học, quản lý bài học và học viên, giao bài tập, chấm điểm và theo dõi tiến độ học tập trên Hi Daniel! LMS.",
    },
    eyebrow: "Hi Daniel! LMS",
    title: "Dạy, học và theo dõi tiến độ ở cùng một nơi.",
    subtitle:
      "Hi Daniel! LMS giúp giáo viên xây dựng khóa học, giao bài và chấm điểm, còn học viên học theo lộ trình và thấy rõ mình đã đi được bao xa.",
    // Đăng ký công khai chưa được phê duyệt: trang LMS chỉ hiện nút đăng nhập cho tài khoản đã được cấp.
    contact: "Liên hệ tư vấn",
    login: "Đăng nhập",
    courses: "Xem khóa học",
    notLive: "Hi Daniel! LMS đang trong giai đoạn Beta và chưa mở công khai. Nút đăng nhập dành cho tài khoản đã được cấp sẽ xuất hiện tại đây khi hệ thống có địa chỉ công khai.",
    featuresTitle: "Những gì LMS làm được hôm nay",
    features: [
      {
        icon: "course",
        title: "Quản lý khóa học",
        text: "Tạo khóa học với mô tả, ảnh bìa, cấp độ và học phí hoặc miễn phí. Lưu nháp, xuất bản hoặc lưu trữ khi cần.",
      },
      {
        icon: "lessons",
        title: "Quản lý bài học",
        text: "Chia khóa học thành chương và bài: video, bài đọc, bài trắc nghiệm, bài tập. Sắp xếp thứ tự và đính kèm tài liệu chỉ học viên được tải.",
      },
      {
        icon: "students",
        title: "Quản lý học viên",
        text: "Học viên tự ghi danh khóa miễn phí; quản trị viên có thể cấp hoặc thu hồi quyền học cho từng người.",
      },
      {
        icon: "grading",
        title: "Bài tập và chấm điểm",
        text: "Học viên nộp bài bằng văn bản hoặc tệp. Giáo viên chấm điểm và nhận xét; bài trắc nghiệm được chấm ngay trên máy chủ.",
      },
      {
        icon: "progress",
        title: "Theo dõi quá trình học",
        text: "Mỗi học viên thấy tiến độ từng khóa, bài đã hoàn thành và bài nên học tiếp trong mục “Khóa học của tôi”.",
      },
      {
        icon: "teach",
        title: "Khu vực giáo viên",
        text: "Danh sách khóa học phụ trách, bảng điểm theo từng học viên và trang chấm bài tập.",
      },
      {
        icon: "admin",
        title: "Khu vực quản trị",
        text: "Quản lý khóa học, chương trình học, học viên và quyền học, kèm nhật ký các thay đổi quan trọng.",
      },
    ],
    rolesTitle: "Mỗi vai trò một không gian riêng",
    roles: [
      { name: "Học viên", text: "Đăng ký, xác minh email, ghi danh, học bài, làm trắc nghiệm, nộp bài tập và xem điểm." },
      { name: "Giáo viên", text: "Soạn bài tập, chấm điểm, nhận xét và theo dõi bảng điểm của khóa học mình phụ trách." },
      { name: "Quản trị viên", text: "Quản lý toàn bộ khóa học, bài học, học viên và quyền truy cập." },
    ],
    note: "Giao diện tiếng Việt, có thể chuyển sang tiếng Anh. Chưa mở đăng ký tài khoản công khai.",
    ctaTitle: "Bắt đầu với Hi Daniel! LMS",
    ctaOpen: "Trải nghiệm LMS",
    backHome: "Về trang chủ",
  },

  footer: {
    tagline: "Nền tảng học tập trẻ trung cho thế hệ mới.",
    // Mạng xã hội: chỉ thêm tài khoản CHÍNH THỨC đã xác minh, ví dụ { label: "Facebook", href: "https://..." }.
    socials: [] as { label: "Facebook" | "YouTube" | "TikTok" | "LinkedIn"; href: string }[],
    soon: "Sắp ra mắt",
    columns: [
      // Mục không có `href` là sản phẩm chưa ra mắt: hiển thị nhãn "Sắp ra mắt", không có liên kết.
      {
        title: "Sản phẩm",
        links: [
          { label: "LMS", href: "/lms/" },
          { label: "Live" },
          { label: "Studio" },
          { label: "Insights" },
          { label: "Trên di động", href: "/mobile/" },
        ],
      },
      {
        title: "Giải pháp",
        links: [
          { label: "Trường học", href: "/solutions/schools/" },
          { label: "Trung tâm đào tạo", href: "/solutions/academies/" },
          { label: "Doanh nghiệp", href: "/solutions/business/" },
          { label: "Giáo viên độc lập", href: "/solutions/teachers/" },
          { label: "Beta Demo", href: "/demo/" },
        ],
      },
      {
        title: "Tài nguyên",
        links: [
          { label: "Blog", href: "/blog/" },
          { label: "Trung tâm trợ giúp", href: "/help/" },
          { label: "Webinar", href: "/webinars/" },
          { label: "Nhà phát triển", href: "/developers/" },
        ],
      },
      {
        title: "Công ty",
        links: [
          { label: "Về chúng tôi", href: "/about/" },
          { label: "Tuyển dụng", href: "/careers/" },
          { label: "Liên hệ", href: "/contact/" },
          { label: "Báo chí", href: "/press/" },
        ],
      },
    ] as { title: string; links: { label: string; href?: string }[] }[],
    rights: "© 2026 Hi Daniel! Bảo lưu mọi quyền.",
    legal: [
      { label: "Điều khoản", href: "/terms/" },
      { label: "Bảo mật", href: "/privacy/" },
      { label: "Cookie", href: "/cookies/" },
    ],
  },
};

export default vi;
export type Dictionary = typeof vi;
