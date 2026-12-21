# Hệ thống Đánh giá, Xếp loại Viên chức & Tổ (KPI) - Trường THPT Nguyễn Du (v23)

## Bổ sung phân quyền tải Phiếu BM02 & khóa quyền sửa điểm thành phần trục (v23)
1. **Phân quyền tải Phiếu giao công việc (BM02):**
   - **Viên chức thường (`SELF`):** Chỉ có quyền tải Phiếu BM02 của chính mình.
   - **Tổ trưởng (`DEPT`):** Có ô chọn tải Phiếu BM02 cho bản thân và tất cả thành viên trong tổ mình.
   - **Hiệu trưởng, Phó Hiệu trưởng (`ADMIN`):** Có ô chọn tải Phiếu BM02 cho toàn bộ 54 viên chức trong trường.
2. **Tự động cập nhật vào Phần B & Cố định tổng điểm từng trục (`T1`–`T6`):**
   - Khi tải Phiếu BM02, các công việc tự động phân bổ vào đúng trục `T1`–`T6` (`25 / 10 / 10 / 10 / 8 / 7` điểm).
   - Nếu tổng điểm thành phần trong bất kỳ trục nào khác với điểm cố định của trục, app tự động tính lại theo tỷ lệ để đảm bảo tổng điểm thành phần **luôn bằng chính xác** điểm của trục.
3. **Khóa quyền sửa điểm thành phần ở mỗi trục:**
   - Chỉ tài khoản **Hiệu trưởng và Phó Hiệu trưởng (`ADMIN`)** mới có quyền sửa ô điểm thành phần (`assigned`) của các công việc trong từng trục và sử dụng nút `⚖️ Chuẩn hóa điểm 6 trục`.
   - Tổ trưởng và giáo viên/nhân viên chỉ xem điểm giao (ô nhập bị khóa cứng), chỉ nhập tỷ lệ thực hiện (`SL`, `CL`, `TĐ`) và tải minh chứng.
