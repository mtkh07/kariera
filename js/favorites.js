
/* =========================================
   KARIERA - FAVORITES MANAGEMENT
   Person B: Yahia
========================================= */

// 1. Get favorites from localStorage
function getFavorites() {
    try {
        const savedFavorites = JSON.parse(
            localStorage.getItem("favorites")
        );

        return Array.isArray(savedFavorites)
    ? savedFavorites.map(Number).filter(Number.isInteger)
    : [];;

    } catch (error) {
        return [];
    }
}

let favorites = getFavorites();


// 2. Save favorites in localStorage
function saveFavorites() {

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

}


// 3. Check if an offer is a favorite and update its heart button
function updateFavoriteButton(button, offerId) {

    const isFavorite = favorites.includes(Number(offerId));

    button.classList.toggle("active", isFavorite);

    button.textContent = isFavorite ? "♥" : "♡";

    button.setAttribute("aria-pressed", String(isFavorite));

    button.setAttribute(
        "aria-label",
        isFavorite ? "Remove from favorites" : "Add to favorites"
    );

}


// 4. Add or remove an offer from favorites
function toggleFavorite(offerId) {

    offerId = Number(offerId);

    if (favorites.includes(offerId)) {

        favorites = favorites.filter(function (id) {
            return id !== offerId;
        });

    } else {

        favorites.push(offerId);

    }

    saveFavorites();

}


// 5. Display favorite offers
function displayFavorites() {

    const container = document.getElementById("favorites-container");

    // Stop if this page doesn't contain the favorites container
    if (!container) {
        return;
    }

    // Clear the container
    container.innerHTML = "";

    // Find the offers saved by the candidate
    const favoriteOffers = offers.filter(function (offer) {
        return favorites.includes(offer.id);
    });


    // Display a message if there are no favorites
    if (favoriteOffers.length === 0) {

        const emptyMessage = document.createElement("div");

        emptyMessage.classList.add("empty-favorites");

        emptyMessage.innerHTML = `
            <h2>No favorites yet!</h2>
            <p>You haven't saved any job offers.</p>
            <a href="index.html" class="browse-button">
                Browse Opportunities
            </a>
        `;

        container.appendChild(emptyMessage);

        return;
    }


    // Display each favorite offer
    favoriteOffers.forEach(function (offer) {

        const card = document.createElement("div");

        card.classList.add("favorite-card");


        // Offer title
        const title = document.createElement("h2");

        title.textContent = offer.title;


        // Company
        const company = document.createElement("p");

        company.textContent = "Company: " + offer.company;


        // Domain
        const domain = document.createElement("p");

        domain.textContent = "Domain: " + offer.domain;


        // Location
        const city = document.createElement("p");

        city.textContent = "Location: " + offer.city;


        // Contract type
        const contract = document.createElement("span");

        contract.classList.add("offer-badge");

        contract.textContent = offer.contractType;


        // Description
        const description = document.createElement("p");

        description.textContent = offer.description;

        description.classList.add("favorite-description");


        // Remove button
        const removeButton = document.createElement("button");

        removeButton.textContent = "♥ Remove from Favorites";

        removeButton.classList.add("remove-favorite-btn");

        removeButton.addEventListener("click", function () {

            removeFavorite(offer.id);

        });


        // Apply button
        const applyButton = document.createElement("a");

        applyButton.textContent = "Apply Now";

        applyButton.href = "apply.html?id=" + offer.id;

        applyButton.classList.add("apply-button");


        // Add elements to the card
        card.appendChild(title);
        card.appendChild(company);
        card.appendChild(domain);
        card.appendChild(city);
        card.appendChild(contract);
        card.appendChild(description);
        card.appendChild(removeButton);
        card.appendChild(applyButton);


        // Add card to the favorites container
        container.appendChild(card);

    });

}


// 6. Remove an offer from favorites
function removeFavorite(offerId) {

    favorites = favorites.filter(function (id) {

        return id !== Number(offerId);

    });

    saveFavorites();

    displayFavorites();

}


// 7. Display favorites when favorites.html loads
displayFavorites();
