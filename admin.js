import { db, auth } from "./firebase.js";
import {
  ref,
  push,
  onValue,
  update,
  remove
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

/* =====================
   ELEMENTS
===================== */
const aTitle = document.getElementById("aTitle");
const aContent = document.getElementById("aContent");
const aCategory = document.getElementById("aCategory");
const aImage = document.getElementById("aImage");
const statusBox = document.getElementById("status-msg");
const articlesList = document.getElementById("articles-list");
const tabButtons = document.querySelectorAll(".tab-btn");

/* =====================
   STATE
===================== */
let selectedImageBase64 = "";
let editArticleId = null;
let editOldImage = "";
let currentUser = null;
let activeTab = "draft";

/* =====================
   AUTH
===================== */
auth.onAuthStateChanged(user => {
  if (!user) {
    location.href = "login.html";
    return;
  }
  currentUser = user;
  loadArticles();
});

/* =====================
   TAB HANDLER
===================== */
tabButtons.forEach(btn => {
  btn.onclick = () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.tab;
    loadArticles();
  };
});

/* =====================
   IMAGE
===================== */
aImage.addEventListener("change", () => {
  const file = aImage.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    selectedImageBase64 = reader.result;
  };
  reader.readAsDataURL(file);
});

/* =====================
   DATA
===================== */
function getArticleData(published) {
  if (!aTitle.value || !aContent.value || !aCategory.value) {
    show("❌ Lengkapi semua field", "error");
    return null;
  }

  return {
    title: aTitle.value.trim(),
    content: aContent.value.trim(),
    category: aCategory.value,
    image: selectedImageBase64 || editOldImage,
    published,
    author: currentUser.uid,
    date: new Date().toLocaleDateString("id-ID")
  };
}

/* =====================
   SAVE DRAFT
===================== */
window.saveDraft = async () => {
  if (!currentUser) return;

  const data = getArticleData(false);
  if (!data) return;

  try {
    if (editArticleId) {
      await update(ref(db, `articles/${editArticleId}`), data);
    } else {
      await push(ref(db, "articles"), data);
    }
    resetForm();
    show("📝 Draft disimpan", "success");
  } catch {
    show("❌ Gagal menyimpan draft", "error");
  }
};

/* =====================
   PUBLISH
===================== */
window.publishArticle = async () => {
  if (!currentUser) return;

  const data = getArticleData(true);
  if (!data) return;

  try {
    if (editArticleId) {
      await update(ref(db, `articles/${editArticleId}`), data);
    } else {
      await push(ref(db, "articles"), data);
    }
    resetForm();
    show("✅ Artikel dipublish", "success");
  } catch {
    show("❌ Gagal publish", "error");
  }
};

/* =====================
   LOAD
===================== */
function loadArticles() {
  if (!currentUser) return;

  onValue(ref(db, "articles"), snapshot => {
    articlesList.innerHTML = "";

    snapshot.forEach(child => {
      const a = child.val();
      if (a.author !== currentUser.uid) return;
      if (activeTab === "draft" && a.published) return;
      if (activeTab === "published" && !a.published) return;

      const item = document.createElement("div");
      item.className = "admin-article-item";

      item.innerHTML = `
        <h4>${a.title}</h4>
        <span>${a.published ? "🟢 Published" : "📝 Draft"}</span>
        <div class="admin-article-actions">
          <button class="btn-edit">Edit</button>
          <button class="btn-delete">Delete</button>
        </div>
      `;

      item.querySelector(".btn-edit").onclick = () =>
        editArticle(child.key, a);

      item.querySelector(".btn-delete").onclick = async () => {
        if (confirm("Hapus artikel?")) {
          await remove(ref(db, `articles/${child.key}`));
        }
      };

      articlesList.appendChild(item);
    });
  });
}

/* =====================
   EDIT
===================== */
function editArticle(id, a) {
  editArticleId = id;
  editOldImage = a.image || "";
  selectedImageBase64 = "";

  aTitle.value = a.title;
  aContent.value = a.content;
  aCategory.value = a.category;

  // 🔥 TAMPILKAN GAMBAR LAMA
  if (editOldImage) {
    imagePreview.src = editOldImage;
    imagePreview.style.display = "block";
  } else {
    imagePreview.style.display = "none";
  }

  show("✏️ Mode edit draft", "info");
}

/* =====================
   UTIL
===================== */
function resetForm() {
  aTitle.value = "";
  aContent.value = "";
  aCategory.value = "";
  aImage.value = "";
  selectedImageBase64 = "";
  editOldImage = "";
  editArticleId = null;

  imagePreview.src = "";
  imagePreview.style.display = "none";
}

window.logout = () => {
  auth.signOut().then(() => location.href = "login.html");
};

function show(msg, type) {
  statusBox.textContent = msg;
  statusBox.className = `status-box ${type}`;
  statusBox.classList.remove("hidden");
}

const imagePreview = document.getElementById("imagePreview");