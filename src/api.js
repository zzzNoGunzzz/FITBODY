import { Capacitor } from '@capacitor/core';

export const API_BASE_URL = (import.meta.env?.VITE_API_BASE_URL || '').trim().replace(/\/$/, '');

function readCookie(name) {
  const prefix = `${name}=`;
  const cookie = document.cookie.split('; ').find((value) => value.startsWith(prefix));
  if (!cookie) return '';
  try {
    return decodeURIComponent(cookie.slice(prefix.length));
  } catch {
    return '';
  }
}

async function getCsrfToken() {
  const existing = readCookie('fitbody.csrf');
  if (existing) return existing;
  const response = await fetch(`${API_BASE_URL}/api/auth/csrf`, { credentials: 'include' });
  if (!response.ok) throw new Error('Không thể khởi tạo mã bảo mật. Hãy tải lại trang.');
  const result = await response.json();
  return result.csrfToken;
}

export async function apiRequest(path, { method = 'GET', body, ...options } = {}) {
  if (Capacitor.isNativePlatform() && !API_BASE_URL) {
    throw new Error("Chưa cấu hình địa chỉ backend FITBODY cho ứng dụng.");
  }
  const requestMethod = method.toUpperCase();
  const headers = new Headers(options.headers || {});
  if (body !== undefined) headers.set('Content-Type', 'application/json');
  if (!['GET', 'HEAD', 'OPTIONS'].includes(requestMethod)) {
    headers.set('X-CSRF-Token', await getCsrfToken());
  }
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api${path}`, {
      ...options,
      method: requestMethod,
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
}
