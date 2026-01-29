import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);
    console.log("LOGIN SUCCESS:", userCred.user.email);
    window.location.href = "dashboard.html";
  } catch (error) {
    console.error(error);
    document.getElementById("error-msg").innerText = error.message;
  }
};
