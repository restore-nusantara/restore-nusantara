const actionsData = {
  "chapter-1": {
    title: "Chapter 1",
    cover: "assets/dokumentasi/example-aja.JPG",
    description:
      "Kasih caption saja inimah.",
    gallery: [
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
    ]
  },

  "chapter-2": {
    title: "Chapter 2",
    cover: "assets/dokumentasi/example-aja.JPG",
    description:
      "Tuliskan saja ges",
    gallery: [
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
      "assets/dokumentasi/example-aja.JPG",
    ]
  }
};

const params = new URLSearchParams(window.location.search);
const actionId = params.get("id");
const action = actionsData[actionId];

if (!action) {
  document.body.innerHTML = "<h2 style='text-align:center'>Action not found</h2>";
  throw new Error("Action not found");
}

document.getElementById("action-cover").src = action.cover;
document.getElementById("action-title").textContent = action.title;
document.getElementById("action-desc").textContent = action.description;

const gallery = document.getElementById("gallery");

action.gallery.forEach(src => {
  const img = document.createElement("img");
  img.src = src;
  gallery.appendChild(img);
});

action.gallery.forEach(src => {
  if (!src.endsWith(".jpg") && !src.endsWith(".png")) return;

  const img = document.createElement("img");
  img.src = src;
  img.loading = "lazy";
  img.onerror = () => img.remove();

  gallery.appendChild(img);
});