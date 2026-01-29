import { db } from "./firebase.js";
import { ref, get } from
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const loading = document.getElementById("loadingText");
const img = document.getElementById("articleImage");
const title = document.getElementById("articleTitle");
const meta = document.getElementById("articleMeta");
const content = document.getElementById("articleContent");

if (!id) {
  loading.textContent = "Article not found.";
  throw new Error("No article ID");
}

get(ref(db, `articles/${id}`))
  .then(snapshot => {
    if (!snapshot.exists()) {
      loading.textContent = "Article not found.";
      return;
    }

    const a = snapshot.val();

    loading.style.display = "none";

    img.src = a.image;
    img.classList.remove("hidden");

    title.textContent = a.title;
    meta.textContent = `${a.date} • ${a.category}`;
    content.innerHTML = a.content.replace(/\n/g, "<br>");
  })
  .catch(err => {
    console.error(err);
    loading.textContent = "Failed to load article.";
  });