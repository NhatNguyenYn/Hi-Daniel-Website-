// Toàn bộ nội dung tiếng Việt của landing page.
// Sửa chữ ở đây là trang tự cập nhật — không cần đụng vào component.
// File en.ts phải có cùng cấu trúc (TypeScript sẽ báo lỗi nếu thiếu).

const vi = {
  meta: {
    title: "Hi Daniel! — Nền tảng học tập thế hệ mới",
    description:
      "Workspace — hệ thống quản lý cốt lõi, trẻ trung và thông minh cho trường học, trung tâm và doanh nghiệp: quản lý học tập, lớp học trực tuyến, soạn bài bằng AI và phân tích dữ liệu.",
  },

  nav: {
    links: [
      { label: "Sản phẩm", href: "#products" },
      { label: "Tính năng", href: "#features" },
      { label: "LMS", href: "/lms/" },
      { label: "Khóa học", href: "lms:/courses" },
      { label: "Bảng giá", href: "/pricing/" },
      { label: "Blog", href: "/blog/" },
    ],
    login: "Đăng nhập",
    danLogin: "Đăng nhập Workspace",
    cta: "Đăng ký miễn phí",
    menu: "Menu",
  },

  // "Đăng ký miễn phí": request an Early Beta test account (components/BetaRequestDialog.tsx).
  betaForm: {
    eyebrow: "Early Beta",
    title: "Đăng ký tài khoản dùng thử",
    intro:
      "Hi Daniel! đang trong giai đoạn Early Beta. Để lại thông tin, đội ngũ Hi Daniel! sẽ xem xét và liên hệ với bạn để cấp tài khoản thử nghiệm.",
    name: "Họ và tên",
    email: "Email",
    phone: "Số điện thoại",
    role: "Bạn là",
    choose: "Chọn một mục",
    roles: {
      teacher: "Giáo viên",
      tutor: "Gia sư",
      lecturer: "Giảng viên",
      school: "Trường học",
      center: "Trung tâm đào tạo",
      business: "Doanh nghiệp",
      other: "Khác",
    },
    organization: "Trường / tổ chức",
    message: "Nhu cầu của bạn",
    messagePlaceholder: "Ví dụ: số lớp, số học viên, công cụ bạn muốn dùng thử…",
    optional: "không bắt buộc",
    required: "Vui lòng điền thông tin này.",
    invalidEmail: "Vui lòng nhập email hợp lệ.",
    invalidPhone: "Vui lòng nhập số điện thoại hợp lệ.",
    privacy: "Thông tin chỉ được dùng để xét cấp tài khoản thử nghiệm và liên hệ với bạn.",
    submit: "Gửi yêu cầu",
    sending: "Đang gửi…",
    cancel: "Hủy",
    close: "Đóng",
    sentTitle: "Đã gửi yêu cầu.",
    sentText: "Cảm ơn bạn. Đội ngũ Hi Daniel! sẽ xem xét và liên hệ với bạn qua email.",
    error: "Chưa gửi được yêu cầu. Vui lòng kiểm tra kết nối và thử lại sau ít phút.",
    notConnected: "Biểu mẫu chưa được kết nối nên chưa thể gửi yêu cầu.",
    betaPage: "Xem trang Beta",
    subject: "Yêu cầu tài khoản Early Beta",
  },

  // Dan Platform: hệ thống độc lập, chỉ giới thiệu chức năng; không công bố số liệu chưa kiểm chứng.
  danPlatform: {
    eyebrow: "Workspace · Dan Platform — bảy mô-đun quản lý và vận hành lớp học, khóa học",
    title: "Dan Platform",
    summary:
      "Dan Platform là một hạng mục trong Workspace — hệ thống quản lý cốt lõi — gồm bảy mô-đun giúp tổ chức, quản lý và vận hành lớp học, khóa học cùng các hoạt động đào tạo, khảo sát, thảo luận và tương tác trực tiếp trên một nền tảng thống nhất.",
    detail:
      "Trong Workspace, Dan Platform là nền tảng quản lý và vận hành lớp học, khóa học dành cho giáo viên, giảng viên, doanh nghiệp và đơn vị đào tạo. Hệ thống hỗ trợ quản lý lớp học, tổ chức bài kiểm tra, khảo sát, biểu quyết, thảo luận và trò chơi tương tác trong quá trình giảng dạy. Mục tiêu là đơn giản hóa công việc của người tổ chức đào tạo, đồng thời tạo trải nghiệm học tập thuận tiện và sinh động.",
    modules: [
      { icon: "training", name: "Dan Training", text: "Quản lý chương trình, khóa đào tạo, lớp học, học viên và nội dung đào tạo." },
      { icon: "survey", name: "Dan Survey", text: "Thiết kế, phát hành và tổng hợp kết quả khảo sát." },
      { icon: "polling", name: "Dan Polling", text: "Tổ chức biểu quyết, lấy ý kiến và trả lời câu hỏi nhanh trong thời gian thực." },
      { icon: "discussion", name: "Dan Discussion", text: "Tổ chức hoạt động thảo luận nhóm và tổng hợp ý kiến." },
      { icon: "game", name: "Dan Gamification", text: "Tạo và tổ chức trò chơi tương tác nhằm tăng sự tham gia của học viên." },
      { icon: "play", name: "Dan PLAY", text: "Trò chơi tương tác trực tiếp trong lớp học, tăng gắn kết và phản hồi tức thì." },
      { icon: "proview", name: "Proview", text: "Hội nghị tương tác, QR câu hỏi, điểm danh và báo cáo." },
    ],
    visit: "Truy cập Workspace",
    login: "Đăng nhập Workspace",
    notLive: "Dan Platform chưa có địa chỉ truy cập công khai. Các nút truy cập sẽ xuất hiện tại đây khi hệ thống sẵn sàng.",
  },

  hero: {
    badge: "Mới · Hi Daniel! 2.0",
    titleLines: ["Học tập bừng sáng.", "Giảng dạy nhẹ tênh."],
    subtitle:
      "Workspace là hệ thống quản lý cốt lõi để tổ chức, quản lý và vận hành lớp học, khóa học: tạo khóa học, dạy trực tuyến, chấm bài và theo dõi tiến bộ của từng học viên — nhanh, vui và cực kỳ dễ dùng.",
    primary: "Tìm hiểu về Beta",
    secondary: "Khám phá sản phẩm",
    // Nút "Khám phá sản phẩm" mở phim thương hiệu (components/BrandFilmDialog.tsx).
    videoTitle: "Hi Daniel! — Phim thương hiệu",
    videoClose: "Đóng video",
    note: "Beta kín dành cho nhóm được mời — chưa mở đăng ký công khai.",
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

  products: {
    eyebrow: "Hệ sinh thái sản phẩm",
    title: "Một nền tảng. Năm công cụ lớn.",
    subtitle: "Workspace là hệ thống quản lý cốt lõi; Dan Platform là một hạng mục trong Workspace với bảy mô-đun, cùng năm công cụ LMS, Insight, Studio, Live và Access. Dùng riêng hoặc kết hợp — khi từng công cụ ra mắt.",
    items: [
      {
        key: "lms",
        name: "Hi Daniel! LMS",
        tagline: "Quản lý học tập trọn gói",
        description:
          "Tạo khóa học, phân lớp, giao bài và theo dõi tiến độ từng học viên trên một bảng điều khiển trực quan.",
        points: ["Lộ trình học cá nhân hóa", "Sổ điểm tự động"],
      },
      {
        key: "live",
        name: "Hi Daniel! Live",
        tagline: "Lớp học trực tuyến sống động",
        // REM-018 Option A (approved): LIVE stays link-based in V1.0 — no native video,
        // whiteboard, recording or breakout rooms are claimed.
        description:
          "Tổ chức buổi học trực tuyến qua liên kết Zoom hoặc Google Meet, kèm bảng xếp hạng thời gian thực ngay trong lớp.",
        points: ["Học qua liên kết Zoom / Google Meet", "Bảng xếp hạng trong lớp"],
      },
      {
        key: "studio",
        name: "Hi Daniel! Studio",
        tagline: "Soạn bài cùng trợ lý AI",
        description:
          "Biến một ý tưởng thành bài giảng, slide và đề kiểm tra hoàn chỉnh chỉ trong vài phút với trợ lý AI.",
        points: ["Sinh câu hỏi trắc nghiệm"],
      },
      {
        key: "insights",
        name: "Hi Daniel! Insight",
        tagline: "Phân tích dữ liệu học tập",
        description:
          "Báo cáo thời gian thực giúp phát hiện sớm học viên cần hỗ trợ và đo hiệu quả từng khóa học.",
        points: ["Cảnh báo học viên tụt lại", "Báo cáo cho phụ huynh", "Dashboard cho ban giám hiệu"],
      },
      {
        key: "access",
        name: "Hi Daniel! Access",
        tagline: "Công cụ lớn thứ năm",
        description: "Một trong năm công cụ lớn của hệ sinh thái, đang được hoàn thiện. Chức năng và thời điểm ra mắt sẽ được công bố khi sẵn sàng.",
        points: [],
      },
    ],
    inProgress: "Đang được hoàn thiện",
    learnMore: "Tìm hiểu thêm",
    comingSoon: "Sắp ra mắt",
  },

  features: {
    eyebrow: "Tính năng",
    title: "Mọi thứ bạn cần. Không thừa một cú nhấp.",
    // REM-005 U3 (MP08 consolidation): the AI teaching assistant is not
    // implemented yet — its card is labelled planned, not presented as live.
    comingSoon: "Sắp ra mắt",
    items: [
      {
        icon: "bot",
        title: "Trợ giảng AI 24/7",
        text: "Giải đáp thắc mắc, gợi ý bài tập và tóm tắt bài giảng cho từng học viên.",
        planned: true,
      },
      {
        icon: "trophy",
        title: "Gamification",
        // REM-005 U4: only the leaderboard (Live classroom) and active-day
        // count (LMS) are implemented — XP and achievement badges are not.
        text: "Bảng xếp hạng trong lớp học trực tiếp và số ngày học của từng học viên.",
        planned: false,
      },
      {
        icon: "check",
        title: "Chấm bài tự động",
        // REM-005 U5: server-side grading exists for multiple-choice quizzes
        // only (LMS grading.ts) — fill-in and matching do not exist yet.
        text: "Trắc nghiệm — có điểm ngay lập tức.",
        planned: false,
      },
      {
        icon: "plug",
        title: "Tích hợp sẵn",
        // REM-005 U6: only Zoom (Live, link-based) and VNPay (LMS payments)
        // are implemented — Google Workspace, Microsoft 365 and Zalo are not.
        text: "Lớp học trực tuyến qua Zoom, thanh toán qua VNPay.",
        planned: false,
      },
      {
        icon: "shield",
        title: "Bảo mật chuẩn doanh nghiệp",
        // REM-005 U7: password hashing (scrypt) + TLS + role-based access are
        // implemented — daily backups are not evidenced, so not claimed.
        text: "Mật khẩu được băm an toàn, kết nối mã hóa, phân quyền theo vai trò.",
        planned: false,
      },
    ],
  },


  cta: {
    title: "Sẵn sàng nói “Hi” với cách học mới?",
    subtitle: "Beta kín đang dành cho nhóm được mời. Xem phạm vi thử nghiệm và tình trạng từng sản phẩm.",
    primary: "Tìm hiểu về Beta",
  },

  // REM-005 U10 (MP08 final stabilization, patch 21): the LMS capabilities
  // below are PLANNED, not verified — REM-013 (LMS staging verification) was
  // never authorized, so no LMS capability on this page has executed
  // evidence. The page labels every capability "Sắp ra mắt" and states the
  // LMS is not open to the public yet. When REM-013 verifies a capability,
  // drop its pill and reword to present tense.
  lmsPage: {
    meta: {
      title: "Hi Daniel! LMS — Hệ thống quản lý học tập",
      description:
        "Hi Daniel! LMS là hệ thống quản lý học tập đang được phát triển — tạo khóa học, quản lý bài học và học viên, giao bài tập, chấm điểm và theo dõi tiến độ học tập.",
    },
    eyebrow: "Hi Daniel! LMS",
    title: "Dạy, học và theo dõi tiến độ ở cùng một nơi.",
    subtitle:
      "Hi Daniel! LMS giúp giáo viên xây dựng khóa học, giao bài và chấm điểm, còn học viên học theo lộ trình và thấy rõ mình đã đi được bao xa.",
    // REM-005 U10 (patch 21): every capability on this page is planned —
    // shown with the "Sắp ra mắt" pill; the note states the LMS is not open
    // to the public yet and the features are unverified on any release.
    comingSoon: "Sắp ra mắt",
    plannedNote:
      "Hi Daniel! LMS đang được phát triển và chưa mở công khai. Các tính năng dưới đây là kế hoạch — chưa được kiểm chứng trên bản phát hành.",
    register: "Đăng ký miễn phí",
    login: "Đăng nhập",
    courses: "Xem khóa học",
    notLive: "Hi Daniel! LMS chưa mở công khai. Các nút đăng nhập và đăng ký sẽ xuất hiện tại đây khi hệ thống sẵn sàng.",
    featuresTitle: "Những gì LMS sẽ mang lại",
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
    // REM-005 U10 (patch 21): the interface language is planned, not verified.
    note: "Dự kiến: giao diện tiếng Việt, có thể chuyển sang tiếng Anh.",
    ctaTitle: "Bắt đầu với Hi Daniel! LMS",
    ctaOpen: "Trải nghiệm LMS",
    backHome: "Về trang chủ",
  },

  footer: {
    tagline: "Nền tảng học tập trẻ trung cho thế hệ mới.",
    columns: [
      // Links without `href` have no destination yet and render as plain text, not links.
      {
        title: "Sản phẩm",
        links: [
          { label: "Tất cả sản phẩm", href: "/products/" },
          { label: "Dan Platform", href: "/products/#dan-platform" },
          { label: "LMS", href: "/lms/" },
          { label: "Bảng giá", href: "/pricing/" },
        ],
      },
      {
        title: "Giải pháp",
        links: [{ label: "Trường học", href: "/solutions/" }, { label: "Trung tâm", href: "/solutions/" }, { label: "Doanh nghiệp", href: "/solutions/" }, { label: "Giáo viên tự do", href: "/solutions/" }],
      },
      {
        title: "Tài nguyên",
        links: [{ label: "Blog", href: "/blog/" }, { label: "Trung tâm trợ giúp", href: "/help/" }],
      },
      {
        title: "Công ty",
        links: [{ label: "Về chúng tôi", href: "/about/" }, { label: "Liên hệ", href: "/contact/" }, { label: "Beta", href: "/beta/" }],
      },
    ],
    rights: "© 2026 Hi Daniel! Bảo lưu mọi quyền.",
  },
};

export default vi;
export type Dictionary = typeof vi;
