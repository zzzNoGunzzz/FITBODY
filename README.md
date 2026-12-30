# FITBODY

Ứng dụng React/Vite có API Node.js/Express và PostgreSQL. Vercel phục vụ frontend tĩnh và Express API; phiên đăng nhập dùng cookie `HttpOnly`, CSRF token, giới hạn tốc độ, mật khẩu Argon2id, xác minh email, OAuth Google và TOTP 2FA. Hồ sơ, danh sách bài tập, lịch sử, buổi đang tập và trang phục được lưu theo tài khoản trong PostgreSQL.

## Chạy local

Yêu cầu Node.js 22+, PostgreSQL và một máy chủ SMTP để thử luồng đăng ký/xác minh email.

1. Cài dependencies: `npm install`.
2. Tạo database PostgreSQL `fitbody`.
3. Sao chép `.env.example` thành `.env`; đặt `DATABASE_URL`, `PGSSLMODE=disable` cho PostgreSQL local và cấu hình SMTP.
4. Chạy schema: `npm run db:migrate`.
5. Chạy frontend và API: `npm run dev`. Vite dùng `http://localhost:5173`, API dùng cổng `3000`.

Để thử Google OAuth, tạo OAuth client dạng Web và đặt `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`. Callback local mặc định là `http://localhost:3000/api/auth/google/callback`; đăng ký URL này trong Google Cloud Console.

## Ứng dụng Android/iOS

FITBODY dùng Capacitor để đóng gói giao diện React thành app native. App ID hiện tại là `com.fitbody.app` (cần xác nhận/đổi trước khi phát hành). Bản Android cần `VITE_API_BASE_URL` trỏ đến backend do bạn triển khai khi build. Không có tên miền mặc định.

1. Cài dependencies rồi tạo Android project một lần: `npm install`, `npm run mobile:add:android`. Capacitor App và Browser plugins xử lý vòng đời, nút Back và Google Sign-In qua Custom Tab.
2. Đồng bộ giao diện Android trên Windows: `npm run mobile:sync:android`. Trên macOS, đồng bộ cả hai nền tảng bằng `npm run mobile:sync`; có thể đồng bộ riêng iOS bằng `npm run mobile:sync:ios`.
3. Mở Android Studio: `npm run mobile:open:android`. Build và ký Android App Bundle (`.aab`) trong Android Studio.
4. Trên macOS có Xcode, đồng bộ project iOS bằng `npm run mobile:sync:ios` rồi mở bằng `npm run mobile:open:ios`. Nếu tạo project ở checkout mới chưa có thư mục `ios/`, chạy `npm run mobile:add:ios` trước.

Backend chỉ chấp nhận credentialed CORS từ origin production và Capacitor WebView. Google Sign-In trên Android mở Google OAuth trong Custom Tab rồi trả về `com.fitbody.app://auth/callback`; backend đổi vé dùng một lần thành phiên cookie hoặc thử thách 2FA. Chạy `npm run db:migrate` ở backend trước khi phát hành để tạo bảng handoff native. Google OAuth vẫn cần cấu hình OAuth client và callback server trong Google Cloud Console. iOS build/sign cần macOS + Xcode; Google OAuth native hiện chỉ được cấu hình cho Android. Khi app Android xuống nền, phân tích camera dừng và giải phóng camera/model, FitWorld dừng render/polling, nhạc tạm dừng và chỉ phát lại nếu trước đó đang bật. Unity hiện mới có build WebGL; nhúng Unity runtime vào app native là giai đoạn tiếp theo, chưa có trong bản app shell này.

Build Android cần Android SDK, Android Studio/Gradle và JDK 21. Không commit keystore hoặc signing secret; cấu hình ký release riêng trong môi trường phát hành. Debug APK và kiểm thử emulator đã được xác minh trong môi trường hiện tại; release AAB và nghiệm thu thiết bị thật vẫn cần signing và thông tin chủ sở hữu.

Tài liệu Android Windows:

