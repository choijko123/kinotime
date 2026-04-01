import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCuH0nJx7f0e8KssPo8rFxc47IT50uXl_0",
  authDomain: "movie-time-92adb.firebaseapp.com",
  projectId: "movie-time-92adb",
  storageBucket: "movie-time-92adb.firebasestorage.app",
  messagingSenderId: "92887648203",
  appId: "1:92887648203:web:823c50c332414460a0984e",
  measurementId: "G-3LTRZ0RS7H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
