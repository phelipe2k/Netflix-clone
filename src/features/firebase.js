import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBq_wU2_QQJ9AAj5353GwC3LJ9fR0093s4",
  authDomain: "netflix-clone-1e9b5.firebaseapp.com",
  projectId: "netflix-clone-1e9b5",
  storageBucket: "netflix-clone-1e9b5.firebasestorage.app",
  messagingSenderId: "210883368021",
  appId: "1:210883368021:web:1932bc1a9d3649b02930dc"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);