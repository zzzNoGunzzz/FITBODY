const NATIVE_AUTH_PROTOCOL = 'com.fitbody.app:';

export function parseNativeAuthCallback(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }

  if (
    url.protocol !== NATIVE_AUTH_PROTOCOL
    || url.hostname !== 'auth'
    || url.pathname !== '/callback'
  ) {
    return null;
  }

  const tickets = url.searchParams.getAll('ticket');
  if (tickets.length === 1 && /^[\w-]{32,256}$/.test(tickets[0])) {
    return { ticket: tickets[0] };
  }

  if (tickets.length === 0 && url.searchParams.get('auth') === 'google-error') {
    return { error: 'google-error' };
  }

  return { error: 'invalid-callback' };
}
