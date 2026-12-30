import { Capacitor } from '@capacitor/core';
import { FirebaseAuthentication } from '@capacitor-firebase/authentication';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  indexedDBLocalPersistence,
  initializeAuth,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env?.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env?.VITE_FIREBASE_PROJECT_ID || '',
  appId: import.meta.env?.VITE_FIREBASE_APP_ID || '',
};

const requiredConfig = ['apiKey', 'authDomain', 'projectId', 'appId'];
export const firebaseConfigured = requiredConfig.every((key) => Boolean(firebaseConfig[key].trim()));

let firebaseApp = null;
let firebaseAuth = null;
let firestore = null;

if (firebaseConfigured) {
  firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
  if (Capacitor.isNativePlatform()) {
    try {
      firebaseAuth = initializeAuth(firebaseApp, { persistence: indexedDBLocalPersistence });
    } catch (error) {
      if (error?.code !== 'auth/already-initialized') throw error;
      firebaseAuth = getAuth(firebaseApp);
    }
  } else {
    firebaseAuth = getAuth(firebaseApp);
  }
  firestore = getFirestore(firebaseApp);
}

export const auth = firebaseAuth;
export const db = firestore;

export function requireFirebase() {
  if (!firebaseConfigured || !auth || !db) {
    throw new Error('Firebase chưa được cấu hình. Hãy thêm VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID và VITE_FIREBASE_APP_ID vào tệp .env.local.');
  }
  return { auth, db };
}

export async function signInWithGoogle() {
  const { auth: firebaseAuthInstance } = requireFirebase();
  if (Capacitor.isNativePlatform()) {
    const result = await FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true });
    const idToken = result.credential?.idToken;
    if (!idToken) throw new Error('Google không trả về thông tin xác thực. Kiểm tra cấu hình OAuth của ứng dụng Firebase.');
    const { GoogleAuthProvider, signInWithCredential } = await import('firebase/auth');
    return (await signInWithCredential(firebaseAuthInstance, GoogleAuthProvider.credential(idToken))).user;
  }

  const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');
  return (await signInWithPopup(firebaseAuthInstance, new GoogleAuthProvider())).user;
}

export async function signOutEverywhereOnDevice() {
  const { auth: firebaseAuthInstance } = requireFirebase();
  let nativeError = null;
  if (Capacitor.isNativePlatform()) {
    try {
      await FirebaseAuthentication.signOut();
    } catch (error) {
      if (error?.code !== 'auth/no-current-user') nativeError = error;
    }
  }
  const { signOut } = await import('firebase/auth');
  await signOut(firebaseAuthInstance);
  if (nativeError) throw nativeError;
}
