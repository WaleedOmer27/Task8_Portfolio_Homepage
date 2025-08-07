AOS.init({
  duration: 1000,
  once: true
});

document.querySelector(".contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent! (This is just a demo — no backend connected)");
});

// Dark Mode
const darkModeBtn = document.querySelector(".dark");
let isDark = localStorage.getItem("theme") === "dark";
// Apply or remove dark class on body
function applyTheme() {
  if (isDark) {
    document.body.classList.add("dark-mode");
    darkModeBtn.innerHTML = "☀️ Light Mode";
  } else {
    document.body.classList.remove("dark-mode");
    darkModeBtn.innerHTML = "🌙 Dark Mode";
  }
}
// Initial setup
applyTheme();
// Toggle on click
darkModeBtn.addEventListener("click", () => {
  isDark = !isDark;
  localStorage.setItem("theme", isDark ? "dark" : "light");
  applyTheme();
});
