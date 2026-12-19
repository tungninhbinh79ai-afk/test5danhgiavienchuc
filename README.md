# Hệ thống Đánh giá, Xếp loại Viên chức & Tổ (KPI) - Trường THPT Nguyễn Du (v11)

## Tính năng mới: Tự động lưu minh chứng vào Google Drive theo từng viên chức & Đổi tên chuẩn
1. **Thư mục gốc trên Google Drive:** `Minh chứng đánh giá viên chức` (đã tạo sẵn và gắn trực tiếp vào `Code.gs`).
2. **Thư mục con theo tên từng viên chức (54 cán bộ, giáo viên, nhân viên):**
   - Bấm nút **📁 Khởi tạo 54 thư mục viên chức trên Drive** trong mục *Đồng bộ đám mây* (hoặc chạy hàm `khoiTaoTatCaThuMucVienChuc` trong `Code.gs`) để tạo sẵn toàn bộ 54 thư mục con.
   - Ngoài ra, bất cứ khi nào một viên chức tải tệp minh chứng lên app, hệ thống tự động tìm hoặc tạo thư mục theo đúng **Họ và tên** của viên chức đó và lưu tệp trực tiếp vào trong.
3. **Quy tắc tự động đổi tên tệp trước khi lưu:**
   - **Phần A (Tiêu chí chung):** `Quy[X]_PhanA_[Mã tiêu chí]_[Tên file gốc]` (VD: `Quy2_PhanA_A1.a_BienBanHop.pdf`).
   - **Phần B (Nhiệm vụ 6 trục):** `Quy[X]_PhanB_[Trục]_[Mã công việc]_[Tên file gốc]` (VD: `Quy2_PhanB_T1_PT1.301_KHBD.docx`).
   - **Phiếu giao nhiệm vụ BM02:** `Quy[X]_BM02_PhieuGiaoViec_[Tên file gốc]`.
4. **Cập nhật đủ 54 viên chức chính thức** của Trường THPT Nguyễn Du (năm học 2026–2027) với email công vụ chuẩn hóa `@c3nguyendu.edu.vn`.

## Cập nhật Google Apps Script (`Code.gs`)
1. Mở dự án Apps Script gắn với Google Sheet của trường → dán đè toàn bộ nội dung tệp `Code.gs` mới → **Lưu**.
2. Bấm **Triển khai → Quản lý các bản triển khai → Chỉnh sửa (biểu tượng bút) → Phiên bản mới → Triển khai** (cấp quyền truy cập Google Drive khi được hỏi).
3. Tải đè `index.html`, `vercel.json`, `README.md` lên GitHub để Vercel tự động cập nhật.
