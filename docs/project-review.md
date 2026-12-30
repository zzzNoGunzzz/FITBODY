# Báo cáo rà soát FITBODY

## A. Tổng quan

Git ghi nhận 295 file được theo dõi trước khi sửa. Đã khảo sát cấu trúc và rà soát chi tiết phần lập lịch tập. Chưa kiểm tra từng dòng của toàn bộ 295 file. Chưa có số đếm đáng tin cậy cho toàn bộ file cần giữ hoặc file có lỗi.

## B. File đã xóa

Không xóa file nào. Chưa có file dư thừa nào được xác nhận đủ bằng chứng để xóa.

## C. File đã tạo

Bản rà soát này tạo docs/project-review.md để ghi kết quả.

## D. File đã sửa

- src/plannerLogic.js: kiểm tra vị trí khi thêm và di chuyển bài tập, sửa lịch gợi ý theo số ngày yêu cầu.
- src/plannerLogic.test.js: bổ sung kiểm thử lịch 1–7 ngày và vị trí không hợp lệ.

## E. Lỗi đã sửa

- Lịch gợi ý cho 1, 2 hoặc 6 ngày có thể dùng lịch 4 ngày. Lịch nay chọn đúng số ngày yêu cầu.
- Thêm bài tập vào ngày không hợp lệ có thể gây lỗi khi truy cập mảng. Hàm hiện giữ nguyên lịch.
- Di chuyển bằng chỉ số âm có thể lấy phần tử cuối. Hàm nay bỏ qua vị trí không hợp lệ và việc di chuyển trong cùng ngày.

## F. Kiểm thử

- node --test src/plannerLogic.test.js đạt 7/7.
- Bộ kiểm thử chọn lọc cho lịch, tập luyện, tư thế, nhắc nhở, nhạc và theme đạt 55/55.
- npm run build thành công. Vite cảnh báo chunk FitWorld lớn hơn 500 kB.
- package.json không khai báo lệnh lint hoặc typecheck riêng.

## G. Phần chưa kiểm tra

Chưa rà soát bảo mật, xác thực, phân quyền hoặc thông tin bí mật. Chưa chạy toàn bộ bộ kiểm thử, kiểm thử thiết bị, kiểm thử tích hợp và kiểm tra từng asset. Chưa xác nhận file hoặc dependency nào có thể xóa.

## H. Đánh giá

Build và các kiểm thử đã chạy thành công. Kết quả chưa đủ để kết luận toàn bộ sản phẩm ổn định. Việc giảm kích thước FitWorld cần đo hiệu năng và kiểm tra chức năng trước khi thay đổi cách tải.
