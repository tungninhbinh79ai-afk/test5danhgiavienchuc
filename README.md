# Hệ thống Đánh giá, Xếp loại Viên chức & Tổ (KPI) - Trường THPT Nguyễn Du (v16)

## Khắc phục triệt để 100% lỗi mất mật khẩu & mất dữ liệu khi đổi thiết bị / trình duyệt
1. **Tải đầy đủ dữ liệu ngay khi đăng nhập (`enterApp()`):** Sau khi xác thực mật khẩu, ứng dụng tự động tải toàn bộ dữ liệu đánh giá (Phần A, Phần B, Phiếu BM02, Nhận xét 3 cấp, Hồ sơ Tổ) từ máy chủ đám mây về trước khi mở màn hình chính.
2. **Kiến trúc lưu từng dòng độc lập trên Google Sheets (`Code.gs` v16):**
   - `USERS_AUTH`: 1 dòng / viên chức (lưu mật khẩu riêng).
   - `KPI_RECORDS`: 1 dòng / phiếu quý của 1 viên chức (lưu độc lập, **không bao giờ ghi đè chéo** và **không bao giờ bị tràn giới hạn 50.000 ký tự/ô** của Google Sheets).
   - `ORG_RECORDS`: 1 dòng / tổ / năm học.
3. **Bắt buộc cập nhật cả `Code.gs` (Triển khai Phiên bản mới) và `index.html` (GitHub/Vercel).**
