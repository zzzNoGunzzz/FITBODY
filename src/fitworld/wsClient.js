// Real WebSocket client for dedicated realtime servers and REST fallback for serverless deployments.
import { API_BASE_URL, apiRequest } from '../api.js';
import { Capacitor } from '@capacitor/core';

export function getFitWorldWsUrl() {
  const override = import.meta?.env?.VITE_FITWORLD_WS_URL;
  if (override) return override;
  if (typeof window === 'undefined') return 'ws://127.0.0.1:3000/ws';
  if (Capacitor.isNativePlatform()) {
    const wsOrigin = API_BASE_URL.replace(/^https:/, 'wss:').replace(/^http:/, 'ws:').replace(/\/$/, '');
    return `${wsOrigin}/ws`;
  }
  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${window.location.host}/ws`;
}

export function shouldUseFitWorldRestFallback() {
  if (typeof window === 'undefined') return false;
  const override = import.meta?.env?.VITE_FITWORLD_WS_URL;
  // Without a dedicated realtime origin use authenticated REST presence instead.
  if (override) return false;
  if (Capacitor.isNativePlatform()) return true;
  const host = window.location.hostname;
  return host !== '127.0.0.1' && host !== 'localhost';
}

export function getFitWorldRealtimeLabel() {
  if (shouldUseFitWorldRestFallback()) return 'REST online';
  if (import.meta?.env?.VITE_FITWORLD_WS_URL) return 'WebSocket online';
  return 'Local WebSocket';
}

export class FitWorldClient {
  constructor(requestApi = apiRequest) {
    this.requestApi = requestApi;
    this.ws = null;
    this.listeners = new Map();
    this.reconnectTimer = null;
    this.heartbeatTimer = null;
    this.attempts = 0;
    this.manualClose = false;
    this.status = 'disconnected';
    this.connectGeneration = 0;
    this.authPending = false;
  }

  #emitBatch = null;

  on(event, handler) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(handler);
    return () => this.listeners.get(event)?.delete(handler);
  }

  #emit(event, payload) {
    const handlers = this.listeners.get(event);
    if (!handlers?.size) return;
    // Microtask-batch: multiple emits of the same event within one tick collapse
    // into a single handler invocation, cutting React re-renders during polling.
    let batch = this.#emitBatch;
    if (!batch) {
      batch = { pending: new Map() };
      this.#emitBatch = batch;
      queueMicrotask(() => {
        const { pending } = batch;
        batch.pending = new Map();
        for (const [evt, payload] of pending.entries()) {
          for (const handler of this.listeners.get(evt) || []) {
            try { handler(payload); } catch (error) { console.error('[FitWorldClient]', error); }
          }
        }
      });
    }
    // Keep only the newest payload per event in the batch.
    batch.pending.set(event, payload);
  }

  #setStatus(status) {
    this.status = status;
    this.#emit('status', status);
  }

  async connect() {
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) return;
    if (this.authPending) return;
    this.manualClose = false;
    clearTimeout(this.reconnectTimer);
    this.#setStatus('connecting');
    this.authPending = true;
    const generation = ++this.connectGeneration;

    let socket;
    try {
      const { ticket } = await this.requestApi('/fitworld/ws-ticket', { method: 'POST', body: {} });
      if (this.manualClose || generation !== this.connectGeneration) return;
      const socketUrl = new URL(getFitWorldWsUrl());
      socketUrl.searchParams.set('ticket', ticket);
      socket = new WebSocket(socketUrl.toString());
    } catch (error) {
      if (generation !== this.connectGeneration || this.manualClose) return;
      this.#setStatus(error?.status === 401 || error?.status === 403 ? 'unauthorized' : 'error');
      this.#emit('error', { error: error?.message || 'Không thể xác thực kết nối FitWorld.' });
      if (error?.status !== 401 && error?.status !== 403) this.#scheduleReconnect();
      return;
    } finally {
      if (generation === this.connectGeneration) this.authPending = false;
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
    this.connectGeneration += 1;
    this.authPending = false;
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
  constructor(currentUser, requestApi = apiRequest) {
    this.currentUser = currentUser;
    this.requestApi = requestApi;
    this.listeners = new Map();
    this.status = 'disconnected';
    this.zoneId = 'plaza';
    this.instanceId = 'plaza-1';
    this.pollTimer = null;
    this.manualClose = false;
    this.suspended = false;
    this.connectionGeneration = 0;
    this.seenEvents = new Set();
    this.pollInFlight = false;
    this.connectionRetryTimer = null;
    this.lastError = '';
    this.currentRestRoom = null;
    this.lastHeartbeatAt = 0;
    this.lastRoomSyncAt = 0;
    this.lastPresencePollAt = 0;
    this.movePollScheduled = false;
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
    return this.requestApi('/fitworld/presence/heartbeat', {
      method: 'POST',
      body: { zoneId: this.zoneId, state },
    });
  }

  async #poll({ forcePresence = false } = {}) {
    if (this.manualClose || this.suspended || this.pollInFlight) return;
    this.pollInFlight = true;
    const now = Date.now();
    try {
      if (forcePresence || now - this.lastHeartbeatAt >= 3000) {
        const heartbeat = await this.#heartbeat();
        if (this.manualClose || this.suspended) return;
        this.instanceId = heartbeat?.instanceId || this.instanceId;
        this.lastHeartbeatAt = now;
      }
      if (this.currentRestRoom?.id && now - this.lastRoomSyncAt >= 900) {
        try {
          const currentRoom = await this.requestApi('/fitworld/room/current');
          if (this.manualClose || this.suspended) return;
          this.lastRoomSyncAt = now;
          if (currentRoom?.room) {
            this.currentRestRoom = currentRoom.room;
            this.#emit('room_state', { room: currentRoom.room });
          } else if (this.currentRestRoom) {
            this.currentRestRoom = null;
            this.#emit('room_state', { room: null });
          }
        } catch { /* room polling is best effort */ }
      }
      const state = await this.requestApi(`/fitworld/presence/state?zoneId=${encodeURIComponent(this.zoneId)}`);
      if (this.manualClose || this.suspended) return;
      this.lastPresencePollAt = Date.now();
      this.instanceId = state.instanceId || this.instanceId;
      const players = (state.sameInstancePlayers || state.players || []).filter((player) => player.userId !== this.currentUser?.id);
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
      if (this.manualClose || this.suspended) return;
      this.#setStatus('error', error?.message || 'Không thể đồng bộ FitWorld.');
    } finally {
      this.pollInFlight = false;
    }
  }

  connect() {
    if (this.suspended || (!this.manualClose && this.pollTimer)) return;
    this.manualClose = false;
    const generation = ++this.connectionGeneration;
    this.#setStatus('connecting');
    this.#heartbeat().then(async (result) => {
      if (this.manualClose || this.suspended || generation !== this.connectionGeneration) return;
      this.instanceId = result.instanceId || this.instanceId;
      const profileResult = await this.requestApi('/fitworld/profile').catch(() => null);
      if (this.manualClose || this.suspended || generation !== this.connectionGeneration) return;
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
      this.#poll({ forcePresence: true });
      // Normal entry intentionally starts in Central Plaza.
      // Existing matches are never restored automatically; rejoin must be explicit.
      this.requestApi('/fitworld/rooms').then((result) => this.#emit('rooms_list', { rooms: result.rooms || [] })).catch(() => {});
      this.pollTimer = setInterval(() => this.#poll(), 2500);
    }).catch((error) => {
      if (this.manualClose || this.suspended || generation !== this.connectionGeneration) return;
      this.#setStatus('error', error?.status === 401 ? 'Phiên đăng nhập đã hết hạn.' : (error?.message || 'Không thể kết nối FitWorld.'));
      clearTimeout(this.connectionRetryTimer);
      this.connectionRetryTimer = setTimeout(() => {
        if (!this.manualClose) this.connect();
      }, 2000);
    });
  }

  send(payload) {
    if (this.suspended || !payload?.type) return false;
    if (payload.type === 'join_zone') {
      this.zoneId = String(payload.zoneId || 'plaza');
      this.#heartbeat().then((result) => {
        this.instanceId = result.instanceId || this.instanceId;
        this.#poll();
      }).catch(() => {});
      return true;
    }
    if (payload.type === 'list_online') {
      this.#poll();
      return true;
    }
    if (payload.type === 'list_rooms') {
      this.requestApi('/fitworld/rooms').then((result) => this.#emit('rooms_list', { rooms: result.rooms || [] })).catch(() => {});
      return true;
    }
    if (payload.type === 'create_room') {
      this.requestApi('/fitworld/rooms', { method: 'POST', body: {
        gameType: payload.gameType,
        name: payload.name,
        isPrivate: payload.isPrivate,
        zoneId: payload.zoneId,
        config: payload.config || payload.settings || {},
      } }).then((result) => {
        this.#emit('room_state', { room: result.room || null });
        this.#emit('notice', { message: 'Đã tạo phòng. Chia sẻ mã phòng để mời bạn bè!' });
        return this.requestApi('/fitworld/rooms').then((r) => this.#emit('rooms_list', { rooms: r.rooms || [] })).catch(() => {});
      }).catch((error) => this.#emit('error', { error: error?.message || 'Không thể tạo phòng.' }));
      return true;
    }
    if (payload.type === 'join_room') {
      this.requestApi(`/fitworld/rooms/${encodeURIComponent(payload.roomId)}/join`, { method: 'POST', body: { password: payload.password || '' } }).then((result) => {
        this.#emit('room_state', { room: result.room || null });
        return this.requestApi('/fitworld/rooms').then((r) => this.#emit('rooms_list', { rooms: r.rooms || [] })).catch(() => {});
      }).catch((error) => this.#emit('error', { error: error?.message || 'Không thể vào phòng.' }));
      return true;
    }
    if (payload.type === 'leave_room') {
      this.requestApi('/fitworld/rooms/leave', { method: 'POST', body: {} }).then((result) => {
        this.#emit('room_state', { room: result.room || null });
        return this.requestApi('/fitworld/rooms').then((r) => this.#emit('rooms_list', { rooms: r.rooms || [] })).catch(() => {});
      }).catch((error) => this.#emit('error', { error: error?.message || 'Không thể rời phòng.' }));
      return true;
    }
    if (payload.type === 'set_ready') {
      const room = this.currentRestRoom;
      if (!room) return false;
      this.requestApi(`/fitworld/rooms/${encodeURIComponent(room.id)}/ready`, { method: 'POST', body: { ready: Boolean(payload.ready) } }).then((result) => this.#emit('room_state', { room: result.room })).catch((error) => this.#emit('error', { error: error?.message || 'Không thể cập nhật trạng thái sẵn sàng.' }));
      return true;
    }
    if (payload.type === 'start_match') {
      const room = this.currentRestRoom;
      if (!room) return false;
      this.requestApi(`/fitworld/rooms/${encodeURIComponent(room.id)}/start`, { method: 'POST', body: {} }).then((result) => this.#emit('room_state', { room: result.room })).catch((error) => this.#emit('error', { error: error?.message || 'Không thể bắt đầu trận.' }));
      return true;
    }
    if (payload.type === 'game_action') {
      const room = this.currentRestRoom;
      if (!room) return false;
      this.requestApi(`/fitworld/rooms/${encodeURIComponent(room.id)}/action`, { method: 'POST', body: { action: payload.action || {} } }).then((result) => this.#emit('room_state', { room: result.room })).catch((error) => this.#emit('error', { error: error?.message || 'Nước đi không hợp lệ.' }));
      return true;
    }
    if (payload.type === 'vote_rematch') {
      const room = this.currentRestRoom;
      if (!room) return false;
      this.requestApi(`/fitworld/rooms/${encodeURIComponent(room.id)}/rematch`, { method: 'POST', body: {} }).then((result) => this.#emit('room_state', { room: result.room })).catch((error) => this.#emit('error', { error: error?.message || 'Không thể bình chọn chơi lại.' }));
      return true;
    }
    if (payload.type === 'update_room_config') {
      const room = this.currentRestRoom;
      if (!room) return false;
      this.requestApi(`/fitworld/rooms/${encodeURIComponent(room.id)}/config`, { method: 'POST', body: { config: payload.config || payload.settings || {} } }).then((result) => this.#emit('room_state', { room: result.room })).catch((error) => this.#emit('error', { error: error?.message || 'Không thể cập nhật cấu hình phòng.' }));
      return true;
    }
    if (payload.type === 'move') {
      // Coalesce movement into one lightweight heartbeat; avoid overlapping requests.
      this.pendingMoveState = {
        x: payload.x,
        y: payload.y,
        z: payload.z,
        rotationY: payload.rotationY,
        animation: payload.animation,
      };
      if (!this.movePollScheduled) {
        this.movePollScheduled = true;
        setTimeout(() => {
          this.movePollScheduled = false;
          const state = this.pendingMoveState;
          this.pendingMoveState = null;
          if (!state || this.manualClose || this.suspended) return;
          this.#heartbeat(state).then(() => { this.lastHeartbeatAt = Date.now(); }).catch(() => {});
        }, 120);
      }
      return true;
    }
    if (payload.type === 'chat') {
      this.requestApi('/fitworld/presence/event', {
        method: 'POST',
        body: { eventType: 'chat', zoneId: this.zoneId, text: payload.text },
      }).then(() => this.#poll({ forcePresence: true })).catch(() => {});
      return true;
    }
    if (payload.type === 'emote') {
      this.requestApi('/fitworld/presence/event', {
        method: 'POST',
        body: { eventType: 'emote', zoneId: this.zoneId, text: payload.emote },
      }).then(() => this.#poll({ forcePresence: true })).catch(() => {});
      return true;
    }
    return true;
  }

  disconnect() {
    this.manualClose = true;
    this.suspended = false;
    this.connectionGeneration += 1;
    clearInterval(this.pollTimer);
    clearTimeout(this.connectionRetryTimer);
    this.pollTimer = null;
    this.connectionRetryTimer = null;
    this.pollInFlight = false;
    this.#setStatus('disconnected');
  }

  pause() {
    if (this.manualClose || this.suspended) return;
    this.suspended = true;
    this.connectionGeneration += 1;
    clearInterval(this.pollTimer);
    clearTimeout(this.connectionRetryTimer);
    this.pollTimer = null;
    this.connectionRetryTimer = null;
    this.#setStatus('disconnected');
  }

  resume() {
    if (!this.suspended || this.manualClose) return;
    this.suspended = false;
    this.connect();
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
    rest.on('room_state', (msg) => {
      rest.currentRestRoom = msg?.room || null;
    });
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

  pause() {
    this.activeClient?.pause?.();
  }

  resume() {
    this.activeClient?.resume?.();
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
