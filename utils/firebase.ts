// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD8650g6TfBKGaLTnwI0QZk91i1lzTyR8I",
  authDomain: "sharpcredit-aa153.firebaseapp.com",
  projectId: "sharpcredit-aa153",
  storageBucket: "sharpcredit-aa153.appspot.com",
  messagingSenderId: "907479281393",
  appId: "1:907479281393:web:c1a518446af3b39f15c350",
  measurementId: "G-PQ18CNZ784",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Storage
const storage = getStorage(app);

export { storage };
