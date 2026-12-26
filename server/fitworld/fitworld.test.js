import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import WebSocket from 'ws';
import { InstanceManager } from './instanceManager.js';
import { RoomManager } from './roomManager.js';
import { attachFitWorldRealtime } from './realtimeServer.js';
import { applyGameAction, createGameState, serializeGameState } from './gameEngines.js';
import { moderateChatMessage } from './constants.js';

function waitForMessage(ws, predicate, timeoutMs = 3000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      ws.off('message', onMsg);
      reject(new Error('Timed out waiting for WebSocket message'));
    }, timeoutMs);
    function onMsg(raw) {
      const msg = JSON.parse(String(raw));
      if (predicate(msg)) {
        clearTimeout(timer);
        ws.off('message', onMsg);
        resolve(msg);
      }
    }
    ws.on('message', onMsg);
  });
}

// ---------------------------------------------------------------------------
// 1. Instance Manager (strict 50 players per zone instance)
// ---------------------------------------------------------------------------

test('InstanceManager caps each zone instance strictly at 50 players and overflows cleanly', () => {
  const mgr = new InstanceManager(50);
  for (let i = 1; i <= 52; i += 1) {
    mgr.joinZone(`u-${i}`, { displayName: `P${i}` }, 'plaza');
  }
  const instances = mgr.listInstances('plaza');
  assert.equal(instances.length, 2);
  assert.equal(instances[0].player_count, 50);
  assert.equal(instances[0].current_state, 'full');
  assert.equal(instances[1].player_count, 2);
  assert.equal(instances[1].current_state, 'open');

  // Empty instances are cleaned up automatically.
  for (let i = 51; i <= 52; i += 1) mgr.leave(`u-${i}`);
  assert.equal(mgr.listInstances('plaza').length, 1);
  assert.equal(mgr.getTotalOnline(), 50);
});

// ---------------------------------------------------------------------------
// 2. Chat Moderation
// ---------------------------------------------------------------------------

test('moderateChatMessage filters blocked profanity and rejects empty messages', () => {
  assert.equal(moderateChatMessage('   ').ok, false);
  const res = moderateChatMessage('hello fuck world');
  assert.equal(res.ok, true);
  assert.equal(res.flagged, true);
  assert.ok(!res.text.toLowerCase().includes('fuck'));
});

// ---------------------------------------------------------------------------
// 3. Server-Authoritative Game Engines
// ---------------------------------------------------------------------------

test('Chess engine validates turns, rejects illegal moves, and detects checkmate', () => {
  const state = createGameState('chess', ['white', 'black']);
  // Wrong turn rejected
  assert.equal(applyGameAction(state, 'black', { from: 'e7', to: 'e5' }).ok, false);
  // Illegal move rejected
  assert.equal(applyGameAction(state, 'white', { from: 'e2', to: 'e5' }).ok, false);
  // Fool's mate: f3, e5, g4, Qh4#
  assert.equal(applyGameAction(state, 'white', { from: 'f2', to: 'f3' }).ok, true);
  assert.equal(applyGameAction(state, 'black', { from: 'e7', to: 'e5' }).ok, true);
  assert.equal(applyGameAction(state, 'white', { from: 'g2', to: 'g4' }).ok, true);
  const mate = applyGameAction(state, 'black', { from: 'd8', to: 'h4' });
  assert.equal(mate.ok, true);
  assert.equal(mate.finished, true);
  assert.equal(state.winnerId, 'black');
  assert.equal(state.outcome, 'checkmate');
});

test('Tic Tac Toe & Connect Four enforce win detection server-side', () => {
  const ttt = createGameState('tic-tac-toe', ['p1', 'p2']);
  applyGameAction(ttt, 'p1', { index: 0 });
  applyGameAction(ttt, 'p2', { index: 3 });
  applyGameAction(ttt, 'p1', { index: 1 });
  applyGameAction(ttt, 'p2', { index: 4 });
  const win = applyGameAction(ttt, 'p1', { index: 2 });
  assert.equal(win.finished, true);
  assert.equal(ttt.winnerId, 'p1');

  const c4 = createGameState('connect-four', ['r', 'y']);
  for (let i = 0; i < 3; i += 1) {
    applyGameAction(c4, 'r', { col: 0 });
    applyGameAction(c4, 'y', { col: 1 });
  }
  const c4win = applyGameAction(c4, 'r', { col: 0 });
  assert.equal(c4win.finished, true);
  assert.equal(c4.winnerId, 'r');
});

