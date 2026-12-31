# Văn | E-commerce & Key Account Management

## Bản Next.js local

Dùng Node 24, chạy `npm ci` rồi `npm run dev -- --hostname localhost`.
Mở http://localhost:3000. Không cần thông tin đăng nhập để xem portfolio.
Kiểm tra bằng `npm run lint`, `npm run typecheck` và `npm run build`.

## Chỉnh nội dung

- Hồ sơ, điều hướng, học vấn và liên hệ: `src/components/Profile.tsx`, `src/data/meta.ts`.
- Dự án, báo cáo mẫu, công cụ và chứng chỉ: `src/data/`. Bản dịch: `src/i18n/vi.ts` và các cặp nội dung EN/VI trong dữ liệu.
- Ảnh, logo và CV: `public/`. Bố cục: `src/app/globals.css`.
- Font local: `src/fonts/` (gồm các bộ ký tự tiếng Việt).

## Phiên bản

Nhánh `main` dùng Next.js App Router. Vercel tự triển khai khi push lên `main`.
Bản HTML độc lập và hướng dẫn cũ nằm trên [backup-html](https://github.com/ngxuanvan/van-kam-portfolio/tree/backup-html). Để xem riêng, chạy `git worktree add ../van-html backup-html` rồi mở `../van-html/site/index.html`.

Dashboard dùng dữ liệu mô phỏng. Chứng chỉ và ảnh công việc là minh họa.
Form mở ứng dụng email của người xem. CV, email và ảnh chân dung là tài nguyên công khai.
