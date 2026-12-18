# Hệ thống Đánh giá, Xếp loại Viên chức (KPI) - Trường THPT Nguyễn Du (v7)

## Khắc phục triệt để lỗi không nhớ mật khẩu khi đổi trình duyệt / thiết bị
Ứng dụng hiện hỗ trợ **Đồng bộ Đám mây (Google Apps Script + Google Sheets)**:
- Khi đăng nhập, hệ thống tự động tải **mật khẩu mới nhất** và dữ liệu KPI từ đám mây.
- Ngay khi người dùng đổi mật khẩu lần đầu, hệ thống **đẩy thẳng mật khẩu mới lên Google Sheets** để dùng được ngay trên mọi thiết bị và trình duyệt khác.
- Có sẵn nút **Đồng bộ đám mây** trên thanh tiêu đề (dành cho Ban Giám hiệu) để cấu hình và kiểm tra kết nối.

## Cách kích hoạt đồng bộ trong 2 phút
1. Tạo 1 Google Sheet mới → **Tiện ích mở rộng → Apps Script** → dán nội dung tệp `Code.gs` đính kèm → **Lưu**.
2. Bấm **Triển khai → Tùy chọn triển khai mới → Ứng dụng web (Web app)**:
   - Thực thi với tư cách: **Tôi (Me)**
   - Ai có quyền truy cập: **Bất kỳ ai (Anyone)**
3. Sao chép **Web App URL** (`https://script.google.com/macros/s/.../exec`) rồi dán vào biến `DEFAULT_CLOUD_URL` ở đầu thẻ `<script>` trong `index.html` (để **tất cả giáo viên mở web lên là dùng ngay**, không cần tự dán link).
4. Tải 3 tệp (`index.html`, `vercel.json`, `README.md`) lên GitHub để Vercel tự động cập nhật.
