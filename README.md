# Hệ thống Đánh giá, Xếp loại Viên chức & Tổ (KPI) - Trường THPT Nguyễn Du (v19)

## Tính năng mới: Nút Khôi phục dữ liệu từ đầu (Reset) dành riêng cho Hiệu trưởng
- **Phân quyền tuyệt đối:** Nút `🔄 Reset dữ liệu` chỉ hiển thị trên thanh tiêu đề khi đăng nhập bằng tài khoản Hiệu trưởng (`hieutruong@c3nguyendu.edu.vn`) và được kiểm tra quyền lần hai trực tiếp trên máy chủ `Code.gs`.
- **An toàn chống bấm nhầm:** Bắt buộc gõ chữ `RESET` mới mở khóa nút xác nhận; cho phép tùy chọn xóa tệp minh chứng thử trên Google Drive (giữ nguyên 54 thư mục con) và tùy chọn giữ nguyên hoặc đặt lại mật khẩu viên chức.
- **Tự động làm trắng các thiết bị cũ (`resetEpoch`):** Sau khi Hiệu trưởng bấm Reset, mọi máy tính/điện thoại khác từng chấm thử khi đăng nhập lại sẽ tự động xóa bộ nhớ tạm cũ, không bao giờ đẩy ngược dữ liệu thử lên bản chính thức.
