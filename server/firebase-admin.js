import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

let adminAuth;

export function getFirebaseAdminAuth() {
  if (adminAuth) return adminAuth;
  const projectId = process.env.FIREBASE_PROJECT_ID || process.env.GOOGLE_CLOUD_PROJECT;
  if (!projectId) {
    const error = new Error('FIREBASE_PROJECT_ID is not configured on the server.');
    error.code = 'firebase/admin-not-configured';
    throw error;
  }
  const app = getApps().find((candidate) => candidate.name === 'fitbody-auth')
    || initializeApp({ credential: applicationDefault(), projectId }, 'fitbody-auth');
  adminAuth = getAuth(app);
  return adminAuth;
}

export function getBearerToken(request) {
  const authorization = request.get?.('authorization') || request.headers?.authorization || '';
  const match = /^Bearer\s+([\w-]+\.[\w-]+\.[\w-]+)$/i.exec(authorization.trim());
  return match?.[1] || '';
}

export async function verifyFirebaseRequest(request) {
  const token = getBearerToken(request);
  if (!token) {
    const error = new Error('Đăng nhập để tiếp tục.');
    error.status = 401;
    error.code = 'auth_required';
    throw error;
  }
  try {
    const decoded = await getFirebaseAdminAuth().verifyIdToken(token, true);
    if (!decoded.uid || !decoded.email || decoded.email_verified !== true) {
      const error = new Error('Hãy xác minh email trước khi sử dụng tài khoản.');
      error.status = 403;
      error.code = 'email_not_verified';
      throw error;
    }
    return decoded;
  } catch (error) {
    if (error.status) throw error;
    if (error.code === 'firebase/admin-not-configured') {
      error.status = 503;
      error.publicMessage = 'Xác thực Firebase trên máy chủ chưa được cấu hình.';
      throw error;
    }
    if (String(error.code || '').startsWith('auth/')) {
      error.status = 401;
      error.code = 'invalid_firebase_token';
      error.publicMessage = 'Phiên Firebase đã hết hạn hoặc không hợp lệ. Hãy đăng nhập lại.';
    }
    throw error;
  }
}
