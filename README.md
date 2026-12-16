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

## Avatar Unity WebGL

Character Studio tải Unity WebGL khi mở phần xem trước; model nam/nữ và trang phục được tạo bằng hình học procedural trong `UnityAvatar/Assets/FitBodyAvatar.cs`. Thiết kế FITBODY nguyên bản theo hướng vận động viên đường phố phong cách game điện ảnh/battle royale: gương mặt được tạo hình, tóc riêng theo giới tính, vật liệu da/vải có chi tiết, áo khoác thể thao nhiều lớp, đường may, đai và giày. Không sao chép nhân vật hay dùng tài sản bên thứ ba; đây vẫn là model procedural cách điệu, không phải model quét/điêu khắc photorealistic AAA.

Để xem trong Unity Editor, mở `UnityAvatar/Assets/Scenes/FITBODYAvatar.unity` và nhấn Play.

Để tạo lại player, dùng Unity 6000.7.0f1 có Web Build Support và chạy từ thư mục gốc repo:

```powershell
& "C:\Program Files\Unity\Hub\Editor\6000.7.0f1\Editor\Unity.exe" -batchmode -quit -projectPath UnityAvatar -buildTarget WebGL -executeMethod FitBodyWebBuild.BuildWebGL
```

Unity ghi player vào `UnityAvatar/WebGLBuild/`. `npm run build` chép player vào `public/unity-avatar/`; Express phục vụ frontend và WebGL từ thư mục này. Vercel Express xử lý các request không phải file tĩnh bằng entrypoint gốc. Chọn giới tính hoặc trang phục trong Character Studio sẽ tải lại avatar với lựa chọn tương ứng.

Tạo khóa mã hóa TOTP 32 byte bằng Node.js:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

Đặt kết quả vào `AUTH_ENCRYPTION_KEY`. Không dùng lại khóa này ở môi trường khác và không commit `.env`.

## Triển khai Vercel

Vercel dùng `index.js` ở thư mục gốc làm Express Function; `server/index.js` chỉ khởi chạy server local. Vite build frontend và Unity WebGL player vào `public/`, nơi Express phục vụ file tĩnh. Không đặt `outputDirectory` hoặc rewrite tùy chỉnh trong `vercel.json`: để preset Express tự tìm entrypoint gốc và chuyển request API tới app.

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
