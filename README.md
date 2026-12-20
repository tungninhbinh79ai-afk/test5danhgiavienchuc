# Hệ thống Đánh giá, Xếp loại Viên chức & Tổ (KPI) - Trường THPT Nguyễn Du (v22)

## Khắc phục triệt để lỗi lệch điểm từng trục khi tải Phiếu giao nhiệm vụ (BM02)
1. **Tự động phân bổ đúng trục & quy đổi điểm theo tỷ lệ (`normalizeAxisTaskScores`):**
   - Khi viên chức tải Phiếu giao nhiệm vụ BM02 lên, các công việc được tự động sắp xếp vào đúng trục (`T1` → `T6`).
   - Nếu tổng điểm các công việc trong bất kỳ trục nào lớn hơn hoặc nhỏ hơn điểm cố định của trục (`T1: 25đ`, `T2: 10đ`, `T3: 10đ`, `T4: 10đ`, `T5: 8đ`, `T6: 7đ`), hệ thống tự động tính lại điểm từng công việc **theo đúng tỷ lệ điểm gốc trên phiếu** (hoặc chia đều nếu phiếu để trống điểm), đảm bảo tổng điểm các công việc trong mỗi trục **luôn bằng chính xác tuyệt đối** điểm của trục (không bị lệch số lẻ thập phân).
   - Áp dụng đồng bộ cho cả chế độ **Thay thế** và **Bổ sung thêm**; hiển thị rõ chú thích *(tự quy đổi từ ...đ)* ngay trên bảng xem trước BM02.
2. **Nút `⚖️ Chuẩn hóa điểm 6 trục` trong Tab 2 (Phần B):** Cho phép giáo viên/tổ trưởng bấm 1 lần để tự động cân lại tỷ lệ điểm 6 trục nếu có thêm/xóa/sửa công việc thủ công.
3. **Giữ nguyên 100% tính năng & giao diện bản v21.**
