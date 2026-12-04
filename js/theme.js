// Get the dark mode button
const themeToggle = document.getElementById("theme-toggle");

// Check if dark mode was saved before
if (localStorage.getItem("kariera-theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️ Light mode";
}

// Change the theme when the button is clicked
themeToggle.addEventListener("click", function () {
  // Add or remove the dark-mode class
  document.body.classList.toggle("dark-mode");

  // Check which theme is active
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("kariera-theme", "dark");
    themeToggle.textContent = "☀️ Light mode";
  } else {
    localStorage.setItem("kariera-theme", "light");
    themeToggle.textContent = "🌙 Dark mode";
  }
});
