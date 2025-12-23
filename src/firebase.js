import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "budget-planner-1852c.firebaseapp.com",
  projectId: "budget-planner-1852c",
  storageBucket: "budget-planner-1852c.appspot.com",
  messagingSenderId: "150736742570",
  appId: "1:150736742570:web:ea319ed715ab8c633a88d3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
