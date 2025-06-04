// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBCQ6gMD8VCv4wJQfW8lVnd8E98hIqWQvE",
    authDomain: "hobby-hub-app-2d53a.firebaseapp.com",
    projectId: "hobby-hub-app-2d53a",
    storageBucket: "hobby-hub-app-2d53a.firebasestorage.app",
    messagingSenderId: "848383627409",
    appId: "1:848383627409:web:77a1095317e1b69ba1ef30"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);