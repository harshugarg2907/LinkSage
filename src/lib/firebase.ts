import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBFdDNE-srVLuVzGzryoWf5mTmhDDDL4nA",
  authDomain: "linksage-b7qck.firebaseapp.com",
  projectId: "linksage-b7qck",
  storageBucket: "linksage-b7qck.firebasestorage.app",
  messagingSenderId: "565200498794",
  appId: "1:565200498794:web:40ac0ddb576408e3569a13",
};

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

auth = getAuth(app);
db = getFirestore(app);

export { app, auth, db, firebaseConfig };
