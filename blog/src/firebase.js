
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD7HsuKEuJXc34SC1v8WGJZywBTw7e59_I",
  authDomain: "blog-react-b5d8f.firebaseapp.com",
  projectId: "blog-react-b5d8f",
  storageBucket: "blog-react-b5d8f.firebasestorage.app",
  messagingSenderId: "198799387536",
  appId: "1:198799387536:web:2f4b9cdcdf646853f62115",
  measurementId: "G-F4FN1LQ906"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);   
export const db = getFirestore(app); 
export const analytics = getAnalytics(app); 
