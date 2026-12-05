# KARIERA – Job & Internship Search Platform

## About the Project

**Kariera** is a web-based platform designed to help students, graduates, and job seekers find internship and employment opportunities.

The platform allows users to browse available offers, search by professional field and location, filter by contract type, save favorite opportunities, and submit applications.

This project was developed as part of the **Digital Development (Développement Digital)** training module.

## Features

### 1. Browse Job & Internship Offers

- Display 90 job and internship opportunities.
- Each offer includes its title, company, domain, location, contract type, description, and publication date.
- Display relevant images according to each professional domain.
- Show statistics about available opportunities and companies.

### 2. Search & Filter

- Filter offers by professional domain.
- Filter offers by location.
- Filter offers by contract type.
- Combine multiple filters to get more precise results.
- Display a message when no offers match the selected criteria.

### 3. Favorites Management

- Add offers to favorites using the heart button.
- Remove offers from the favorites list.
- View all saved opportunities on a dedicated Favorites page.
- Keep favorites saved after refreshing the page using `localStorage`.

### 4. Application Form

- Apply directly to a selected job or internship offer.
- Submit a general application.
- Validate the candidate's information:
  - Full name
  - Email address
  - Phone number
  - Cover message
  - CV file (PDF, DOC, or DOCX)
- Display clear error messages when information is invalid.
- Display a confirmation message after successful submission.
- Save application information in `localStorage`.

**Note:** The application saves the CV file name, not the actual uploaded file. Applications are stored locally in the browser and are not sent to a recruiter.

### 5. Light & Dark Mode

- Switch between light mode and dark mode.
- Save the selected theme using `localStorage`.
- Keep the selected theme when navigating between pages or reopening the website.

### 📱 Responsive Design

- Mobile-friendly interface that adapts to different screen sizes.
- Easy navigation on smartphones and desktop devices.
- Responsive layout for browsing offers and using the platform on a phone.

## Technologies Used

The project was developed using:

- **HTML5:** Structure of the web pages and forms.
- **CSS3:** Styling, layouts, responsive design, and themes.
- **JavaScript (Vanilla JS):** DOM manipulation, offer display, filtering, favorites, and form validation.
- **localStorage:** Saving favorites, applications, and theme preferences in the browser.
- **Git & GitHub:** Version control and team collaboration.

No JavaScript frameworks or backend technologies were used.

## Project Structure

```text
KARIERA/
│
├── index.html
├── favorites.html
├── apply.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── data.js
│   ├── app.js
│   ├── favorites.js
│   ├── apply.js
│   └── theme.js
│
└── Images/
    ├── Domain images
    ├── Logo images
    └── Other website images
```

## How to Run the Project

The project does not require installation or a local server.

1. Clone the repository:

```bash
git clone https://github.com/mtkh07/kariera.git
```

2. Open the downloaded project folder.
3. Open `index.html` in your web browser.
4. Start exploring the available opportunities!

## Teamwork

The project was developed by a team of two students.

| Team Member            | Main Responsibilities                                    |
| ---------------------- | -------------------------------------------------------- |
| KHARBOUCH Mohamed Taha | Homepage, offers data, offer display, search and filters |
| SABBANI Yahia          | Favorites management, application form and validation    |

Both team members contributed to the shared CSS styling, integration, and testing of the project.

## Project Limitations

Although the main features have been implemented, the project has some limitations:

- There is no backend or database.
- Offers are stored in a JavaScript array and cannot be managed dynamically by recruiters.
- Favorites and applications are stored only in the user's browser.
- Submitted applications are not actually sent to companies.
- Uploaded CV files are not stored; only their file names are saved.
- There is no user authentication or recruiter dashboard.

## Future Improvements

Possible improvements for future versions include:

- Adding a backend and database.
- Creating candidate and recruiter accounts.
- Allowing recruiters to publish and manage job offers.
- Sending applications directly to recruiters.
- Adding an application tracking system.
- Improving search options and adding more filters.
- Mobile-friendly interface that adapts also to tablets , not only phones and desktop devices

## Conclusion

Kariera provides a simple and user-friendly way to explore internship and employment opportunities.

Through this project, we practiced HTML, CSS, JavaScript, DOM manipulation, form validation, browser storage, and GitHub collaboration.

The project helped us apply the concepts learned during the Digital Development module to a practical web application.

---

**KARIERA – Find the opportunity that's right for you!**
