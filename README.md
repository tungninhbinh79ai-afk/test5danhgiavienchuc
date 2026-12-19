# Hệ thống Đánh giá, Xếp loại Viên chức & Tổ (KPI) - Trường THPT Nguyễn Du (v14)

## Xử lý dứt điểm lỗi không nhớ mật khẩu khi đổi thiết bị / trình duyệt
1. **Tách bảng mật khẩu riêng (`USERS_AUTH`) + `LockService` trong `Code.gs`:**
   - Mật khẩu của từng viên chức được lưu thành từng dòng độc lập trên trang tính `USERS_AUTH`, có khóa đồng bộ chống ghi đè khi nhiều giáo viên thao tác cùng lúc.
   - Khi đổi mật khẩu lần đầu, ứng dụng gọi API chuyên biệt `setPassword` và **chờ máy chủ xác nhận thành công** mới đóng hộp thoại.
2. **Hiển thị trạng thái kết nối ngay trên màn hình Đăng nhập:**
   - 🟢 **Đã kết nối máy chủ đồng bộ** (nhớ mật khẩu mọi thiết bị) hoặc 🟠 **Chưa gắn máy chủ đồng bộ** (có nút gắn link trực tiếp).
3. **Cách gắn link máy chủ dùng chung cho toàn trường (chỉ làm 1 lần):**
   - Dán đường dẫn **Web App URL** (`https://script.google.com/macros/s/.../exec`) vào dòng `const DEFAULT_CLOUD_URL = '...';` trong `index.html` trước khi đẩy lên GitHub.
   - Hoặc gửi link ứng dụng kèm tham số: `https://ten-app-cua-truong.vercel.app/?cloud=https://script.google.com/macros/s/.../exec`.
