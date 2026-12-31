# Văn | E-commerce & Key Account Management

## Bản Next.js local

Dùng Node 24, chạy `npm ci` rồi `npm run dev -- --hostname localhost`.
Mở http://localhost:3000. Không cần thông tin đăng nhập để xem portfolio.
Kiểm tra bằng `npm run lint`, `npm run typecheck` và `npm run build`.

## Chỉnh nội dung

- Hồ sơ, điều hướng, học vấn và liên hệ: `src/components/Profile.tsx`, `src/data/meta.ts`.
- Dự án, báo cáo mẫu, công cụ và chứng chỉ: `src/data/`. Bản dịch: `src/i18n/vi.ts` và các cặp nội dung EN/VI trong dữ liệu.
- Ảnh, logo và CV: `public/`. Bố cục: `src/app/globals.css`.
- Giữ thư mục `site/` để so sánh với `site/index.html`. Font local vẫn được đọc từ `site/kam-fonts/`.

Nhánh migration dùng Next.js tại thư mục gốc, không dùng output tĩnh site/.
Không đẩy nhánh hoặc triển khai trước khi được duyệt. PROMPT.md mô tả phiên bản HTML trước migration.

The dashboard is simulated, certificate artwork and experience previews are examples.
Contact opens the visitor's email client. The CV, email and portrait are public assets.
See PROMPT.md for design and maintenance instructions.
