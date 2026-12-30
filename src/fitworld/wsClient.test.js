import test from 'node:test';
import assert from 'node:assert/strict';
import { FitWorldRestClient } from './wsClient.js';

test('FitWorld REST polling suspends in the background and resumes on foreground', async () => {
  let requestCount = 0;
  const requestApi = async (input) => {
    requestCount += 1;
    const url = String(input);
    const payload = url.includes('/presence/heartbeat')
      ? { instanceId: 'plaza-1' }
      : url.includes('/fitworld/profile')
        ? { profile: { displayName: 'Player', avatar: {}, level: 1 } }
        : url.includes('/presence/state')
          ? { players: [], events: [], totalOnline: 1 }
          : { rooms: [] };
    return payload;
  };

  const client = new FitWorldRestClient({ id: 'test-user', name: 'Player' }, requestApi);
  const waitForStatus = (expected) => new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      unsubscribe();
      reject(new Error(`Timed out waiting for FitWorld status: ${expected}`));
    }, 1000);
    const unsubscribe = client.on('status', (status) => {
      if (status !== expected) return;
      clearTimeout(timeout);
      unsubscribe();
      resolve();
    });
  });

  try {
    const connected = waitForStatus('connected');
    client.connect();
    await connected;
    await new Promise((resolve) => setTimeout(resolve, 30));

    client.pause();
    const requestsAtPause = requestCount;
    await new Promise((resolve) => setTimeout(resolve, 60));
    assert.equal(requestCount, requestsAtPause);
    assert.equal(client.pollTimer, null);

    const resumed = waitForStatus('connected');
    client.resume();
    await resumed;
    assert.ok(requestCount > requestsAtPause);
  } finally {
    client.disconnect();
  }
});
