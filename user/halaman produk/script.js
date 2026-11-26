
const cards = document.querySelectorAll(".product-card");

function filterProducts() {

    const keyword = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const categories = [...document.querySelectorAll(
        'input[name="category"]:checked'
    )].map(item => item.value);

    const prices = [...document.querySelectorAll(
        'input[name="price"]:checked'
    )].map(item => item.value);

    const sizes = [...document.querySelectorAll(
        'input[name="size"]:checked'
    )].map(item => item.value);

    const location = document.getElementById("location").value;

    let total = 0;

    cards.forEach(card => {

        const name = card.querySelector("h4")
            .textContent.toLowerCase();

        const category = card.dataset.category;
        const price = Number(card.dataset.price);
        const availableSizes = card.dataset.size.split(" ");

        const matchName = name.includes(keyword);

        const matchCategory =
            categories.length === 0 ||
            categories.includes(category);

        const matchPrice = prices.length === 0 ||
            prices.some(value => {

                if (value === "1") return price <= 50000;
                if (value === "2") return price > 50000 && price <= 100000;
                if (value === "3") return price > 100000 && price <= 200000;
                if (value === "4") return price > 200000;

                return false;
            });

        const matchSize =
            sizes.length === 0 ||
            sizes.some(size => availableSizes.includes(size));

        const matchLocation =
            location === "" ||
            card.dataset.location === location;

        const show =
            matchName &&
            matchCategory &&
            matchPrice &&
            matchSize &&
            matchLocation;

        card.hidden = !show;

        if (show) total++;

    });

    document.getElementById("productCount").textContent =
        total + " produk ditemukan";

    document.getElementById("emptyMessage").hidden =
        total !== 0;

    document.getElementById("pagination").hidden =
        total === 0;
}


// RESET FILTER
function resetFilters() {

    document.querySelectorAll(
        '.sidebar input[type="checkbox"]'
    ).forEach(item => {
        item.checked = false;
    });

    document.getElementById("searchInput").value = "";
    document.getElementById("location").value = "";

    filterProducts();
}


// PAGINATION
document.querySelectorAll(".page").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".page").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});
