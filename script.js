const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");

const villagesData = [
  {
    id: "alrujal",
    name: "رجال المع",
    desc: "قرية تاريخية غنية بالعمارة الحجرية والمباني التراثية.",
    coords: [18.156, 43.982],
    images: ["images/rujal1.jpeg","images/rujal2.jpeg","images/rujal3.jpeg"]
  },
  {
    id: "shada",
    name: "شدا الأعلى",
    desc: "قرية جبلية ذات مناظر طبيعية خلابة وهندسة معمارية تقليدية.",
    coords: [19.256, 43.673],
    images: ["images/shada1.jpeg","images/shada2.jpeg","images/shada3.jpeg"]
  },
  {
    id: "dhiain",
    name: "ذي عين",
    desc: "واحة تاريخية تجمع بين الطبيعة والمباني التراثية الساحرة.",
    coords: [19.341, 44.207],
    images: ["images/dhiain1.jpeg","images/dhiain2.jpeg","images/dhiain3.jpeg"]
  }
];

let currentImages = [];
let currentIndex = 0;

function openModal(villageId) {
  const village = villagesData.find(v => v.id === villageId);
  currentImages = village.images;
  currentIndex = 0;
  modal.style.display = "flex";
  modalImg.src = currentImages[currentIndex];
  modalTitle.textContent = village.name;
  modalDesc.textContent = village.desc;
}

function closeModal() { modal.style.display = "none"; }

function nextImage() {
  currentIndex = (currentIndex +1) % currentImages.length;
  modalImg.src = currentImages[currentIndex];
}

function prevImage() {
  currentIndex = (currentIndex -1 + currentImages.length) % currentImages.length;
  modalImg.src = currentImages[currentIndex];
}

window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if(window.scrollY > 50) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
});

// --------- Map ---------
var map = L.map('map').setView([20.0, 44.0], 6);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

var markers = [];

villagesData.forEach(v => {
  var marker = L.marker(v.coords).addTo(map);
  marker.bindPopup(
    `<h3 style="color: var(--dark-brown); font-family: 'Amiri', serif;">${v.name}</h3>
     <img src="${v.images[0]}" alt="${v.name}" style="width:100%; border-radius:10px; margin:5px 0;">
     <p>${v.desc}</p>`
  );
  markers.push(marker);
});

var routeCoords = villagesData.map(v => v.coords);
var polyline = L.polyline(routeCoords, {
  color: "#5F7C5A",
  weight: 5,
  opacity: 0.7,
  dashArray: "10, 10"
}).addTo(map);

var group = new L.featureGroup(markers);
map.fitBounds(group.getBounds().pad(0.2));
