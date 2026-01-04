// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB23xBx8lk79Stvw9v6SmWvfroPG9Ti93I",
  authDomain: "fir-email-pass-auth-8033f.firebaseapp.com",
  projectId: "fir-email-pass-auth-8033f",
  storageBucket: "fir-email-pass-auth-8033f.firebasestorage.app",
  messagingSenderId: "702431211308",
  appId: "1:702431211308:web:06c5fe6ecfb4e1631e8689"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

 export const auth = getAuth(app);