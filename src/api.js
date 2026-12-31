import { Capacitor, CapacitorHttp } from '@capacitor/core';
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
    let result;
    try {
      if (isNative()) {
        response = await CapacitorHttp.request({
          url: `${baseUrl}/api${path}`,
          method: method.toUpperCase(),
          headers: Object.fromEntries(headers.entries()),
          data: body,
          connectTimeout: 5000,
          readTimeout: 10000,
          responseType: 'json',
        });
        result = response.data;
      } else {
        response = await fetchImpl(`${baseUrl}/api${path}`, {
          ...options,
          method: method.toUpperCase(),
          headers,
          credentials: 'include',
          body: body === undefined ? undefined : JSON.stringify(body),
        });
      }
    } catch {
      throw new Error('Không thể kết nối máy chủ. Kiểm tra mạng rồi thử lại.');
    }

    if (!isNative()) {
      const contentType = response.headers.get('content-type') || '';
      result = contentType.includes('application/json')
        ? await response.json()
        : { error: await response.text() };
    }
    const responseOk = isNative()
      ? response.status >= 200 && response.status < 300
      : response.ok;
    if (!responseOk) {
      const error = new Error(result.error || 'Yêu cầu không thành công.');
      error.code = result.code;
      error.status = response.status;
      throw error;
    }
    return result;
  };
}

export const apiRequest = createApiRequest();
