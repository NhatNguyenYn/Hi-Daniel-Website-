// Nội dung trang Bảng giá (tiếng Việt). Mọi con số lấy từ config/pricing.ts qua các biến {…}
// (ví dụ {plus.monthly}); không gõ giá trực tiếp ở đây. pricing.en.ts phải có đúng các khóa này.
// Không tự đặt chính sách hoàn tiền, hủy gói, gia hạn, xử lý dữ liệu hay phương thức thanh toán:
// những mục đó chờ Owner phê duyệt và được ghi rõ như vậy.

export const pricingVi = {
  meta: {
    title: "Bảng giá — Hi Daniel!",
    description:
      "Bảng giá dự kiến của Hi Daniel!: Free, Plus, Pro, Ultra và Enterprise. Một lần đăng ký — một hệ sinh thái giáo dục. Các gói chưa mở bán trong giai đoạn Beta kín.",
  },

  hero: {
    eyebrow: "Bảng giá",
    title: "Một lần đăng ký. Một hệ sinh thái giáo dục.",
    subtitle: "Dan Platform cùng năm công cụ lớn của Hi Daniel! trong một gói đăng ký, chọn theo nhu cầu giảng dạy của bạn.",
    notice:
      "Đây là bảng giá dự kiến cho phiên bản thương mại. Hi Daniel! đang trong giai đoạn Beta kín: các gói chưa mở bán và chưa nhận thanh toán.",
  },

  billing: {
    label: "Chu kỳ thanh toán",
    monthly: "Theo tháng",
    yearly: "Theo năm",
    save: "Tiết kiệm {percent} khi thanh toán năm",
    hint: "Thanh toán năm: trả 10 tháng, dùng 12 tháng.",
  },

  card: {
    recommended: "Được khuyến nghị",
    audience: "Dành cho",
    perMonth: "/tháng",
    perYear: "/năm",
    billedMonthly: "Thanh toán mỗi tháng",
    billedYearly: "Thanh toán một lần mỗi năm",
    equivalent: "Bình quân {equivalent}/tháng · tiết kiệm {savings}",
    freeForever: "Không mất phí",
    notOnSale: "Chưa mở bán",
    benefitsTitle: "Quyền lợi chính",
  },

  plans: {
    free: {
      name: "Free",
      motto: "Get Started",
      tagline: "Bắt đầu hành trình giảng dạy số.",
      audience: "Giáo viên mới tiếp cận nền tảng, sinh viên sư phạm, gia sư và người muốn trải nghiệm Hi Daniel!",
    },
    plus: {
      name: "Plus",
      motto: "Teach Smarter",
      tagline: "Giảng dạy thông minh. Tiết kiệm thời gian.",
      audience: "Giáo viên, gia sư chuyên nghiệp, giảng viên cá nhân và lớp đào tạo quy mô nhỏ.",
    },
    pro: {
      name: "Pro",
      motto: "Teach Professionally",
      tagline: "Nâng tầm giảng dạy chuyên nghiệp.",
      audience: "Giáo viên chuyên nghiệp, giảng viên đại học, nhà sáng tạo nội dung giáo dục và người quản lý nhiều lớp.",
    },
    ultra: {
      name: "Ultra",
      motto: "Unlock Your Potential",
      tagline: "Tối đa hóa năng suất với sức mạnh toàn hệ sinh thái.",
      audience: "Chuyên gia giáo dục, nhà sáng tạo khóa học và người vận hành khối lượng đào tạo lớn, dùng AI thường xuyên.",
    },
  },

  benefits: {
    danPlatformBasic: "Dan Platform cơ bản",
    classAndLearners: "Quản lý lớp học và học viên",
    assessmentBasic: "Kiểm tra trực tuyến cơ bản",
    playBasic: "Dan PLAY cơ bản",
    toolsTrial: "Trải nghiệm các công cụ lớn đã phát hành",
    smallLimits: "Hạn mức tài nguyên nhỏ",
    communitySupport: "Tài liệu hướng dẫn và hỗ trợ cộng đồng",
    everythingFree: "Mọi quyền lợi của Free",
    danPlatformStandard: "Dan Platform đầy đủ chức năng nghiệp vụ tiêu chuẩn",
    importWordExcel: "Import câu hỏi Word/Excel, import/export danh sách học viên",
    playAdvanced: "Dan PLAY nâng cao",
    toolsStandard: "LMS, Live, Studio tiêu chuẩn · Insight cơ bản · Access giới hạn",
    aiCredits1x: "AI Credits tiêu chuẩn (1x)",
    standardSupport: "Hỗ trợ kỹ thuật tiêu chuẩn",
    everythingPlus: "Mọi quyền lợi của Plus",
    danPlatformFull: "Dan Platform đầy đủ",
    playFull: "Dan PLAY đầy đủ",
    allFiveTools: "Cả năm công cụ lớn khi đã phát hành, ở mức nâng cao",
    aiCredits3x: "AI Credits gấp 3 lần Plus",
    automationAdvanced: "Tự động hóa và báo cáo phân tích chuyên sâu",
    prioritySupport: "Hỗ trợ ưu tiên",
    everythingPro: "Mọi quyền lợi của Pro",
    aiCredits6x: "AI Credits gấp 6 lần Plus",
    highestLimits: "Hạn mức tài nguyên cao nhất cho cá nhân",
    accessBatch: "Hi Daniel! Access xử lý hàng loạt",
    studioExpanded: "Hi Daniel! Studio với hạn mức AI mở rộng",
    earlyAccess: "Tiếp cận sớm tính năng Beta đủ điều kiện",
    priorityHighSupport: "Hỗ trợ kỹ thuật ưu tiên cao",
  },

  cta: {
    startFree: "Bắt đầu miễn phí",
    choosePlus: "Chọn Plus",
    upgradePro: "Nâng cấp Pro",
    chooseUltra: "Khám phá Ultra",
    contactSales: "Liên hệ tư vấn",
    beta: "Tìm hiểu Beta kín",
    contact: "Xem trang Liên hệ",
  },

  status: {
    available: "Đang hoạt động",
    closedBeta: "Beta kín",
    comingSoon: "Sắp ra mắt",
    planned: "Đang lên kế hoạch",
    notVerified: "Chưa xác minh",
  },
  statusLegend: {
    available: "Mở cho người dùng theo phạm vi đã công bố.",
    closedBeta: "Đang thử nghiệm có kiểm soát với nhóm được mời.",
    comingSoon: "Đang được hoàn thiện, chưa mở cho người dùng.",
    planned: "Nằm trong định hướng, chưa có bản dùng thử.",
    notVerified: "Đã có trong kế hoạch gói nhưng chưa kiểm chứng trên hệ thống chạy thật.",
  },

  ecosystem: {
    eyebrow: "Trong mỗi gói",
    title: "Một nền tảng. Năm công cụ lớn.",
    subtitle: "Mỗi thành phần có nhãn tình trạng riêng: quyền lợi chỉ dùng được khi thành phần đó đã phát hành.",
    platformName: "Dan Platform",
    platformText: "Nền tảng quản lý và vận hành đào tạo chính, có trong mọi gói.",
    platformModules: [
      "Quản lý lớp học",
      "Quản lý học viên",
      "Kiểm tra và đánh giá",
      "Ngân hàng câu hỏi",
      "Bài thu hoạch",
      "Polling",
      "Survey",
      "Discussion",
      "Gamification",
    ],
    playName: "Dan PLAY",
    playText: "Học qua trò chơi tương tác — một module bên trong Dan Platform.",
    tools: {
      lms: { name: "Hi Daniel! LMS", text: "Khóa học, bài học, bài tập và theo dõi tiến độ." },
      insight: { name: "Hi Daniel! Insight", text: "Phân tích dữ liệu học tập; chỉ mở sau khi đạt các hạng mục an toàn dữ liệu." },
      studio: { name: "Hi Daniel! Studio", text: "Soạn nội dung với trợ lý AI, bắt đầu từ câu hỏi trắc nghiệm." },
      live: { name: "Hi Daniel! Live", text: "Buổi học trực tuyến theo liên kết kèm tương tác thời gian thực." },
      access: { name: "Hi Daniel! Access", text: "Chấm bài thi tự động bằng AI. Đang chờ phiên bản chính thức." },
    },
  },

  compare: {
    eyebrow: "So sánh",
    title: "So sánh chi tiết các gói.",
    subtitle: "Mức quyền lợi theo khung giá dự kiến. Ô “Đang xác định” là hạng mục chưa được chốt.",
    summary: "Tổng quan",
    feature: "Hạng mục",
    groups: {
      danPlatform: "Dan Platform",
      tools: "Công cụ học tập",
      ai: "AI và năng suất",
      support: "Hỗ trợ",
    },
    rows: {
      danPlatform: "Dan Platform",
      danPlay: "Dan PLAY",
      lms: "Hi Daniel! LMS",
      insight: "Hi Daniel! Insight",
      studio: "Hi Daniel! Studio",
      live: "Hi Daniel! Live",
      access: "Hi Daniel! Access",
      automation: "Tự động hóa",
      support: "Hỗ trợ",
      earlyAccess: "Tiếp cận sớm",
      classrooms: "Quản lý lớp học",
      students: "Quản lý học viên",
      assessment: "Kiểm tra trực tuyến",
      questionBank: "Ngân hàng câu hỏi",
      importWordExcel: "Import câu hỏi Word/Excel",
      rosterImportExport: "Import/export danh sách học viên",
      reports: "Báo cáo",
      polling: "Polling",
      survey: "Survey",
      discussion: "Discussion",
      gamification: "Gamification",
      aiCredits: "AI Credits",
      aiContent: "Tạo nội dung có AI hỗ trợ",
      documentProcessing: "Xử lý tài liệu",
      ocr: "OCR",
      batchProcessing: "Xử lý hàng loạt",
      advancedAnalytics: "Phân tích nâng cao",
      workflowAutomation: "Tự động hóa quy trình",
    },
    levels: {
      notIncluded: "Không bao gồm",
      included: "Có",
      trial: "Trải nghiệm",
      basic: "Cơ bản",
      limited: "Giới hạn",
      standard: "Tiêu chuẩn",
      advanced: "Nâng cao",
      full: "Đầy đủ",
      aiAdvanced: "AI nâng cao",
      aiExpanded: "AI mở rộng",
      deep: "Chuyên sâu",
      expanded: "Mở rộng",
      batch: "Xử lý hàng loạt",
      community: "Cộng đồng",
      priority: "Ưu tiên",
      priorityHigh: "Ưu tiên cao",
      byWave: "Tùy đợt",
      conditional: "Có điều kiện",
      credits1x: "1x",
      credits3x: "3x",
      credits6x: "6x",
      tbd: "Đang xác định",
    },
    legend: "“Trải nghiệm”: dùng thử có giới hạn. “Giới hạn”: có hạn mức sử dụng thấp hơn gói trên. “Tùy đợt” / “Có điều kiện”: theo từng chương trình thử nghiệm.",
  },

  limits: {
    eyebrow: "Hạn mức",
    title: "Hạn mức tài nguyên.",
    badge: "Dự kiến — chưa phải cam kết",
    subtitle:
      "Cấu hình thương mại dự kiến, chưa được kiểm chứng bằng chi phí vận hành và kiểm thử tải. Có thể thay đổi trước khi mở bán.",
    rows: {
      teachers: "Giáo viên chính",
      activeClasses: "Lớp đang hoạt động",
      activeLearners: "Học viên hoạt động mỗi tháng",
      lmsCourses: "Khóa học LMS",
      storageGb: "Dung lượng lưu trữ",
      aiCredits: "AI Credits (tương đối)",
    },
    trial: "Dùng thử",
    gb: "GB",
    notes: [
      "Học viên hoạt động mỗi tháng là số học viên có hoạt động trong tháng, không phải số người truy cập cùng lúc.",
      "Hạn mức cho phiên PLAY và Live sẽ chỉ được công bố sau khi có kết quả kiểm thử tải.",
      "Không có gói nào lưu trữ không giới hạn.",
    ],
  },

  ai: {
    eyebrow: "Hi Daniel! AI Credits",
    title: "Một hạn mức AI — sử dụng xuyên suốt hệ sinh thái.",
    subtitle:
      "AI Credits dự kiến dùng chung cho các chức năng AI trong Studio, Insight, Access và các chức năng AI phát hành sau này. Hệ thống Credits chưa hoạt động.",
    usedByTitle: "Dự kiến dùng cho",
    laterTools: "Các chức năng AI phát hành sau",
    scaleTitle: "Hạn mức theo gói",
    scale: { free: "Dùng thử", plus: "1x", pro: "3x", ultra: "6x", enterprise: "Theo nhu cầu" },
    enterprise: "Enterprise",
    plannedTitle: "Đang lên kế hoạch cho tài khoản",
    plannedUi: {
      allowance: "Hạn mức AI hằng tháng",
      used: "Số Credits đã dùng",
      remaining: "Số Credits còn lại",
      packs: "Gói Credits bổ sung",
      history: "Lịch sử sử dụng",
      notifications: "Thông báo khi sắp hết hạn mức",
    },
    notes: [
      "Số Credits cụ thể của từng gói và cách quy đổi một Credit sẽ được công bố khi hệ thống sẵn sàng.",
      "Không gói nào có AI không giới hạn.",
      "Giá gói Credits bổ sung chưa được công bố.",
    ],
  },

  founding: {
    eyebrow: "Ưu đãi ra mắt",
    title: "Hi Daniel! Founding Members",
    subtitle: "Dành cho {seats} khách hàng trả phí đầu tiên, áp dụng trong {months} tháng đầu kể từ khi đăng ký.",
    plan: "Gói",
    standard: "Giá tiêu chuẩn",
    founding: "Giá Founding Member",
    notes: [
      "Ưu đãi không phải giá trọn đời; sau {months} tháng áp dụng giá tiêu chuẩn.",
      "Không cộng dồn với ưu đãi thanh toán năm.",
    ],
  },

  enterprise: {
    eyebrow: "Enterprise",
    title: "Xây dựng cho tổ chức.",
    subtitle:
      "Cho trường học, học viện, đại học, trung tâm đào tạo và doanh nghiệp. Báo giá theo quy mô; không có giá niêm yết.",
    capabilitiesTitle: "Định hướng cho tổ chức",
    capabilities: {
      multiTeacher: "Nhiều tài khoản giáo viên",
      orgAdmin: "Quản trị tổ chức tập trung",
      orgRoles: "Phân quyền theo tổ chức",
      customLimits: "Hạn mức tài nguyên tùy chỉnh",
      customAi: "AI Credits theo nhu cầu",
      integrations: "Tích hợp hệ thống",
      orgReports: "Báo cáo cấp tổ chức",
      onboarding: "Tư vấn triển khai",
      contractSupport: "Chính sách hỗ trợ theo hợp đồng",
      privateDeployment: "Phương án triển khai riêng khi khả thi",
    },
    note: "Các năng lực trên đang được chuẩn bị (định danh hợp nhất, SSO và đa tổ chức chưa hoàn thành). Kênh tư vấn chính thức sẽ được công bố trên trang Liên hệ.",
  },

  faq: {
    eyebrow: "Câu hỏi thường gặp",
    title: "Giải đáp về gói và thanh toán.",
    items: [
      {
        q: "Hi Daniel! gồm những công cụ nào?",
        a: "Hi Daniel! gồm Dan Platform (nền tảng quản lý và vận hành đào tạo) và năm công cụ lớn: Hi Daniel! LMS, Insight, Studio, Live và Access. Mỗi thành phần có nhãn tình trạng riêng trên trang này và trang Sản phẩm.",
      },
      {
        q: "Dan PLAY có nằm trong Dan Platform không?",
        a: "Có. Dan PLAY là một module bên trong Dan Platform, không phải công cụ độc lập. Dan PLAY hiện đang được hoàn thiện.",
      },
      {
        q: "Plus, Pro và Ultra khác nhau thế nào?",
        a: "Plus ({plus.monthly}/tháng) cho giáo viên và gia sư cần đầy đủ nghiệp vụ tiêu chuẩn. Pro ({pro.monthly}/tháng) là gói được khuyến nghị, mở mức nâng cao cho cả năm công cụ và AI Credits gấp 3 lần Plus. Ultra ({ultra.monthly}/tháng) có AI Credits gấp 6 lần Plus và hạn mức cao nhất cho cá nhân.",
      },
      {
        q: "Học viên có cần mua gói đăng ký không?",
        a: "Các gói trên dành cho người giảng dạy và tổ chức. Chính sách dành riêng cho học viên chưa được công bố.",
      },
      {
        q: "AI Credits hoạt động như thế nào?",
        a: "AI Credits là một hạn mức AI dùng chung cho các chức năng AI trong Studio, Insight và Access. Free có Credits dùng thử, Plus 1x, Pro 3x, Ultra 6x, Enterprise theo nhu cầu. Số Credits cụ thể và cách quy đổi chưa được công bố; hệ thống Credits chưa hoạt động.",
      },
      {
        q: "Tôi có thể mua thêm AI Credits không?",
        a: "Gói Credits bổ sung nằm trong kế hoạch, nhưng giá và thời điểm mở bán chưa được công bố.",
      },
      {
        q: "Thanh toán hàng năm tiết kiệm bao nhiêu?",
        a: "Thanh toán năm là trả 10 tháng, dùng 12 tháng — tiết kiệm khoảng {percent}. Ví dụ Pro: {pro.annual}/năm thay vì {pro.twelve} khi trả từng tháng, tiết kiệm {pro.savings}.",
      },
      {
        q: "Tôi có thể nâng cấp hoặc hạ gói không?",
        a: "Việc đổi gói sẽ được hỗ trợ khi mở bán. Quy định chi tiết (thời điểm áp dụng, cách tính phần chênh lệch) chưa được công bố.",
      },
      {
        q: "Dữ liệu của tôi sẽ thế nào khi hết hạn đăng ký?",
        a: "Chính sách xử lý dữ liệu khi hết hạn hoặc hạ gói đang được hoàn thiện và sẽ được công bố trước khi mở bán.",
      },
      {
        q: "Gói nào phù hợp cho giáo viên cá nhân?",
        a: "Plus phù hợp với giáo viên và gia sư cần nghiệp vụ tiêu chuẩn; Pro phù hợp nếu bạn quản lý nhiều lớp hoặc dùng AI và phân tích thường xuyên. Free giúp bạn làm quen trước.",
      },
      {
        q: "Gói nào phù hợp cho trường học và tổ chức?",
        a: "Enterprise, với nhiều tài khoản giáo viên, quản trị tập trung và hạn mức tùy chỉnh. Các năng lực này đang được chuẩn bị; xem trang Liên hệ để biết kênh tư vấn khi được công bố.",
      },
      {
        q: "Các công cụ đang Beta kín đã được bao gồm chưa?",
        a: "Gói chỉ bao gồm công cụ khi công cụ đó đã phát hành. Công cụ đang Beta kín chỉ mở cho nhóm được mời và không được tính phí.",
      },
      {
        q: "Khi nào tôi có thể dùng các công cụ sắp phát hành?",
        a: "Thời điểm phát hành từng công cụ sẽ được cập nhật trên trang Sản phẩm. Hiện chưa có lịch phát hành chính thức.",
      },
      {
        q: "Hi Daniel! hỗ trợ những phương thức thanh toán nào?",
        a: "Hi Daniel! chưa nhận thanh toán. Phương thức thanh toán sẽ được công bố khi mở bán.",
      },
      {
        q: "Tôi có thể liên hệ hỗ trợ ở đâu?",
        a: "Kênh hỗ trợ chính thức sẽ được công bố trên trang Liên hệ. Vui lòng không dùng các kênh không được công bố trên website này.",
      },
    ],
  },

  final: {
    title: "Một lần đăng ký — Một hệ sinh thái giáo dục.",
    subtitle: "Các gói sẽ mở bán sau giai đoạn Beta kín. Tìm hiểu chương trình Beta để trải nghiệm sớm.",
  },

  preview: {
    link: "Xem bảng giá chi tiết và so sánh gói",
  },
};

export type PricingCopy = typeof pricingVi;
