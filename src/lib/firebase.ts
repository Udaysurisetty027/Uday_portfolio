
// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getAuth, indexedDBLocalPersistence } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "codecanvas-portfolio-l9l4l",
  "appId": "1:39666166501:web:dc711fa733af326b2fc20c",
  "storageBucket": "codecanvas-portfolio-l9l4l.firebasestorage.app",
  "apiKey": "AIzaSyCGUltkKjV6x1cZxVXf0KjsAlFFx1-0BBA",
  "authDomain": "codecanvas-portfolio-l9l4l.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "39666166501"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

// Initialize Firebase Authentication with the authDomain.
// This can help resolve issues with redirects and unauthorized domains.
const auth = typeof window !== 'undefined' 
  ? initializeAuth(app, {
      persistence: indexedDBLocalPersistence,
      popupRedirectResolver: undefined,
    })
  : getAuth(app);


export { app, db, auth };
