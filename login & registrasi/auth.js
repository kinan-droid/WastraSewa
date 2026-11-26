
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");


// PINDAH KE LOGIN
function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");
}


// PINDAH KE REGISTRASI
function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");
}


// TAMPILKAN PASSWORD
function togglePassword(id, button) {
    const input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
        button.textContent = "Sembunyi";
    } else {
        input.type = "password";
        button.textContent = "Lihat";
    }
}


// NOTIFIKASI
function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// REGISTRASI
registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const phone = document.getElementById("registerPhone").value.trim();

    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const agreeTerms = document.getElementById("agreeTerms").checked;

    if (password.length < 8) {
        showToast("Password minimal 8 karakter!");
        return;
    }

    if (password !== confirmPassword) {
        showToast("Konfirmasi password tidak sesuai!");
        return;
    }

    if (!agreeTerms) {
        showToast("Silakan setujui syarat dan ketentuan!");
        return;
    }

    // Simpan profil pengguna
    const user = {
        name: name,
        email: email,
        phone: phone
    };

    localStorage.setItem("batikUser", JSON.stringify(user));

    // Tandai pengguna sudah login
    localStorage.setItem("isLoggedIn", "true");

    showToast("Registrasi berhasil! Mengalihkan ke beranda...");

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
});


// LOGIN
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const savedUser = JSON.parse(
        localStorage.getItem("batikUser")
    );

    if (!savedUser) {
        showToast("Silakan registrasi terlebih dahulu!");
        return;
    }

    if (email !== savedUser.email || password.length < 8) {
        showToast("Email atau password tidak sesuai!");
        return;
    }

    localStorage.setItem("isLoggedIn", "true");

    showToast("Login berhasil! Mengalihkan ke beranda...");

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
});


// LUPA PASSWORD
function forgotPassword(event) {
    event.preventDefault();

    showToast("Silakan hubungi administrator.");
}
