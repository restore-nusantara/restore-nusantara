import { db } from "./firebase.js";
import {
  ref,
  onValue
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const categories = document.querySelectorAll(".category-section");

/* ===== SKELETON SETUP ===== */
function createSkeletonCard() {
  const skel = document.createElement("div");
  skel.className = "article-card skeleton";
  skel.innerHTML = `
    <div class="skeleton-img"></div>
    <div class="skeleton-line"></div>
    <div class="skeleton-line short"></div>
  `;
  return skel;
}

/* inject skeletons */
categories.forEach(section => {
  const grid = section.querySelector(".articles-grid");
  if (!grid) return;

  grid.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    grid.appendChild(createSkeletonCard());
  }
});

/* ===== LOAD REAL DATA ===== */
onValue(ref(db, "articles"), snapshot => {

  // clear skeletons
  categories.forEach(section => {
    const grid = section.querySelector(".articles-grid");
    if (grid) grid.innerHTML = "";
  });

  snapshot.forEach(child => {
    const a = child.val();
    if (!a.published) return;

    const section = [...categories].find(
      sec => sec.dataset.cat === a.category
    );
    if (!section) return;

    const grid = section.querySelector(".articles-grid");

    const card = document.createElement("div");
    card.className = "article-card";
    card.onclick = () => {
      window.location.href = `article-show.html?id=${child.key}`;
    };

    card.innerHTML = `
      <img src="${a.image}" class="article-thumb">
      <h3>${a.title}</h3>
      <p class="meta">${a.date}</p>
      <p>${a.content.substring(0, 90)}...</p>
    `;

    grid.appendChild(card);
  });
});