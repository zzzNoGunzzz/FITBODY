# FITBODY — theo dõi tập luyện tại nhà

Giao diện desktop-first được xây dựng với React + Vite. Màn hình đầu tiên cho phép chọn nhóm cơ trên bản đồ cơ thể hoặc từ danh sách để xem các bài tập gợi ý tại nhà.

## Chạy ứng dụng

Yêu cầu Node.js 18+.

```bash
npm install
npm run dev
```

Mở địa chỉ local mà Vite hiển thị trong terminal. Tạo bản build bằng `npm run build`.

## Tính năng hiện tại

- Chọn nhóm cơ: ngực, vai, tay, bụng/core, chân và lưng.
- Mô hình 3D chàng trai cơ bắp có thể xoay bằng cách kéo hoặc dùng nút điều khiển; chọn nhóm cơ trực tiếp trên mô hình hoặc từ danh sách.
- Trang phục mặc định là áo thun trắng và quần đùi trắng.
- Mục "Trang phục" riêng trong thanh bên, bên dưới "Lịch sử tập", để xem trước và đổi trang phục; lựa chọn được lưu trên thiết bị.
- Gợi ý ít nhất 20 bài tập cho mỗi nhóm cơ, lọc theo độ khó và tìm kiếm.
- Nhấn vào bài tập để xem mô tả, nhóm cơ tác động, dụng cụ cần thiết và tìm video hướng dẫn trên YouTube.
- Thêm/xóa bài tập khỏi danh sách; lựa chọn được lưu cục bộ bằng `localStorage`.
- Giao diện tiếng Việt, nền tối và điểm nhấn vàng/cam theo ảnh tham chiếu.
