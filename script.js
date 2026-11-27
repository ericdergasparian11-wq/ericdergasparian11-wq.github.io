// Light / dark mode button, and the year in the footer.

var root = document.documentElement;
var toggle = document.getElementById("theme-toggle");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

// Start with the visitor's saved choice, if there is one.
var saved = null;
try {
  saved = localStorage.getItem("theme");
} catch (e) {
  saved = null;
}
setTheme(saved === "dark" ? "dark" : "light");

toggle.addEventListener("click", function () {
  var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (e) {
    // Saving is optional; the button still works without it.
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
