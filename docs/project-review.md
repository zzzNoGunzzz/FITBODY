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

## I. Rà soát và triển khai tiếp — 2026-12-31

### Phạm vi đã rà soát

- Kiến trúc React/Vite, Capacitor Android/iOS, Node/Express, PostgreSQL, Firebase Auth và Firestore.
- Luồng chính trong `src/App.jsx`, dashboard, đăng nhập, đồng bộ Firestore, camera/MediaPipe, FitWorld và cấu hình build Android.
- Bộ kiểm thử, Firestore Rules, manifest, Gradle và cấu hình Firebase cục bộ. Chưa đọc từng dòng của toàn bộ repository và chưa kiểm tra máy chủ Firebase production.

### Thay đổi

- Thêm cấp độ, XP và thành tích dựa trên buổi tập có trạng thái hoàn thành. Mỗi buổi có ID chỉ được tính một lần; buổi đang tập, buổi làm dở và ngày không hợp lệ không được cộng tiến độ.
- Thêm màn hình thành tích, tóm tắt cấp độ ở dashboard và lối tắt điều hướng. Tiến độ dùng thời lượng, số bài và thời điểm hoàn thành trong lịch sử tài khoản.
- Tạo navigation di động theo đúng số mục thật; Android có năm mục sau khi thêm Thành tích.
- Ngừng phát nhạc và tải trước track khi chưa có thao tác bật nhạc của người dùng.
- Tải màn hình tập, camera/MediaPipe, thư viện bài tập, lịch sử, gói hội viên và Firestore theo nhu cầu. Tách React, icon và Firebase Auth thành các chunk riêng.
- Khôi phục mặc định an toàn khi JSON lưu trên máy bị hỏng hoặc sai kiểu.

### Kiểm chứng

- `npm test`: 108/108 kiểm thử đạt.
- `npm run build`: đạt. Firebase Firestore và FitWorld còn là chunk lớn nhưng được tách khỏi luồng tải ban đầu; trình build không còn cảnh báo chunk entry quá 500 kB.
- `npm run mobile:sync:android`: đạt.
- `gradlew lintDebug testDebugUnitTest assembleDebug`: đạt.
- APK debug được tạo tại `android/app/build/outputs/apk/debug/app-debug.apk` (khoảng 53.6 MB).
- Không có emulator hoặc thiết bị Android kết nối; chưa chạy instrumentation, kiểm tra giao diện thực tế, camera hoặc đăng nhập Firebase production.

### Phần chưa hoàn thiện

- XP và thành tích là phép tính phía client trên lịch sử buổi tập. Firestore Rules hiện cho phép người dùng ghi tài liệu trong `accountData` của chính họ; vì vậy các điểm này chưa được máy chủ xác thực và không nên dùng để đổi vật phẩm hoặc phần thưởng có giá trị.
- FitWorld hiện không xuất hiện trong app Android độc lập. Luồng nhiều người chơi và mini-game có backend ở đường dẫn web/API nhưng chưa được nối vào ứng dụng Firebase-native.
- File Google Services hiện có trong checkout cùng project/package và có 2 OAuth client. File mới trong Downloads cùng project/package nhưng có 0 client. Cần xác minh fingerprint và provider trong Firebase Console trước khi xác nhận Google Sign-In trên thiết bị.
- Chưa build release vì thiếu thông tin ký phát hành đã xác minh. Chưa kiểm tra quy tắc Firestore đang deploy hoặc luồng tài khoản thật.
