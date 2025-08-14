import { initializeApp, getApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBFdDNE-srVLuVzGzryoWf5mTmhDDDL4nA",
  authDomain: "linksage-b7qck.firebaseapp.com",
  projectId: "linksage-b7qck",
  storageBucket: "linksage-b7qck.firebasestorage.app",
  messagingSenderId: "565200498794",
  appId: "1:565200498794:web:40ac0ddb576408e3569a13",
};

// Initialize Firebase for SSR
const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);

export { app, auth, db, firebaseConfig };
