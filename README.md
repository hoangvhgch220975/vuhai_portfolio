# Portfolio Vũ Văn Hải
Dùng Node 22.20+, chạy trong code. Cài bằng npm ci --cache ../.npm-cache rồi npm run dev. Không cần cài global.
- src/pages chứa các trang. Chỉnh nội dung dự án ở src/content, bố cục ở src/components và src/style.css.
- public chứa ảnh và PDF công khai. Chỉ đưa thư mục code lên Git, không đưa docs, work hoặc cache.
- Muốn cập nhật PDF, mở dev server ở localhost:5173 rồi chạy node scripts/check.cjs trong terminal khác. Cần Chrome cài sẵn. Script kiểm tra các trang và ghi lại bảy PDF.
- npm run lint và npm run build trước khi triển khai. Trên Vercel chọn thư mục chứa package.json, Vite, đầu ra dist. Kiểm tra tải lại /du-an/tra-cuu sau khi triển khai.
- Đọc lại cảm nhận cá nhân, danh mục trích dẫn và ảnh trước khi công khai.
