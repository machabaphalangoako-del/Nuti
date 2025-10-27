import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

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
const db = getFirestore(app);
const auth = getAuth(app);

onAuthStateChanged(auth, (user) => {
  const authLink = document.getElementById("authLink");
  if (user) {
    authLink.textContent = "Logout";
    authLink.onclick = () => signOut(auth);
  } else {
    authLink.textContent = "Login";
    authLink.href = "login.html";
  }
});

async function loadRecipes() {
  const recipeList = document.getElementById("recipeList");
  recipeList.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "recipes"));
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    const recipeCard = `
      <div class="recipe-card">
        <img src="${data.imageURL}" alt="${data.title}">
        <h3>${data.title}</h3>
        <p>${data.description || ""}</p>
        <p><small>By ${data.authorName || "Anonymous"}</small></p>
      </div>`;
    recipeList.innerHTML += recipeCard;
  });
}

loadRecipes();