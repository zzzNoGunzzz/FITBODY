# FITBODY

Ứng dụng React/Vite có API Node.js/Express và PostgreSQL. API phục vụ luôn bản build frontend trên Azure App Service; phiên đăng nhập dùng cookie `HttpOnly`, CSRF token, giới hạn tốc độ, mật khẩu Argon2id, xác minh email, OAuth Google và TOTP 2FA. Hồ sơ, danh sách bài tập, lịch sử, buổi đang tập và trang phục được lưu theo tài khoản trong PostgreSQL.

## Chạy local

Yêu cầu Node.js 22+, PostgreSQL và một máy chủ SMTP để thử luồng đăng ký/xác minh email.

1. Cài dependencies: `npm install`.
2. Tạo database PostgreSQL `fitbody`.
3. Sao chép `.env.example` thành `.env`; đặt `DATABASE_URL`, `PGSSLMODE=disable` cho PostgreSQL local và cấu hình SMTP.
4. Chạy schema: `npm run db:migrate`.
5. Chạy frontend và API: `npm run dev`. Vite dùng `http://localhost:5173`, API dùng cổng `3000`.

Để thử Google OAuth, tạo OAuth client dạng Web và đặt `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`. Callback local mặc định là `http://localhost:3000/api/auth/google/callback`; đăng ký URL này trong Google Cloud Console.

Tạo khóa mã hóa TOTP 32 byte bằng Node.js:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

Đặt kết quả vào `AUTH_ENCRYPTION_KEY`. Không dùng lại khóa này ở môi trường khác và không commit `.env`.

## Triển khai Azure (chưa tự động provision/deploy)

1. Tạo Azure Database for PostgreSQL Flexible Server và database `fitbody`; cho phép kết nối từ App Service theo mạng riêng hoặc firewall giới hạn. Bắt buộc TLS cho PostgreSQL.
2. Tạo Azure App Service Linux với Node.js 22, bật HTTPS-only và cấu hình startup command `npm start`.
3. Cấu hình build khi deploy (`npm ci`, `npm run build`) và chạy migration `npm run db:migrate` một lần với cùng cấu hình database.
4. Đặt Application Settings/secret settings: `NODE_ENV=production`, `APP_ORIGIN=https://<domain>`, `DATABASE_URL`, `AUTH_ENCRYPTION_KEY`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`. Không đặt `PGSSLMODE=disable`.
5. Tạo Google OAuth Web client với callback `https://<domain>/api/auth/google/callback`, rồi cấu hình `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL` trên App Service.
6. Kiểm tra `https://<domain>/api/health`, sau đó thử đăng ký, xác minh email, đăng nhập, đặt lại mật khẩu, bật 2FA và đăng xuất phiên.

App Service cần kết nối ra máy chủ SMTP đã cấu hình. Bật `TRUST_PROXY=true` nếu App Service của bạn đặt ứng dụng sau reverse proxy và đã giới hạn proxy tin cậy. Không mở PostgreSQL công khai cho toàn Internet.

## Lưu ý bảo mật và chuyển đổi dữ liệu

- Session ID là token ngẫu nhiên trong cookie `HttpOnly`; database chỉ lưu hash token. Cookie `Secure` được bật production; POST/PUT/DELETE cần CSRF double-submit token và origin hợp lệ.
- Mật khẩu phải dài 12–128 ký tự, được băm Argon2id. Email xác minh hết hạn sau 24 giờ, đặt lại mật khẩu sau 1 giờ; token dùng một lần.
- Khóa TOTP được mã hóa AES-256-GCM; mã khôi phục chỉ hiện lúc tạo và được lưu dưới dạng hash. Lưu chúng an toàn trước khi đóng màn hình.
- Profile Google, xác minh email, đặt lại mật khẩu và đăng ký cần cấu hình OAuth/SMTP thực. Server trả lỗi cấu hình rõ ràng thay vì giả lập thành công.
- Tài khoản mẫu và mật khẩu cũ lưu trong `localStorage` không được nhập vào database. Dữ liệu tập local hiện có được dùng làm dữ liệu ban đầu khi tài khoản online mới chưa có dữ liệu; sau đó dữ liệu được tải/lưu theo user đăng nhập.
- Migration hiện chỉ tạo schema, không seed tài khoản/dữ liệu.
