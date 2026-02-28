import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCZ6juOodfn_JsZNpq5kK2KkijxL85_d74",
    authDomain: "hackfusion-9d82a.firebaseapp.com",
    projectId: "hackfusion-9d82a",
    storageBucket: "hackfusion-9d82a.firebasestorage.app",
    messagingSenderId: "557970335461",
    appId: "1:557970335461:web:09b0092b6871fe0325560c",
    measurementId: "G-TMLSFYC9FH",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
export default app;
