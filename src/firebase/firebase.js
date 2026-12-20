import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCWaLDfbLgrFKWxGgmBTLL41q5m7hjc2wU",
  authDomain: "disasterready-53455.firebaseapp.com",
  projectId: "disasterready-53455",
  storageBucket: "disasterready-53455.firebasestorage.app",
  messagingSenderId: "30456778272",
  appId: "1:30456778272:web:e505c43ef51140cfb83645",
  measurementId: "G-WM130BH8BY"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;