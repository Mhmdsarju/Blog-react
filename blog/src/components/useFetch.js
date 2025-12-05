import { useEffect, useState } from "react"
import { collection,  onSnapshot, orderBy, query, } from "firebase/firestore";
import { db } from "../firebase";

export const useFetch=(fbcollection)=>{
    
    const [document,setDocument]=useState(null);
    useEffect(()=>{
       let collectionref=collection(db,fbcollection);
       
       let queryref=query(collectionref,orderBy("createdAt","desc"))
       
       const unsub=onSnapshot(queryref,(snapshot)=>{
       
      let result=[]

       snapshot.docs.forEach((doc)=>{
        result.push({...doc.data(),id:doc.id})
      })

      setDocument(result);
       })
       return ()=>unsub();
    },[fbcollection])
    return {document}

}