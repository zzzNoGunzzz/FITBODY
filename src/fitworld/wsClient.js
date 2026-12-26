// Real WebSocket client for dedicated realtime servers and REST fallback for serverless deployments.
import { apiRequest } from '../api.js';

export function getFitWorldWsUrl() {
  const override = import.meta?.env?.VITE_FITWORLD_WS_URL;
  if (override) return override;
  if (typeof window === 'undefined') return 'ws://127.0.0.1:3000/ws';
  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${window.location.host}/ws`;
}

export function shouldUseFitWorldRestFallback() {
  if (typeof window === 'undefined') return false;
  const override = import.meta?.env?.VITE_FITWORLD_WS_URL;
  // Vercel Functions cannot keep the in-memory WebSocket server alive between requests.
  // Without a dedicated realtime origin use authenticated REST presence instead.
  if (override) return false;
  const host = window.location.hostname;
  return host !== '127.0.0.1' && host !== 'localhost';
}

export function getFitWorldRealtimeLabel() {
  if (shouldUseFitWorldRestFallback()) return 'REST online';
  if (import.meta?.env?.VITE_FITWORLD_WS_URL) return 'WebSocket online';
  return 'Local WebSocket';
}

export class FitWorldClient {
  constructor() {
    this.ws = null;
    this.listeners = new Map();
    this.reconnectTimer = null;
    this.heartbeatTimer = null;
    this.attempts = 0;
    this.manualClose = false;
    this.status = 'disconnected';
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
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) return;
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
      this.heartbeatTimer = setInterval(() => this.send({ type: 'ping' }), 20000);
    };

    socket.onmessage = (event) => {
      let msg;
      try { msg = JSON.parse(String(event.data)); } catch { return; }
      if (msg?.type) {
        this.#emit(msg.type, msg);
        this.#emit('message', msg);
      }
    };

    socket.onerror = () => {
      if (this.status !== 'connected') this.#setStatus('error');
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
    this.reconnectTimer = setTimeout(() => this.connect(), delay);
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

export class FitWorldRestClient {
  constructor(currentUser) {
    this.currentUser = currentUser;
    this.listeners = new Map();
    this.status = 'disconnected';
    this.zoneId = 'plaza';
    this.instanceId = 'plaza-1';
    this.pollTimer = null;
    this.manualClose = false;
    this.seenEvents = new Set();
    this.pollInFlight = false;
    this.connectionRetryTimer = null;
    this.lastError = '';
  }

  on(event, handler) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(handler);
    return () => this.listeners.get(event)?.delete(handler);
  }

  #emit(event, payload) {
    for (const handler of this.listeners.get(event) || []) {
      try { handler(payload); } catch (error) { console.error('[FitWorldRestClient]', error); }
    }
  }

  #setStatus(status, error = '') {
    this.status = status;
    this.lastError = error || '';
    this.#emit('status', status);
  }

  async #heartbeat(state = {}) {
    return apiRequest('/fitworld/presence/heartbeat', {
      method: 'POST',
      body: { zoneId: this.zoneId, state },
    });
  }

  async #poll() {
    if (this.manualClose || this.pollInFlight) return;
    this.pollInFlight = true;
    try {
      const heartbeat = await this.#heartbeat();
      this.instanceId = heartbeat?.instanceId || this.instanceId;
      const state = await apiRequest(`/fitworld/presence/state?zoneId=${encodeURIComponent(this.zoneId)}`);
      this.instanceId = state.instanceId || this.instanceId;
      const players = (state.players || []).filter((player) => player.userId !== this.currentUser?.id);
      this.#emit('zone_joined', {
        zoneId: this.zoneId,
        instanceId: this.instanceId,
        playerCount: players.length + 1,
        maxCapacity: state.maxCapacity || 50,
        players,
      });
      this.#emit('presence', { totalOnline: state.totalOnline || (state.players || []).length });
      this.#emit('online_list', { players: state.players || [] });
      this.#emit('block_updated', { blockedIds: [] });

      for (const event of state.events || []) {
        if (this.seenEvents.has(event.id)) continue;
        this.seenEvents.add(event.id);
        if (this.seenEvents.size > 200) {
          const first = this.seenEvents.values().next().value;
          this.seenEvents.delete(first);
        }
        const player = (state.players || []).find((item) => item.userId === event.userId);
        if (event.eventType === 'chat') {
          this.#emit('chat_message', {
            userId: event.userId,
            displayName: player?.displayName || 'Người chơi',
            text: event.payload?.text || '',
            scope: 'zone',
          });
        }
        if (event.eventType === 'emote') {
          this.#emit('player_emote', { userId: event.userId, emote: event.payload?.text || '' });
        }
      }
    } catch (error) {
      this.#setStatus('error', error?.message || 'Không thể đồng bộ FitWorld.');
    } finally {
      this.pollInFlight = false;
    }
  }

  connect() {
    if (!this.manualClose && this.pollTimer) return;
    this.manualClose = false;
    this.#setStatus('connecting');
    this.#heartbeat().then(async (result) => {
      if (this.manualClose) return;
      this.instanceId = result.instanceId || this.instanceId;
      const profileResult = await apiRequest('/fitworld/profile').catch(() => null);
      if (this.manualClose) return;
      const profile = profileResult?.profile;
      this.#setStatus('connected');
      this.#emit('welcome', {
        self: {
          userId: this.currentUser?.id,
          displayName: profile?.displayName || this.currentUser?.name,
          avatar: profile?.avatar || {},
          xp: profile?.xp || 0,
          level: profile?.level || 1,
        },
      });
      this.#poll();
      this.pollTimer = setInterval(() => this.#poll(), 1500);
    }).catch((error) => {
      if (this.manualClose) return;
      this.#setStatus('error', error?.status === 401 ? 'Phiên đăng nhập đã hết hạn.' : (error?.message || 'Không thể kết nối FitWorld.'));
      clearTimeout(this.connectionRetryTimer);
      this.connectionRetryTimer = setTimeout(() => {
        if (!this.manualClose) this.connect();
      }, 2000);
    });
  }

  send(payload) {
    if (!payload?.type) return false;
    if (payload.type === 'join_zone') {
      this.zoneId = String(payload.zoneId || 'plaza');
      this.#heartbeat().then((result) => {
        this.instanceId = result.instanceId || this.instanceId;
        this.#poll();
      }).catch(() => {});
      return true;
    }
    if (payload.type === 'list_online' || payload.type === 'list_rooms') {
      this.#poll();
      return true;
    }
    if (payload.type === 'move') {
      this.#heartbeat({
        x: payload.x,
        y: payload.y,
        z: payload.z,
        rotationY: payload.rotationY,
        animation: payload.animation,
      }).catch(() => {});
      return true;
    }
    if (payload.type === 'chat') {
      apiRequest('/fitworld/presence/event', {
        method: 'POST',
        body: { eventType: 'chat', zoneId: this.zoneId, text: payload.text },
      }).then(() => this.#poll()).catch(() => {});
      return true;
    }
    if (payload.type === 'emote') {
      apiRequest('/fitworld/presence/event', {
        method: 'POST',
        body: { eventType: 'emote', zoneId: this.zoneId, text: payload.emote },
      }).then(() => this.#poll()).catch(() => {});
      return true;
    }
    return true;
  }

  disconnect() {
    this.manualClose = true;
    clearInterval(this.pollTimer);
    clearTimeout(this.connectionRetryTimer);
    this.pollTimer = null;
    this.connectionRetryTimer = null;
    this.pollInFlight = false;
    this.#setStatus('disconnected');
  }
}

export class FitWorldAdaptiveClient {
  constructor(currentUser) {
    this.currentUser = currentUser;
    this.listeners = new Map();
    this.activeClient = null;
    this.restFallbackTimer = null;
    this.manualClose = false;
    this.restStarted = false;
    this.status = 'disconnected';
    this.error = '';
  }

  on(event, handler) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(handler);
    return () => this.listeners.get(event)?.delete(handler);
  }

  #emit(event, payload) {
    for (const handler of this.listeners.get(event) || []) {
      try { handler(payload); } catch (error) { console.error('[FitWorldAdaptiveClient]', error); }
    }
  }

  #forwardClient(client) {
    for (const event of [
      'status', 'welcome', 'zone_joined', 'player_joined', 'player_moved',
      'player_updated', 'player_left', 'player_emote', 'chat_message',
      'presence', 'online_list', 'rooms_list', 'room_state', 'room_invite',
      'block_updated', 'error', 'message',
    ]) {
      client.on(event, (payload) => this.#emit(event, payload));
    }
  }

  #startRestFallback() {
    if (this.manualClose || this.restStarted) return;
    this.restStarted = true;
    clearTimeout(this.restFallbackTimer);
    if (this.activeClient) {
      this.activeClient.disconnect();
    }
    const rest = new FitWorldRestClient(this.currentUser);
    this.activeClient = rest;
    rest.on('status', (status) => {
      this.status = status;
      this.error = rest.lastError || '';
      this.#emit('status', status);
    });
    this.#forwardClient(rest);
    rest.connect();
  }

  connect() {
    this.manualClose = false;
    if (shouldUseFitWorldRestFallback()) {
      this.#startRestFallback();
      return;
    }
    const ws = new FitWorldClient();
    this.activeClient = ws;
    ws.on('status', (status) => {
      this.status = status;
      this.#emit('status', status);
      if (status === 'connected') {
        clearTimeout(this.restFallbackTimer);
        this.restStarted = false;
        return;
      }
      if (!this.manualClose && !this.restStarted && (status === 'error' || status === 'disconnected')) {
        clearTimeout(this.restFallbackTimer);
        this.restFallbackTimer = setTimeout(() => this.#startRestFallback(), 900);
      }
    });
    this.#forwardClient(ws);
    ws.connect();
  }

  send(payload) {
    return this.activeClient?.send(payload) || false;
  }

  disconnect() {
    this.manualClose = true;
    clearTimeout(this.restFallbackTimer);
    if (this.activeClient) {
      this.activeClient.disconnect();
      this.activeClient = null;
    }
  }
}
