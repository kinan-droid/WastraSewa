
// NOTIFIKASI
function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}


// GANTI FOTO PRODUK
function changeImage(element) {

    const mainImage = document.getElementById("mainProductImage");

    mainImage.src = element.src.replace("w=300", "w=700");

    document.querySelectorAll(".thumbnail").forEach(item => {
        item.classList.remove("active");
    });

    element.classList.add("active");
}


// PILIH UKURAN
document.querySelectorAll(".size").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".size").forEach(item => {
            item.classList.remove("selected");
        });

        this.classList.add("selected");

    });

});


// JUMLAH PRODUK
let quantity = 1;

function changeQuantity(value) {

    quantity += value;

    if (quantity < 1) {
        quantity = 1;
    }

    document.getElementById("quantity").textContent = quantity;

}


// FAVORIT
const favoriteBtn = document.getElementById("favoriteBtn");

favoriteBtn.addEventListener("click", function() {

    if (this.classList.contains("liked")) {

        this.classList.remove("liked");
        this.textContent = "♡";

        showToast("Produk dihapus dari favorit");

    } else {

        this.classList.add("liked");
        this.textContent = "♥";

        showToast("Produk ditambahkan ke favorit");

    }

});


// VALIDASI DATA SEWA
function validateRental() {

    const selectedSize = document.querySelector(".size.selected");
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;

    if (!selectedSize) {
        showToast("Silakan pilih ukuran terlebih dahulu");
        return false;
    }

    if (!startDate || !endDate) {
        showToast("Silakan pilih tanggal sewa");
        return false;
    }

    if (new Date(endDate) <= new Date(startDate)) {
        showToast("Tanggal kembali harus setelah tanggal sewa");
        return false;
    }

    return true;
}


// SEWA SEKARANG
function buyNow() {

    if (!validateRental()) {
        return;
    }

    showToast("Data sewa berhasil dipilih!");

}


// TAMBAH KERANJANG
function addToCart() {

    if (!validateRental()) {
        return;
    }

    showToast("Produk berhasil ditambahkan ke keranjang!");

}


// LIHAT TOKO
function visitStore() {

    showToast("Membuka informasi toko Annisa Wedding");

}