test('Memory Card hides unflipped symbols from clients (anti-cheat)', () => {
  const mem = createGameState('memory-card', ['a', 'b']);
  const serialized = serializeGameState(mem);
  assert.equal(serialized.cards.every((c) => c.symbol === null), true);
  applyGameAction(mem, 'a', { index: 0 });
  const afterFlip = serializeGameState(mem);
  assert.ok(afterFlip.cards[0].symbol !== null);
  assert.equal(afterFlip.cards[1].symbol, null);
});

test('Checkers allows valid diagonal step and rejects invalid jump', () => {
  const chk = createGameState('checkers', ['r', 'b']);
  assert.equal(applyGameAction(chk, 'r', { fromR: 5, fromC: 0, toR: 4, toC: 1 }).ok, true);
  assert.equal(chk.turn, 'b');
  assert.equal(applyGameAction(chk, 'b', { fromR: 2, fromC: 1, toR: 4, toC: 3 }).ok, false);
});

test('Reaction Test rejects early clicks as early', () => {
  const rt = createGameState('reaction-test', ['a', 'b']);
  rt.goAt = Date.now() + 5000;
  applyGameAction(rt, 'a', { kind: 'click' });
  assert.equal(rt.times.a, 'early');
});

// ---------------------------------------------------------------------------
// 4. Room Host Transfer
// ---------------------------------------------------------------------------

test('RoomManager transfers host automatically when host disconnects', () => {
  const rm = new RoomManager();
  const room = rm.createRoom({ hostUser: { userId: 'h', displayName: 'Host', avatar: {} }, gameType: 'chess' });
  rm.joinRoom(room.id, { userId: 'g', displayName: 'Guest', avatar: {} });
  const left = rm.leaveRoom('h');
  assert.equal(left.closed, false);
  assert.equal(left.room.hostId, 'g');
});

test('RoomManager validates visibility, readiness, duplicate actions and rematch votes', () => {
  const rm = new RoomManager();
  const host = { userId: 'h', displayName: 'Host', avatar: {} };
  const guest = { userId: 'g', displayName: 'Guest', avatar: {} };
  const room = rm.createRoom({ hostUser: host, gameType: 'tic-tac-toe', config: { visibility: 'private', password: '1234', maxPlayers: 2 } });
  assert.equal(room.visibility, 'private');
  assert.equal(room.config.hasPassword, true);
  assert.equal(rm.joinRoom(room.id, guest, { password: 'wrong' }).ok, false);
  assert.equal(rm.joinRoom(room.id, guest, { password: '1234' }).ok, true);
  assert.equal(rm.startMatch('h').ok, false); // guest not ready yet
  assert.equal(rm.setReady('g', true).ok, true);
  const started = rm.startMatch('h');
  assert.equal(started.ok, true);
  assert.equal(started.room.status, 'playing');
  assert.equal(rm.updateConfig('h', { maxPlayers: 2 }).ok, false); // locked during match
  assert.equal(rm.submitAction('h', { actionId: 'same', index: 0 }).ok, true);
  assert.equal(rm.submitAction('h', { actionId: 'same', index: 0 }).duplicate, true);
  assert.equal(rm.submitAction('g', { actionId: 'g1', index: 3 }).ok, true);
  assert.equal(rm.submitAction('h', { actionId: 'h2', index: 1 }).ok, true);
  assert.equal(rm.submitAction('g', { actionId: 'g2', index: 4 }).ok, true);
  const finished = rm.submitAction('h', { actionId: 'h3', index: 2 });
  assert.equal(finished.finished, true);
  assert.ok(finished.room.matchPoints.h > finished.room.matchPoints.g);
  const vote = rm.voteRematch('g');
  assert.equal(vote.ok, true);
  assert.equal(vote.rematchStarted, false);
  const rematch = rm.voteRematch('h');
  assert.equal(rematch.rematchStarted, true);
  assert.equal(rematch.room.status, 'waiting');
});

test('Checkers enforces mandatory captures and multi-capture continuation', () => {
  const state = createGameState('checkers', ['r', 'b'], { forcedCapture: true });
  state.board = Array.from({ length: 8 }, () => Array(8).fill(null));
  state.board[7][0] = { color: 'r', king: false };
  state.board[6][1] = { color: 'b', king: false };
  // Player r has a capture from 7,0 -> 5,2; simple step must be rejected.
  assert.equal(applyGameAction(state, 'r', { fromR: 7, fromC: 0, toR: 6, toC: 1 }).ok, false);
  const jump = applyGameAction(state, 'r', { fromR: 7, fromC: 0, toR: 5, toC: 2 });
  assert.equal(jump.ok, true);
  assert.equal(jump.finished, true);
});

