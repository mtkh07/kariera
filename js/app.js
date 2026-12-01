// ===================================
// KARIERA - Homepage JavaScript
// ===================================

// 1. Get the HTML elements
const offersContainer = document.getElementById("offers-container");
const domainFilter = document.getElementById("domain-filter");
const locationFilter = document.getElementById("location-filter");
const contractFilter = document.getElementById("contract-filter");
const searchButton = document.getElementById("search-button");

// 2. Create a container for the offer cards
// This keeps the "Latest Opportunities" heading.
const offersList = document.createElement("div");
offersList.classList.add("offers-list");
offersContainer.appendChild(offersList);

function add(offer) {
  const offerCard = document.createElement("div");
  offerCard.classList.add("offer-card");
  var offerTitle = document.createElement("h3");
  offerTitle.textContent = offer.title;
  var offerCompany = document.createElement("p");
  offerCompany.textContent = offer.company;
  var offerDomainCity = document.createElement("p");
  offerDomainCity.textContent = offer.domain + "/" + offer.city;
  var offerType = document.createElement("p");
  offerType.textContent = offer.contractType;
  var offerDescription = document.createElement("p");
  offerDescription.textContent = offer.description;
  var offerDate = document.createElement("p");
  offerDate.textContent = offer.date;

  // Add elements to the card
  offerCard.appendChild(offerTitle);
  offerCard.appendChild(offerCompany);
  offerCard.appendChild(offerDomainCity);
  offerCard.appendChild(offerType);
  offerCard.appendChild(offerDescription);
  offerCard.appendChild(offerDate);

  // Add the completed card to the offers list
  offersList.appendChild(offerCard);
}
// Display all offers
offers.forEach(add);
