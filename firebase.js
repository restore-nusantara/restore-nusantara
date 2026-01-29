import { initializeApp } from
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyA7MfSIFf5uxa9Vz_J7jnKLB61VOZceCls",
  authDomain: "restara-website.firebaseapp.com",
  databaseURL: "https://restara-website-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "restara-website",
  messagingSenderId: "94944794154",
  appId: "1:94944794154:web:5f954db6a4f11210c29553"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);

console.log("🔥 Firebase RTDB connected");