- [Thiết lập Android](docs/ANDROID_SETUP.md)
- [Build APK/AAB](docs/ANDROID_BUILD.md)
- [Cài đặt APK](docs/ANDROID_INSTALL.md)
- [Signing và phát hành](docs/ANDROID_RELEASE.md)
- [Kiểm thử Android](docs/ANDROID_TESTING.md)
- [Khắc phục sự cố](docs/ANDROID_TROUBLESHOOTING.md)

## Bộ chọn bài tập, Combo và Lịch tập tuần

Trang **Chọn bài tập** gồm 3 chế độ:

- **Bài tập**: thư viện bài tập theo nhóm cơ kèm tìm kiếm, lọc độ khó, xem chi tiết và chỉnh số hiệp/số lần.
- **Combo**: các gói bài tập dựng sẵn theo mục tiêu (khởi động, ngực & tay, chân & mông, core, lưng, toàn thân, vai & tay). Mỗi combo có thể bắt đầu tập ngay, thêm toàn bộ vào danh sách hoặc gán vào một ngày trong lịch tuần.
- **Lịch tuần**: tự thiết kế lịch 7 ngày (T2 → CN), thêm bài lẻ hoặc cả combo, chọn ngày đích, sao chép ngày, xóa ngày, tạo nhanh lịch gợi ý theo số ngày tập và mục tiêu, rồi bắt đầu buổi tập của từng ngày.

Lịch tập tuần được lưu tự động trên thiết bị (`fitbody-week-plan`) và đồng bộ vào tài khoản (`/api/account-data`) cùng với danh sách bài tập đã lưu. Dashboard hiển thị lịch của hôm nay và liên kết thẳng sang Combo/Lịch tuần.

FitWorld hiện có thế giới 3D dựng bằng Three.js. Dự án UnityAvatar độc lập hiện build WebGL; Unity as a Library chưa được nhúng vào Android/iOS.

## Theo dõi bài tập bằng camera

FitBody dùng MediaPipe Pose Landmarker chạy trên thiết bị để nhận diện pose. Các bài được hỗ trợ dùng analyzer riêng, làm mượt keypoints và state machine theo chu trình bắt đầu → chuyển động → đạt pha đích → trở về; rep chỉ được tính sau chu trình đầy đủ. Thiếu độ tin cậy hoặc phát hiện lỗi form mức nghiêm trọng thì rep không được ghi nhận. Bài chưa có analyzer tiếp tục dùng theo dõi thủ công và không giả lập số rep AI.

Trong màn hình tập, **AI Movement Analysis** hiển thị các khớp đang theo dõi, số đo thực tế, ngưỡng biên độ của state machine và lý do chuyển động chưa hoàn tất. Skeleton xanh/vàng phản ánh độ tin cậy nhận diện, không phải đánh giá form. Hướng dẫn vị trí camera được cung cấp ở bước chuẩn bị camera cho các bài có hướng dẫn.

Ngưỡng được cấu hình riêng theo analyzer và có thể thích nghi trong buổi tập; calibration tùy chỉnh lưu bền vững theo bài tập chưa được hỗ trợ. Các con số mục tiêu trong giao diện được quy đổi từ ngưỡng hiện hành, không phải khuyến nghị y khoa.

Tạo khóa mã hóa TOTP 32 byte bằng Node.js:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

Đặt kết quả vào `AUTH_ENCRYPTION_KEY`. Không dùng lại khóa này ở môi trường khác và không commit `.env`.

## Triển khai Vercel

Vercel dùng `index.js` ở thư mục gốc làm Express Function; `server/index.js` chỉ khởi chạy server local. Vite build frontend vào `public/`, nơi Express phục vụ file tĩnh. Không đặt `outputDirectory` hoặc rewrite tùy chỉnh trong `vercel.json`: để preset Express tự tìm entrypoint gốc và chuyển request API tới app.

