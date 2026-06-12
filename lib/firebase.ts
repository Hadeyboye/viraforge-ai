/**
 * Firebase Wiring (Production-Ready Stubs)
 * 
 * 1. Create Firebase project at console.firebase.google.com
 * 2. Enable Authentication (Email/Password + Anonymous recommended for fast start)
 * 3. Create Firestore database (start in production mode)
 * 4. Enable Storage
 * 5. Add your web app config below (replace the placeholders)
 * 
 * For secure Grok calls + quotas: Use Firebase Functions (or Next.js API + Vercel Edge)
 * with Firebase Auth ID token verification on the server.
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "your-project.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "your-project",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "your-project.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
};

// Initialize only once (Next.js hot reload safe)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

// Usage notes in README
// For premium gating + history sync, write user doc on successful forge etc.
