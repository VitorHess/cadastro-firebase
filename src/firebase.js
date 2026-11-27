
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCh7YKIQkiJTtTnYLcIpMo1VKqM_oxnPIE",
  authDomain: "cadastro-firebase-f07ff.firebaseapp.com",
  projectId: "cadastro-firebase-f07ff",
  storageBucket: "cadastro-firebase-f07ff.firebasestorage.app",
  messagingSenderId: "794030502342",
  appId: "1:794030502342:web:2e39b6ac9d168d097a02c7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
