import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "DIN_API_KEY",
  authDomain: "DIT_PROJEKT.firebaseapp.com",
  projectId: "DIT_PROJEKT",
  storageBucket: "DIT_PROJEKT.firebasestorage.app",
  messagingSenderId: "DIT_MESSAGING_SENDER_ID",
  appId: "DIN_APP_ID",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
