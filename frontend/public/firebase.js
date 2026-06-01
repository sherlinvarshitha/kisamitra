// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA3KpQKBVTRaYuOrnNBDo0GnDM0Gv_12aU",
  authDomain: "kismitra-fc613.firebaseapp.com",
  projectId: "kismitra-fc613",
  storageBucket: "kismitra-fc613.firebasestorage.app",
  messagingSenderId: "722042691743",
  appId: "1:722042691743:web:4edeacf8842ad17ab582aa",
  measurementId: "G-NKR6XLGVQB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export default app;