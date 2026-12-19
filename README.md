# Hệ thống Đánh giá, Xếp loại Viên chức & Tổ (KPI) - Trường THPT Nguyễn Du (v12)

## Khắc phục lỗi hiển thị 56 người thay vì 54 người trong Tab 4
- **Nguyên nhân:** Trình duyệt/đám mây còn lưu 02 tài khoản email cũ từ phiên bản trước (`thoa@c3nguyendu.edu.vn` và `phanvh@c3nguyendu.edu.vn`), khi gộp với 54 email chính thức (`thoapt@c3nguyendu.edu.vn` và `vuhungphan@c3nguyendu.edu.vn`) đã tạo ra 2 bản ghi trùng (54 + 2 = 56).
- **Cách khắc phục trong v12:**
  - Tự động loại bỏ 02 email cũ trùng lặp và chuyển toàn bộ mật khẩu/dữ liệu chấm điểm (nếu có) sang email chính thức.
  - Chuẩn hóa danh sách về đúng **54 viên chức** ngay khi mở lại trang web (không cần xóa lịch sử trình duyệt).
  - Bổ sung nút **×** trong Tab 4 (dành cho Ban Giám hiệu) để xóa nhanh nếu có thêm nhầm nhân sự.
