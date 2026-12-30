import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

let adminAuth;

function hasFirebaseAdminCredentials() {
  return Boolean(
    process.env.GOOGLE_APPLICATION_CREDENTIALS
    || process.env.K_SERVICE
    || process.env.GAE_APPLICATION
    || process.env.GCE_METADATA_HOST,
  );
}

function firebaseTokenError(status = 401) {
  const error = new Error('Phiên Firebase đã hết hạn hoặc không hợp lệ. Hãy đăng nhập lại.');
  error.status = status;
  error.code = status === 401 ? 'invalid_firebase_token' : 'firebase/token-verification-unavailable';
  error.publicMessage = status === 401
    ? 'Phiên Firebase đã hết hạn hoặc không hợp lệ. Hãy đăng nhập lại.'
    : 'Dịch vụ xác thực Firebase đang tạm thời không khả dụng.';
  return error;
}

async function verifyWithFirebaseAuthRest(token) {
  const apiKey = process.env.FIREBASE_WEB_API_KEY || process.env.VITE_FIREBASE_API_KEY || '';
  if (!apiKey) {
    const error = new Error('FIREBASE_WEB_API_KEY is not configured on the server.');
    error.code = 'firebase/admin-not-configured';
    throw error;
  }

  let response;
  try {
    response = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ idToken: token }),
    });
  } catch {
    throw firebaseTokenError(503);
  }

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const providerCode = String(payload?.error?.message || '');
    if (['INVALID_ID_TOKEN', 'TOKEN_EXPIRED', 'USER_NOT_FOUND', 'USER_DISABLED'].some((code) => providerCode.includes(code))) {
      throw firebaseTokenError(401);
    }
    throw firebaseTokenError(503);
  }

  const user = payload?.users?.[0];
  if (!user?.localId || user.disabled) throw firebaseTokenError(401);
  return {
    uid: user.localId,
    email: user.email || '',
    email_verified: user.emailVerified === true,
    name: user.displayName || '',
    picture: user.photoUrl || '',
  };
}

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
    // Local development may not have a service account or Google ADC. Firebase's
    // Auth lookup endpoint validates the ID token without storing admin keys.
    if (!hasFirebaseAdminCredentials()) return await verifyWithFirebaseAuthRest(token);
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
