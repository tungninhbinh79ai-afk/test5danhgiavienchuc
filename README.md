# Hệ thống Đánh giá, Xếp loại Viên chức & Tổ (KPI) - Trường THPT Nguyễn Du (v24)

## Các nâng cấp hoàn thiện trong bản v24
1. **Khung chọn đối tượng đánh giá ở giữa màn hình (Nhóm I):** Xếp dọc 3 tầng (Tiêu đề phía trên → Ô chọn thả xuống ở giữa → Hướng dẫn chọn ở dưới cùng) trong khung viền hình chữ nhật nổi bật ngay giữa màn hình.
2. **Nút `🗑️ Xóa Phiếu giao nhiệm vụ`** ngay tại mục Bước 3 (Tải Phiếu giao nhiệm vụ BM02) kèm kiểm tra phân quyền.
3. **Thanh điều hướng trên cùng dạng Tab 3D kiểu Google Chrome:** Sắp xếp gọn đúng 4 vị trí: `🏠 Màn hình chính` | `☁️ Đã đồng bộ ▾` (thả xuống gồm: *Lưu đám mây ngay*, *Tải dữ liệu mới nhất*, *Đồng bộ đám mây*, *Reset dữ liệu*) | `🔑 Cấp MK` | `🚪 Thoát`.
4. **Đổi tên nút** vào không gian chấm điểm thành **`Thực hiện chấm điểm`**.
5. **Chân trang bản quyền ở cuối tất cả các trang:** *"Hệ thống đánh giá viên chức theo KPI do trường THPT Nguyễn Du, tỉnh Ninh Bình phát triển từ năm 2026"* trên nền xanh dương – cam riêng biệt.
6. **Tối ưu chịu tải ~60 người truy cập cùng lúc:**
   - `Code.gs` v24 bổ sung **`CacheService`**, tăng khóa đồng bộ lên **30 giây** và thêm API **`getUserState`** (chỉ tải dữ liệu riêng cho từng giáo viên `SELF`, giảm >90% tải máy chủ).
   - `index.html` tự động thử lại (*auto-retry + jitter backoff*) và giãn nhịp lưu đám mây để không bị nghẽn khi cả trường cùng chấm điểm một lúc.
