# Hệ thống Đánh giá, Xếp loại Viên chức & Tổ (KPI) - Trường THPT Nguyễn Du (v20)

## Các lỗi đã sửa triệt để trong v20
1. **Khắc phục hoàn toàn lỗi nút `🔄 Reset dữ liệu` không hoạt động:**
   - Khôi phục đầy đủ hàm `openFactoryResetModal()`, `executeFactoryReset()` và `openCloudModal()` trong `index.html`.
   - Bổ sung kênh dự phòng `GET` cho lệnh `factoryReset` trong `Code.gs` v20 để hoạt động ổn định trên mọi trình duyệt.
2. **Sửa lỗi tự động xếp loại viên chức chuẩn Điều 24 & Điều 25 Quy chế 444/QĐ-THPTND:**
   - Loại bỏ lỗi gán cứng mặc định `"Hoàn thành tốt"` khiến viên chức đạt ≥ 90 điểm vẫn bị giữ ở mức Hoàn thành tốt.
   - Bổ sung hàm `classifyStaffRank()` tự động kiểm tra đồng thời **tổng điểm** và **04 điều kiện Hoàn thành xuất sắc (Điều 25)**:
     * `≥ 90,00đ` + đủ 4 điều kiện Điều 25 → **Hoàn thành xuất sắc**
     * `≥ 90,00đ` nhưng thiếu 1 trong 4 điều kiện Điều 25 → **Hoàn thành tốt** (hiển thị rõ lý do hạ mức)
     * `70,00đ – < 90,00đ` → **Hoàn thành tốt**
     * `50,00đ – < 70,00đ` → **Hoàn thành**
     * `< 50,00đ` → **Không hoàn thành**
