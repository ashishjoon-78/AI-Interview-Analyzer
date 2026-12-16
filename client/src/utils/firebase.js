// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
    authDomain: "interviewiq-373e3.firebaseapp.com",
    projectId: "interviewiq-373e3",
    storageBucket: "interviewiq-373e3.firebasestorage.app",
    messagingSenderId: "318906172836",
    appId: "1:318906172836:web:0cede5d8c17ecd730fed31"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export { auth, provider }