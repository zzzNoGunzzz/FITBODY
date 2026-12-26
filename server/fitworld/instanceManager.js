// Authoritative Zone Instance Manager.
// Strictly enforces MAX_INSTANCE_CAPACITY (50 players per zone instance).
// Automatically spawns overflow instances (e.g. plaza-1, plaza-2) when full,
// keeps friends/parties together when capacity allows, and cleans up empty instances.

import { FITWORLD_ZONES, MAX_INSTANCE_CAPACITY, VALID_ZONE_IDS } from './constants.js';

export class InstanceManager {
  constructor(maxCapacity = MAX_INSTANCE_CAPACITY) {
    this.maxCapacity = maxCapacity;
    /** @type {Map<string, { instanceId: string, zoneId: string, players: Map<string, object>, maxCapacity: number, createdAt: number, status: string, seq: number }>} */
    this.instances = new Map();
    /** @type {Map<string, string>} userId -> instanceId */
    this.userToInstance = new Map();
    this.zoneCounters = new Map();
  }

  #createInstance(zoneId) {
    const nextNum = (this.zoneCounters.get(zoneId) || 0) + 1;
    this.zoneCounters.set(zoneId, nextNum);
    const instanceId = `${zoneId}-${nextNum}`;
    const instance = {
      instanceId,
      zoneId,
      players: new Map(),
      maxCapacity: this.maxCapacity,
      createdAt: Date.now(),
      status: 'active',
    };
    this.instances.set(instanceId, instance);
    return instance;
  }

  getZoneMeta(zoneId) {
    return FITWORLD_ZONES.find((z) => z.id === zoneId) || FITWORLD_ZONES[0];
  }

  /**
   * Allocate an instance for a user joining `zoneId`.
   * - Respects `preferredInstanceId` if it matches zone & has room.
   * - Prefers an instance containing any friend in `friendUserIds` if it has room.
   * - Otherwise picks the least-full open instance, or creates a new overflow instance.
   * NEVER exceeds `this.maxCapacity`.
   */
  joinZone(userId, playerState, zoneId = 'plaza', { preferredInstanceId = null, friendUserIds = [] } = {}) {
    const targetZone = VALID_ZONE_IDS.has(zoneId) ? zoneId : 'plaza';

    // Remove from previous instance first.
    this.leave(userId);

    let chosen = null;

    if (preferredInstanceId && this.instances.has(preferredInstanceId)) {
      const candidate = this.instances.get(preferredInstanceId);
      if (candidate.zoneId === targetZone && candidate.players.size < candidate.maxCapacity) {
        chosen = candidate;
      }
    }

    if (!chosen && friendUserIds.length) {
      for (const fid of friendUserIds) {
        const finstId = this.userToInstance.get(fid);
        const candidate = finstId ? this.instances.get(finstId) : null;
        if (candidate && candidate.zoneId === targetZone && candidate.players.size < candidate.maxCapacity) {
          chosen = candidate;
          break;
        }
      }
    }

    if (!chosen) {
      // Pick an existing instance with available capacity (prefer fullest non-full so social plaza feels lively).
      const candidates = [...this.instances.values()]
        .filter((inst) => inst.zoneId === targetZone && inst.players.size < inst.maxCapacity)
        .sort((a, b) => b.players.size - a.players.size);
      chosen = candidates[0] || this.#createInstance(targetZone);
    }

    // Hard server-side capacity invariant check.
    if (chosen.players.size >= chosen.maxCapacity) {
      chosen = this.#createInstance(targetZone);
    }

    const meta = this.getZoneMeta(targetZone);
    const placed = {
      ...playerState,
      userId,
      zoneId: targetZone,
      instanceId: chosen.instanceId,
      x: Number.isFinite(playerState.x) ? playerState.x : meta.spawn.x + (Math.random() - 0.5) * 4,
      y: Number.isFinite(playerState.y) ? playerState.y : 0,
      z: Number.isFinite(playerState.z) ? playerState.z : meta.spawn.z + (Math.random() - 0.5) * 4,
      rotationY: Number.isFinite(playerState.rotationY) ? playerState.rotationY : 0,
      animation: playerState.animation || 'idle',
      updatedAt: Date.now(),
    };

    chosen.players.set(userId, placed);
    this.userToInstance.set(userId, chosen.instanceId);
    return { instance: chosen, player: placed };
  }

  leave(userId) {
    const instanceId = this.userToInstance.get(userId);
    if (!instanceId) return null;
    this.userToInstance.delete(userId);
    const instance = this.instances.get(instanceId);
    if (!instance) return null;
    const removed = instance.players.get(userId) || null;
    instance.players.delete(userId);
    if (instance.players.size === 0) {
      this.instances.delete(instanceId);
    }
    return { instanceId, zoneId: instance.zoneId, removed, stillExists: this.instances.has(instanceId) };
  }

  getInstanceOf(userId) {
    const instanceId = this.userToInstance.get(userId);
    return instanceId ? this.instances.get(instanceId) || null : null;
  }

  getPlayer(userId) {
    const instance = this.getInstanceOf(userId);
    return instance ? instance.players.get(userId) || null : null;
  }

  listInstances(zoneId = null) {
    return [...this.instances.values()]
      .filter((inst) => !zoneId || inst.zoneId === zoneId)
      .map((inst) => ({
        zone_id: inst.zoneId,
        instance_id: inst.instanceId,
        player_count: inst.players.size,
        max_capacity: inst.maxCapacity,
        current_state: inst.players.size >= inst.maxCapacity ? 'full' : 'open',
        created_at: new Date(inst.createdAt).toISOString(),
        server_status: inst.status,
      }));
  }

  getTotalOnline() {
    return this.userToInstance.size;
  }

  getAllOnlineUsers() {
    const out = [];
    for (const inst of this.instances.values()) {
      for (const p of inst.players.values()) {
        out.push({
          userId: p.userId,
          displayName: p.displayName,
          avatar: p.avatar,
          zoneId: p.zoneId,
          instanceId: p.instanceId,
          status: p.status || 'online',
          roomId: p.roomId || null,
        });
      }
    }
    return out;
  }
}
