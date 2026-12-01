// Nội dung tiếng Việt của các trang giải pháp, doanh nghiệp, tài nguyên, Beta Demo và pháp lý.
// Quy tắc trung thực (bắt buộc): xem đầu file content/pages/types.ts.
// - "beta": chức năng đã có trong Hi Daniel! LMS hoặc Dan Platform (giai đoạn Beta, truy cập bằng tài khoản được cấp).
// - "roadmap": định hướng / đang phát triển (Live, Studio, Insights, trợ lý AI…). Không mô tả như đã có.
import type { SitePages } from "./types";

const UPDATED = "2026-12-01";

const vi: SitePages = {
  ui: {
    home: "Trang chủ",
    breadcrumbLabel: "Đường dẫn",
    status: { available: "Đang hoạt động", beta: "Beta", roadmap: "Định hướng phát triển" },
    draftTitle: "BẢN DỰ THẢO — CHỜ CHỦ SỞ HỮU VÀ BỘ PHẬN PHÁP LÝ XEM XÉT",
    draftText:
      "Văn bản này là bản dự thảo để tham khảo, chưa phải cam kết pháp lý chính thức của Hi Daniel!. Thông tin pháp nhân, thời hạn lưu trữ dữ liệu và kênh liên hệ chính thức sẽ được bổ sung sau khi được phê duyệt.",
    onThisPage: "Trên trang này",
    lastUpdated: "Cập nhật lần cuối",
    learnMore: "Tìm hiểu thêm",
  },

  // ------------------------------------------------------------------ Giải pháp (tổng quan)
  solutions: {
    meta: {
      title: "Giải pháp — Hi Daniel!",
      description:
        "Hi Daniel! cho trường học, trung tâm đào tạo, doanh nghiệp và giáo viên độc lập: quản lý khóa học, giao bài, chấm điểm, theo dõi tiến độ và tương tác trong lớp học.",
    },
    crumb: "Giải pháp",
    hero: {
      eyebrow: "Giải pháp",
      title: "Một hệ sinh thái, nhiều cách dạy và học.",
      lead:
        "Mỗi đơn vị đào tạo có nhịp vận hành riêng. Hãy chọn nhóm gần nhất với bạn để xem Hi Daniel! hỗ trợ những gì hôm nay và đang hướng tới điều gì.",
      status:
        "Hi Daniel! đang trong giai đoạn Beta Demo. Trên mỗi trang, chức năng đã có được gắn nhãn “Beta”, còn những gì đang phát triển được gắn nhãn “Định hướng phát triển”.",
    },
    blocks: [
      {
        type: "cards",
        title: "Bạn đang tìm giải pháp cho ai?",
        columns: 2,
        items: [
          {
            icon: "school",
            title: "Trường học",
            text: "Tổ chức lớp học, học liệu, bài tập và đánh giá trên một nền tảng; giúp giáo viên và nhà trường nắm được tiến độ học tập.",
            href: "/solutions/schools/",
            linkLabel: "Giải pháp cho trường học",
          },
          {
            icon: "building",
            title: "Trung tâm đào tạo",
            text: "Quản lý chương trình, lớp và học viên; dạy trực tuyến hoặc kết hợp; theo dõi tiến độ và kết quả của từng khóa.",
            href: "/solutions/academies/",
            linkLabel: "Giải pháp cho trung tâm",
          },
          {
            icon: "briefcase",
            title: "Doanh nghiệp",
            text: "Đào tạo nội bộ, onboarding nhân sự mới, kiểm tra mức độ hiểu bài, khảo sát và tương tác trong các buổi đào tạo.",
            href: "/solutions/business/",
            linkLabel: "Giải pháp cho doanh nghiệp",
          },
          {
            icon: "teacher",
            title: "Giáo viên và giảng viên độc lập",
            text: "Xây dựng khóa học, giao bài, chấm điểm và giữ kết nối với người học mà không cần một bộ máy kỹ thuật riêng.",
            href: "/solutions/teachers/",
            linkLabel: "Giải pháp cho giáo viên",
          },
        ],
      },
      {
        type: "cards",
        title: "Các thành phần của hệ sinh thái",
        intro: "Mỗi giải pháp kết hợp các thành phần dưới đây. Trạng thái được ghi rõ để bạn biết điều gì có thể trình diễn ngay.",
        columns: 3,
        items: [
          {
            icon: "book",
            title: "Hi Daniel! LMS",
            text: "Khóa học, bài học, học viên, bài tập, chấm điểm và theo dõi tiến độ.",
            status: "beta",
            href: "/lms/",
          },
          {
            icon: "survey",
            title: "Dan Platform",
            text: "Quản lý đào tạo, khảo sát, biểu quyết, thảo luận và trò chơi tương tác.",
            status: "beta",
          },
          {
            icon: "video",
            title: "Hi Daniel! Live",
            text: "Lớp học trực tuyến với bảng trắng và phòng thảo luận.",
            status: "roadmap",
          },
          {
            icon: "sparkles",
            title: "Hi Daniel! Studio",
            text: "Soạn bài giảng và câu hỏi với sự hỗ trợ của AI.",
            status: "roadmap",
          },
          {
            icon: "chart",
            title: "Hi Daniel! Insights",
            text: "Báo cáo và phân tích dữ liệu học tập.",
            status: "roadmap",
          },
          {
            icon: "phone",
            title: "Trên thiết bị di động",
            text: "Dùng qua trình duyệt trên điện thoại và máy tính bảng.",
            status: "available",
            href: "/mobile/",
          },
        ],
      },
      {
        type: "cta",
        title: "Chưa chắc giải pháp nào phù hợp?",
        text: "Hãy kể cho chúng tôi về đơn vị của bạn. Chúng tôi sẽ giới thiệu những gì Hi Daniel! có thể trình diễn trong giai đoạn Beta.",
        actions: [
          { label: "Liên hệ tư vấn", href: "/contact/#consulting", variant: "primary" },
          { label: "Tìm hiểu Beta Demo", href: "/demo/" },
        ],
      },
    ],
  },

  solutionPages: {
    // ---------------------------------------------------------------- Trường học
    schools: {
      meta: {
        title: "Giải pháp cho trường học — Hi Daniel!",
        description:
          "Hi Daniel! giúp trường học tổ chức lớp học, học liệu, bài tập và đánh giá trên một nền tảng, theo dõi tiến độ học sinh và chuyển đổi số từng bước.",
      },
      crumb: "Trường học",
      hero: {
        eyebrow: "Giải pháp · Trường học",
        title: "Chuyển đổi số lớp học, từng bước vững chắc.",
        lead:
          "Nhà trường cần một nơi để giáo viên tổ chức học liệu, giao bài, chấm điểm và theo dõi tiến độ — mà không làm tăng thêm khối lượng công việc. Hi Daniel! được thiết kế để bắt đầu từ những việc giáo viên đang làm mỗi ngày.",
        actions: [
          { label: "Đề nghị trình diễn", href: "/contact/#demo", variant: "primary" },
          { label: "Xem Hi Daniel! LMS", href: "/lms/" },
        ],
      },
      blocks: [
        {
          type: "cards",
          eyebrow: "Thách thức",
          title: "Những điều nhà trường thường gặp",
          columns: 3,
          items: [
            {
              icon: "layers",
              title: "Học liệu phân tán",
              text: "Bài giảng, tài liệu và bài tập nằm rải rác ở email, nhóm chat và ổ đĩa cá nhân; khó tìm lại và khó dùng chung giữa các lớp.",
            },
            {
              icon: "clipboard",
              title: "Chấm bài tốn thời gian",
              text: "Thu bài, chấm, ghi điểm và phản hồi cho từng học sinh chiếm phần lớn thời gian ngoài giờ lên lớp của giáo viên.",
            },
            {
              icon: "eye",
              title: "Khó nhìn thấy tiến độ",
              text: "Giáo viên chủ nhiệm và tổ chuyên môn khó biết học sinh nào đang chậm lại cho đến khi có kết quả kiểm tra.",
            },
            {
              icon: "refresh",
              title: "Chuyển đổi số rời rạc",
              text: "Mỗi giáo viên dùng một công cụ khác nhau, dữ liệu không liên thông, khó đánh giá hiệu quả chung.",
            },
            {
              icon: "users",
              title: "Mức độ sẵn sàng khác nhau",
              text: "Không phải giáo viên nào cũng quen với công cụ số; giải pháp cần dễ dùng và triển khai được theo lộ trình.",
            },
            {
              icon: "shield",
              title: "Dữ liệu học sinh cần được bảo vệ",
              text: "Thông tin của học sinh — nhiều em chưa đủ tuổi thành niên — đòi hỏi phân quyền rõ ràng và quy trình xử lý cẩn trọng.",
            },
          ],
        },
        {
          type: "cards",
          eyebrow: "Hi Daniel! hỗ trợ",
          title: "Những gì nhà trường có thể dùng",
          intro: "Chức năng gắn nhãn “Beta” đã có trong Hi Daniel! LMS hoặc Dan Platform và có thể được trình diễn. Các mục “Định hướng phát triển” chưa sẵn sàng.",
          columns: 3,
          items: [
            {
              icon: "book",
              title: "Quản lý lớp học và học liệu",
              text: "Tạo khóa học theo môn hoặc khối lớp, chia thành chương và bài: video, bài đọc, trắc nghiệm, bài tập. Đính kèm tài liệu chỉ học sinh đã ghi danh mới tải được.",
              status: "beta",
            },
            {
              icon: "clipboard",
              title: "Bài tập và đánh giá",
              text: "Học sinh nộp bài bằng văn bản hoặc tệp; giáo viên chấm điểm và nhận xét. Bài trắc nghiệm được chấm ngay khi nộp.",
              status: "beta",
            },
            {
              icon: "chart",
              title: "Theo dõi tiến độ",
              text: "Học sinh thấy tiến độ từng khóa và bài nên học tiếp; giáo viên có bảng điểm theo từng học sinh của khóa mình phụ trách.",
              status: "beta",
            },
            {
              icon: "survey",
              title: "Tương tác trong giờ học",
              text: "Khảo sát, biểu quyết nhanh, thảo luận nhóm và trò chơi tương tác qua các module của Dan Platform.",
              status: "beta",
            },
            {
              icon: "key",
              title: "Phân quyền theo vai trò",
              text: "Không gian riêng cho học sinh, giáo viên và quản trị viên; quản trị viên cấp hoặc thu hồi quyền học, kèm nhật ký các thay đổi quan trọng.",
              status: "beta",
            },
            {
              icon: "chart",
              title: "Phân tích dữ liệu toàn trường",
              text: "Báo cáo tổng hợp cho tổ chuyên môn và ban giám hiệu, cảnh báo sớm học sinh cần hỗ trợ (Hi Daniel! Insights).",
              status: "roadmap",
            },
            {
              icon: "sparkles",
              title: "AI hỗ trợ dạy và học",
              text: "Gợi ý câu hỏi, hỗ trợ soạn học liệu và giải đáp cho học sinh — luôn để giáo viên kiểm duyệt (Hi Daniel! Studio).",
              status: "roadmap",
            },
            {
              icon: "video",
              title: "Lớp học trực tuyến",
              text: "Dạy trực tuyến với bảng trắng và phòng thảo luận cho các buổi học từ xa hoặc phụ đạo (Hi Daniel! Live).",
              status: "roadmap",
            },
          ],
        },
        {
          type: "split",
          eyebrow: "Tình huống sử dụng",
          title: "Một tuần học với Hi Daniel!",
          paragraphs: [
            "Đầu tuần, giáo viên bộ môn đưa bài giảng và phiếu bài tập lên khóa học của lớp. Học sinh vào xem video, đọc tài liệu và làm bài trắc nghiệm ngắn ở nhà; kết quả trắc nghiệm có ngay để các em tự kiểm tra.",
            "Trên lớp, giáo viên dùng một câu hỏi biểu quyết để xem cả lớp đã hiểu đến đâu trước khi chuyển sang nội dung mới. Cuối tuần, giáo viên chấm bài tự luận học sinh đã nộp, ghi nhận xét và xem bảng điểm để biết em nào cần được hỗ trợ thêm.",
          ],
          points: [
            "Ôn tập và tự kiểm tra ở nhà bằng bài trắc nghiệm chấm ngay.",
            "Lớp học đảo ngược: xem bài giảng trước, thảo luận trên lớp.",
            "Bài tập dự án nộp bằng tệp, chấm và phản hồi trực tuyến.",
            "Khảo sát ý kiến học sinh hoặc phụ huynh về một hoạt động của trường.",
          ],
        },
        {
          type: "steps",
          eyebrow: "Lộ trình triển khai",
          title: "Bắt đầu nhỏ, mở rộng khi sẵn sàng",
          intro: "Lộ trình gợi ý dưới đây được điều chỉnh theo quy mô và mức độ sẵn sàng của từng trường.",
          items: [
            { title: "Tìm hiểu nhu cầu", text: "Trao đổi với ban giám hiệu và tổ chuyên môn về mục tiêu, khối lớp và môn học muốn bắt đầu." },
            { title: "Trình diễn và thử nghiệm", text: "Trình diễn các chức năng Beta với một nhóm giáo viên nòng cốt, trên dữ liệu mẫu." },
            { title: "Thí điểm có kiểm soát", text: "Áp dụng cho một vài lớp với tài khoản được cấp, thu thập phản hồi của giáo viên và học sinh." },
            { title: "Đánh giá và mở rộng", text: "Cùng nhà trường đánh giá kết quả thí điểm trước khi quyết định mở rộng." },
          ],
        },
        {
          type: "faq",
          title: "Câu hỏi thường gặp",
          items: [
            {
              q: "Trường tôi có thể dùng Hi Daniel! ngay bây giờ không?",
              a: "Hi Daniel! đang trong giai đoạn Beta Demo và chưa mở đăng ký công khai. Nhà trường có thể liên hệ để được trình diễn; việc thí điểm sẽ được trao đổi riêng.",
            },
            {
              q: "Giáo viên cần biết công nghệ đến mức nào?",
              a: "Nếu giáo viên đã quen soạn tài liệu trên máy tính và dùng trình duyệt web, họ có thể bắt đầu với các thao tác cơ bản: tạo bài, giao bài và chấm điểm.",
            },
            {
              q: "Học sinh có cần cài ứng dụng không?",
              a: "Không. Hiện Hi Daniel! được dùng qua trình duyệt web trên máy tính, máy tính bảng và điện thoại. Chưa có ứng dụng cài đặt trên App Store hay Google Play.",
            },
            {
              q: "Dữ liệu học sinh được xử lý thế nào?",
              a: "Quyền truy cập được phân theo vai trò học sinh, giáo viên và quản trị viên. Chính sách bảo mật chính thức đang được hoàn thiện; các điều khoản xử lý dữ liệu sẽ được thống nhất với nhà trường trước khi thí điểm.",
            },
            {
              q: "Hi Daniel! có thay thế phần mềm quản lý trường học hiện có không?",
              a: "Hi Daniel! tập trung vào hoạt động dạy, học và đánh giá trong lớp. Việc kết nối với các hệ thống quản lý hiện có của trường là định hướng phát triển, chưa phải chức năng sẵn có.",
            },
          ],
        },
        {
          type: "cta",
          title: "Cùng xây dựng lớp học số cho trường bạn.",
          actions: [
            { label: "Đề nghị trình diễn", href: "/contact/#demo", variant: "primary" },
            { label: "Tìm hiểu Beta Demo", href: "/demo/" },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------- Trung tâm đào tạo
    academies: {
      meta: {
        title: "Giải pháp cho trung tâm đào tạo — Hi Daniel!",
        description:
          "Quản lý chương trình, lớp học và học viên; tổ chức đào tạo trực tuyến và kết hợp; theo dõi tiến độ và đánh giá kết quả với Hi Daniel!.",
      },
      crumb: "Trung tâm đào tạo",
      hero: {
        eyebrow: "Giải pháp · Trung tâm đào tạo",
        title: "Vận hành trung tâm gọn hơn, học viên tiến bộ rõ hơn.",
        lead:
          "Trung tâm ngoại ngữ, tin học hay kỹ năng đều cần quản lý nhiều khóa, nhiều lớp và nhiều học viên cùng lúc. Hi Daniel! gom chương trình, học liệu, bài tập và tiến độ về một nơi để đội ngũ tập trung vào chất lượng giảng dạy.",
        actions: [
          { label: "Liên hệ tư vấn", href: "/contact/#consulting", variant: "primary" },
          { label: "Xem bảng giá tham khảo", href: "/#pricing" },
        ],
      },
      blocks: [
        {
          type: "cards",
          eyebrow: "Hi Daniel! hỗ trợ",
          title: "Từ chương trình đến kết quả học tập",
          columns: 3,
          items: [
            {
              icon: "layers",
              title: "Quản lý chương trình đào tạo",
              text: "Xây dựng khóa học với mô tả, ảnh bìa, cấp độ, học phí hoặc miễn phí; lưu nháp, xuất bản hoặc lưu trữ khi kết thúc.",
              status: "beta",
            },
            {
              icon: "users",
              title: "Quản lý học viên",
              text: "Học viên tự ghi danh khóa miễn phí; quản trị viên cấp hoặc thu hồi quyền học của từng người cho khóa có phí.",
              status: "beta",
            },
            {
              icon: "book",
              title: "Xây dựng học liệu",
              text: "Chia khóa thành chương và bài với video, bài đọc, trắc nghiệm và bài tập; sắp xếp thứ tự và đính kèm tài liệu.",
              status: "beta",
            },
            {
              icon: "chart",
              title: "Theo dõi tiến độ học tập",
              text: "Mỗi học viên thấy bài đã hoàn thành và bài nên học tiếp; giáo viên theo dõi bảng điểm của khóa mình phụ trách.",
              status: "beta",
            },
            {
              icon: "clipboard",
              title: "Đánh giá kết quả đào tạo",
              text: "Bài trắc nghiệm chấm ngay, bài tập nộp bằng văn bản hoặc tệp được giáo viên chấm điểm và nhận xét.",
              status: "beta",
            },
            {
              icon: "game",
              title: "Tăng tương tác lớp học",
              text: "Biểu quyết, thảo luận nhóm và trò chơi tương tác trong buổi học qua Dan Platform.",
              status: "beta",
            },
            {
              icon: "video",
              title: "Đào tạo trực tuyến và kết hợp",
              text: "Lớp học trực tuyến tích hợp, kết hợp với học liệu tự học trên LMS (Hi Daniel! Live).",
              status: "roadmap",
            },
            {
              icon: "chart",
              title: "Báo cáo vận hành trung tâm",
              text: "Tổng hợp tỉ lệ hoàn thành, kết quả theo lớp và cảnh báo học viên có nguy cơ bỏ học (Hi Daniel! Insights).",
              status: "roadmap",
            },
            {
              icon: "sparkles",
              title: "Soạn đề và học liệu với AI",
              text: "Gợi ý câu hỏi luyện tập theo chủ đề và cấp độ, để giáo viên chỉnh sửa trước khi giao (Hi Daniel! Studio).",
              status: "roadmap",
            },
          ],
        },
        {
          type: "cards",
          eyebrow: "Tình huống ứng dụng",
          title: "Phù hợp với nhiều mô hình trung tâm",
          columns: 3,
          items: [
            {
              icon: "globe",
              title: "Trung tâm ngoại ngữ",
              text: "Bài nghe, bài đọc và từ vựng đưa lên theo từng buổi; bài trắc nghiệm ôn tập chấm ngay; bài viết nộp bằng văn bản để giáo viên chữa và nhận xét.",
            },
            {
              icon: "code",
              title: "Trung tâm tin học và lập trình",
              text: "Video hướng dẫn từng bước, tài liệu đính kèm và bài thực hành nộp bằng tệp; giáo viên chấm và phản hồi trên từng bài nộp.",
            },
            {
              icon: "lightbulb",
              title: "Trung tâm kỹ năng",
              text: "Học viên xem nội dung trước buổi học, buổi học dùng biểu quyết và thảo luận nhóm để luyện tập và chia sẻ quan điểm.",
            },
          ],
        },
        {
          type: "steps",
          eyebrow: "Lộ trình ứng dụng",
          title: "Đưa Hi Daniel! vào trung tâm của bạn",
          items: [
            { title: "Chọn một khóa thí điểm", text: "Bắt đầu với một khóa có nhiều học viên và học liệu đã sẵn sàng." },
            { title: "Số hóa học liệu", text: "Đưa bài giảng, tài liệu và bài tập của khóa thí điểm lên LMS theo chương và bài." },
            { title: "Vận hành và lắng nghe", text: "Giáo viên giao bài, chấm điểm; trung tâm ghi nhận phản hồi của học viên." },
            { title: "Nhân rộng", text: "Áp dụng quy trình đã kiểm chứng cho các khóa và cơ sở khác." },
          ],
        },
        {
          type: "faq",
          title: "Câu hỏi thường gặp",
          items: [
            {
              q: "Trung tâm có thể thu học phí trực tuyến qua Hi Daniel! không?",
              a: "Chưa. Khóa học có thể được đánh dấu có phí hoặc miễn phí, nhưng thanh toán trực tuyến chưa được mở. Quyền học của khóa có phí do quản trị viên cấp.",
            },
            {
              q: "Bảng giá trên website có phải giá chính thức không?",
              a: "Bảng giá hiện là tham khảo trong giai đoạn Beta Demo. Giá và gói dịch vụ chính thức sẽ được xác nhận khi trao đổi và ký kết với từng đơn vị.",
            },
            {
              q: "Học viên có thể tự đăng ký tài khoản không?",
              a: "Trong giai đoạn Beta, Hi Daniel! chưa mở đăng ký tài khoản công khai. Tài khoản được cấp cho các đơn vị tham gia thí điểm.",
            },
            {
              q: "Một giáo viên có thể phụ trách nhiều khóa không?",
              a: "Có. Khu vực giáo viên hiển thị danh sách khóa học phụ trách, bảng điểm theo học viên và trang chấm bài tập của từng khóa.",
            },
          ],
        },
        {
          type: "cta",
          title: "Kể cho chúng tôi về trung tâm của bạn.",
          actions: [
            { label: "Liên hệ tư vấn", href: "/contact/#consulting", variant: "primary" },
            { label: "Tìm hiểu Beta Demo", href: "/demo/" },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------- Doanh nghiệp
    business: {
      meta: {
        title: "Giải pháp đào tạo cho doanh nghiệp — Hi Daniel!",
        description:
          "Đào tạo nội bộ, onboarding nhân sự, đào tạo sản phẩm và quy trình, kiểm tra mức độ hiểu biết, khảo sát và tương tác trong các buổi đào tạo với Hi Daniel!.",
      },
      crumb: "Doanh nghiệp",
      hero: {
        eyebrow: "Giải pháp · Doanh nghiệp",
        title: "Đào tạo nội bộ liên tục, đo được và gần gũi.",
        lead:
          "Nhân sự mới cần hòa nhập nhanh, đội ngũ cần cập nhật kiến thức sản phẩm và quy trình thường xuyên. Hi Daniel! giúp phòng đào tạo tổ chức nội dung, kiểm tra mức độ hiểu bài và lắng nghe người học trên cùng một nền tảng.",
        actions: [
          { label: "Liên hệ tư vấn", href: "/contact/#consulting", variant: "primary" },
          { label: "Đề nghị trình diễn", href: "/contact/#demo" },
        ],
      },
      blocks: [
        {
          type: "cards",
          eyebrow: "Nhu cầu đào tạo",
          title: "Những chương trình doanh nghiệp có thể tổ chức",
          columns: 3,
          items: [
            {
              icon: "rocket",
              title: "Onboarding nhân sự",
              text: "Lộ trình hội nhập gồm giới thiệu công ty, văn hóa, chính sách và công cụ làm việc, kèm bài kiểm tra ngắn sau mỗi phần.",
            },
            {
              icon: "book",
              title: "Kiến thức sản phẩm",
              text: "Khóa học cho đội bán hàng và chăm sóc khách hàng, cập nhật khi sản phẩm thay đổi.",
            },
            {
              icon: "clipboard",
              title: "Quy trình và nghiệp vụ",
              text: "Hướng dẫn từng bước kèm tài liệu đính kèm, giúp chuẩn hóa cách làm giữa các chi nhánh.",
            },
            {
              icon: "check",
              title: "Kiểm tra mức độ hiểu biết",
              text: "Bài trắc nghiệm chấm ngay và bài tập tình huống để người phụ trách đánh giá, nhận xét.",
            },
            {
              icon: "survey",
              title: "Khảo sát và phản hồi",
              text: "Thu thập ý kiến sau mỗi khóa đào tạo hoặc khảo sát nhu cầu đào tạo của các phòng ban.",
            },
            {
              icon: "message",
              title: "Tương tác trong buổi đào tạo",
              text: "Biểu quyết nhanh, thảo luận nhóm và trò chơi giúp buổi đào tạo trực tiếp sôi nổi hơn.",
            },
          ],
        },
        {
          type: "cards",
          eyebrow: "Hi Daniel! hỗ trợ",
          title: "Công cụ cho phòng đào tạo",
          columns: 3,
          items: [
            {
              icon: "layers",
              title: "Khóa học và bài học",
              text: "Video, bài đọc, trắc nghiệm và bài tập theo chương; tài liệu chỉ người đã ghi danh mới tải được.",
              status: "beta",
            },
            {
              icon: "key",
              title: "Cấp quyền học theo người",
              text: "Quản trị viên cấp hoặc thu hồi quyền học từng khóa cho từng nhân sự; có nhật ký thay đổi quan trọng.",
              status: "beta",
            },
            {
              icon: "chart",
              title: "Tiến độ và bảng điểm",
              text: "Người học thấy tiến độ của mình; người phụ trách xem bảng điểm theo từng học viên của khóa.",
              status: "beta",
            },
            {
              icon: "survey",
              title: "Dan Survey và Dan Polling",
              text: "Thiết kế, phát hành và tổng hợp khảo sát; biểu quyết và câu hỏi nhanh theo thời gian thực.",
              status: "beta",
            },
            {
              icon: "game",
              title: "Dan Discussion và Dan Gamification",
              text: "Thảo luận nhóm, tổng hợp ý kiến và trò chơi tương tác trong buổi đào tạo.",
              status: "beta",
            },
            {
              icon: "lock",
              title: "Đăng nhập một lần (SSO)",
              text: "Đăng nhập bằng tài khoản doanh nghiệp và phân quyền nâng cao.",
              status: "roadmap",
            },
            {
              icon: "file",
              title: "Quản trị tri thức doanh nghiệp",
              text: "Thư viện tri thức có tìm kiếm, gắn với lộ trình đào tạo của từng vị trí.",
              status: "roadmap",
            },
            {
              icon: "chart",
              title: "Báo cáo hiệu quả đào tạo",
              text: "Báo cáo theo phòng ban và chương trình, cảnh báo nhân sự chưa hoàn thành đào tạo bắt buộc (Hi Daniel! Insights).",
              status: "roadmap",
            },
            {
              icon: "sparkles",
              title: "Trợ lý AI cho người học",
              text: "Giải đáp câu hỏi dựa trên tài liệu nội bộ đã được phê duyệt (Hi Daniel! Studio).",
              status: "roadmap",
            },
          ],
        },
        {
          type: "split",
          eyebrow: "Tình huống thực tế",
          title: "Tuần đầu tiên của một nhân viên mới",
          paragraphs: [
            "Ngày đầu, nhân viên mới nhận tài khoản và thấy khóa “Hội nhập” đã được cấp quyền. Mỗi phần — giới thiệu công ty, quy định nội bộ, công cụ làm việc — kết thúc bằng vài câu trắc nghiệm để tự kiểm tra.",
            "Cuối tuần, phòng nhân sự tổ chức một buổi gặp mặt, dùng biểu quyết nhanh để tìm hiểu những điểm nhân viên mới còn băn khoăn, rồi gửi khảo sát ngắn để cải thiện chương trình cho đợt sau.",
          ],
          points: [
            "Đào tạo liên tục: cập nhật khóa học khi quy trình hoặc sản phẩm thay đổi.",
            "Kiểm tra định kỳ kiến thức bắt buộc như an toàn lao động hoặc quy định nội bộ.",
            "Lấy ý kiến nhân viên trước và sau mỗi chương trình đào tạo.",
          ],
        },
        {
          type: "faq",
          title: "Câu hỏi thường gặp",
          items: [
            {
              q: "Doanh nghiệp có thể triển khai Hi Daniel! trên hạ tầng riêng không?",
              a: "Phương án triển khai riêng sẽ được trao đổi theo từng trường hợp; đây chưa phải gói dịch vụ có sẵn trong giai đoạn Beta.",
            },
            {
              q: "Có tích hợp với hệ thống nhân sự hoặc tài khoản công ty không?",
              a: "Đăng nhập một lần (SSO) và tích hợp hệ thống nhân sự là định hướng phát triển. Hiện tài khoản được cấp trực tiếp trên Hi Daniel!.",
            },
            {
              q: "Chúng tôi có thể dùng Dan Platform cho các buổi đào tạo trực tiếp không?",
              a: "Dan Platform hỗ trợ khảo sát, biểu quyết, thảo luận và trò chơi tương tác. Việc sử dụng trong giai đoạn Beta cần tài khoản được cấp.",
            },
          ],
        },
        {
          type: "cta",
          title: "Xây dựng chương trình đào tạo nội bộ cùng Hi Daniel!.",
          actions: [
            { label: "Liên hệ tư vấn", href: "/contact/#consulting", variant: "primary" },
            { label: "Đọc blog về chuyển đổi số", href: "/blog/" },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------- Giáo viên độc lập
    teachers: {
      meta: {
        title: "Giải pháp cho giáo viên và giảng viên độc lập — Hi Daniel!",
        description:
          "Xây dựng học liệu, thiết kế bài giảng, tổ chức lớp học, phát triển khóa học và tăng tương tác người học với Hi Daniel!.",
      },
      crumb: "Giáo viên độc lập",
      hero: {
        eyebrow: "Giải pháp · Giáo viên và giảng viên",
        title: "Tập trung vào việc dạy. Phần còn lại để Hi Daniel! lo.",
        lead:
          "Giáo viên dạy kèm, giảng viên tự do và chuyên gia đào tạo thường phải tự làm mọi việc: soạn bài, quản lý lớp, chấm bài, nhắc học viên. Hi Daniel! giúp bạn có một lớp học trực tuyến gọn gàng mà không cần đội ngũ kỹ thuật.",
        actions: [
          { label: "Liên hệ với chúng tôi", href: "/contact/#consulting", variant: "primary" },
          { label: "Xem Hi Daniel! LMS", href: "/lms/" },
        ],
      },
      blocks: [
        {
          type: "cards",
          eyebrow: "Hi Daniel! hỗ trợ",
          title: "Mọi việc của một người dạy",
          columns: 3,
          items: [
            {
              icon: "book",
              title: "Xây dựng học liệu",
              text: "Đưa video, bài đọc và tài liệu lên theo chương và bài; tài liệu chỉ học viên của bạn mới tải được.",
              status: "beta",
            },
            {
              icon: "layers",
              title: "Thiết kế bài giảng",
              text: "Sắp xếp thứ tự bài học thành lộ trình rõ ràng, xen kẽ nội dung với bài luyện tập.",
              status: "beta",
            },
            {
              icon: "users",
              title: "Tổ chức lớp học",
              text: "Học viên ghi danh khóa miễn phí; với khóa có phí, quyền học được cấp cho từng người.",
              status: "beta",
            },
            {
              icon: "check",
              title: "Câu hỏi và đánh giá",
              text: "Bài trắc nghiệm chấm ngay; bài tập tự luận hoặc nộp tệp để bạn chấm và nhận xét.",
              status: "beta",
            },
            {
              icon: "rocket",
              title: "Phát triển khóa học",
              text: "Lưu nháp, xuất bản hoặc lưu trữ khóa học; cập nhật nội dung bất cứ lúc nào.",
              status: "beta",
            },
            {
              icon: "message",
              title: "Tăng tương tác người học",
              text: "Biểu quyết, thảo luận và trò chơi trong buổi học qua Dan Platform.",
              status: "beta",
            },
            {
              icon: "sparkles",
              title: "AI hỗ trợ soạn bài",
              text: "Gợi ý câu hỏi, dàn ý bài giảng và hoạt động lớp học; bạn luôn là người duyệt cuối cùng (Hi Daniel! Studio).",
              status: "roadmap",
            },
            {
              icon: "video",
              title: "Dạy trực tuyến trực tiếp",
              text: "Buổi học trực tuyến với bảng trắng ngay trên nền tảng (Hi Daniel! Live).",
              status: "roadmap",
            },
            {
              icon: "globe",
              title: "Trang khóa học công khai",
              text: "Giới thiệu và bán khóa học trực tuyến cho học viên mới.",
              status: "roadmap",
            },
          ],
        },
        {
          type: "cards",
          eyebrow: "Tình huống ứng dụng",
          title: "Bạn dạy theo cách nào?",
          columns: 3,
          items: [
            {
              icon: "teacher",
              title: "Giáo viên dạy kèm",
              text: "Mỗi nhóm học sinh có một khóa riêng; bài tập về nhà và bài kiểm tra ngắn được giao và chấm ngay trên nền tảng, phụ huynh dễ theo dõi cùng con.",
            },
            {
              icon: "briefcase",
              title: "Giảng viên tự do",
              text: "Một khóa học dùng lại cho nhiều đợt; học liệu được cập nhật một lần và áp dụng cho mọi học viên mới.",
            },
            {
              icon: "lightbulb",
              title: "Chuyên gia đào tạo",
              text: "Buổi workshop trực tiếp kết hợp biểu quyết và thảo luận; học viên xem lại tài liệu và làm bài củng cố sau buổi học.",
            },
          ],
        },
        {
          type: "notice",
          tone: "info",
          title: "Về tài khoản trong giai đoạn Beta",
          text: "Hi Daniel! chưa mở đăng ký tài khoản công khai và chưa áp dụng thanh toán trực tuyến. Nếu bạn muốn trải nghiệm, hãy liên hệ để được giới thiệu chương trình Beta Demo.",
        },
        {
          type: "faq",
          title: "Câu hỏi thường gặp",
          items: [
            {
              q: "Tôi có cần biết lập trình hay thiết kế web không?",
              a: "Không. Bạn tạo khóa học, bài học và bài tập bằng các biểu mẫu trên trình duyệt.",
            },
            {
              q: "AI có tự soạn bài thay tôi không?",
              a: "Các công cụ AI của Hi Daniel! đang được phát triển với nguyên tắc hỗ trợ chứ không thay thế giáo viên: mọi nội dung AI gợi ý đều cần bạn xem lại và chỉnh sửa trước khi dùng.",
            },
            {
              q: "Học viên của tôi học trên điện thoại được không?",
              a: "Được, qua trình duyệt web trên điện thoại. Hiện chưa có ứng dụng cài đặt riêng.",
            },
          ],
        },
        {
          type: "cta",
          title: "Sẵn sàng đưa lớp học của bạn lên Hi Daniel!?",
          actions: [
            { label: "Liên hệ với chúng tôi", href: "/contact/#consulting", variant: "primary" },
            { label: "Đọc blog cho giáo viên", href: "/blog/" },
          ],
        },
      ],
    },
  },

  // ------------------------------------------------------------------ Về chúng tôi
  about: {
    meta: {
      title: "Về Hi Daniel! — Công nghệ giáo dục lấy con người làm trung tâm",
      description:
        "Hi Daniel! là thương hiệu công nghệ giáo dục xây dựng hệ sinh thái học tập cho giáo viên, người học và tổ chức đào tạo, ứng dụng AI một cách có trách nhiệm.",
    },
    crumb: "Về chúng tôi",
    hero: {
      eyebrow: "Về chúng tôi",
      title: "Học tập nên giống một cuộc trò chuyện.",
      lead:
        "Hi Daniel! là thương hiệu công nghệ giáo dục hướng tới ứng dụng AI và chuyển đổi số trong dạy và học. Chúng tôi xây dựng một hệ sinh thái giúp giáo viên dành thời gian cho học trò thay vì cho giấy tờ, và giúp người học thấy rõ mình đang tiến bộ ra sao.",
    },
    blocks: [
      {
        type: "split",
        eyebrow: "Hi Daniel! là gì?",
        title: "Một hệ sinh thái cho người dạy và người học",
        paragraphs: [
          "Tên gọi Hi Daniel! bắt đầu bằng một lời chào. Chúng tôi muốn công nghệ giáo dục thân thiện như một lời chào: dễ tiếp cận, gần gũi và khiến người ta muốn quay lại.",
          "Hệ sinh thái Hi Daniel! gồm Hi Daniel! LMS để quản lý khóa học, bài tập và tiến độ; Dan Platform cho quản lý đào tạo, khảo sát và tương tác; cùng các sản phẩm đang phát triển cho lớp học trực tuyến (Live), soạn bài với AI (Studio) và phân tích dữ liệu học tập (Insights).",
        ],
      },
      {
        type: "cards",
        title: "Tầm nhìn và sứ mệnh",
        columns: 2,
        items: [
          {
            icon: "compass",
            title: "Tầm nhìn",
            text: "Trở thành hệ sinh thái học tập mà giáo viên, người học và tổ chức đào tạo tại Việt Nam tin dùng mỗi ngày — nơi công nghệ làm việc dạy và học trở nên nhẹ nhàng và hứng khởi hơn.",
          },
          {
            icon: "target",
            title: "Sứ mệnh",
            text: "Gom các công cụ dạy và học về một nơi, giảm việc lặp lại cho giáo viên, giúp người học hiểu rõ hành trình của mình và giúp tổ chức ra quyết định dựa trên dữ liệu đáng tin cậy.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Giá trị cốt lõi",
        title: "Điều chúng tôi giữ gìn",
        columns: 4,
        items: [
          { icon: "heart", title: "Con người trước", text: "Công nghệ phục vụ giáo viên và người học, không phải ngược lại." },
          { icon: "eye", title: "Minh bạch", text: "Nói rõ điều gì đã có, điều gì đang phát triển; không phóng đại." },
          { icon: "lightbulb", title: "Đơn giản", text: "Mỗi thao tác bớt được một cú nhấp là thêm thời gian cho việc dạy." },
          { icon: "shield", title: "Trách nhiệm", text: "Bảo vệ dữ liệu người học và dùng AI một cách có kiểm soát." },
        ],
      },
      {
        type: "split",
        eyebrow: "Triết lý phát triển sản phẩm",
        title: "Bắt đầu từ lớp học thật",
        paragraphs: [
          "Chúng tôi xây dựng từ những việc giáo viên làm mỗi ngày: chuẩn bị bài, giao bài, chấm bài và theo dõi học trò. Mỗi chức năng được phát hành theo từng bước, thử nghiệm với người dùng thật trước khi mở rộng.",
          "Vì vậy trên website này, chức năng đã có được gắn nhãn “Beta”, còn những gì đang phát triển được ghi rõ là “Định hướng phát triển”.",
        ],
        points: [
          "Phát hành từng bước, lắng nghe phản hồi trước khi mở rộng.",
          "Giao diện tiếng Việt là mặc định, có thể chuyển sang tiếng Anh.",
          "Thiết kế cho cả máy tính và điện thoại.",
        ],
      },
      {
        type: "split",
        eyebrow: "AI lấy con người làm trung tâm",
        title: "AI là trợ lý, giáo viên là người quyết định",
        paragraphs: [
          "Chúng tôi tin AI có thể giúp giáo viên tiết kiệm thời gian soạn bài và giúp người học được hỗ trợ kịp thời. Nhưng AI có thể sai, và giáo dục cần sự thấu hiểu mà chỉ con người mang lại.",
          "Các công cụ AI của Hi Daniel! đang được phát triển theo các nguyên tắc dưới đây.",
        ],
        points: [
          "Nội dung do AI gợi ý luôn được giáo viên xem lại trước khi đến với người học.",
          "Nói rõ khi một nội dung được tạo với sự hỗ trợ của AI.",
          "Không dùng AI để thay thế đánh giá cuối cùng về người học.",
          "Hạn chế tối đa dữ liệu cá nhân được gửi tới nhà cung cấp AI, và chỉ khi đã thông báo rõ.",
        ],
      },
      {
        type: "cards",
        title: "Chúng tôi phục vụ ai",
        columns: 3,
        items: [
          { icon: "teacher", title: "Giáo viên và giảng viên", text: "Bớt việc lặp lại, thêm thời gian cho học trò.", href: "/solutions/teachers/" },
          { icon: "users", title: "Người học", text: "Biết mình đang ở đâu và nên học gì tiếp theo.", href: "/lms/" },
          { icon: "building", title: "Tổ chức đào tạo", text: "Trường học, trung tâm và doanh nghiệp vận hành đào tạo trên một nền tảng.", href: "/solutions/" },
        ],
      },
      {
        type: "notice",
        tone: "info",
        title: "Trạng thái phát triển hiện tại",
        text: "Hi Daniel! đang trong giai đoạn Beta Demo. Hi Daniel! LMS và Dan Platform đang được trình diễn và thử nghiệm với tài khoản được cấp; Hi Daniel! Live, Studio và Insights đang được phát triển. Chưa mở đăng ký tài khoản công khai.",
      },
      {
        type: "cta",
        title: "Muốn trò chuyện cùng Hi Daniel!?",
        actions: [
          { label: "Liên hệ với chúng tôi", href: "/contact/", variant: "primary" },
          { label: "Tìm hiểu Beta Demo", href: "/demo/" },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ Tuyển dụng
  careers: {
    meta: {
      title: "Tuyển dụng — Hi Daniel!",
      description:
        "Văn hóa phát triển sản phẩm, định hướng công nghệ và cơ hội đóng góp cho công nghệ giáo dục tại Hi Daniel!. Hiện chưa có vị trí tuyển dụng được công bố.",
    },
    crumb: "Tuyển dụng",
    hero: {
      eyebrow: "Tuyển dụng",
      title: "Cùng làm cho việc học bừng sáng.",
      lead:
        "Chúng tôi tìm kiếm những người tin rằng công nghệ có thể làm việc dạy và học trở nên tốt hơn — và đủ kiên nhẫn để xây dựng điều đó một cách cẩn thận.",
      status: "Hiện Hi Daniel! chưa có vị trí tuyển dụng được công bố. Khi có, các vị trí sẽ được đăng tại trang này.",
    },
    blocks: [
      {
        type: "cards",
        eyebrow: "Cách chúng tôi làm việc",
        title: "Văn hóa phát triển sản phẩm",
        columns: 3,
        items: [
          { icon: "users", title: "Gần người dùng", text: "Mọi quyết định sản phẩm bắt đầu từ việc lắng nghe giáo viên và người học." },
          { icon: "refresh", title: "Phát hành từng bước", text: "Làm nhỏ, kiểm thử kỹ, học từ phản hồi rồi mới mở rộng." },
          { icon: "eye", title: "Trung thực", text: "Nói rõ điều đã làm được và điều chưa; báo cáo đúng kết quả kiểm thử." },
        ],
      },
      {
        type: "split",
        eyebrow: "Định hướng công nghệ",
        title: "Web hiện đại, dễ truy cập, có trách nhiệm",
        paragraphs: [
          "Sản phẩm của Hi Daniel! được xây dựng trên nền tảng web hiện đại, chạy tốt trên máy tính và điện thoại, với hệ thống thiết kế chung để mọi sản phẩm có trải nghiệm nhất quán.",
          "Chúng tôi coi trọng khả năng truy cập (accessibility), hiệu năng trên thiết bị phổ thông, bảo vệ dữ liệu người học và ứng dụng AI có kiểm soát.",
        ],
      },
      {
        type: "cards",
        title: "Bạn có thể đóng góp điều gì",
        columns: 2,
        items: [
          {
            icon: "lightbulb",
            title: "Môi trường sáng tạo",
            text: "Những bài toán thật của lớp học Việt Nam: từ trải nghiệm giáo viên lớn tuổi lần đầu dùng công cụ số đến cách AI hỗ trợ học sinh mà không làm thay các em.",
          },
          {
            icon: "handshake",
            title: "Triết lý hợp tác",
            text: "Tôn trọng chuyên môn của nhau, phản biện thẳng thắn, ghi lại quyết định rõ ràng để người đến sau hiểu được vì sao.",
          },
        ],
      },
      {
        type: "cta",
        title: "Muốn được thông báo khi có vị trí phù hợp?",
        text: "Hãy theo dõi trang này. Nếu bạn muốn hợp tác theo hình thức khác, hãy liên hệ với chúng tôi.",
        actions: [{ label: "Liên hệ hợp tác", href: "/contact/#partnership", variant: "primary" }],
      },
    ],
  },

  // ------------------------------------------------------------------ Báo chí
  press: {
    meta: {
      title: "Báo chí và truyền thông — Hi Daniel!",
      description: "Thông tin tổng quan, nhận diện thương hiệu và logo chính thức của Hi Daniel! dành cho báo chí và đối tác truyền thông.",
    },
    crumb: "Báo chí",
    hero: {
      eyebrow: "Báo chí và truyền thông",
      title: "Thông tin về Hi Daniel! dành cho truyền thông.",
      lead: "Trang này cung cấp thông tin tổng quan, nhận diện thương hiệu và logo chính thức để giới thiệu Hi Daniel! một cách chính xác.",
    },
    blocks: [
      {
        type: "facts",
        title: "Tổng quan thương hiệu",
        items: [
          { label: "Tên thương hiệu", value: "Hi Daniel! (luôn có dấu chấm than)" },
          { label: "Lĩnh vực", value: "Công nghệ giáo dục (EdTech)" },
          { label: "Website", value: "www.hidaniel.io.vn" },
          { label: "Giai đoạn", value: "Beta Demo — chưa mở đăng ký công khai" },
          { label: "Sản phẩm đang thử nghiệm", value: "Hi Daniel! LMS, Dan Platform" },
          { label: "Sản phẩm đang phát triển", value: "Hi Daniel! Live, Hi Daniel! Studio, Hi Daniel! Insights" },
        ],
      },
      {
        type: "split",
        title: "Giới thiệu ngắn",
        paragraphs: [
          "Hi Daniel! là hệ sinh thái học tập dành cho trường học, trung tâm đào tạo, doanh nghiệp và giáo viên độc lập. Hệ sinh thái gồm Hi Daniel! LMS để quản lý khóa học, bài tập, chấm điểm và tiến độ; Dan Platform cho quản lý đào tạo, khảo sát, biểu quyết, thảo luận và trò chơi tương tác; cùng các sản phẩm đang phát triển cho lớp học trực tuyến, soạn bài với AI và phân tích dữ liệu học tập.",
          "Hi Daniel! hiện đang trong giai đoạn Beta Demo.",
        ],
      },
      {
        type: "downloads",
        title: "Logo chính thức",
        intro: "Vui lòng dùng logo nguyên bản: không xoay, kéo méo, đổi màu bong bóng hay đặt lên nền cam. Dùng bản trắng trên nền tối. Kích thước tối thiểu của biểu tượng: 24px.",
        items: [
          { label: "Biểu tượng — nền sáng", href: "/brand/logo-mark.svg", note: "SVG, bong bóng navy" },
          { label: "Biểu tượng — nền tối", href: "/brand/logo-mark-on-dark.svg", note: "SVG, bong bóng trắng" },
          { label: "Logo đầy đủ", href: "/brand/logo-hi-daniel.png", note: "PNG 1254×1254" },
        ],
      },
      {
        type: "facts",
        title: "Nhận diện thương hiệu",
        items: [
          { label: "Màu chính", value: "Navy #0e2460 · Cam #ff6a13" },
          { label: "Phông chữ", value: "Be Vietnam Pro" },
          { label: "Cách viết tên", value: "“Hi Daniel!” — chữ H và D viết hoa, dấu “!” luôn đi kèm" },
          { label: "Tính cách", value: "Trẻ trung · Năng động · Rõ ràng · Thân thiện" },
        ],
      },
      {
        type: "notice",
        tone: "info",
        title: "Thông báo chính thức",
        text: "Hiện chưa có thông cáo báo chí nào được công bố. Các thông báo chính thức sẽ được đăng tại trang này và trên Blog của Hi Daniel!.",
      },
      {
        type: "cta",
        title: "Liên hệ truyền thông",
        text: "Với các yêu cầu phỏng vấn hoặc thông tin bổ sung, vui lòng dùng kênh liên hệ chính thức.",
        actions: [{ label: "Liên hệ", href: "/contact/#press", variant: "primary" }],
      },
    ],
  },

  // ------------------------------------------------------------------ Webinar
  webinars: {
    meta: {
      title: "Webinar và sự kiện — Hi Daniel!",
      description: "Các chủ đề webinar Hi Daniel! dự kiến tổ chức: AI trong giáo dục, chuyển đổi số đào tạo, thiết kế học liệu, tương tác lớp học và dữ liệu giáo dục.",
    },
    crumb: "Webinar",
    hero: {
      eyebrow: "Webinar và sự kiện",
      title: "Cùng trò chuyện về tương lai của việc dạy và học.",
      lead: "Hi Daniel! đang chuẩn bị chuỗi webinar dành cho giáo viên, nhà quản lý giáo dục và người phụ trách đào tạo. Dưới đây là các chủ đề dự kiến.",
      status: "Chưa có lịch tổ chức, diễn giả hay đường dẫn tham gia được công bố. Trang này sẽ được cập nhật khi chương trình được xác nhận.",
    },
    blocks: [
      {
        type: "cards",
        title: "Chủ đề dự kiến",
        columns: 3,
        items: [
          {
            icon: "sparkles",
            title: "AI trong giáo dục",
            text: "AI có thể và không nên làm gì trong lớp học; cách giáo viên dùng AI một cách có trách nhiệm.",
            status: "roadmap",
          },
          {
            icon: "refresh",
            title: "Chuyển đổi số hoạt động đào tạo",
            text: "Bắt đầu từ đâu, đo lường thế nào và tránh những sai lầm thường gặp.",
            status: "roadmap",
          },
          {
            icon: "book",
            title: "Thiết kế học liệu với AI",
            text: "Từ ý tưởng đến bài giảng và câu hỏi luyện tập, với giáo viên là người kiểm duyệt.",
            status: "roadmap",
          },
          {
            icon: "message",
            title: "Tăng cường tương tác trong lớp học",
            text: "Biểu quyết, thảo luận nhóm và trò chơi: dùng khi nào để học sâu hơn thay vì chỉ vui hơn.",
            status: "roadmap",
          },
          {
            icon: "chart",
            title: "Quản trị và phân tích dữ liệu giáo dục",
            text: "Những dữ liệu nào thực sự giúp cải thiện chất lượng dạy và học.",
            status: "roadmap",
          },
          {
            icon: "compass",
            title: "Giới thiệu hệ sinh thái Hi Daniel!",
            text: "Tổng quan Hi Daniel! LMS, Dan Platform và các sản phẩm đang phát triển.",
            status: "roadmap",
          },
        ],
      },
      {
        type: "cta",
        title: "Muốn gợi ý chủ đề hoặc được thông báo khi có lịch?",
        text: "Hãy gửi gợi ý của bạn qua kênh liên hệ. Trong lúc chờ, các bài viết trên Blog đã đề cập nhiều chủ đề trên.",
        actions: [
          { label: "Gửi gợi ý chủ đề", href: "/contact/#feedback", variant: "primary" },
          { label: "Đọc Blog", href: "/blog/" },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ Nhà phát triển
  developers: {
    meta: {
      title: "Nhà phát triển — Hi Daniel!",
      description: "Định hướng tích hợp, nguyên tắc liên thông, bảo mật và quản lý phiên bản của hệ sinh thái Hi Daniel!. API công khai chưa được phát hành.",
    },
    crumb: "Nhà phát triển",
    hero: {
      eyebrow: "Nhà phát triển",
      title: "Một hệ sinh thái mở, được xây dựng cẩn trọng.",
      lead: "Trang này giới thiệu cách Hi Daniel! định hướng tích hợp với các hệ thống khác. Đây là thông tin định hướng, không phải tài liệu kỹ thuật.",
      status: "Hi Daniel! chưa phát hành API công khai và chưa cấp khóa truy cập API cho bên thứ ba. Tài liệu API sẽ được công bố tại đây khi sẵn sàng.",
    },
    blocks: [
      {
        type: "cards",
        title: "Nguyên tắc tích hợp",
        columns: 2,
        items: [
          {
            icon: "plug",
            title: "Liên thông (interoperability)",
            text: "Ưu tiên các chuẩn mở phổ biến trong giáo dục và web, để dữ liệu của đơn vị không bị khóa trong một hệ thống.",
            status: "roadmap",
          },
          {
            icon: "code",
            title: "Định hướng API",
            text: "API dạng REST trên HTTPS, tài liệu rõ ràng, phạm vi quyền tối thiểu cho từng ứng dụng tích hợp.",
            status: "roadmap",
          },
          {
            icon: "lock",
            title: "Bảo mật trước tiên",
            text: "Mọi truy cập cần xác thực và được giới hạn theo quyền của đơn vị; không bao giờ yêu cầu chia sẻ mật khẩu người dùng.",
            status: "roadmap",
          },
          {
            icon: "refresh",
            title: "Quản lý phiên bản",
            text: "Thay đổi không tương thích được đánh phiên bản mới và thông báo trước một khoảng thời gian hợp lý.",
            status: "roadmap",
          },
        ],
      },
      {
        type: "split",
        title: "Hiện nay các sản phẩm kết nối với nhau thế nào?",
        paragraphs: [
          "Website hidaniel.io.vn là trang giới thiệu tĩnh: nó chỉ dẫn liên kết sang Hi Daniel! LMS và Dan Platform, không gọi API, không chia sẻ cookie và không đăng nhập thay người dùng.",
          "Mỗi sản phẩm có trang đăng nhập riêng. Tích hợp đăng nhập một lần (SSO) và hỗ trợ tích hợp bên thứ ba là định hướng phát triển.",
        ],
      },
      {
        type: "cta",
        title: "Quan tâm đến tích hợp?",
        text: "Nếu đơn vị của bạn cần kết nối Hi Daniel! với hệ thống hiện có, hãy cho chúng tôi biết nhu cầu.",
        actions: [{ label: "Liên hệ hợp tác", href: "/contact/#partnership", variant: "primary" }],
      },
    ],
  },

  // ------------------------------------------------------------------ Di động
  mobile: {
    meta: {
      title: "Hi Daniel! trên thiết bị di động",
      description: "Dùng Hi Daniel! qua trình duyệt trên điện thoại và máy tính bảng. Hiện chưa có ứng dụng cài đặt trên App Store hay Google Play.",
    },
    crumb: "Trên di động",
    hero: {
      eyebrow: "Trên thiết bị di động",
      title: "Học và dạy ngay trên trình duyệt điện thoại.",
      lead: "Website và các sản phẩm Hi Daniel! được thiết kế để hiển thị tốt trên màn hình nhỏ. Bạn chỉ cần một trình duyệt web hiện đại.",
      status: "Hiện chưa có ứng dụng Hi Daniel! trên App Store hay Google Play. Hãy cẩn trọng với ứng dụng mang tên Hi Daniel! không được công bố trên trang này.",
    },
    blocks: [
      {
        type: "cards",
        title: "Các hình thức sử dụng",
        columns: 2,
        items: [
          {
            icon: "globe",
            title: "Web tương thích di động (responsive)",
            text: "Mở bằng Chrome, Safari, Edge hoặc Firefox trên điện thoại và máy tính bảng; giao diện tự điều chỉnh theo màn hình.",
            status: "available",
          },
          {
            icon: "monitor",
            title: "Progressive Web App (PWA)",
            text: "Cài lên màn hình chính như một ứng dụng. Chưa được hỗ trợ.",
            status: "roadmap",
          },
          {
            icon: "phone",
            title: "Ứng dụng Android",
            text: "Ứng dụng cài đặt từ Google Play. Chưa phát hành.",
            status: "roadmap",
          },
          {
            icon: "phone",
            title: "Ứng dụng iOS",
            text: "Ứng dụng cài đặt từ App Store. Chưa phát hành.",
            status: "roadmap",
          },
        ],
      },
      {
        type: "split",
        title: "Mẹo dùng Hi Daniel! trên điện thoại",
        paragraphs: ["Để có trải nghiệm tốt nhất trên thiết bị di động:"],
        points: [
          "Cập nhật trình duyệt lên phiên bản mới nhất.",
          "Dùng kết nối Wi-Fi ổn định khi xem video bài giảng.",
          "Thêm trang đăng nhập vào dấu trang để mở nhanh.",
          "Với bài tập nộp bằng tệp, chuẩn bị tệp trên máy trước khi nộp.",
        ],
      },
      {
        type: "cta",
        title: "Cần hỗ trợ khi dùng trên điện thoại?",
        actions: [
          { label: "Trung tâm trợ giúp", href: "/help/", variant: "primary" },
          { label: "Liên hệ hỗ trợ", href: "/contact/#support" },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ Beta Demo
  demo: {
    meta: {
      title: "Beta Demo — Hi Daniel!",
      description: "Beta Demo của Hi Daniel! là gì, ai phù hợp, những trải nghiệm có thể trình diễn, giới hạn của giai đoạn Beta và hướng dẫn cho người đã được cấp quyền.",
    },
    crumb: "Beta Demo",
    hero: {
      eyebrow: "Beta Demo",
      title: "Trải nghiệm sớm hệ sinh thái Hi Daniel!.",
      lead:
        "Beta Demo là giai đoạn Hi Daniel! giới thiệu và thử nghiệm sản phẩm cùng một số đơn vị đào tạo trước khi phát hành chính thức. Trang này giúp bạn hiểu giai đoạn Beta gồm những gì — và chưa gồm những gì.",
      status: "Đây là trang thông tin. Hi Daniel! không mở đăng ký Beta hay danh sách chờ trực tuyến; việc tham gia được trao đổi trực tiếp với từng đơn vị.",
      actions: [{ label: "Liên hệ để được trình diễn", href: "/contact/#demo", variant: "primary" }],
    },
    blocks: [
      {
        type: "split",
        eyebrow: "Mục đích",
        title: "Vì sao có giai đoạn Beta?",
        paragraphs: [
          "Một sản phẩm giáo dục chỉ tốt khi nó hoạt động tốt trong lớp học thật. Giai đoạn Beta giúp chúng tôi kiểm chứng các chức năng với giáo viên và người học, phát hiện lỗi, và điều chỉnh trước khi mở rộng.",
        ],
        points: [
          "Trình diễn các chức năng đã có cho đơn vị quan tâm.",
          "Thử nghiệm có kiểm soát với tài khoản được cấp.",
          "Thu thập phản hồi để ưu tiên phát triển.",
        ],
      },
      {
        type: "cards",
        title: "Những nhóm phù hợp",
        columns: 4,
        items: [
          { icon: "school", title: "Trường học", text: "Muốn thử nghiệm lớp học số với một nhóm giáo viên nòng cốt.", href: "/solutions/schools/" },
          { icon: "building", title: "Trung tâm đào tạo", text: "Cần quản lý khóa, lớp và tiến độ học viên.", href: "/solutions/academies/" },
          { icon: "briefcase", title: "Doanh nghiệp", text: "Tổ chức đào tạo nội bộ và onboarding.", href: "/solutions/business/" },
          { icon: "teacher", title: "Giáo viên độc lập", text: "Muốn đưa lớp học của mình lên nền tảng số.", href: "/solutions/teachers/" },
        ],
      },
      {
        type: "cards",
        title: "Những trải nghiệm có thể được trình diễn",
        intro: "Danh sách cụ thể được thống nhất trong buổi trình diễn, tùy theo mức độ sẵn sàng tại thời điểm đó.",
        columns: 3,
        items: [
          { icon: "book", title: "Tạo khóa học và bài học", text: "Khóa học, chương, bài học với video, bài đọc, trắc nghiệm và bài tập.", status: "beta" },
          { icon: "clipboard", title: "Giao bài và chấm điểm", text: "Học viên nộp bài, giáo viên chấm và nhận xét; trắc nghiệm chấm ngay.", status: "beta" },
          { icon: "chart", title: "Theo dõi tiến độ", text: "Tiến độ của học viên và bảng điểm của giáo viên.", status: "beta" },
          { icon: "key", title: "Quản trị và phân quyền", text: "Vai trò học viên, giáo viên, quản trị viên; cấp và thu hồi quyền học.", status: "beta" },
          { icon: "survey", title: "Tương tác với Dan Platform", text: "Khảo sát, biểu quyết, thảo luận và trò chơi tương tác.", status: "beta" },
          { icon: "sparkles", title: "Live, Studio, Insights", text: "Chưa nằm trong Beta Demo; có thể được giới thiệu ở mức định hướng.", status: "roadmap" },
        ],
      },
      {
        type: "split",
        eyebrow: "Giới hạn",
        title: "Beta khác phiên bản thương mại thế nào?",
        paragraphs: [
          "Trong giai đoạn Beta, sản phẩm có thể thay đổi, có thể còn lỗi, và một số chức năng có thể tạm ngừng để cải tiến. Chúng tôi khuyến nghị không dùng phiên bản Beta cho hoạt động mà đơn vị không thể gián đoạn.",
        ],
        points: [
          "Chưa mở đăng ký tài khoản công khai — tài khoản được cấp cho đơn vị tham gia.",
          "Chưa áp dụng thanh toán trực tuyến; bảng giá trên website mang tính tham khảo.",
          "Chưa có cam kết mức độ dịch vụ (SLA) như phiên bản thương mại.",
          "Dữ liệu thử nghiệm nên là dữ liệu mẫu hoặc đã được đơn vị đồng ý sử dụng.",
        ],
      },
      {
        type: "steps",
        eyebrow: "Đã được cấp quyền?",
        title: "Hướng dẫn cho người dùng Beta",
        items: [
          { title: "Nhận tài khoản", text: "Tài khoản do quản trị viên của đơn vị hoặc đầu mối Hi Daniel! cung cấp." },
          { title: "Đăng nhập", text: "Dùng nút “Đăng nhập” ở đầu trang, hoặc đường dẫn đăng nhập bạn được gửi." },
          { title: "Bắt đầu", text: "Học viên vào “Khóa học của tôi”; giáo viên vào khu vực giáo viên; quản trị viên vào khu vực quản trị." },
          { title: "Gửi phản hồi", text: "Báo lỗi hoặc góp ý qua đầu mối của bạn hoặc trang Liên hệ." },
        ],
      },
      {
        type: "faq",
        title: "Câu hỏi thường gặp về Beta Demo",
        items: [
          {
            q: "Tôi có thể tự đăng ký tham gia Beta không?",
            a: "Chưa. Hi Daniel! không mở đăng ký Beta trực tuyến. Hãy liên hệ để được trình diễn; việc tham gia thử nghiệm sẽ được trao đổi riêng.",
          },
          {
            q: "Tham gia Beta có mất phí không?",
            a: "Điều kiện tham gia, bao gồm chi phí nếu có, được thống nhất riêng với từng đơn vị. Website không thu phí trực tuyến.",
          },
          {
            q: "Khi nào Hi Daniel! phát hành chính thức?",
            a: "Chưa có lịch phát hành chính thức được công bố. Thông tin sẽ được cập nhật trên Blog và trang này.",
          },
          {
            q: "Dữ liệu trong giai đoạn Beta có được giữ lại khi phát hành chính thức không?",
            a: "Việc chuyển hoặc xóa dữ liệu thử nghiệm sẽ được thống nhất với đơn vị tham gia. Chúng tôi khuyến nghị dùng dữ liệu mẫu trong giai đoạn Beta.",
          },
          {
            q: "Tôi quên mật khẩu tài khoản Beta thì làm sao?",
            a: "Dùng chức năng khôi phục mật khẩu trên trang đăng nhập của sản phẩm nếu có, hoặc liên hệ quản trị viên đơn vị đã cấp tài khoản cho bạn.",
          },
        ],
      },
      {
        type: "cta",
        title: "Muốn xem Hi Daniel! hoạt động thực tế?",
        actions: [
          { label: "Liên hệ để được trình diễn", href: "/contact/#demo", variant: "primary" },
          { label: "Trung tâm trợ giúp", href: "/help/" },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ Liên hệ
  contact: {
    meta: {
      title: "Liên hệ — Hi Daniel!",
      description: "Liên hệ Hi Daniel! để được tư vấn giải pháp, tìm hiểu sản phẩm, đề nghị trình diễn, hợp tác, hỗ trợ kỹ thuật hoặc gửi phản hồi.",
    },
    crumb: "Liên hệ",
    hero: {
      eyebrow: "Liên hệ",
      title: "Chúng tôi luôn sẵn lòng lắng nghe.",
      lead: "Hãy chọn chủ đề phù hợp để chúng tôi có thể chuyển yêu cầu của bạn tới đúng người và phản hồi nhanh hơn.",
    },
    channelTitle: "Kênh liên hệ chính thức",
    emailLabel: "Email",
    phoneLabel: "Điện thoại",
    writeEmail: "Viết email",
    noChannel: {
      title: "Kênh liên hệ chính thức đang được cập nhật",
      text: "Hi Daniel! sẽ công bố địa chỉ email và số điện thoại chính thức tại đây. Nếu đơn vị bạn đang tham gia Beta Demo, vui lòng liên hệ đầu mối Hi Daniel! đã làm việc với bạn. Chúng tôi không dùng biểu mẫu thu thập thông tin trên website trong giai đoạn này.",
    },
    privacyNote:
      "Website không lưu nội dung bạn gửi: nút “Viết email” mở ứng dụng email trên thiết bị của bạn. Vui lòng không gửi mật khẩu hay thông tin nhạy cảm của học sinh qua email.",
    topicsTitle: "Bạn cần hỗ trợ về điều gì?",
    topics: [
      {
        id: "consulting",
        icon: "compass",
        title: "Tư vấn giải pháp",
        text: "Tìm giải pháp phù hợp cho trường học, trung tâm hoặc doanh nghiệp của bạn.",
        subject: "[Hi Daniel!] Tư vấn giải pháp",
        bring: ["Loại hình và quy mô đơn vị", "Mục tiêu bạn muốn đạt được", "Thời điểm dự kiến bắt đầu"],
      },
      {
        id: "product",
        icon: "book",
        title: "Tìm hiểu sản phẩm",
        text: "Câu hỏi về Hi Daniel! LMS, Dan Platform hoặc các sản phẩm đang phát triển.",
        subject: "[Hi Daniel!] Tìm hiểu sản phẩm",
        bring: ["Sản phẩm bạn quan tâm", "Câu hỏi cụ thể"],
      },
      {
        id: "demo",
        icon: "monitor",
        title: "Đề nghị trình diễn",
        text: "Đặt một buổi trình diễn các chức năng đang có trong giai đoạn Beta.",
        subject: "[Hi Daniel!] Đề nghị trình diễn sản phẩm",
        bring: ["Tên đơn vị", "Số người dự kiến tham dự", "Khoảng thời gian thuận tiện"],
      },
      {
        id: "partnership",
        icon: "handshake",
        title: "Hợp tác phát triển",
        text: "Hợp tác nội dung, tích hợp hệ thống hoặc các hình thức hợp tác khác.",
        subject: "[Hi Daniel!] Đề xuất hợp tác",
        bring: ["Giới thiệu ngắn về đơn vị", "Hình thức hợp tác đề xuất"],
      },
      {
        id: "support",
        icon: "help",
        title: "Hỗ trợ kỹ thuật",
        text: "Gặp lỗi khi đăng nhập hoặc sử dụng sản phẩm với tài khoản được cấp.",
        subject: "[Hi Daniel!] Hỗ trợ kỹ thuật",
        bring: ["Sản phẩm và trang gặp lỗi", "Các bước dẫn đến lỗi", "Ảnh chụp màn hình (không chứa mật khẩu)"],
      },
      {
        id: "feedback",
        icon: "message",
        title: "Gửi phản hồi",
        text: "Góp ý về sản phẩm, nội dung website hoặc gợi ý chủ đề webinar.",
        subject: "[Hi Daniel!] Góp ý",
        bring: ["Điều bạn muốn góp ý", "Gợi ý cải thiện nếu có"],
      },
      {
        id: "press",
        icon: "megaphone",
        title: "Báo chí và truyền thông",
        text: "Yêu cầu phỏng vấn hoặc thông tin dành cho truyền thông.",
        subject: "[Hi Daniel!] Yêu cầu từ truyền thông",
        bring: ["Tên cơ quan báo chí", "Nội dung và thời hạn"],
      },
    ],
    notForTitle: "Trang liên hệ không dùng để",
    notFor: [
      "Đăng ký tài khoản hoặc xin cấp quyền truy cập tự động.",
      "Thanh toán hoặc mua gói dịch vụ.",
      "Gửi mật khẩu, mã xác thực hay dữ liệu cá nhân nhạy cảm.",
    ],
    related: [
      { label: "Trung tâm trợ giúp", href: "/help/" },
      { label: "Tìm hiểu Beta Demo", href: "/demo/" },
    ],
  },

  // ------------------------------------------------------------------ Trung tâm trợ giúp
  help: {
    meta: {
      title: "Trung tâm trợ giúp — Hi Daniel!",
      description: "Câu hỏi thường gặp về Hi Daniel!: bắt đầu sử dụng, đăng nhập, khôi phục mật khẩu, Beta Demo, AI, quyền riêng tư và khắc phục lỗi thường gặp.",
    },
    crumb: "Trung tâm trợ giúp",
    hero: {
      eyebrow: "Trung tâm trợ giúp",
      title: "Chúng tôi có thể giúp gì cho bạn?",
      lead: "Tìm câu trả lời nhanh về Hi Daniel!, cách truy cập sản phẩm, giai đoạn Beta Demo và quyền riêng tư.",
    },
    searchLabel: "Tìm trong trung tâm trợ giúp",
    searchPlaceholder: "Ví dụ: quên mật khẩu, Beta, ứng dụng di động…",
    allTopics: "Tất cả chủ đề",
    noResults: "Không tìm thấy câu hỏi phù hợp. Hãy thử từ khóa khác hoặc liên hệ với chúng tôi.",
    resultsCount: "{n} câu hỏi",
    categories: [
      {
        id: "about",
        icon: "compass",
        title: "Giới thiệu Hi Daniel!",
        text: "Hi Daniel! là gì và gồm những sản phẩm nào.",
        faqs: [
          {
            q: "Hi Daniel! là gì?",
            a: "Hi Daniel! là hệ sinh thái học tập dành cho trường học, trung tâm đào tạo, doanh nghiệp và giáo viên, gồm Hi Daniel! LMS, Dan Platform và các sản phẩm đang phát triển (Live, Studio, Insights).",
          },
          {
            q: "Sản phẩm nào đang dùng được?",
            a: "Hi Daniel! LMS và Dan Platform đang trong giai đoạn Beta, truy cập bằng tài khoản được cấp. Hi Daniel! Live, Studio và Insights đang được phát triển và chưa thể sử dụng.",
          },
          {
            q: "Hi Daniel! LMS và Dan Platform khác nhau thế nào?",
            a: "Hi Daniel! LMS tập trung vào khóa học, bài học, bài tập, chấm điểm và tiến độ học tập. Dan Platform tập trung vào quản lý đào tạo và tương tác: khảo sát, biểu quyết, thảo luận và trò chơi. Hai hệ thống có trang đăng nhập riêng.",
          },
        ],
      },
      {
        id: "getting-started",
        icon: "rocket",
        title: "Bắt đầu sử dụng",
        text: "Cách có tài khoản và những bước đầu tiên.",
        faqs: [
          {
            q: "Làm sao để có tài khoản Hi Daniel!?",
            a: "Trong giai đoạn Beta, Hi Daniel! chưa mở đăng ký tài khoản công khai. Tài khoản được cấp cho các đơn vị tham gia thử nghiệm. Nếu quan tâm, hãy liên hệ với chúng tôi.",
          },
          {
            q: "Tôi có thể dùng thử miễn phí 14 ngày không?",
            a: "Hiện Hi Daniel! chưa áp dụng chương trình dùng thử tự đăng ký. Bạn có thể đề nghị một buổi trình diễn qua trang Liên hệ.",
          },
          {
            q: "Tôi cần thiết bị gì để dùng Hi Daniel!?",
            a: "Một máy tính, máy tính bảng hoặc điện thoại có trình duyệt web hiện đại (Chrome, Safari, Edge, Firefox) và kết nối Internet.",
          },
          {
            q: "Sau khi đăng nhập tôi nên bắt đầu từ đâu?",
            a: "Học viên vào “Khóa học của tôi” để xem tiến độ và bài nên học tiếp. Giáo viên vào khu vực giáo viên để xem khóa phụ trách và bài cần chấm. Quản trị viên quản lý khóa học, học viên và quyền học trong khu vực quản trị.",
          },
        ],
      },
      {
        id: "access",
        icon: "key",
        title: "Đăng nhập và tài khoản",
        text: "Truy cập sản phẩm bằng tài khoản được cấp.",
        faqs: [
          {
            q: "Tôi đăng nhập ở đâu?",
            a: "Dùng nút “Đăng nhập” ở đầu trang website. Nếu Hi Daniel! LMS chưa có địa chỉ công khai, nút sẽ dẫn tới trang giới thiệu LMS; khi đó hãy dùng đường dẫn đăng nhập mà đơn vị của bạn đã cung cấp.",
          },
          {
            q: "Tôi quên mật khẩu thì làm sao?",
            a: "Dùng chức năng khôi phục mật khẩu (thường là liên kết “Quên mật khẩu”) trên trang đăng nhập của sản phẩm bạn dùng. Nếu không thấy chức năng này, hãy liên hệ quản trị viên của đơn vị đã cấp tài khoản cho bạn.",
          },
          {
            q: "Tài khoản LMS có dùng chung cho Dan Platform không?",
            a: "Không. Hi Daniel! LMS và Dan Platform là hai hệ thống riêng với tài khoản và trang đăng nhập riêng. Đăng nhập một lần (SSO) là định hướng phát triển.",
          },
          {
            q: "Tôi không thấy khóa học của mình sau khi đăng nhập?",
            a: "Khóa có phí cần được quản trị viên cấp quyền học. Hãy kiểm tra bạn đã đăng nhập đúng tài khoản, sau đó liên hệ quản trị viên đơn vị để được cấp quyền.",
          },
        ],
      },
      {
        id: "beta",
        icon: "lightbulb",
        title: "Beta Demo",
        text: "Giai đoạn thử nghiệm hiện tại.",
        faqs: [
          {
            q: "Beta Demo là gì?",
            a: "Là giai đoạn Hi Daniel! trình diễn và thử nghiệm sản phẩm cùng một số đơn vị trước khi phát hành chính thức. Xem chi tiết tại trang Beta Demo.",
          },
          {
            q: "Bảng giá trên website có phải giá chính thức không?",
            a: "Bảng giá hiện mang tính tham khảo. Website chưa áp dụng thanh toán hay đăng ký gói dịch vụ trực tuyến; giá chính thức được xác nhận khi ký kết với từng đơn vị.",
          },
          {
            q: "Các khóa học trên trang chủ có thật không?",
            a: "Đó là khóa học mẫu minh họa cách một khóa học có thể được trình bày. Chúng không được bán và không phải khóa học đang mở tuyển sinh.",
          },
        ],
      },
      {
        id: "ai",
        icon: "sparkles",
        title: "AI trong Hi Daniel!",
        text: "Hi Daniel! dùng AI như thế nào.",
        faqs: [
          {
            q: "Hi Daniel! đã có trợ lý AI chưa?",
            a: "Chưa. Trợ lý AI và các công cụ soạn bài với AI (Hi Daniel! Studio) đang được phát triển và chưa nằm trong Beta Demo.",
          },
          {
            q: "AI có thay thế giáo viên không?",
            a: "Không. Nguyên tắc của Hi Daniel! là AI hỗ trợ giáo viên; mọi nội dung AI gợi ý đều cần giáo viên xem lại trước khi đến với người học.",
          },
          {
            q: "Dữ liệu của tôi có được dùng để huấn luyện AI không?",
            a: "Hiện các sản phẩm Beta của Hi Daniel! chưa có chức năng AI. Khi có, cách dữ liệu được xử lý sẽ được thông báo rõ trong chính sách bảo mật trước khi áp dụng.",
          },
        ],
      },
      {
        id: "privacy",
        icon: "shield",
        title: "Quyền riêng tư và bảo mật",
        text: "Dữ liệu trên website và trong sản phẩm.",
        faqs: [
          {
            q: "Website hidaniel.io.vn có thu thập dữ liệu của tôi không?",
            a: "Website là trang tĩnh: không có biểu mẫu, không đặt cookie và không dùng công cụ phân tích hay quảng cáo. Như mọi website, máy chủ lưu trữ có thể ghi nhận thông tin kỹ thuật như địa chỉ IP khi bạn truy cập. Xem bản dự thảo Chính sách bảo mật để biết thêm.",
          },
          {
            q: "Website có dùng cookie không?",
            a: "Website không đặt cookie. Trang lỗi 404 có trò chơi nhỏ lưu ngôn ngữ bạn chọn trong bộ nhớ trình duyệt (localStorage) để lần sau hiển thị đúng ngôn ngữ.",
          },
          {
            q: "Làm sao để bảo vệ tài khoản của tôi?",
            a: "Dùng mật khẩu riêng, không chia sẻ tài khoản, đăng xuất trên máy dùng chung và không gửi mật khẩu qua email hay tin nhắn — kể cả cho người tự xưng là nhân viên Hi Daniel!.",
          },
        ],
      },
      {
        id: "troubleshooting",
        icon: "help",
        title: "Khắc phục lỗi thường gặp",
        text: "Những sự cố hay gặp và cách xử lý.",
        faqs: [
          {
            q: "Trang hiển thị lỗi hoặc không tải được?",
            a: "Hãy tải lại trang, kiểm tra kết nối Internet, thử trình duyệt khác hoặc cửa sổ ẩn danh. Nếu vẫn lỗi, ghi lại địa chỉ trang và thời điểm để gửi cho bộ phận hỗ trợ.",
          },
          {
            q: "Video bài giảng bị giật hoặc không phát?",
            a: "Kiểm tra tốc độ mạng, đóng bớt các thẻ trình duyệt khác và thử lại. Trên điện thoại, ưu tiên dùng Wi-Fi ổn định.",
          },
          {
            q: "Tôi không nộp được bài tập dạng tệp?",
            a: "Kiểm tra tệp mở được trên máy, tên tệp không chứa ký tự đặc biệt và kết nối mạng ổn định. Nếu vẫn không được, liên hệ giáo viên hoặc bộ phận hỗ trợ kèm mô tả lỗi.",
          },
          {
            q: "Tôi gặp trang “404 — không tìm thấy trang”?",
            a: "Đường dẫn có thể đã thay đổi hoặc gõ sai. Hãy quay về trang chủ hoặc dùng menu để tìm trang bạn cần.",
          },
        ],
      },
      {
        id: "support",
        icon: "mail",
        title: "Hỗ trợ kỹ thuật",
        text: "Khi bạn cần người hỗ trợ trực tiếp.",
        faqs: [
          {
            q: "Tôi liên hệ hỗ trợ kỹ thuật bằng cách nào?",
            a: "Nếu đơn vị của bạn đang tham gia Beta, hãy liên hệ quản trị viên đơn vị hoặc đầu mối Hi Daniel!. Kênh hỗ trợ chính thức được công bố tại trang Liên hệ.",
          },
          {
            q: "Tôi nên gửi những thông tin gì khi báo lỗi?",
            a: "Sản phẩm và trang gặp lỗi, các bước dẫn đến lỗi, thiết bị và trình duyệt bạn dùng, kèm ảnh chụp màn hình. Không gửi mật khẩu.",
          },
        ],
      },
    ],
    guidesTitle: "Hướng dẫn liên quan",
    guides: [
      { title: "Tìm hiểu Beta Demo", text: "Giai đoạn Beta gồm những gì và giới hạn ra sao.", href: "/demo/" },
      { title: "Hi Daniel! LMS làm được gì", text: "Các chức năng hiện có của LMS cho từng vai trò.", href: "/lms/" },
      { title: "Dùng trên điện thoại", text: "Các hình thức sử dụng trên thiết bị di động.", href: "/mobile/" },
    ],
    stillNeedHelp: {
      title: "Chưa tìm được câu trả lời?",
      text: "Hãy liên hệ với chúng tôi, kèm mô tả càng cụ thể càng tốt.",
      actions: [
        { label: "Liên hệ hỗ trợ", href: "/contact/#support", variant: "primary" },
        { label: "Đọc Blog", href: "/blog/" },
      ],
    },
  },

  // ------------------------------------------------------------------ Pháp lý (dự thảo)
  terms: {
    meta: {
      title: "Điều khoản sử dụng (dự thảo) — Hi Daniel!",
      description: "Bản dự thảo điều khoản sử dụng website Hi Daniel!, đang chờ chủ sở hữu và bộ phận pháp lý xem xét.",
    },
    crumb: "Điều khoản sử dụng",
    title: "Điều khoản sử dụng",
    updated: UPDATED,
    intro:
      "Các điều khoản này áp dụng cho việc bạn truy cập và sử dụng website www.hidaniel.io.vn (“Website”). Các sản phẩm Hi Daniel! LMS và Dan Platform có thể có điều khoản riêng, được cung cấp khi bạn được cấp tài khoản.",
    sections: [
      {
        id: "scope",
        title: "Phạm vi sử dụng Website",
        paragraphs: [
          "Website cung cấp thông tin giới thiệu về Hi Daniel! và các sản phẩm trong hệ sinh thái. Bạn có thể xem, đọc và chia sẻ liên kết tới nội dung của Website cho mục đích tìm hiểu cá nhân hoặc công việc.",
        ],
      },
      {
        id: "beta",
        title: "Trạng thái Beta của sản phẩm",
        paragraphs: [
          "Các sản phẩm Hi Daniel! đang trong giai đoạn Beta Demo. Sản phẩm có thể thay đổi, gián đoạn hoặc còn lỗi. Thông tin về chức năng trên Website phản ánh trạng thái tại thời điểm cập nhật và có thể thay đổi.",
          "Bảng giá trên Website mang tính tham khảo, không phải lời chào bán. Website không cung cấp chức năng mua, thanh toán hay đăng ký dịch vụ.",
        ],
      },
      {
        id: "access",
        title: "Quyền truy cập dịch vụ",
        paragraphs: [
          "Trong giai đoạn Beta, tài khoản sản phẩm chỉ được cấp cho các đơn vị và cá nhân tham gia thử nghiệm. Việc có thể truy cập Website không đồng nghĩa với quyền sử dụng sản phẩm.",
        ],
        points: [
          "Không chia sẻ tài khoản hoặc mật khẩu cho người khác.",
          "Không tìm cách truy cập trái phép, dò quét lỗ hổng hoặc làm gián đoạn hệ thống.",
          "Thông báo cho chúng tôi nếu phát hiện tài khoản bị sử dụng trái phép.",
        ],
      },
      {
        id: "ip",
        title: "Quyền sở hữu trí tuệ",
        paragraphs: [
          "Tên, logo, giao diện và nội dung của Website thuộc quyền sở hữu của Hi Daniel! hoặc bên cấp phép tương ứng. Bạn có thể dùng logo theo hướng dẫn tại trang Báo chí để giới thiệu chính xác về Hi Daniel!.",
        ],
      },
      {
        id: "content",
        title: "Quy định sử dụng nội dung",
        paragraphs: [
          "Bạn có thể trích dẫn ngắn nội dung bài viết trên Blog kèm liên kết tới bài gốc. Không sao chép toàn bộ, chỉnh sửa làm sai lệch ý nghĩa hoặc sử dụng nội dung cho mục đích gây hiểu nhầm về Hi Daniel!.",
          "Bài viết trên Blog mang tính thông tin chung, không thay thế tư vấn chuyên môn về giáo dục, pháp lý hay kỹ thuật cho trường hợp cụ thể.",
        ],
      },
      {
        id: "responsibility",
        title: "Trách nhiệm của các bên",
        paragraphs: [
          "Chúng tôi nỗ lực để thông tin trên Website chính xác và cập nhật, nhưng không bảo đảm Website luôn hoạt động liên tục, không lỗi. Trong phạm vi pháp luật cho phép, Hi Daniel! không chịu trách nhiệm cho thiệt hại phát sinh từ việc sử dụng thông tin trên Website.",
          "Bạn chịu trách nhiệm về việc sử dụng Website phù hợp với pháp luật và các điều khoản này.",
        ],
      },
      {
        id: "ai",
        title: "Giới hạn của tính năng AI",
        paragraphs: [
          "Các tính năng AI của Hi Daniel! đang được phát triển. Khi được cung cấp, nội dung do AI tạo ra có thể không chính xác hoặc không đầy đủ và cần được người dùng — đặc biệt là giáo viên — kiểm tra trước khi sử dụng. AI không thay thế đánh giá chuyên môn của con người.",
        ],
      },
      {
        id: "third-party",
        title: "Dịch vụ và liên kết bên thứ ba",
        paragraphs: [
          "Website được lưu trữ bởi nhà cung cấp dịch vụ lưu trữ web và có thể chứa liên kết tới các hệ thống khác, bao gồm Hi Daniel! LMS và Dan Platform. Mỗi hệ thống có điều khoản và chính sách riêng.",
        ],
      },
      {
        id: "changes",
        title: "Cập nhật điều khoản",
        paragraphs: [
          "Chúng tôi có thể cập nhật các điều khoản này. Phiên bản mới có hiệu lực khi được đăng trên Website, kèm ngày cập nhật ở đầu trang.",
        ],
      },
      {
        id: "contact",
        title: "Liên hệ",
        paragraphs: [
          "Mọi câu hỏi về điều khoản xin gửi qua kênh liên hệ chính thức tại trang Liên hệ. Thông tin pháp nhân của đơn vị vận hành Website sẽ được bổ sung sau khi được xác nhận.",
        ],
      },
    ],
  },

  privacy: {
    meta: {
      title: "Chính sách bảo mật (dự thảo) — Hi Daniel!",
      description: "Bản dự thảo chính sách bảo mật và quyền riêng tư của website Hi Daniel!, đang chờ chủ sở hữu và bộ phận pháp lý xem xét.",
    },
    crumb: "Chính sách bảo mật",
    title: "Chính sách bảo mật và quyền riêng tư",
    updated: UPDATED,
    intro:
      "Chính sách này mô tả dữ liệu mà website www.hidaniel.io.vn (“Website”) xử lý khi bạn truy cập. Nội dung được lập dựa trên việc kiểm tra mã nguồn của Website. Hi Daniel! LMS và Dan Platform là các hệ thống riêng; dữ liệu trong các hệ thống đó được điều chỉnh bởi chính sách riêng cung cấp cho người dùng được cấp tài khoản.",
    sections: [
      {
        id: "collect",
        title: "Website thu thập dữ liệu gì",
        paragraphs: ["Website là trang tĩnh. Theo kiểm tra mã nguồn tại thời điểm cập nhật:"],
        points: [
          "Website không có biểu mẫu thu thập thông tin cá nhân (không đăng ký, không đăng ký nhận tin, không biểu mẫu liên hệ).",
          "Website không cài đặt công cụ phân tích (analytics), quảng cáo hay theo dõi của bên thứ ba.",
          "Website không đặt cookie.",
        ],
      },
      {
        id: "hosting",
        title: "Dữ liệu kỹ thuật do máy chủ lưu trữ ghi nhận",
        paragraphs: [
          "Như mọi website, khi bạn truy cập, nhà cung cấp dịch vụ lưu trữ có thể ghi nhận thông tin kỹ thuật như địa chỉ IP, thời điểm truy cập, trang được yêu cầu và thông tin trình duyệt, nhằm vận hành và bảo vệ dịch vụ. Việc xử lý này tuân theo chính sách của nhà cung cấp lưu trữ. Tên nhà cung cấp lưu trữ và thời hạn lưu trữ nhật ký sẽ được bổ sung sau khi được xác nhận.",
        ],
      },
      {
        id: "storage",
        title: "Bộ nhớ trình duyệt",
        paragraphs: [
          "Trang lỗi 404 có một trò chơi nhỏ chạy hoàn toàn trên trình duyệt. Trang này lưu ngôn ngữ bạn chọn trong bộ nhớ cục bộ của trình duyệt (localStorage, khóa “hd404.lang”). Thông tin này không được gửi đi đâu và bạn có thể xóa bằng cách xóa dữ liệu trang web trong trình duyệt.",
        ],
      },
      {
        id: "third-party",
        title: "Dịch vụ bên thứ ba",
        paragraphs: ["Website có thể kết nối tới các dịch vụ sau:"],
        points: [
          "Nhà cung cấp dịch vụ lưu trữ website (xem mục 2).",
          "Google Fonts: riêng trang lỗi 404 tải phông chữ Be Vietnam Pro trực tiếp từ máy chủ của Google, nên Google có thể nhận địa chỉ IP của bạn khi trang này được mở. Các trang còn lại dùng phông chữ được lưu trữ cùng Website.",
          "Liên kết tới Hi Daniel! LMS và Dan Platform: khi bạn nhấn đăng nhập, bạn rời Website và chuyển sang hệ thống tương ứng.",
          "Liên kết email: nút “Viết email” mở ứng dụng email trên thiết bị của bạn; nội dung email được xử lý bởi nhà cung cấp email bạn dùng.",
        ],
      },
      {
        id: "products",
        title: "Dữ liệu trong sản phẩm Hi Daniel!",
        paragraphs: [
          "Khi được cấp tài khoản Hi Daniel! LMS hoặc Dan Platform, dữ liệu như họ tên, email, khóa học, bài nộp và điểm số được xử lý trong các hệ thống đó để cung cấp dịch vụ học tập. Mục đích, cơ sở xử lý, thời hạn lưu trữ và quyền của bạn với các dữ liệu này sẽ được quy định trong chính sách riêng của từng sản phẩm.",
        ],
      },
      {
        id: "learners",
        title: "Dữ liệu người học và trẻ em",
        paragraphs: [
          "Hi Daniel! hướng tới phục vụ trường học, nơi nhiều người học chưa đủ tuổi thành niên. Việc xử lý dữ liệu của trẻ em cần có sự đồng ý phù hợp theo quy định pháp luật và được thống nhất với nhà trường trước khi sử dụng sản phẩm. Website không thu thập dữ liệu của trẻ em.",
        ],
      },
      {
        id: "ai",
        title: "Xử lý dữ liệu bởi nhà cung cấp AI",
        paragraphs: [
          "Hiện Website và các sản phẩm Beta không gửi dữ liệu người dùng tới nhà cung cấp AI. Khi tính năng AI được đưa vào sản phẩm, chúng tôi sẽ thông báo rõ dữ liệu nào được xử lý, bởi nhà cung cấp nào và cho mục đích gì trước khi áp dụng.",
        ],
      },
      {
        id: "rights",
        title: "Quyền của bạn",
        paragraphs: [
          "Bạn có quyền được biết, truy cập, chỉnh sửa, xóa và phản đối việc xử lý dữ liệu cá nhân của mình theo quy định pháp luật Việt Nam về bảo vệ dữ liệu cá nhân. Phạm vi áp dụng cụ thể sẽ được bộ phận pháp lý xác nhận.",
        ],
      },
      {
        id: "security",
        title: "Bảo mật",
        paragraphs: [
          "Website được phục vụ qua HTTPS. Website không lưu trữ mật khẩu hay dữ liệu tài khoản. Chúng tôi sẽ không bao giờ yêu cầu bạn gửi mật khẩu qua email hay tin nhắn.",
        ],
      },
      {
        id: "contact",
        title: "Liên hệ về quyền riêng tư",
        paragraphs: [
          "Mọi yêu cầu liên quan đến dữ liệu cá nhân xin gửi qua kênh liên hệ chính thức tại trang Liên hệ. Thông tin pháp nhân và đầu mối phụ trách bảo vệ dữ liệu sẽ được bổ sung sau khi được xác nhận.",
        ],
      },
    ],
  },

  cookies: {
    meta: {
      title: "Chính sách cookie (dự thảo) — Hi Daniel!",
      description: "Bản dự thảo chính sách cookie của website Hi Daniel!: website không đặt cookie và không dùng công cụ phân tích hay quảng cáo.",
    },
    crumb: "Chính sách cookie",
    title: "Chính sách cookie",
    updated: UPDATED,
    intro: "Trang này giải thích website www.hidaniel.io.vn (“Website”) sử dụng cookie và bộ nhớ trình duyệt như thế nào, dựa trên kiểm tra mã nguồn và kiểm thử trình duyệt tại thời điểm cập nhật.",
    sections: [
      {
        id: "summary",
        title: "Tóm tắt",
        paragraphs: [
          "Website không đặt cookie và không dùng cookie phân tích hay quảng cáo. Vì vậy Website không hiển thị hộp thoại xin đồng ý cookie.",
        ],
      },
      {
        id: "categories",
        title: "Phân loại",
        paragraphs: ["Theo từng nhóm:"],
        points: [
          "Thiết yếu (Essential): không có cookie.",
          "Chức năng (Functional): không có cookie. Riêng trang lỗi 404 lưu ngôn ngữ bạn chọn trong localStorage (khóa “hd404.lang”), không gửi đi đâu.",
          "Phân tích (Analytics): không sử dụng.",
          "Tiếp thị (Marketing): không sử dụng.",
        ],
      },
      {
        id: "third-party",
        title: "Cookie của bên thứ ba",
        paragraphs: [
          "Khi bạn rời Website để đăng nhập Hi Daniel! LMS hoặc Dan Platform, các hệ thống đó có thể dùng cookie cần thiết cho việc đăng nhập theo chính sách riêng của chúng. Trang lỗi 404 tải phông chữ từ Google Fonts; theo công bố của Google, dịch vụ này không đặt cookie.",
        ],
      },
      {
        id: "control",
        title: "Cách kiểm soát",
        paragraphs: [
          "Bạn có thể xóa cookie và dữ liệu trang web bất cứ lúc nào trong phần cài đặt của trình duyệt.",
        ],
      },
      {
        id: "changes",
        title: "Thay đổi",
        paragraphs: [
          "Nếu Website bắt đầu sử dụng cookie hoặc công cụ phân tích, chính sách này sẽ được cập nhật và cơ chế xin đồng ý phù hợp sẽ được áp dụng trước khi triển khai.",
        ],
      },
    ],
  },
};

export default vi;
