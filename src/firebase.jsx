// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCgYrZ7kP3PDEmXbk5wCrdKVbAKWyxyFYM",
  authDomain: "assessment-task-for-interview.firebaseapp.com",
  projectId: "assessment-task-for-interview",
  storageBucket: "assessment-task-for-interview.appspot.com",
  messagingSenderId: "658793354593",
  appId: "1:658793354593:web:4225f77b66b3a3c9942120",
  measurementId: "G-VCV3TKHVH0",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
