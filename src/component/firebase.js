// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {

   apiKey: "AIzaSyAzHWG-p0YxPbiayOKV7RJ82AeCyW6Qvpc",
  authDomain: "auth-61d97.firebaseapp.com",
  projectId: "auth-61d97",
  storageBucket: "auth-61d97.firebasestorage.app",
  messagingSenderId: "396765713355",
  appId: "1:396765713355:web:d6fdfee502dffdaf659c4e",
  measurementId: "G-JL24BVW1K7"






 
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth=getAuth();
export const db=getFirestore(app);
export default app;