import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const appId = typeof __app_id !== "undefined" ? __app_id : "default-app-id";
console.log(`App ID: ${appId}`);

let firebaseConfig = {};
try {
  if (typeof __firebase_config !== "undefined" && __firebase_config) {
    firebaseConfig = JSON.parse(__firebase_config);
  }
} catch (e) {
  console.error("Error parsing __firebase_config:", e);
}

try {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const auth = getAuth(app);

  async function authenticate() {
    if (typeof __initial_auth_token !== "undefined") {
      await signInWithCustomToken(auth, __initial_auth_token);
    } else {
      await signInAnonymously(auth);
    }
    const userId = auth.currentUser?.uid || "anonymous-user";
    console.log(`Authenticated user ID: ${userId}`);

    const userIdElement = document.getElementById("user-id-display");
    if (userIdElement) {
      userIdElement.textContent = `User ID: ${userId}`;
      userIdElement.classList.remove("hidden");
    }
  }

  authenticate();
} catch (e) {
  console.error("Firebase initialization failed:", e);
}
