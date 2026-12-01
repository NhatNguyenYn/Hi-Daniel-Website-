# Hi Daniel! — Landing page

Next.js 15 · Tailwind CSS 4 · GSAP 3 (ScrollTrigger, SplitText) · Lenis (cuộn mượt)

## Chạy thử

```bash
npm install
npm run dev        # mở http://localhost:3000 (tiếng Việt) và /en/ (tiếng Anh)
```

## Sửa nội dung

Toàn bộ chữ nằm trong `content/vi.ts` và `content/en.ts` — sửa ở đó, không cần đụng component.
Hai file phải cùng cấu trúc; nếu thiếu trường TypeScript sẽ báo lỗi khi build.

## Kết nối LMS

Các nút Đăng nhập / Đăng ký / Khóa học dẫn sang Hi Daniel! LMS. Địa chỉ LMS nằm trong
`NEXT_PUBLIC_LMS_URL` (dev: `.env.development`). Chưa đặt biến thì các nút dẫn về trang `/lms/`.
Chi tiết: [docs/LMS_INTEGRATION.md](docs/LMS_INTEGRATION.md).

## Đưa lên hosting riêng

```bash
npm run build      # tạo thư mục out/ gồm HTML/CSS/JS tĩnh
```

Upload toàn bộ thư mục `out/` lên hosting (cPanel, Nginx, Apache, S3…). Không cần Node.js trên server.

## Cấu trúc

| Thư mục | Nội dung |
| --- | --- |
| `app/` | Trang `/` (VI), `/en/` (EN), `/lms/`, `/solutions/…`, `/blog/…`, các trang nội dung `app/[page]` (about, contact, help, demo, legal…) — mỗi trang có bản `/en/…` |
| `content/pages/` | Nội dung các trang giải pháp, doanh nghiệp, tài nguyên, Beta Demo, pháp lý (VI + EN, cùng kiểu `SitePages`) |
| `content/blog/` | 12 bài viết × 2 ngôn ngữ (cú pháp thân bài: xem `content/blog/types.ts`) |
| `lib/site.ts` | Danh sách route của các trang nội dung, bản nháp pháp lý (noindex) |
| `scripts/beta-audit.mjs` | Kiểm thử Playwright toàn bộ bản build tĩnh (link, nút, responsive, console) |
| `docs/beta-readiness/` | Báo cáo Beta readiness, bằng chứng kiểm thử, ảnh chụp màn hình |
| `components/sections/` | Từng section của landing page |
| `components/mockups.tsx` | Mockup giao diện sản phẩm — thay bằng ảnh chụp thật khi có |
| `components/anim/` | Hiệu ứng chữ chạy lên khi cuộn |
| `app/globals.css` | Bảng màu thương hiệu & tiện ích CSS |
