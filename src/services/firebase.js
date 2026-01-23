import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBwnWRB0YG-CrwPlZ_DctgUmrzA4ZKwxC0",
  authDomain: "botigaonline-234e5.firebaseapp.com",
  projectId: "botigaonline-234e5",
  storageBucket: "botigaonline-234e5.firebasestorage.app",
  messagingSenderId: "643825522538",
  appId: "1:643825522538:web:248eecd0d144dbb0873713",
  measurementId: "G-S0GZYZ6RSH"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };