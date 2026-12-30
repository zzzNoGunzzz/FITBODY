import { Capacitor } from '@capacitor/core';
import { getFirebaseIdToken } from './firebaseAuth.js';

export const API_BASE_URL = (import.meta.env?.VITE_API_BASE_URL || '').trim().replace(/\/$/, '');

export function createApiRequest({
  baseUrl = API_BASE_URL,
  getIdToken = getFirebaseIdToken,
  fetchImpl = (...args) => fetch(...args),
  isNative = () => Capacitor.isNativePlatform(),
} = {}) {
  return async function requestApi(path, { method = 'GET', body, ...options } = {}) {
    if (isNative() && !baseUrl) {
      throw new Error('Chưa cấu hình địa chỉ backend FITBODY cho ứng dụng Android.');
    }

    const headers = new Headers(options.headers || {});
    if (body !== undefined) headers.set('Content-Type', 'application/json');
    const idToken = await getIdToken();
    if (idToken) headers.set('Authorization', `Bearer ${idToken}`);

    let response;
    try {
      response = await fetchImpl(`${baseUrl}/api${path}`, {
        ...options,
        method: method.toUpperCase(),
        headers,
        credentials: 'include',
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch {
      throw new Error('Không thể kết nối máy chủ. Kiểm tra mạng rồi thử lại.');
    }

    const contentType = response.headers.get('content-type') || '';
    const result = contentType.includes('application/json')
      ? await response.json()
      : { error: await response.text() };
    if (!response.ok) {
      const error = new Error(result.error || 'Yêu cầu không thành công.');
      error.code = result.code;
      error.status = response.status;
      throw error;
    }
    return result;
  };
}

export const apiRequest = createApiRequest();