test('Memory Card config trims deck size and exposes only revealed cards', () => {
  const mem = createGameState('memory-card', ['a', 'b'], { deckPairs: 4 });
  assert.equal(mem.deck.length, 8);
  assert.equal(serializeGameState(mem).cards.every((card) => card.symbol === null), true);
});

// ---------------------------------------------------------------------------
// 5. Real 2-client WebSocket Multiplayer Integration Test
// ---------------------------------------------------------------------------

test('Real WebSocket server rejects unauth, syncs 2 clients, rooms, and chess moves', async () => {
  const server = http.createServer();
  const users = {
    'tok-a': { userId: 'user-a', displayName: 'An', avatar: {}, xp: 10, level: 1 },
    'tok-b': { userId: 'user-b', displayName: 'Bình', avatar: {}, xp: 20, level: 1 },
  };
  const rt = attachFitWorldRealtime(server, {
    path: '/ws',
    authResolver: async (req) => {
      const m = /token=([^;]+)/.exec(req.headers.cookie || '');
      return m ? users[m[1]] || null : null;
    },
    persistMatch: async () => {},
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const wsUrl = `ws://127.0.0.1:${port}/ws`;

  // Unauthenticated connection must be rejected with 401.
  await new Promise((resolve) => {
    const bad = new WebSocket(wsUrl);
    bad.on('unexpected-response', (_req, res) => {
      assert.equal(res.statusCode, 401);
      resolve();
    });
    bad.on('error', () => resolve());
  });

  const wsA = new WebSocket(wsUrl, { headers: { Cookie: 'token=tok-a' } });
  const wsB = new WebSocket(wsUrl, { headers: { Cookie: 'token=tok-b' } });

  await Promise.all([
    waitForMessage(wsA, (m) => m.type === 'welcome'),
    waitForMessage(wsB, (m) => m.type === 'welcome'),
  ]);

  // Both join plaza-1
  wsA.send(JSON.stringify({ type: 'join_zone', zoneId: 'plaza' }));
  const joinA = await waitForMessage(wsA, (m) => m.type === 'zone_joined');
  wsB.send(JSON.stringify({ type: 'join_zone', zoneId: 'plaza' }));
  const joinB = await waitForMessage(wsB, (m) => m.type === 'zone_joined');
  assert.equal(joinA.instanceId, joinB.instanceId);
  assert.equal(joinB.playerCount, 2);

  // Player A moves -> Player B receives live position update!
  const movePromise = waitForMessage(wsB, (m) => m.type === 'player_moved' && m.userId === 'user-a');
  wsA.send(JSON.stringify({ type: 'move', x: 2, y: 0, z: 7, rotationY: 1.2, animation: 'walk' }));
  const moved = await movePromise;
  assert.equal(moved.animation, 'walk');

  // Room creation -> join -> start chess -> move!
  const roomCreatedP = waitForMessage(wsA, (m) => m.type === 'room_state' && m.room);
  wsA.send(JSON.stringify({ type: 'create_room', gameType: 'chess', isPrivate: false }));
  const { room } = await roomCreatedP;

  const joinedRoomP = waitForMessage(wsB, (m) => m.type === 'room_state' && m.room?.id === room.id);
  wsB.send(JSON.stringify({ type: 'join_room', roomId: room.id }));
  await joinedRoomP;

  const readyP = waitForMessage(wsA, (m) => m.type === 'room_state' && m.room?.members?.find((member) => member.userId === 'user-b')?.ready === true);
  wsB.send(JSON.stringify({ type: 'set_ready', ready: true }));
  await readyP;

  const startedP = waitForMessage(wsB, (m) => m.type === 'room_state' && m.room?.status === 'playing');
  wsA.send(JSON.stringify({ type: 'start_match' }));
  await startedP;

  const movedChessP = waitForMessage(wsB, (m) => m.type === 'room_state' && m.room?.game?.history?.length === 1);
  wsA.send(JSON.stringify({ type: 'game_action', action: { from: 'e2', to: 'e4' } }));
  const afterChess = await movedChessP;
  assert.equal(afterChess.room.game.history[0].san, 'e4');

  wsA.close();
  wsB.close();
  rt.close();
  await new Promise((resolve) => server.close(resolve));
});
