# FITBODY — theo dõi tập luyện tại nhà

Giao diện desktop-first được xây dựng với React + Vite. Trang Tổng quan theo dõi tiến độ tuần và giúp tiếp tục buổi tập; người dùng cũng có thể chọn nhóm cơ trên bản đồ cơ thể hoặc từ danh sách bài tập.

## Chạy ứng dụng

Yêu cầu Node.js 18+.

```bash
npm install
npm run dev
```

Mở địa chỉ local mà Vite hiển thị trong terminal. Tạo bản build bằng `npm run build`.

## Tính năng hiện tại

- Chọn nhóm cơ: ngực, vai, tay, bụng/core, chân và lưng.
- Trang Tổng quan hiển thị kế hoạch hôm nay, số buổi và thời gian tập trong tuần, chuỗi duy trì, nhóm cơ gần nhất và danh sách tập tiếp nối nhanh.
- Trình tập điều khiển nhân vật theo profile chuyển động nội bộ, đếm số lần/giây và số hiệp, nghỉ giữa hiệp, rồi chuyển sang bài tiếp theo; có thể tạm dừng, bỏ qua, thu nhỏ hoặc hủy. Profile hiện được định nghĩa cục bộ, chưa nhận phân tích từ dịch vụ AI bên ngoài.
- Các profile lưu mục tiêu góc theo pha và dải dung sai để kiểm tra tư thế trong môi trường phát triển; hiện mới có kiểm tra góc khuỷu và trục thân cho hít đất thường và hít đất tường. Các giá trị là mốc dựng hình, không bảo đảm chính xác tuyệt đối cho mọi hình thể.
- Nhân vật 3D tập luyện có khớp vai, khuỷu, cổ tay, hông, gối, cổ chân, các đốt ngón tay và ngón chân; ngón tay co nhẹ theo động tác nắm, ngón chân gập theo điểm tì và nhịp tập. Phòng tập dùng Rapier với gravity, collider sàn/tường/dụng cụ, controller có ma sát và mô phỏng bước cố định 60 Hz. Hoạt ảnh nhân vật vẫn là rig động học dựng thủ công, không phải mô phỏng sinh cơ học hay dữ liệu motion-capture, và không thay thế hướng dẫn kỹ thuật chuyên môn.
- Buổi tập chỉ được ghi nhận hoàn thành khi chạy hết danh sách; các chỉ số tuần được tính từ những buổi đã hoàn thành.
- Trang Lịch sử tập lọc theo tuần/tháng và nhóm cơ, xem chi tiết bài tập, tập lại buổi cũ và xem biểu đồ phút tập theo ngày.
- Buổi tập đang diễn ra được lưu để tiếp tục sau khi mở lại ứng dụng; có thể hủy thành buổi làm dở.
- Mô hình 3D chàng trai cơ bắp có thể xoay bằng cách kéo hoặc dùng nút điều khiển; chọn nhóm cơ trực tiếp trên mô hình hoặc từ danh sách.
- Trang phục mặc định là áo thun trắng và quần đùi trắng.
- Mục "Trang phục" riêng trong thanh bên, bên dưới "Lịch sử tập", để xem trước và đổi trang phục; lựa chọn được lưu trên thiết bị.
- Gợi ý ít nhất 20 bài tập cho mỗi nhóm cơ, lọc theo độ khó và tìm kiếm.
- Nhấn vào bài tập để xem mô tả, nhóm cơ tác động, dụng cụ cần thiết và tìm video hướng dẫn trên YouTube.
- Thêm/xóa bài tập khỏi danh sách; lựa chọn được lưu cục bộ bằng `localStorage`.
- Giao diện tiếng Việt, nền tối và điểm nhấn vàng/cam theo ảnh tham chiếu.
- Đăng ký, đăng nhập bằng email/mật khẩu và nút đăng nhập Google mẫu; dữ liệu tài khoản được lưu cục bộ trên trình duyệt.
- Trang Cài đặt với thông tin cá nhân, đổi mật khẩu, 2FA, thiết bị đăng nhập, liên kết mạng xã hội và khu vực gói dịch vụ/thanh toán.
