import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDamoPd7qpF4Gm4geKKag7nPd6oUwAk5PA",
  authDomain: "anzhu-c8e82.firebaseapp.com",
  projectId: "anzhu-c8e82",
  storageBucket: "anzhu-c8e82.firebasestorage.app",
  messagingSenderId: "848878676104",
  appId: "1:848878676104:web:e7c49ac38d58e1bc79d73d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);