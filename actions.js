const actionsData = {
  action1: {
    title: "Action 1 - Budaya dan Kesenian Jawa Tengah, Jawa Timur, dan Yogyakarta",
    date: "22 Agustus 2025",
    place: "SDN 03 PANDEYAN",
    image: "assets/action1.jpg",
    description: "Kegiatan pertama kami. Berlokasi di SDN 03 Pandeyan, Karanganyar. Melibatkan sekitar 50 siswa. Berfokus pada budaya, permainan, dan kesenian Jawa."
  },
  action2: {
    title: "Budaya dan Kesenian Sunda, Jawa Barat",
    date: "26 Januari 2026",
    place: "SMP Islam Ngemplak",
    image: "assets/action2.jpg",
    description: "Kegiatan kedua. Berlokasi di SMP Islam Ngemplak, Boyolali. Berfokus pada budaya Sunda dari Jawa Barat."
  }
};

function openAction(id) {
  window.location.href = `action-show.html?id=${id}`;
}

function closeAction() {
  document.getElementById("action-modal").style.display = "none";
}