1. Liên kết repo/project với Vercel, sau đó cấu hình biến môi trường cho **Preview** và **Production**.
2. Cần `DATABASE_URL` (PostgreSQL hỗ trợ TLS) và `AUTH_ENCRYPTION_KEY` trong cả hai môi trường. Giữ khóa ổn định để giải mã TOTP; nếu Preview và Production dùng chung database thì phải dùng cùng khóa. Mặc định API dùng tối đa 2 kết nối PostgreSQL mỗi function; dùng connection string có pooling nếu nhà cung cấp hỗ trợ.
3. Với Production, đặt thêm `APP_ORIGIN=https://<domain>` và SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`) để bật đăng ký/xác minh email và đặt lại mật khẩu. Preview tự dùng host deployment hiện tại; email không hoạt động nếu chưa cấu hình SMTP.
4. Google OAuth là tùy chọn: đặt `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` và `GOOGLE_CALLBACK_URL=https://<domain>/api/auth/google/callback`; đăng ký callback này trong Google Cloud Console.
5. Chạy `npm run db:migrate` một lần với `DATABASE_URL` của database đích trước khi dùng API. PostgreSQL phải cho phép kết nối TLS từ Vercel.
6. Deploy Preview để xác minh, rồi kiểm tra `/api/health`, đăng ký/xác minh email, đăng nhập, 2FA và lưu dữ liệu. Chỉ đưa Production lên khi đã cấu hình đủ biến môi trường.

Không commit secret hoặc đặt `PGSSLMODE=disable` trên Vercel. Vercel và PostgreSQL phải có kết nối mạng tới nhau; ưu tiên database có endpoint pooling và truy cập TLS.

Preview và Production hiện dùng chung `DATABASE_URL`; không dùng dữ liệu production trong Preview. Tách database/branch trước khi đưa Production vào sử dụng. Preview branching tự động của Neon cần deployment gắn với Git branch; deploy trực tiếp bằng CLI không tạo branch riêng.

### Cấu hình SMTP bằng Resend

1. Tạo tài khoản Resend, xác minh domain gửi email và tạo API key. Không dùng sender/domain chưa được xác minh cho tài khoản người dùng thật.
2. Trong Vercel Project → Settings → Environment Variables, thêm các biến sau cho Preview và Production; đặt `SMTP_PASS` là API key và chọn loại Sensitive/Encrypted nếu có:

   - `SMTP_HOST=smtp.resend.com`
   - `SMTP_PORT=465`
   - `SMTP_SECURE=true`
   - `SMTP_USER=resend`
   - `SMTP_PASS=<Resend API key>`
   - `SMTP_FROM=FITBODY <no-reply@your-verified-domain>`

3. Redeploy Preview sau khi lưu biến môi trường. Không gửi API key qua chat hoặc commit vào repository.

## Lưu ý bảo mật và chuyển đổi dữ liệu

- Session ID là token ngẫu nhiên trong cookie `HttpOnly`; database chỉ lưu hash token. Cookie `Secure` được bật production; POST/PUT/DELETE cần CSRF double-submit token và origin hợp lệ.
- Bộ đếm giới hạn đăng nhập/khôi phục được lưu bằng hash trong PostgreSQL để dùng chung giữa các Vercel Function instances.
- Mật khẩu phải dài 12–128 ký tự, được băm Argon2id. Email xác minh hết hạn sau 24 giờ, đặt lại mật khẩu sau 1 giờ; token dùng một lần.
- Khóa TOTP được mã hóa AES-256-GCM; mã khôi phục chỉ hiện lúc tạo và được lưu dưới dạng hash. Lưu chúng an toàn trước khi đóng màn hình.
- Profile Google, xác minh email, đặt lại mật khẩu và đăng ký cần cấu hình OAuth/SMTP thực. Server trả lỗi cấu hình rõ ràng thay vì giả lập thành công.
- Tài khoản mẫu và mật khẩu cũ lưu trong `localStorage` không được nhập vào database. Dữ liệu tập local hiện có được dùng làm dữ liệu ban đầu khi tài khoản online mới chưa có dữ liệu; sau đó dữ liệu được tải/lưu theo user đăng nhập.
- Migration hiện chỉ tạo schema, không seed tài khoản/dữ liệu.
