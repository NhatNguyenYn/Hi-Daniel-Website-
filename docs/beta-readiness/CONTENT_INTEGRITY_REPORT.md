# CONTENT_INTEGRITY_REPORT

Audit of marketing claims on the landing page (`content/vi.ts`, `content/en.ts`) at revision `0e1dba7`, and what was changed.
Classification: **VERIFIED** (evidence in repo) · **PRODUCT ROADMAP** · **DEMONSTRATION DATA** · **OWNER CONFIRMATION REQUIRED** · **UNSUPPORTED CLAIM**.

Evidence base: `/lms/` page copy ("only features the LMS has today, tested" — `components/LmsPage.tsx` comment), `docs/LMS_INTEGRATION.md`
(LMS not public; Live/Studio/Insights don't exist), Dan Platform section, `public/robots.txt` (Dan Platform under `/dan-platform/`, login required).
No customer, usage or impact data exists anywhere in the repository.

| # | Claim (before) | Class | Action taken |
|---|---|---|---|
| 1 | Stats: "250K+ học viên mỗi ngày", "1.200+ trường & doanh nghiệp", "98% giáo viên hài lòng", "40% thời gian soạn bài tiết kiệm" | UNSUPPORTED CLAIM | Replaced with verifiable product facts: 4 product lines, 7 LMS feature areas (Beta), 5 Dan Platform modules (Beta), 2 interface languages. Same component and animation |
| 2 | "Được tin dùng bởi các đơn vị giáo dục hàng đầu" + 8 organisation names (Sao Mai Academy, EduNova, Lumos School, Kite English, Orbit Labs…) | UNSUPPORTED CLAIM (no partner evidence) | Replaced by "Được thiết kế cho" + audience segments (Trường học, Trung tâm ngoại ngữ…). Same marquee |
| 3 | 6 testimonials with names, roles and organisations (incl. "THPT Lê Quý Đôn") | UNSUPPORTED CLAIM | Converted to 6 **illustrative use-case scenarios** with roles only, labelled "Tình huống minh họa" + section note "not customer reviews"; quote icon replaced |
| 4 | Hero badge "Hi Daniel! 2.0 với trợ giảng AI" | UNSUPPORTED CLAIM | "Beta · Hi Daniel! đang trong giai đoạn Beta Demo" → `/demo/` |
| 5 | Hero note "Không cần thẻ tín dụng · Dùng thử 14 ngày" | OWNER CONFIRMATION REQUIRED (trial not approved) | "Giai đoạn Beta Demo · Chưa mở đăng ký tài khoản công khai" |
| 6 | Hero subtitle "dạy trực tuyến…" | PRODUCT ROADMAP (Live) | Re-worded: current LMS functions + "đang mở rộng sang" live classes / AI / analytics |
| 7 | Products: LMS "Ứng dụng di động iOS & Android", "Lộ trình học cá nhân hóa" | UNSUPPORTED CLAIM | LMS points now match `/lms/`: courses/lessons/assignments, grading & gradebook, progress |
| 8 | Studio "Thư viện 5.000+ mẫu", "Xuất SCORM / PDF" | UNSUPPORTED (figure) / ROADMAP | "Thư viện mẫu bài giảng", "Xuất bài giảng ra tệp" (product still labelled "Sắp ra mắt") |
| 9 | Products subtitle "dữ liệu luôn đồng bộ" | UNSUPPORTED CLAIM | "LMS đang Beta; Live, Studio, Insights đang phát triển" |
| 10 | Live / Insights bullet points | PRODUCT ROADMAP | Kept; products already labelled "Sắp ra mắt" |
| 11 | Feature "Trợ giảng AI 24/7" | PRODUCT ROADMAP | Kept with badge "Định hướng"; "24/7" removed |
| 12 | Feature "Gamification: XP, huy hiệu, bảng xếp hạng, chuỗi ngày học" | Partly VERIFIED (Dan Gamification) / ROADMAP (LMS badges) | Re-worded to Dan Gamification; LMS badges "đang được phát triển" |
| 13 | Feature "Chấm bài tự động: trắc nghiệm, điền từ, nối cặp" | VERIFIED (quiz only) | "Bài trắc nghiệm được chấm ngay trên máy chủ" |
| 14 | Feature "Ứng dụng di động tải bài học offline" | UNSUPPORTED CLAIM | "Dùng ngay trên trình duyệt…" (responsive web — verified on this site) |
| 15 | Feature "Tích hợp sẵn Google Workspace, Microsoft 365, Zoom, Zalo, VNPay" | UNSUPPORTED CLAIM | "Tích hợp" + SSO, badge "Định hướng"; no brand names |
| 16 | Feature "Bảo mật chuẩn doanh nghiệp: mã hóa, sao lưu hằng ngày" | UNSUPPORTED CLAIM | "Phân quyền rõ ràng: vai trò + nhật ký thay đổi" (VERIFIED from `/lms/`) |
| 17 | Courses: 6 courses with teacher names, learner counts (12.4K…), ratings 4.7–4.9, prices | DEMONSTRATION DATA presented as real | Kept as **sample courses** ("Khóa học mẫu · minh họa"): teacher names, counts, ratings, prices and buy arrow removed; summary + lesson types added. Section title "Ví dụ khóa học bạn có thể xây dựng." |
| 18 | "Hàng trăm khóa học sẵn sàng để bắt đầu" | UNSUPPORTED CLAIM | Removed (see 17) |
| 19 | Pricing: prices (0đ / 499.000đ / 399.000đ / Liên hệ; $0 / $21 / $17) | OWNER CONFIRMATION REQUIRED | **Prices unchanged**; note added "Bảng giá tham khảo trong giai đoạn Beta Demo, chưa áp dụng đăng ký hay thanh toán" |
| 20 | Plan features "Ứng dụng di động", "Hi Daniel! Live", "Trợ giảng AI", "Báo cáo nâng cao", "Tên miền riêng" | ROADMAP / OWNER CONFIRMATION | Labelled in text: "(sắp ra mắt)", "(đang phát triển)", "(định hướng)", "(theo thỏa thuận)"; mobile → "trình duyệt di động" |
| 21 | "Hỗ trợ 24/7 & SLA 99.9%", "Triển khai riêng (on-premise)", "SSO" | UNSUPPORTED CLAIM / OWNER CONFIRMATION | "Hỗ trợ ưu tiên, cam kết dịch vụ theo hợp đồng"; "Triển khai riêng (theo thỏa thuận)"; SSO "(định hướng)" |
| 22 | "Giới hạn 50 học viên, 3 khóa học", "Không giới hạn học viên", "Tiết kiệm 20%" | OWNER CONFIRMATION REQUIRED | Unchanged (pricing policy belongs to owner). 20% is arithmetically consistent (499→399) |
| 23 | Final CTA "Tạo lớp học đầu tiên trong chưa đầy 5 phút. Miễn phí mãi mãi cho lớp nhỏ." | UNSUPPORTED CLAIM / pricing promise | Replaced with Beta Demo invitation |
| 24 | Meta description "live classes, AI course authoring and learning analytics" | PRODUCT ROADMAP | **Not changed** (site-wide SEO string; owner to decide). Listed in `OWNER_APPROVAL_REQUIRED.md` |
| 25 | Hero mockup: "Chào buổi sáng, Minh Anh", "Lớp IELTS bắt đầu sau 5 phút", "+120 XP", "Bài tập đã được chấm: 9.5" | DEMONSTRATION DATA (UI illustration) | Kept — clearly a drawn interface mockup, not a claim; owner may replace with real screenshots (`content/media.ts`) |
| 26 | Mockup browser bar `app.hidaniel.vn`, `live.hidaniel.vn`… (`content/media.ts`) | OWNER CONFIRMATION REQUIRED (domain `.vn` vs `.io.vn`) | Not changed (decorative); listed for owner |
| 27 | Dan Platform section copy | VERIFIED (as product description) | Unchanged |
| 28 | `/lms/` feature list | VERIFIED (per existing page) | Unchanged; register buttons removed |
| 29 | Social media icons (Facebook, YouTube, TikTok, LinkedIn → `#`) | UNSUPPORTED (no verified accounts) | Hidden until `footer.socials` is filled with official URLs |
| 30 | Footer "Ứng dụng di động", "Tài liệu API" | UNSUPPORTED (no native app, no public API) | "Trên di động" → `/mobile/`, "Nhà phát triển" → `/developers/` (both state the real status) |

## New content — integrity rules applied

- Every feature card on new pages has an explicit status: **Beta** (exists in LMS / Dan Platform), **Định hướng phát triển** (roadmap), **Đang hoạt động** (only responsive web).
- No people, customers, partners, awards, press coverage, dates, speakers, job openings or statistics were invented.
- Blog posts are signed "Ban biên tập Hi Daniel!" (organisation). Research is cited only with real, well-known publications (UNESCO 2021/2023/2024, U.S. Dept. of Education OET 2023, OECD 2023, Black & Wiliam 1998, Freeman et al. 2014, Decision 131/QĐ-TTg 2022, Decree 13/2023/NĐ-CP). No numbers are quoted from them. **The owner should spot-check citations** (no web access from the build environment).
- Domain references use `www.hidaniel.io.vn` (canonical, from `lib/seo.ts`). No DNS change.
