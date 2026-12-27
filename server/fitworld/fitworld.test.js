import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import WebSocket from 'ws';
import { InstanceManager } from './instanceManager.js';
import { RoomManager } from './roomManager.js';
import { attachFitWorldRealtime } from './realtimeServer.js';
import {
  applyGameAction,
  createGameState,
  expireTimedGame,
  serializeGameState,
} from './gameEngines.js';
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

test('Parkour Race enforces stage order, rate limits and server-side timing', () => {
  const state = createGameState('parkour-race', ['a', 'b'], { timeLimitSec: 60 });
  // Backdate so the 300ms rate limit does not block synchronous test actions.
  state.players.a.lastStepAt = 0;
  // Invalid action rejected
  assert.equal(applyGameAction(state, 'a', { kind: 'invalid' }).ok, false);
  state.players.a.lastStepAt = 0;
  // Valid move from start
  assert.equal(applyGameAction(state, 'a', { kind: 'move' }).ok, true);
  assert.equal(state.players.a.stage, 1);
  // Advance through 'run' and 'checkpoint' stages to reach a platform.
  state.players.a.lastStepAt = 0;
  applyGameAction(state, 'a', { kind: 'move' });
  state.players.a.lastStepAt = 0;
  applyGameAction(state, 'a', { kind: 'move' });
  const stageNow = state.stages[state.players.a.stage];
  assert.equal(stageNow.kind, 'platform');
  state.players.a.lastStepAt = 0;
  assert.equal(applyGameAction(state, 'a', { kind: 'jump' }).ok, true);
  // Serialized shape
  const ser = serializeGameState(state);
  assert.equal(ser.type, 'parkour-race');
  assert.ok(ser.players.a);
});

test('Parkour Race rejects the wrong action for a stage', () => {
  const state = createGameState('parkour-race', ['a', 'b'], { timeLimitSec: 60 });
  state.players.a.stage = 3;
  state.players.a.progress = 3;
  state.players.a.lastStepAt = 0;

  const invalid = applyGameAction(state, 'a', { kind: 'move' });
  assert.equal(invalid.ok, false);
  assert.equal(state.players.a.stage, 3);

  const valid = applyGameAction(state, 'a', { kind: 'jump' });
  assert.equal(valid.ok, true);
  assert.equal(state.players.a.stage, 4);
});

test('Parkour Race finishes as a draw when every racer is eliminated', () => {
  const state = createGameState('parkour-race', ['a', 'b'], { timeLimitSec: 60 });
  state.players.a.lastStepAt = 0;
  assert.equal(applyGameAction(state, 'a', { kind: 'fall' }).finished, false);
  const lastFall = applyGameAction(state, 'b', { kind: 'resign' });

  assert.equal(lastFall.finished, true);
  assert.equal(state.status, 'finished');
  assert.equal(state.winnerId, null);
  assert.equal(state.outcome, 'draw');
  assert.ok(state.endedAt);
});

test('Parkour Race resolves its server deadline using authoritative progress', () => {
  const state = createGameState('parkour-race', ['a', 'b'], { timeLimitSec: 60 });
  state.players.a.stage = 3;
  state.players.a.progress = 3;
  state.players.b.stage = 5;
  state.players.b.progress = 5;
  state.deadlineAt = Date.now() - 1;

  const expired = applyGameAction(state, 'a', { kind: 'move' });
  assert.equal(expired.ok, true);
  assert.equal(expired.expired, true);
  assert.equal(expired.finished, true);
  assert.equal(state.winnerId, 'b');
  assert.equal(state.outcome, 'timeout');
});

test('RoomManager completes timed parkour matches and clears the deadline timer', () => {
  const rm = new RoomManager();
  const host = { userId: 'host', displayName: 'Host', avatar: {} };
  const guest = { userId: 'guest', displayName: 'Guest', avatar: {} };
  const room = rm.createRoom({ hostUser: host, gameType: 'parkour-race' });
  rm.joinRoom(room.id, guest);
  rm.setReady('guest', true);
  const started = rm.startMatch('host');
  assert.equal(started.ok, true);
  assert.equal(rm.gameTimeouts.has(room.id), true);

  const liveRoom = rm.getRoomOf('host');
  liveRoom.game.players.host.progress = 2;
  liveRoom.game.players.guest.progress = 4;
  liveRoom.game.deadlineAt = Date.now() - 1;
  const expired = rm.submitAction('host', { kind: 'move' });

  assert.equal(expired.finished, true);
  assert.equal(expired.room.status, 'finished');
  assert.equal(expired.room.game.winnerId, 'guest');
  assert.equal(rm.gameTimeouts.has(room.id), false);
  rm.leaveRoom('host');
  rm.leaveRoom('guest');
});

