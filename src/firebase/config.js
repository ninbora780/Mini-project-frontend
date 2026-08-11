

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyBgNS1gLFRQ3_TzeFN7Yysdbz5F9RqOYu8",
  authDomain: "nodejsfirebase-5710d.firebaseapp.com",
  projectId: "nodejsfirebase-5710d",
  storageBucket: "nodejsfirebase-5710d.firebasestorage.app",
  messagingSenderId: "902861647958",
  appId: "1:902861647958:web:577509041f549eff844bf7",
  measurementId: "G-QG34L9P2KT"
};

// Initialize Firebase
initializeApp(firebaseConfig);
const auth = getAuth();
export {auth};
