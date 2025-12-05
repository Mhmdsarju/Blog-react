import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from "react"
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";

export const useFire = (fbcollection) => {

    const [document, setDocument] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const collectionRef = collection(db, fbcollection)

    const addDocument = async (document) => {
        try {
           const doc= await addDoc(collectionRef,{...document, createdAt:serverTimestamp()});
            setDocument(doc)
        } catch (error) {
            setError(error.message)
        }
    }

    return{addDocument,document,error}

}