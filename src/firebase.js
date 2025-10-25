// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

const firebaseConfig = {
  apiKey:            "AIzaSyCOC5ZpMd8ll3Ab7KIvn7ZJQTHO5wVTggk",
  authDomain:        "recipie-radar-16cf9.firebaseapp.com",
  projectId:         "recipie-radar-16cf9",
  storageBucket:     "recipie-radar-16cf9.appspot.com",
  messagingSenderId: "938401373553",
  appId:             "1:938401373553:web:76455a4d0dc54ce520aad0"
};

console.log('Initializing Firebase with config:', {
  projectId: firebaseConfig.projectId,
  authDomain: firebaseConfig.authDomain
});

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
export const signInWithGoogle = () => signInWithPopup(auth, googleProvider);

export const db = getFirestore(app);

// Test Firestore connection
console.log('Firestore instance created for project:', firebaseConfig.projectId);

// Optional: Test basic Firestore operation
try {
  // This will help identify if the issue is with the connection or specific operations
  console.log('Firestore connection test initiated...');
} catch (error) {
  console.error('Firestore initialization error:', error);
}
