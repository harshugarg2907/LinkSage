import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBFdDNE-srVLuVzGzryoWf5mTmhDDDL4nA",
  authDomain: "linksage-b7qck.firebaseapp.com",
  projectId: "linksage-b7qck",
  storageBucket: "linksage-b7qck.firebasestorage.app",
  messagingSenderId: "565200498794",
  appId: "1:565200498794:web:40ac0ddb576408e3569a13",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db, firebaseConfig };
