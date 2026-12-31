# FITBODY

FITBODY là ứng dụng React và Vite với API Node.js, Express và PostgreSQL. Capacitor đóng gói ứng dụng Android. Firebase Authentication quản lý đăng nhập, xác minh email, đặt lại mật khẩu và Google Sign-In. Cloud Firestore lưu hồ sơ người dùng và trạng thái membership. Dữ liệu tập luyện và FitWorld vẫn nằm trong PostgreSQL để giữ nguyên các liên kết và dữ liệu hiện có.

## Chạy local

Yêu cầu Node.js 22 trở lên, PostgreSQL và quyền cấu hình dự án Firebase.

1. Chạy `npm install`.
2. Sao chép `.env.example` thành `.env`. Đặt `DATABASE_URL`, `FIREBASE_PROJECT_ID` và `AUTH_ENCRYPTION_KEY`.
3. Đăng ký một Web app trong Firebase Console. Điền `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID` và `VITE_FIREBASE_APP_ID` trong `.env.local`.
4. Bật Email/Password và Google trong Firebase Authentication. Tạo Cloud Firestore và triển khai `firestore.rules`.
5. Chạy `npm run db:migrate` để thêm liên kết Firebase UID và vé WebSocket một lần dùng.
6. Chạy `npm run dev`. Vite dùng cổng 5173 và Express dùng cổng 3000.

Web app Firebase dùng cùng dự án `fitbody-3fdc6` với ứng dụng Android. Các giá trị `VITE_FIREBASE_*` là cấu hình ứng dụng công khai. Không đặt Firebase service account, private key hoặc thông tin quản trị trong biến Vite.

## Thiết lập Firebase

### Authentication

- Bật Email/Password và Google trong trang Authentication của Firebase Console.
- Thêm tên miền web production vào danh sách Authorized domains.
- Đặt ngôn ngữ và mẫu email xác minh/đặt lại mật khẩu trong Firebase Console.
- Trên Android, giữ package `com.fitbody.app`, thêm SHA-1 và SHA-256 của debug, release và Play App Signing vào Firebase, sau đó tải lại `google-services.json`.
- Đăng ký cấu hình ứng dụng Android và Web trong cùng Firebase project. App không chứa Google Client Secret.

### Firestore và membership

Hồ sơ nằm tại `users/{uid}`. Hồ sơ mới nhận membership `REGULAR` miễn phí. Firestore Rules chỉ cho chủ tài khoản đọc/sửa thông tin hồ sơ được phép và từ chối thay đổi membership. Quyền cập nhật membership chỉ nên chạy từ máy chủ tin cậy qua Firebase Admin SDK hoặc công cụ quản trị có xác thực riêng.

Chạy `firebase deploy --only firestore:rules` sau khi đã đăng nhập Firebase CLI bằng tài khoản có quyền trên đúng project. Lệnh này cập nhật rules đang hoạt động, vì vậy hãy so sánh với rules hiện có trước khi triển khai.

### Firebase Admin trên API

API kiểm tra Firebase ID token bằng Firebase Admin SDK rồi liên kết Firebase UID với hồ sơ PostgreSQL. Trên môi trường Google Cloud, dùng Application Default Credentials hoặc Workload Identity. Nếu máy chủ ngoài Google Cloud cần `GOOGLE_APPLICATION_CREDENTIALS` trỏ đến service-account file được giữ ngoài repository. Không commit file đó.

## Chuyển tài khoản cũ

Firebase UID là danh tính đăng nhập mới. Sau khi Firebase xác nhận email, API liên kết UID với hồ sơ PostgreSQL cùng email đã xác minh. Hồ sơ tập luyện, FitWorld, TOTP và dữ liệu tài khoản cũ được giữ nguyên. Không có dữ liệu nào bị xóa trong migration.

Mật khẩu Argon2 cũ không được nhập sang Firebase vì Firebase không thể dùng trực tiếp hash hiện tại. Người dùng cũ cần đăng ký Firebase bằng cùng email đã xác minh rồi xác nhận email. Nếu email chưa xác minh trong hệ thống cũ, cần xác minh quyền sở hữu trước khi liên kết dữ liệu.

Thông tin hồ sơ và membership nằm trong Firestore. Dữ liệu tập luyện và FitWorld vẫn dùng PostgreSQL để tránh phá vỡ các bảng liên kết hiện có. Migration `004_firebase_identity_and_realtime.sql` chỉ thêm cột UID và bảng vé WebSocket, không chuyển hoặc xóa dữ liệu tài khoản.

## API và phiên đăng nhập

Ứng dụng gửi Firebase ID token qua header `Authorization: Bearer`. Firebase SDK duy trì và làm mới phiên đăng nhập. Với tài khoản đã bật TOTP, API yêu cầu thêm bước TOTP trước khi truy cập dữ liệu. Khi cần kết nối WebSocket, API cấp vé ngắn hạn dùng một lần.

Ứng dụng Android chạy độc lập với Express: Firebase Authentication xử lý đăng nhập, còn Firestore lưu hồ sơ và dữ liệu tập luyện. Không cần `VITE_API_BASE_URL`, PostgreSQL hay Firebase Admin để build Android. FitWorld, TOTP cũ và quản lý phiên máy chủ hiện chỉ thuộc luồng web/API; chúng chưa được chuyển sang Firebase cho Android.

## Android

```powershell
npm run mobile:sync:android
npm run mobile:open:android
```

Build debug bằng Gradle trong Android Studio hoặc chạy `android\gradlew.bat assembleDebug`. Build Android cần Android SDK và JDK 21. Không commit signing key hoặc cấu hình máy cá nhân.

Google Sign-In native cần SHA-1/SHA-256 được thêm trong Firebase Console và `google-services.json` mới. File cấu hình Android hiện có trong checkout là ignored bởi Git và không được thay thế trong repository.

## Kiểm tra

```powershell
npm test
npm run build
```

Kiểm tra Firebase Auth, Google OAuth, Firestore Security Rules trên dự án thật cần Firebase Web app config, cấu hình OAuth Android và Firebase Admin credentials. Chưa thể tuyên bố các luồng cloud này đã được kiểm thử thực tế khi thiếu những cấu hình đó.

## Tính năng ứng dụng

- Thư viện bài tập, bộ lập kế hoạch tuần, lịch sử tập và theo dõi chuyển động bằng MediaPipe.
- FitWorld 3D, REST presence và máy chủ WebSocket tùy chọn.
- Membership Regular, Pro và Ultra hiển thị theo hồ sơ Firestore.

UnityAvatar hiện là bản WebGL độc lập và chưa được nhúng vào app shell Android/iOS.
