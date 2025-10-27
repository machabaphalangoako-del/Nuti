import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCDpSE8AKab7XLPqDqFAt7gRDXn3xuxhGY",
  authDomain: "nutribites-79940.firebaseapp.com",
  projectId: "nutribites-79940",
  storageBucket: "nutribites-79940.appspot.com",
  messagingSenderId: "1039351208543",
  appId: "1:1039351208543:web:211cb22c77267b368a59ea",
  measurementId: "G-LM1R7G3G5L"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById("loginBtn").addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  signInWithEmailAndPassword(auth, email, password)
    .then(() => window.location = "index.html")
    .catch(err => alert(err.message));
});

document.getElementById("registerBtn").addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  createUserWithEmailAndPassword(auth, email, password)
    .then(() => alert("Account created! You can now log in."))
    .catch(err => alert(err.message));
});