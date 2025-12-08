
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyByN6_TGajqLBVc-1FA4DgAfRMOxPJvLa8",
    authDomain: "anand-parv.firebaseapp.com",
    databaseURL: "https://anand-parv-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "anand-parv",
    storageBucket: "anand-parv.firebasestorage.app",
    messagingSenderId: "1083649722072",
    appId: "1:1083649722072:web:173c9f30e15b9dc7c279ad",
    measurementId: "G-J5V1KCRYRB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// EXPORT THE DATABASE (THIS WAS MISSING OR NOT LOADED)
export const db = getDatabase(app);
const analytics = getAnalytics(app);