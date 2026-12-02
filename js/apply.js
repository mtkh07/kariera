
/* =========================================
   KARIERA - APPLICATION MANAGEMENT
   Person B: Yahia
========================================= */

// 1. Get HTML elements

const applicationForm = document.getElementById("application-form");

const nameInput = document.getElementById("candidate-name");

const emailInput = document.getElementById("candidate-email");

const phoneInput = document.getElementById("candidate-phone");

const messageInput = document.getElementById("candidate-message");

const cvInput = document.getElementById("candidate-cv");

const offerIdInput = document.getElementById("offer-id");

const selectedOfferBox = document.getElementById("selected-offer");

const formMessage = document.getElementById("form-message");


// 2. Get the selected offer from the URL

const urlParameters = new URLSearchParams(window.location.search);

const offerId = Number(urlParameters.get("id"));

const selectedOffer = offers.find(function (offer) {

    return offer.id === offerId;

});


// Display the selected offer
if (selectedOffer) {

    selectedOfferBox.textContent =
        "You are applying for: " +
        selectedOffer.title +
        " at " +
        selectedOffer.company;

    offerIdInput.value = selectedOffer.id;

} else {

    selectedOfferBox.textContent =
        "You are submitting a general application.";

}


// 3. Get previously saved applications

function getApplications() {

    try {

        const savedApplications = JSON.parse(
            localStorage.getItem("applications")
        );

        return Array.isArray(savedApplications) ? savedApplications : [];

    } catch (error) {

        return [];

    }

}


// 4. Validate the application form

applicationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const errors = [];


    // Get input values
    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const phone = phoneInput.value.trim();

    const message = messageInput.value.trim();

    const cvFile = cvInput.files[0];


    // Validate name
    if (name.length < 2) {

        errors.push("Please enter your full name.");

    }


    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        errors.push("Please enter a valid email address.");

    }


    // Validate phone number
    const phonePattern = /^[+0-9\s()-]+$/;

    const phoneDigits = phone.replace(/\D/g, "");

    if (
        !phonePattern.test(phone) ||
        phoneDigits.length < 8 ||
        phoneDigits.length > 15
    ) {

        errors.push("Please enter a valid phone number.");

    }


    // Validate message
    if (message.length < 10) {

        errors.push("Your cover message must contain at least 10 characters.");

    }


    // Validate CV
    if (!cvFile) {

        errors.push("Please upload your CV.");

    } else {

        const fileName = cvFile.name.toLowerCase();

        const validExtension =
            /\.(pdf|doc|docx)$/.test(fileName);

        if (!validExtension) {

            errors.push("Your CV must be a PDF, DOC or DOCX file.");

        }

    }


    // Display errors if something is incorrect
    if (errors.length > 0) {

        formMessage.className = "form-message error";

        formMessage.textContent = errors.join(" ");

        return;

    }


    // 5. Create the application object

    const application = {

        id: Date.now(),

        offerId: selectedOffer ? selectedOffer.id : null,

        offerTitle: selectedOffer ? selectedOffer.title : "General Application",

        name: name,

        email: email,

        phone: phone,

        message: message,

        cvFileName: cvFile.name,

        date: new Date().toLocaleDateString()

    };


    // 6. Save the application in localStorage

    const applications = getApplications();

    applications.push(application);

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );


    // 7. Display success message

    formMessage.className = "form-message success";

    formMessage.textContent =
        "Your application has been submitted successfully! Thank you for applying.";


    // 8. Clear the form
    applicationForm.reset();

    offerIdInput.value = selectedOffer ? selectedOffer.id : "";

});
