// ===================================
// KARIERA - Homepage JavaScript
// ===================================

// 1. Get the HTML elements
const offersContainer = document.getElementById("offers-container");
const domainFilter = document.getElementById("domain-filter");
const locationFilter = document.getElementById("location-filter");
const contractFilter = document.getElementById("contract-filter");
const searchButton = document.getElementById("search-button");
const opportunitiesCount = document.getElementById("opportunities-count");
const companiesCount = document.getElementById("companies-count");

// 2. Create a container for the offer cards
// This keeps the "Latest Opportunities" heading.
const offersList = document.createElement("div");
offersList.classList.add("offers-list");
offersContainer.appendChild(offersList);

function getDomainImage(domain) {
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

function add(offer) {
  const offerCard = document.createElement("div");
  offerCard.classList.add("offer-card");

  // Offer image
  const offerImage = document.createElement("img");
  offerImage.src = getDomainImage(offer.domain);
  offerImage.alt = offer.domain;
  offerImage.classList.add("offer-image");

  // Offer title
  const offerTitle = document.createElement("h3");
  offerTitle.classList.add("offer-title");
  offerTitle.textContent = offer.title;

  // Contract type
  const offerType = document.createElement("p");
  offerType.classList.add("offer-badge");
  offerType.textContent = offer.contractType;
  // Company name

  const offerCompany = document.createElement("p");
  offerCompany.classList.add("offer-company");
  offerCompany.textContent = offer.company;

  // Domain and city
  const offerDomainCity = document.createElement("p");
  offerDomainCity.classList.add("offer-location");
  offerDomainCity.textContent = offer.domain + " 📍 " + offer.city;

  // Description
  const offerDescription = document.createElement("p");
  offerDescription.classList.add("offer-description");
  offerDescription.textContent = offer.description;

  // Publication date
  const offerDate = document.createElement("p");
  offerDate.classList.add("offer-date");
  offerDate.textContent = "📅" + offer.date;

  // Favorite button
  const favoriteButton = document.createElement("button");
  favoriteButton.classList.add("favorite-button");
  favoriteButton.textContent = "♡";
  // Show whether this offer is already a favorite
  updateFavoriteButton(favoriteButton, offer.id);

  // Save or remove the offer when the heart is clicked
  favoriteButton.addEventListener("click", function () {
    toggleFavorite(offer.id);
    updateFavoriteButton(favoriteButton, offer.id);
  });

  // Apply button
  const applyButton = document.createElement("a");
  applyButton.classList.add("apply-button");
  applyButton.textContent = "Apply Now";
  applyButton.href = "apply.html?id=" + offer.id;

  const titleContainer = document.createElement("div");
  titleContainer.classList.add("offer-title-container");

  titleContainer.appendChild(offerTitle);
  titleContainer.appendChild(favoriteButton);

  const bottomContainer = document.createElement("div");
  bottomContainer.classList.add("offer-bottom");

  bottomContainer.appendChild(offerDate);
  bottomContainer.appendChild(applyButton);

  // Add elements to the card
  offerCard.appendChild(offerImage);
  offerCard.appendChild(titleContainer);
  offerCard.appendChild(offerCompany);
  offerCard.appendChild(offerDomainCity);
  offerCard.appendChild(offerType);
  offerCard.appendChild(offerDescription);
  offerCard.appendChild(bottomContainer);

  // Add the completed card to the offers list
  offersList.appendChild(offerCard);
}

// la fonction qui fait le filtre
function filterOffers() {
  const selectedDomain = domainFilter.value;
  const selectedCity = locationFilter.value;
  const selectedContract = contractFilter.value;
  // The .filter() function loops through all offers and creates a new array with only the matching ones,
  // knowing that the matching ones are the ones that return true for the condition.
  const filteredOffers = offers.filter(function (offer) {
    return (
      (selectedDomain === "" || offer.domain === selectedDomain) &&
      (selectedCity === "" || offer.city === selectedCity) &&
      (selectedContract === "" || offer.contractType === selectedContract)
    );
  });
  // Count the offers that match the selected filters
  opportunitiesCount.textContent = filteredOffers.length;

  // Get the company names without duplicates
  const uniqueCompanies = new Set(
    // .map Loops through every item in 'filteredOffers' to create a new array
    filteredOffers.map(function (offer) {
      // the new array contains only the 'company' name
      return offer.company;
    }),
  );

  // Display the number of different companies
  companiesCount.textContent = uniqueCompanies.size;

  offersList.innerHTML = ""; //vidage du tableau

  if (filteredOffers.length === 0) {
    offersList.textContent = "No offers found. Try changing your filters.";
  } else {
    filteredOffers.forEach(add);
  }
}

searchButton.addEventListener("click", filterOffers);

// Display all offers and update the statistics on page load
filterOffers();

// Scroll to the top when the page loads or refreshes
window.addEventListener("load", function () {
  window.scrollTo(0, 0);
});
