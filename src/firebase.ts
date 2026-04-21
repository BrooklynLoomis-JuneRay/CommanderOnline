import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your actual Firebase config from the Firebase Console
const firebaseConfig = {
    apiKey: "AIzaSyDUCa8Zrv-5el-IWETPH_xaZA79UaN3iFE",
    authDomain: "commanderonlineproject.firebaseapp.com",
    projectId: "commanderonlineproject",
    storageBucket: "commanderonlineproject.firebasestorage.app",
    messagingSenderId: "619217414752",
    appId: "1:619217414752:web:732bbb9407d0c1a859b105",
    measurementId: "G-V9738MWDWE"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
