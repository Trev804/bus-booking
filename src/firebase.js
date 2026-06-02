import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAlA5QNe1ZUmp3v7h_qFIW0ghi5wKRLe44",
  authDomain: "bustickets-f02c7.firebaseapp.com",
  projectId: "bustickets-f02c7",
  storageBucket: "bustickets-f02c7.firebasestorage.app",
  messagingSenderId: "983795505328",
  appId: "1:983795505328:web:337504e93888ef6998c375",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;