# Hệ thống Đánh giá, Xếp loại Viên chức (KPI) - Trường THPT Nguyễn Du

Bộ mã nguồn đã được đóng gói sẵn để đưa lên **GitHub** và triển khai miễn phí trên **Vercel**.

## Cấu trúc thư mục
- `index.html`: Toàn bộ giao diện và logic ứng dụng (Đăng nhập, đổi mật khẩu lần đầu, màn hình Hub chọn năm học / quý / tải Phiếu giao nhiệm vụ BM02, 4 tab chấm điểm Phần B 70đ, Phần A 30đ, Tổng hợp phân quyền, Xuất Word/CSV/JSON).
- `vercel.json`: Cấu hình triển khai cho Vercel.
- `README.md`: Hướng dẫn triển khai.

## Cách triển khai lên GitHub + Vercel (3 bước)
1. **Tạo repository trên GitHub** (ví dụ: `kpi-thpt-nguyen-du`), chọn **Upload files** và tải 3 tệp (`index.html`, `vercel.json`, `README.md`) lên rồi bấm **Commit changes**.
2. **Đăng nhập Vercel** (vercel.com) bằng tài khoản GitHub → bấm **Add New... → Project**.
3. Chọn repository `kpi-thpt-nguyen-du` → giữ nguyên cấu hình mặc định (Framework Preset: **Other**) → bấm **Deploy**.
