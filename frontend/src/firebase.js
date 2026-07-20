import { initializeApp,getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


  const firebaseConfig = {
  apiKey: "AIzaSyAS4zbuj4MddipmP8mSzJhM0qKevChCUzc",
  authDomain: "project1-7aebe.firebaseapp.com",
  projectId: "project1-7aebe",
  storageBucket: "project1-7aebe.firebasestorage.app",
  messagingSenderId: "385916810162",
  appId: "1:385916810162:web:e077e481d25b4af10eeaab"
};


const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp() ;
export const auth = getAuth(app);
export const db = getFirestore(app);