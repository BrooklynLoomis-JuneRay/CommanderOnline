import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyDUCa8Zrv-5el-IWETPH_xaZA79UaN3iFE",
    authDomain: "commanderonlineproject.firebaseapp.com",
    projectId: "commanderonlineproject",
    storageBucket: "commanderonlineproject.firebasestorage.app",
    messagingSenderId: "619217414752",
    appId: "1:619217414752:web:732bbb9407d0c1a859b105",
    measurementId: "G-V9738MWDWE",
    databaseURL: "https://commanderonlineproject-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const rtdb = getDatabase(app);
