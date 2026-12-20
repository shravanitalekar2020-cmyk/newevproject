// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDYj1_MjpvI7zcqYry_2pagGAB8VzQlXxA",
    authDomain: "ev-smart-e05d5.firebaseapp.com",
    databaseURL: "https://ev-smart-e05d5-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "ev-smart-e05d5",
    storageBucket: "ev-smart-e05d5.firebasestorage.app",
    messagingSenderId: "278542742581",
    appId: "1:278542742581:web:71791a35ad59fa77e7ad7c",
    measurementId: "G-X3FNV0SSWY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database and export it so other files can use it
export const db = getDatabase(app);