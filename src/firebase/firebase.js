// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
apiKey: "AIzaSyCqhNvH5K76t8ORSdjM91BSXizjNoRtrxU",
  authDomain: "portfolio-97408.firebaseapp.com",
  databaseURL: "https://portfolio-97408-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "portfolio-97408",
  storageBucket: "portfolio-97408.firebasestorage.app",
  messagingSenderId: "389858142576",
  appId: "1:389858142576:web:b0924d16d7f6b32488c7b5"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
