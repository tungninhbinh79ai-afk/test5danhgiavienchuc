# Hệ thống Đánh giá, Xếp loại Viên chức & Tổ (KPI) - Trường THPT Nguyễn Du (v17)

## Khắc phục triệt để 100% lỗi đăng nhập & lưu dữ liệu đa thiết bị
1. **Kiểm tra kết nối trực tiếp (`ping v17`) ngay trên màn hình Đăng nhập:** Hiển thị rõ `🟢 Máy chủ đồng bộ sẵn sàng (v17)` hoặc báo chính xác lỗi nếu `Code.gs` chưa được triển khai Phiên bản mới / chưa bật quyền `Anyone`.
2. **Đổi mật khẩu 2 kênh (POST + dự phòng GET):** Vượt mọi lỗi CORS/redirect trên Safari, iOS, Chrome; luôn ghi trực tiếp vào trang tính `USERS_AUTH` có khóa `LockService`.
3. **Nút `💾 Lưu đám mây` ngay trên thanh tiêu đề cho mọi tài khoản** + tự động lưu mỗi 0,4 giây + tự động ép lưu bằng `sendBeacon` khi đóng tab/thoát trang.
4. **Tải đầy đủ dữ liệu đánh giá từ `KPI_RECORDS` & `ORG_RECORDS` ngay khi đăng nhập** trên mọi thiết bị và trình duyệt.
