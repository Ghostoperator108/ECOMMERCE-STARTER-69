import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC5MGkOf5_0cF-xQrcA1PBSSvq6Y-AarSc",
authDomain: "ds-mart-888d2.firebaseapp.com",
projectId: "ds-mart-888d2",
storageBucket: "ds-mart-888d2.firebasestorage.app",
messagingSenderId: "108308848034",
appId: "1:108308848034:web:a8b3fe5e8784a4771e66fb",
measurementId:"G-KY618BJER7",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
