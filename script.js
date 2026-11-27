
/* Mobile Navigation */
function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

/* Filter Food Categories */
function filterFood(category) {
    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        if (category === "all" ||
            card.dataset.category === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

/* Search Restaurants */
function searchRestaurant() {
    let input = document.getElementById("search")
        .value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        let name = card.querySelector("h3")
            .innerText.toLowerCase();

        if (name.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
