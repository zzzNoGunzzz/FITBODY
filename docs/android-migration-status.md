# FITBODY Android — trạng thái triển khai

## Kiến trúc hiện tại

Ứng dụng Android dùng Capacitor, MainActivity viết bằng Java, application ID com.fitbody.app.
Giao diện React được đóng gói trong APK từ thư mục public. Cấu hình hiện không khai báo server URL cho màn hình chính. Đây vẫn là giao diện React chạy trong WebView của Capacitor.

## Phần đã thực hiện

- Điều chỉnh giao diện đăng nhập và bố cục điện thoại.
- Thêm lời chào và lối tắt Workout, FitWorld trên Dashboard.
- Thêm thẻ Regular, Pro, Ultra và bảng màu tập trung.
- Bỏ bộ chọn màu thủ công trên giao diện.
- Thêm điểm nhận dữ liệu membershipDocument cho phần trình bày. Hiện chưa có nguồn Firestore kết nối vào điểm này.

## Giới hạn

Bản này chưa chuyển sang Jetpack Compose, chưa tích hợp Firebase và chưa hoàn thành việc chuyển dữ liệu. Các luồng phụ thuộc API hiện có vẫn giữ nguyên. Chưa xác minh camera, FitWorld hoặc đăng nhập trên thiết bị Android. APK là bản debug phục vụ kiểm tra giao diện.

## Build

Tại thư mục dự án, chạy

    npm run mobile:sync:android
    cd android
    .\gradlew.bat assembleDebug

APK nằm tại app/build/outputs/apk/debug/app-debug.apk trong thư mục android.

## Kết quả

Build Vite, đồng bộ Capacitor, Gradle assembleDebug và kiểm thử bảng màu đã thành công.
