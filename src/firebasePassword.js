export function validateFirebasePassword(password) {
  if (typeof password !== 'string' || password.length < 12 || password.length > 128) {
    throw new Error('Mật khẩu cần có từ 12 đến 128 ký tự.');
  }
  return password;
}
