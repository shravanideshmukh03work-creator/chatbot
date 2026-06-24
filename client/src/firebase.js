// Import the functions you need from the SDKs you need 
import { initializeApp } from "firebase/app"; 
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getMessaging } from "firebase/messaging";

// Your web app's Firebase configuration 
const firebaseConfig = { 
  apiKey: "AIzaSyBlCuXNENs65azoKFG3soYzGPxnpoz6eqY", 
  authDomain: "smart-college-assistant-2f2a3.firebaseapp.com", 
  projectId: "smart-college-assistant-2f2a3", 
  storageBucket: "smart-college-assistant-2f2a3.firebasestorage.app", 
  messagingSenderId: "733236381996", 
  appId: "1:733236381996:web:1d234541fc0ba9ca1fc489" 
}; 

// Initialize Firebase 
const app = initializeApp(firebaseConfig);

// Export Firebase services for use in the app
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const messaging = getMessaging(app);

export default app;
