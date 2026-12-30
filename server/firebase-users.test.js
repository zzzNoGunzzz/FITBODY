import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createLocalDbPool } from './local-db.js';
import { FirebaseAccountLinkError, syncFirebaseUser } from './firebase-users.js';

async function withDatabase(callback) {
  const directory = mkdtempSync(path.join(tmpdir(), 'fitbody-firebase-test-'));
  const database = createLocalDbPool(path.join(directory, 'test.sqlite'));
  try {
    await callback(database);
  } finally {
    await database.end();
    rmSync(directory, { recursive: true, force: true });
  }
}

test('Firebase UID creates a single internal account mapping and preserves its profile', async () => {
  await withDatabase(async (database) => {
    const identity = { uid: 'firebase-user-a', email: 'member@example.com', email_verified: true, name: 'Member Name' };
    const first = await syncFirebaseUser(identity, database);
    const second = await syncFirebaseUser(identity, database);
    assert.equal(first.id, second.id);
    assert.equal(first.firebase_uid, identity.uid);
    assert.equal(first.name, 'Member Name');
    const count = await database.query('SELECT id FROM users WHERE firebase_uid = $1', [identity.uid]);
    assert.equal(count.rowCount, 1);
  });
});

test('verified Firebase email links to an existing legacy profile without overwriting it', async () => {
  await withDatabase(async (database) => {
    await database.query(
      `INSERT INTO users (id, email, name, phone, password_hash, email_verified_at)
       VALUES ($1, $2, $3, $4, $5, now())`,
      ['legacy-user-1', 'member@example.com', 'Legacy Name', '0900000000', 'legacy-hash'],
    );
    const linked = await syncFirebaseUser({
      uid: 'firebase-user-a', email: 'MEMBER@example.com', email_verified: true, name: 'New Provider Name',
    }, database);
    assert.equal(linked.id, 'legacy-user-1');
    assert.equal(linked.firebase_uid, 'firebase-user-a');
    assert.equal(linked.name, 'Legacy Name');
    assert.equal(linked.phone, '0900000000');
    assert.equal(linked.password_hash, 'legacy-hash');
  });
});

test('unverified identities and duplicate UID links are rejected', async () => {
  await withDatabase(async (database) => {
    await assert.rejects(
      syncFirebaseUser({ uid: 'firebase-user-a', email: 'member@example.com', email_verified: false }, database),
      (error) => error.code === 'email_not_verified',
    );
    await syncFirebaseUser({ uid: 'firebase-user-a', email: 'member@example.com', email_verified: true }, database);
    await assert.rejects(
      syncFirebaseUser({ uid: 'firebase-user-b', email: 'member@example.com', email_verified: true }, database),
      FirebaseAccountLinkError,
    );
  });
});

test('a verified Firebase address cannot automatically claim an unverified legacy profile', async () => {
  await withDatabase(async (database) => {
    await database.query(
      `INSERT INTO users (id, email, name, email_verified_at)
       VALUES ($1, $2, $3, NULL)`,
      ['legacy-unverified', 'member@example.com', 'Legacy Member'],
    );
    await assert.rejects(
      syncFirebaseUser({ uid: 'firebase-user-a', email: 'member@example.com', email_verified: true }, database),
      FirebaseAccountLinkError,
    );
  });
});
