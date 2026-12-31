import { Capacitor, CapacitorHttp, registerPlugin } from '@capacitor/core';
import { getFirebaseIdToken } from './firebaseAuth.js';

export const API_BASE_URL = (import.meta.env?.VITE_API_BASE_URL || '').trim().replace(/\/$/, '');
const FitBodyMobileUI = registerPlugin('FitBodyMobileUI');
let localNetworkPermissionPromise = null;

function isAndroidEmulatorAddress(url) {
  try {
    return new URL(url).hostname === '10.0.2.2';
  } catch {
    return false;
  }
}

function isLocalNetworkAddress(url) {
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    return hostname === 'localhost'
      || hostname === '127.0.0.1'
      || hostname === '::1'
      || hostname === '10.0.2.2'
      || /^10\./.test(hostname)
      || /^192\.168\./.test(hostname)
      || /^172\.(1[6-9]|2\d|3[01])\./.test(hostname);
  } catch {
    return false;
  }
}

async function ensureNativeLocalNetworkPermission(url, native) {
  if (!native || !isLocalNetworkAddress(url)) return;
  if (!localNetworkPermissionPromise) {
    localNetworkPermissionPromise = FitBodyMobileUI.requestLocalNetworkPermission()
      .then(({ granted }) => {
        if (!granted) throw new Error('Cần cho phép truy cập mạng nội bộ để kết nối backend FITBODY.');
      })
      .catch((error) => {
        localNetworkPermissionPromise = null;
        throw error;
      });
  }
  await localNetworkPermissionPromise;
}

export async function requestNativeLocalNetworkPermission(url = API_BASE_URL) {
  await ensureNativeLocalNetworkPermission(url, Capacitor.isNativePlatform());
}

export function createApiRequest({
  baseUrl = API_BASE_URL,
  getIdToken = getFirebaseIdToken,
  fetchImpl = (...args) => fetch(...args),
  isNative = () => Capacitor.isNativePlatform(),
} = {}) {
  return async function requestApi(path, { method = 'GET', body, ...options } = {}) {
    const native = isNative();
    const requestBaseUrl = !native && isAndroidEmulatorAddress(baseUrl) ? '' : baseUrl;
    if (native && !requestBaseUrl) {
      throw new Error('Chưa cấu hình địa chỉ backend FITBODY cho ứng dụng Android.');
    }

    const headers = new Headers(options.headers || {});
    if (body !== undefined) headers.set('Content-Type', 'application/json');
    const idToken = await getIdToken();
    if (idToken) headers.set('Authorization', `Bearer ${idToken}`);
    await ensureNativeLocalNetworkPermission(requestBaseUrl, native);

    let response;
    let result;
    try {
      if (native) {
        response = await CapacitorHttp.request({
          url: requestBaseUrl + '/api' + path,
          method: method.toUpperCase(),
          headers: Object.fromEntries(headers.entries()),
          data: body,
          connectTimeout: 5000,
          readTimeout: 10000,
          responseType: 'json',
        });
        result = response.data;
      } else {
        response = await fetchImpl(requestBaseUrl + '/api' + path, {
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

    if (!native) {
      const contentType = response.headers.get('content-type') || '';
      result = contentType.includes('application/json')
        ? await response.json()
        : { error: await response.text() };
    }
    const responseOk = native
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
