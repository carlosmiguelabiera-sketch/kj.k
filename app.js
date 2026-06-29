// Import Firebase
console.log("App started");
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Your Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyBaZJadgkhSoTafeMplXGQ5NicBktdc4R8",
  authDomain: "login-logout-182b7.firebaseapp.com",
  projectId: "login-logout-182b7",
  storageBucket: "login-logout-182b7.firebasestorage.app",
  messagingSenderId: "902572090748",
  appId: "1:902572090748:web:02aecec14bdbf0fada30f9",
  measurementId: "G-FKY3PZY6CW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Elements
const email = document.getElementById("email");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const status = document.getElementById("status");

// Login
loginBtn.addEventListener("click", () => {
    signInWithEmailAndPassword(auth, email.value, password.value)
        .then((userCredential) => {
            alert("Login Successful");
        })
        .catch((error) => {
            alert(error.message);
        });
});

// Logout
logoutBtn.addEventListener("click", () => {
    signOut(auth)
        .then(() => {
            alert("Logged Out");
        })
        .catch((error) => {
            alert(error.message);
        });
});

// Detect Login State
onAuthStateChanged(auth, (user) => {
    if (user) {
        status.innerHTML = `Logged in as ${user.email}`;
    } else {
        status.innerHTML = "Not Logged In";
    }
});