test('Treasure Hunt validates item collection and declares winner at target', () => {
  const state = createGameState('treasure-hunt', ['a', 'b'], { targetCount: 3, timeLimitSec: 120 });
  // Collect items for player a
  const item0 = state.items[0];
  assert.equal(applyGameAction(state, 'a', { itemId: item0.id }).ok, true);
  assert.equal(state.scores.a, 1);
  // Cannot collect same item twice
  assert.equal(applyGameAction(state, 'a', { itemId: item0.id }).ok, false);
  // Collect remaining items for a to reach target
  applyGameAction(state, 'a', { itemId: state.items[1].id });
  applyGameAction(state, 'a', { itemId: state.items[2].id });
  assert.equal(state.status, 'finished');
  assert.equal(state.winnerId, 'a');
  // Serialized shape
  const ser = serializeGameState(state);
  assert.equal(ser.type, 'treasure-hunt');
  assert.ok(ser.items.length >= 3);
});

test('Treasure Hunt resolves a timed match from server-side scores', () => {
  const state = createGameState('treasure-hunt', ['a', 'b'], { targetCount: 3, timeLimitSec: 120 });
  state.scores.a = 2;
  state.scores.b = 1;
  state.deadlineAt = Date.now() - 1;

  assert.equal(expireTimedGame(state), true);
  assert.equal(state.status, 'finished');
  assert.equal(state.winnerId, 'a');
  assert.equal(state.outcome, 'timeout');
});

test('Parkour Race rate-limits spam actions', () => {
  const state = createGameState('parkour-race', ['a'], { timeLimitSec: 60 });
  state.players.a.lastStepAt = 0;
  // First move OK
  assert.equal(applyGameAction(state, 'a', { kind: 'move' }).ok, true);
  // Immediate second move rejected (rate limit 300ms)
  assert.equal(applyGameAction(state, 'a', { kind: 'move' }).ok, false);
  // After the rate-limit window passes, move allowed again
  state.players.a.lastStepAt = Date.now() - 1000;
  assert.equal(applyGameAction(state, 'a', { kind: 'move' }).ok, true);
});

// ---------------------------------------------------------------------------
// 5. Real 2-client WebSocket Multiplayer Integration Test
// ---------------------------------------------------------------------------

test('Real WebSocket server syncs two clients across chess, tic-tac-toe, and Connect Four', async () => {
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

  const chessFinishedP = waitForMessage(wsB, (m) => m.type === 'room_state' && m.room?.status === 'finished');
  wsA.send(JSON.stringify({ type: 'game_action', action: { kind: 'resign' } }));
  await chessFinishedP;

  const changeGameAndStart = async (gameType) => {
    const changed = waitForMessage(wsB, (m) => (
      m.type === 'room_state' && m.room?.gameType === gameType && m.room.status === 'waiting'
    ));
    wsA.send(JSON.stringify({ type: 'set_room_game', gameType }));
    await changed;

    const startedGame = waitForMessage(wsB, (m) => (
      m.type === 'room_state' && m.room?.status === 'playing' && m.room.game?.type === gameType
    ));
    wsA.send(JSON.stringify({ type: 'start_match' }));
    await startedGame;
  };
  const sendMove = async (ws, action, predicate) => {
    const update = waitForMessage(wsB, (m) => m.type === 'room_state' && predicate(m.room));
    ws.send(JSON.stringify({ type: 'game_action', action }));
    return update;
  };

  await changeGameAndStart('tic-tac-toe');
  await sendMove(wsA, { index: 0 }, (r) => r.game?.board?.[0] === 'X');
  await sendMove(wsB, { index: 3 }, (r) => r.game?.board?.[3] === 'O');
  await sendMove(wsA, { index: 1 }, (r) => r.game?.board?.[1] === 'X');
  await sendMove(wsB, { index: 4 }, (r) => r.game?.board?.[4] === 'O');
  const tttWin = await sendMove(wsA, { index: 2 }, (r) => r.status === 'finished');
  assert.equal(tttWin.room.game.winnerId, 'user-a');

  await changeGameAndStart('connect-four');
  for (const [ws, col] of [[wsA, 0], [wsB, 1], [wsA, 0], [wsB, 1], [wsA, 0], [wsB, 1]]) {
    await sendMove(ws, { col }, (r) => r.game?.lastDrop?.col === col);
  }
  const c4Win = await sendMove(wsA, { col: 0 }, (r) => r.status === 'finished');
  assert.equal(c4Win.room.game.winnerId, 'user-a');

  wsA.close();
  wsB.close();
  rt.close();
  await new Promise((resolve) => server.close(resolve));
});
