const authMessages = {
  'auth/invalid-email': 'Địa chỉ email không hợp lệ.',
  'auth/invalid-credential': 'Email hoặc mật khẩu không đúng.',
  'auth/wrong-password': 'Email hoặc mật khẩu không đúng.',
  'auth/user-not-found': 'Email hoặc mật khẩu không đúng.',
  'auth/email-already-in-use': 'Email này đã được đăng ký. Hãy đăng nhập hoặc dùng chức năng quên mật khẩu.',
  'auth/weak-password': 'Mật khẩu cần có ít nhất 12 ký tự.',
  'auth/too-many-requests': 'Bạn đã thử quá nhiều lần. Hãy chờ một lúc rồi thử lại.',
  'auth/network-request-failed': 'Không thể kết nối Firebase. Kiểm tra mạng rồi thử lại.',
  'auth/operation-not-allowed': 'Phương thức đăng nhập này chưa được bật trong Firebase Console.',
  'auth/unauthorized-domain': 'Tên miền ứng dụng chưa được cho phép trong Firebase Authentication.',
  'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ chọn tài khoản Google.',
  'auth/cancelled-popup-request': 'Yêu cầu đăng nhập Google đã bị hủy.',
  'auth/account-exists-with-different-credential': 'Email này đã liên kết với phương thức đăng nhập khác.',
  'auth/requires-recent-login': 'Hãy đăng nhập lại rồi thử thao tác này.',
  'auth/expired-action-code': 'Liên kết xác minh hoặc đặt lại mật khẩu đã hết hạn. Hãy gửi liên kết mới.',
  'auth/invalid-action-code': 'Liên kết xác minh hoặc đặt lại mật khẩu không hợp lệ hoặc đã được sử dụng.',
};

export function getFirebaseAuthMessage(error) {
  if (error?.accountCreated) {
    return 'Tài khoản đã được tạo. Chưa lưu được hồ sơ người dùng. Hãy kiểm tra cấu hình Firestore rồi đăng nhập lại.';
  }
  return authMessages[error?.code] || error?.message || 'Không thể xác thực tài khoản. Hãy thử lại.';
}

export function isDuplicateFirebaseEmail(error) {
  return error?.code === 'auth/email-already-in-use';
}
