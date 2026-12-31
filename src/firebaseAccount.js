import { requireFirebaseDatabase } from './firebase.js';

export const FREE_MEMBERSHIP = Object.freeze({
  tier: 'REGULAR',
  status: 'free',
  startedAt: null,
  expiresAt: null,
});

function valueFromTimestamp(value) {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate();
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function getEffectiveMembership(membership) {
  if (!membership || !['REGULAR', 'PRO', 'ULTRA'].includes(membership.tier)) return FREE_MEMBERSHIP;
  const expiresAt = valueFromTimestamp(membership.expiresAt);
  if (expiresAt && expiresAt.getTime() <= Date.now()) {
    return { ...membership, tier: 'REGULAR', status: 'expired' };
  }
  return membership;
}

export async function ensureFirebaseUserDocument(user, legacyProfile = null) {
  const [{ db: firestore }, { doc, runTransaction, serverTimestamp }] = await Promise.all([
    requireFirebaseDatabase(),
    import('firebase/firestore'),
  ]);
  if (!user?.uid || !user.email) throw new Error('Tài khoản Firebase thiếu UID hoặc email hợp lệ.');

  const userRef = doc(firestore, 'users', user.uid);
  await runTransaction(firestore, async (transaction) => {
    const snapshot = await transaction.get(userRef);
    const profile = {
      uid: user.uid,
      displayName: (legacyProfile?.name || user.displayName || user.email.split('@')[0] || 'FITBODY').trim().slice(0, 100),
      email: user.email.trim().toLowerCase(),
      photoURL: user.photoURL || null,
      emailVerified: Boolean(user.emailVerified),
      updatedAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
    };
    if (snapshot.exists()) {
      transaction.update(userRef, profile);
      return;
    }
    transaction.set(userRef, {
      ...profile,
      phone: String(legacyProfile?.phone || '').trim().slice(0, 32),
      createdAt: serverTimestamp(),
      membership: { ...FREE_MEMBERSHIP },
    });
  });
  return userRef;
}

export async function loadFirebaseUserProfile(user, legacyProfile = null) {
  const userRef = await ensureFirebaseUserDocument(user, legacyProfile);
  const { getDoc } = await import('firebase/firestore');
  const snapshot = await getDoc(userRef);
  const data = snapshot.data() || {};
  return { ...data, membership: getEffectiveMembership(data.membership) };
}

export async function updateFirebaseProfile(user, { displayName, phone }) {
  const [{ db: firestore }, { doc, serverTimestamp, updateDoc }] = await Promise.all([
    requireFirebaseDatabase(),
    import('firebase/firestore'),
  ]);
  const safeName = String(displayName || '').trim();
  const safePhone = String(phone || '').trim();
  if (safeName.length < 1 || safeName.length > 100 || safePhone.length > 32) {
    throw new Error('Tên (1–100 ký tự) hoặc số điện thoại không hợp lệ.');
  }
  const userRef = doc(firestore, 'users', user.uid);
  await updateDoc(userRef, { displayName: safeName, phone: safePhone, updatedAt: serverTimestamp() });
}
