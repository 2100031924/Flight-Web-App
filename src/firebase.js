import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyA8p_tmNCMSLx_Xinv22slf5bUvOwDwofg",
  authDomain: "skyvoyage-a708b.firebaseapp.com",
  projectId: "skyvoyage-a708b",
  storageBucket: "skyvoyage-a708b.appspot.com",
  messagingSenderId: "148983080545",
  appId: "1:148983080545:web:746c310866f81f448a6c20",
  measurementId: "G-NPWBNCLG89",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export {
  auth,
  getAuth,
  googleProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
};
