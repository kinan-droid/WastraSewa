const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const productCards = [...document.querySelectorAll(".product-card")];
const categoryButtons = [...document.querySelectorAll(".category-card")];
const emptyState = document.getElementById("emptyState");
const resultLabel = document.getElementById("resultLabel");
const toast = document.getElementById("toast");

let activeCategory = "Semua";
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function filterProducts() {
  const keyword = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  productCards.forEach((card) => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    const category = card.dataset.category;
    const matchCategory = activeCategory === "Semua" || category === activeCategory;
    const matchKeyword = name.includes(keyword) || category.toLowerCase().includes(keyword);
    const visible = matchCategory && matchKeyword;
    card.hidden = !visible;
    if (visible) visibleCount++;
  });

  emptyState.hidden = visibleCount !== 0;
  resultLabel.textContent = keyword || activeCategory !== "Semua"
    ? `${visibleCount} produk ditemukan`
    : "Pilihan favorit untuk melengkapi gayamu";
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    activeCategory = button.dataset.category;
    filterProducts();
    document.getElementById("populer").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

searchButton.addEventListener("click", filterProducts);
searchInput.addEventListener("input", filterProducts);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") filterProducts();
});

document.querySelectorAll(".favorite").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("is-favorite");
    button.textContent = button.classList.contains("is-favorite") ? "♥" : "♡";
    showToast(button.classList.contains("is-favorite") ? "Ditambahkan ke favorit" : "Dihapus dari favorit");
  });
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.view;
    showToast(target === "kategori" ? "Semua kategori sedang ditampilkan" : target === "toko" ? "Semua toko pilihan sedang ditampilkan" : "Kamu sedang melihat produk populer");
  });
});

document.getElementById("notificationButton").addEventListener("click", () => {
  showToast("Belum ada notifikasi baru.");
});

const modalBackdrop = document.getElementById("modalBackdrop");
function closeModal() { modalBackdrop.hidden = true; }
document.getElementById("loginButton").addEventListener("click", () => { modalBackdrop.hidden = false; });
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalOk").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});


// NAVIGASI LOGIN DAN REGISTRASI
const loginButton = document.getElementById("loginButton");

if (loginButton) {
    loginButton.addEventListener("click", function () {
        window.location.href = "auth.html";
    });
}
