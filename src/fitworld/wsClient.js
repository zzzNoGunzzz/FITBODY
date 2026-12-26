// Real WebSocket client for FitWorld multiplayer.
// - Connects to `VITE_FITWORLD_WS_URL` (for separate realtime host in production)
//   or same-origin `/ws` (proxied locally via Vite to port 3000).
// - Handles automatic exponential-backoff reconnection and ping heartbeat.
// - NEVER fabricates fake players or fake server responses.

export function getFitWorldWsUrl() {
  const override = import.meta?.env?.VITE_FITWORLD_WS_URL;
  if (override) return override;
  if (typeof window === 'undefined') return 'ws://127.0.0.1:3000/ws';
  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${window.location.host}/ws`;
}

export class FitWorldClient {
  constructor() {
    this.ws = null;
    this.listeners = new Map();
    this.reconnectTimer = null;
    this.heartbeatTimer = null;
    this.attempts = 0;
    this.manualClose = false;
    this.status = 'disconnected'; // disconnected | connecting | connected | unauthorized | error
  }

  on(event, handler) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(handler);
    return () => this.listeners.get(event)?.delete(handler);
  }

  #emit(event, payload) {
    const handlers = this.listeners.get(event);
    if (!handlers) return;
    for (const fn of handlers) {
      try { fn(payload); } catch (err) { console.error('[FitWorldClient]', err); }
    }
  }

  #setStatus(status) {
    this.status = status;
    this.#emit('status', status);
  }

  connect() {
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }
    this.manualClose = false;
    clearTimeout(this.reconnectTimer);
    this.#setStatus('connecting');

    let socket;
    try {
      socket = new WebSocket(getFitWorldWsUrl());
    } catch {
      this.#setStatus('error');
      this.#scheduleReconnect();
      return;
    }
    this.ws = socket;

    socket.onopen = () => {
      this.attempts = 0;
      this.#setStatus('connected');
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = setInterval(() => {
        this.send({ type: 'ping' });
      }, 20000);
    };

    socket.onmessage = (event) => {
      let msg;
      try {
        msg = JSON.parse(String(event.data));
      } catch {
        return;
      }
      if (msg && msg.type) {
        this.#emit(msg.type, msg);
        this.#emit('message', msg);
      }
    };

    socket.onerror = () => {
      if (this.status !== 'connected') {
        this.#setStatus('error');
      }
    };

    socket.onclose = (event) => {
      clearInterval(this.heartbeatTimer);
      this.ws = null;
      if (event.code === 1008 || event.code === 4001) {
        this.#setStatus('unauthorized');
        return;
      }
      if (!this.manualClose) {
        this.#setStatus('disconnected');
        this.#scheduleReconnect();
      } else {
        this.#setStatus('disconnected');
      }
    };
  }

  #scheduleReconnect() {
    if (this.manualClose) return;
    const delay = Math.min(12000, 1000 * (2 ** Math.min(this.attempts, 4)));
    this.attempts += 1;
    clearTimeout(this.reconnectTimer);
    this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, delay);
  }

  send(payload) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return false;
    this.ws.send(JSON.stringify(payload));
    return true;
  }

  disconnect() {
    this.manualClose = true;
    clearTimeout(this.reconnectTimer);
    clearInterval(this.heartbeatTimer);
    if (this.ws) {
      try { this.ws.close(1000, 'client-exit'); } catch { /* ignore */ }
      this.ws = null;
    }
    this.#setStatus('disconnected');
  }
}
