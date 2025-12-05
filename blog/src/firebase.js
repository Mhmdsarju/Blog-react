
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";



const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);   
export const db = getFirestore(app); 
export const analytics = getAnalytics(app); 
