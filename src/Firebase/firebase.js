import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB0AxHbx_0kWVBjpSVnsZw5qBieDYUwNb8",
  authDomain: "rohan-63aa4.firebaseapp.com",
  projectId: "rohan-63aa4",
  storageBucket: "rohan-63aa4.firebasestorage.app",
  messagingSenderId: "430917199041",
  appId: "1:430917199041:web:6e07700d421b938df8a040",
  measurementId: "G-BCDS7RHK26"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

isSupported().then((supported) => {
  if (supported) {
    getAnalytics(app);
  }
});

export { app, auth, googleProvider };
