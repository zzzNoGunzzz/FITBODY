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
  const response = await fetch('/api/auth/csrf', { credentials: 'same-origin' });
  if (!response.ok) throw new Error('Không thể khởi tạo mã bảo mật. Hãy tải lại trang.');
  const result = await response.json();
  return result.csrfToken;
}

export async function apiRequest(path, { method = 'GET', body, ...options } = {}) {
  const requestMethod = method.toUpperCase();
  const headers = new Headers(options.headers || {});
  if (body !== undefined) headers.set('Content-Type', 'application/json');
  if (!['GET', 'HEAD', 'OPTIONS'].includes(requestMethod)) {
    headers.set('X-CSRF-Token', await getCsrfToken());
  }
  let response;
  try {
    response = await fetch(`/api${path}`, {
      ...options,
      method: requestMethod,
      headers,
      credentials: 'same-origin',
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
