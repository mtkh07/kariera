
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

// Get the correct image according to the offer's domain
function getFavoriteDomainImage(domain) {
    if (domain === "IT & Development") {
        return "Images/IT.jpg";
    } else if (domain === "Marketing & Communication") {
        return "Images/marketing.jpg";
    } else if (domain === "Finance & Accounting") {
        return "Images/finance.jpg";
    } else if (domain === "Design & Creative") {
        return "Images/Design.jpg";
    } else if (domain === "Engineering & Industry") {
        return "Images/engineering.jpg";
    } else if (domain === "Healthcare") {
        return "Images/healthcare.jpg";
    } else if (domain === "Sales & Commerce") {
        return "Images/sales.jpg";
    } else if (domain === "Human Resources") {
        return "Images/RH.jpg";
    }

    return "Images/IT.jpg";
}


// Display favorite offers using the same design as Home
function displayFavorites() {
    const container = document.getElementById("favorites-container");

    if (!container) return;

    container.innerHTML = "";

    const favoriteOffers = offers.filter(function (offer) {
        return favorites.includes(Number(offer.id));
    });

    // Show a message if the favorites list is empty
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

    favoriteOffers.forEach(function (offer) {
        // Main card
        const offerCard = document.createElement("div");
        offerCard.classList.add("offer-card");

        // Offer image
        const offerImage = document.createElement("img");
        offerImage.src = getFavoriteDomainImage(offer.domain);
        offerImage.alt = offer.domain;
        offerImage.classList.add("offer-image");

        // Offer title
        const offerTitle = document.createElement("h3");
        offerTitle.classList.add("offer-title");
        offerTitle.textContent = offer.title;

        // Title and favorite heart
        const titleContainer = document.createElement("div");
        titleContainer.classList.add("offer-title-container");

        const favoriteButton = document.createElement("button");
        favoriteButton.type = "button";
        favoriteButton.classList.add("favorite-button", "active");
        favoriteButton.textContent = "♥";
        favoriteButton.setAttribute("aria-label", "Remove from favorites");

        favoriteButton.addEventListener("click", function () {
            removeFavorite(offer.id);
        });

        titleContainer.appendChild(offerTitle);
        titleContainer.appendChild(favoriteButton);

        // Company
        const offerCompany = document.createElement("p");
        offerCompany.classList.add("offer-company");
        offerCompany.textContent = offer.company;

        // Domain and city
        const offerLocation = document.createElement("p");
        offerLocation.classList.add("offer-location");
        offerLocation.textContent = offer.domain + " 📍 " + offer.city;

        // Contract type
        const offerType = document.createElement("p");
        offerType.classList.add("offer-badge");
        offerType.textContent = offer.contractType;

        // Description
        const offerDescription = document.createElement("p");
        offerDescription.classList.add("offer-description");
        offerDescription.textContent = offer.description;

        // Bottom section
        const bottomContainer = document.createElement("div");
        bottomContainer.classList.add("offer-bottom");

        const offerDate = document.createElement("p");
        offerDate.classList.add("offer-date");
        offerDate.textContent = "📅 " + offer.date;

        const applyButton = document.createElement("a");
        applyButton.classList.add("apply-button");
        applyButton.textContent = "Apply Now";
        applyButton.href = "apply.html?id=" + offer.id;

        bottomContainer.appendChild(offerDate);
        bottomContainer.appendChild(applyButton);

        // Add all elements to the card
        offerCard.appendChild(offerImage);
        offerCard.appendChild(titleContainer);
        offerCard.appendChild(offerCompany);
        offerCard.appendChild(offerLocation);
        offerCard.appendChild(offerType);
        offerCard.appendChild(offerDescription);
        offerCard.appendChild(bottomContainer);

        container.appendChild(offerCard);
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

