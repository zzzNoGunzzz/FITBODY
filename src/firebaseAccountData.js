import { requireFirebaseDatabase } from './firebase.js';

const sessionCacheByUser = new Map();
const writeQueueByUser = new Map();
const BATCH_SIZE = 400;

async function accountRefs(uid) {
  const [{ db }, { collection, doc }] = await Promise.all([
    requireFirebaseDatabase(),
    import('firebase/firestore'),
  ]);
  const accountCollection = collection(db, 'users', uid, 'accountData');
  const historyRoot = doc(accountCollection, 'workoutHistory');
  return {
    db,
    state: doc(accountCollection, 'state'),
    history: collection(historyRoot, 'sessions'),
  };
}

function toPlainData(value) {
  return JSON.parse(JSON.stringify(value));
}

function getSessionId(session, index) {
  const rawId = String(session?.id ?? session?.startedAt ?? `session-${index}`);
  return rawId.replaceAll('/', '_').slice(0, 140) || `session-${index}`;
}

function sessionPayload(session) {
  return toPlainData(session);
}

function sessionSignature(session) {
  return JSON.stringify(session);
}

export async function loadFirebaseAccountData(uid) {
  const [{ state, history }, { getDoc, getDocs }] = await Promise.all([
    accountRefs(uid),
    import('firebase/firestore'),
  ]);
  const [stateSnapshot, historySnapshot] = await Promise.all([
    getDoc(state),
    getDocs(history),
  ]);

  const sessions = historySnapshot.docs
    .map((snapshot) => snapshot.data()?.session)
    .filter((session) => session && typeof session === 'object');
  sessionCacheByUser.set(uid, new Map(sessions.map((session, index) => [
    getSessionId(session, index),
    sessionSignature(session),
  ])));

  const stateData = stateSnapshot.exists() ? stateSnapshot.data() : null;
  return {
    hasData: Boolean(stateData || sessions.length),
    data: {
      saved: Array.isArray(stateData?.saved) ? stateData.saved : [],
      activeSession: stateData?.activeSession || null,
      weekPlan: stateData?.weekPlan || null,
      history: sessions.sort((first, second) => Number(second.id) - Number(first.id)),
    },
  };
}

export function saveFirebaseAccountData(uid, data) {
  const previousWrite = writeQueueByUser.get(uid) || Promise.resolve();
  const nextWrite = previousWrite.catch(() => {}).then(async () => {
    const [{ db, state, history }, { doc, serverTimestamp, writeBatch }] = await Promise.all([
      accountRefs(uid),
      import('firebase/firestore'),
    ]);
    const sessions = Array.isArray(data.history) ? data.history : [];
    const nextSessionMap = new Map(sessions.map((session, index) => {
      const safeSession = sessionPayload(session);
      return [getSessionId(safeSession, index), safeSession];
    }));
    const cachedSessions = sessionCacheByUser.get(uid) || new Map();
    const changes = [...nextSessionMap.entries()].filter(([id, session]) => (
      cachedSessions.get(id) !== sessionSignature(session)
    ));
    const removals = [...cachedSessions.keys()].filter((id) => !nextSessionMap.has(id));
    const safeState = toPlainData({
      saved: Array.isArray(data.saved) ? data.saved : [],
      activeSession: data.activeSession || null,
      weekPlan: data.weekPlan || null,
    });

    const operations = [
      ...changes.map(([id, session]) => ({ type: 'set', id, session })),
      ...removals.map((id) => ({ type: 'delete', id })),
    ];
    for (let start = 0; start < Math.max(operations.length, 1); start += BATCH_SIZE) {
      const batch = writeBatch(db);
      if (start === 0) batch.set(state, { ...safeState, updatedAt: serverTimestamp() });
      for (const operation of operations.slice(start, start + BATCH_SIZE)) {
        const sessionRef = doc(history, operation.id);
        if (operation.type === 'set') {
          batch.set(sessionRef, { session: operation.session, updatedAt: serverTimestamp() });
        } else {
          batch.delete(sessionRef);
        }
      }
      await batch.commit();
    }
    sessionCacheByUser.set(uid, new Map([...nextSessionMap.entries()].map(([id, session]) => [
      id,
      sessionSignature(session),
    ])));
  });

  writeQueueByUser.set(uid, nextWrite);
  return nextWrite.finally(() => {
    if (writeQueueByUser.get(uid) === nextWrite) writeQueueByUser.delete(uid);
  });
}
