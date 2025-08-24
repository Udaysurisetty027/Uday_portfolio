
// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "codecanvas-portfolio-l9l4l",
  "appId": "1:39666166501:web:dc711fa733af326b2fc20c",
  "storageBucket": "codecanvas-portfolio-l9l4l.appspot.com",
  "apiKey": "AIzaSyCGUltkKjV6x1cZxVXf0KjsAlFFx1-0BBA",
  "authDomain": "codecanvas-portfolio-l9l4l.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "39666166501"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);


export { app, db, auth, storage };
