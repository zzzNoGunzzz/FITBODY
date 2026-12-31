import {
  EmailAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  updatePassword,
  updateProfile,
} from 'firebase/auth';
import { auth, db, requireFirebase, requireFirebaseDatabase, signInWithGoogle, signOutEverywhereOnDevice } from './firebase.js';
import { ensureFirebaseUserDocument } from './firebaseAccount.js';
import { validateFirebasePassword } from './firebasePassword.js';

export function subscribeToFirebaseAuth(listener, onError) {
  requireFirebase();
  return onAuthStateChanged(auth, listener, onError);
}

export async function getFirebaseIdToken() {
  requireFirebase();
  const user = auth.currentUser;
  if (!user) throw new Error('Phiên đăng nhập chưa sẵn sàng. Hãy đăng nhập lại.');
  return user.getIdToken();
}

export async function registerWithEmail({ email, password, name, phone = '' }) {
  const { auth: firebaseAuth } = requireFirebase();
  validateFirebasePassword(password);
  const credential = await createUserWithEmailAndPassword(firebaseAuth, email.trim().toLowerCase(), password);
  try {
    await updateProfile(credential.user, { displayName: name.trim() });
    await sendEmailVerification(credential.user);
  } catch (error) {
    error.accountCreated = true;
    throw error;
  }
  try {
    const userRef = await ensureFirebaseUserDocument(credential.user);
    await requireFirebaseDatabase();
    const { updateDoc } = await import('firebase/firestore');
    await updateDoc(userRef, { phone: phone.trim() });
  } catch (error) {
    console.warn('[FITBODY] Firebase Auth account created; Firestore profile will be retried after sign-in.', error);
  }
  return credential.user;
}

export async function loginWithEmail(email, password) {
  const { auth: firebaseAuth } = requireFirebase();
  return (await signInWithEmailAndPassword(firebaseAuth, email.trim().toLowerCase(), password)).user;
}

export async function loginWithGoogleProvider() {
  return signInWithGoogle();
}

export async function resendVerificationEmail(user) {
  if (!user) throw new Error('Hãy đăng nhập lại vào tài khoản chưa xác minh để gửi email xác minh.');
  await sendEmailVerification(user);
}

export async function sendPasswordReset(email) {
  const { auth: firebaseAuth } = requireFirebase();
  try {
    await sendPasswordResetEmail(firebaseAuth, email.trim().toLowerCase());
  } catch (error) {
    if (error?.code !== 'auth/user-not-found') throw error;
  }
}

export async function changeFirebasePassword(user, currentPassword, newPassword) {
  validateFirebasePassword(newPassword);
  if (!user?.email || !user.providerData.some((provider) => provider.providerId === 'password')) {
    throw new Error('Tài khoản này không sử dụng mật khẩu email.');
  }
  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);
  await updatePassword(user, newPassword);
}

export async function refreshFirebaseUser(user) {
  await reload(user);
  await user.getIdToken(true);
  return user;
}

export async function saveFirebaseProfile(user, { name, phone }) {
  const [{ db: firestore }, { doc, updateDoc }] = await Promise.all([
    requireFirebaseDatabase(),
    import('firebase/firestore'),
  ]);
  const safeName = String(name || '').trim();
  const safePhone = String(phone || '').trim();
  if (safeName.length < 1 || safeName.length > 100 || safePhone.length > 32) {
    throw new Error('Tên hoặc số điện thoại không hợp lệ.');
  }
  await updateProfile(user, { displayName: safeName });
  const userRef = doc(firestore, 'users', user.uid);
  await updateDoc(userRef, { displayName: safeName, phone: safePhone });
  return user;
}

export async function signOutFirebase() {
  requireFirebase();
  await signOutEverywhereOnDevice();
}

export function getFirebaseUserProviders(user) {
  return (user?.providerData || []).map(({ providerId }) => {
    if (providerId === 'google.com') return 'Google';
    if (providerId === 'password') return 'Email';
    return providerId;
  });
}

export { auth, db };
