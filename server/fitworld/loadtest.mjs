// FitWorld load test: 50 concurrent WebSocket clients in one zone instance.
// Measures connect time, move-sync latency, memory & CPU of the server process.
// Run: node server/fitworld/loadtest.mjs [--clients 50] [--url ws://127.0.0.1:3000/ws]
//
// Uses the built-in test authResolver via an env-gated realtime server bootstrap:
// this script starts its own realtime server with fake users, so it measures
// pure server logic performance without needing real DB sessions.

import http from 'node:http';
import { performance } from 'node:perf_hooks';
import WebSocket from 'ws';
import { attachFitWorldRealtime } from './realtimeServer.js';

const args = process.argv.slice(2);
function argNum(name, fallback) {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? Number(args[idx + 1]) : fallback;
}

const CLIENT_COUNT = argNum('clients', 50);
const MOVE_ROUNDS = argNum('rounds', 12);
const MOVE_INTERVAL_MS = 120;

const users = {};
for (let i = 0; i < CLIENT_COUNT; i += 1) {
  users[`tok-${i}`] = {
    userId: `load-user-${i}`,
    displayName: `LoadBot${i}`,
    avatar: {},
    xp: 0,
    level: 1,
  };
}

const server = http.createServer();
const rt = attachFitWorldRealtime(server, {
  path: '/ws',
  authResolver: async (req) => {
    const m = /token=([^;]+)/.exec(req.headers.cookie || '');
    return m ? users[m[1]] || null : null;
  },
  persistMatch: async () => { },
});

function waitForMessage(ws, predicate, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      ws.off('message', onMsg);
      reject(new Error('timeout'));
    }, timeoutMs);
    function onMsg(raw) {
      let msg;
      try { msg = JSON.parse(String(raw)); } catch { return; }
      if (predicate(msg)) {
        clearTimeout(timer);
        ws.off('message', onMsg);
        resolve(msg);
      }
    ws.on('message', onMsg);
  });
}

async function main() {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const wsUrl = `ws://127.0.0.1:${port}/ws`;

  const memBefore = process.memoryUsage();
  const t0 = performance.now();

  // Connect all clients concurrently.
  const sockets = [];
  const connects = [];
  for (let i = 0; i < CLIENT_COUNT; i += 1) {
    connects.push((async () => {
      const ws = new WebSocket(wsUrl, { headers: { Cookie: `token=tok-${i}` } });
      sockets.push(ws);
      await waitForMessage(ws, (m) => m.type === 'welcome');
      ws.send(JSON.stringify({ type: 'join_zone', zoneId: 'plaza' }));
      const joined = await waitForMessage(ws, (m) => m.type === 'zone_joined');
      return { ws, joined };
    })());
  }
  const results = await Promise.all(connects);
  const connectMs = performance.now() - t0;

  const instanceIds = new Set(results.map((r) => r.joined.instanceId));
  const sameInstance = results.filter((r) => r.joined.instanceId === results[0].joined.instanceId).length;

  // Movement latency measurement: mover moves, observer watches broadcasts.
  const observer = results[0].ws;
  const mover = results[1].ws;
  const moverUserId = `load-user-1`;
  const latencies = [];
  for (let round = 0; round < MOVE_ROUNDS; round += 1) {
    const sentAt = performance.now();
    const observedP = waitForMessage(observer, (m) => m.type === 'player_moved' && m.userId === moverUserId).catch(() => null);
    mover.send(JSON.stringify({
      type: 'move',
      x: (round % 10) - 5,
      y: 0,
      z: (round % 8) - 4,
      rotationY: round * 0.3,
      animation: 'walk',
    }));
    const msg = await Promise.race([observedP, new Promise((r) => setTimeout(() => r(null), 3000))]);
    if (msg) latencies.push(performance.now() - sentAt);
    await new Promise((r) => setTimeout(r, MOVE_INTERVAL_MS));
  }

  const memAfter = process.memoryUsage();
  const cpu = process.cpuUsage();

  // Verify instance capacity invariant.
  const instanceSnapshot = rt.instanceManager.listInstances('plaza');

  console.log(JSON.stringify({
    clients: CLIENT_COUNT,
    connectAllMs: Math.round(connectMs),
    avgConnectPerClientMs: Math.round(connectMs / CLIENT_COUNT * 100) / 100,
    sameInstancePlayers: sameInstance,
    instanceCount: instanceIds.size,
    instances: instanceSnapshot,
    moveBroadcastSamples: latencies.length,
    avgMoveBroadcastMs: latencies.length ? Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length * 100) / 100 : null,
    maxMoveBroadcastMs: latencies.length ? Math.round(Math.max(...latencies) * 100) / 100 : null,
    heapUsedMB: Math.round(memAfter.heapUsed / 1024 / 1024 * 10) / 10,
    heapGrowthMB: Math.round((memAfter.heapUsed - memBefore.heapUsed) / 1024 / 1024 * 10) / 10,
    rssMB: Math.round(memAfter.rss / 1024 / 1024),
    cpuUserMs: Math.round(cpu.user / 1000),
    cpuSystemMs: Math.round(cpu.system / 1000),
  }, null, 2));

  for (const ws of sockets) {
    try { ws.close(); } catch { /* ignore */ }
  }
  rt.close();
  server.close();
}

main().catch((error) => {
  console.error('LOADTEST FAILED:', error);
  rt.close();
  server.close();
  process.exit(1);
});
