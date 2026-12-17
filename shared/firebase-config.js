// shared/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCsYh00902KsLrFkntcSiJeab7q1LjKvI4",
  authDomain: "alpha-stock-ec318.firebaseapp.com",
  projectId: "alpha-stock-ec318",
  storageBucket: "alpha-stock-ec318.firebasestorage.app",
  messagingSenderId: "331495568147",
  appId: "1:331495568147:web:96ae3028cf8b8715c660e6",
  measurementId: "G-E15F12JRF6"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();