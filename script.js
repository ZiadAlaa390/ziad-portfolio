const root = document.documentElement;

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle (default dark)
const THEME_KEY = "ziad_theme";
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme) root.setAttribute("data-theme", savedTheme);

document.getElementById("themeBtn").addEventListener("click", () => {
  const current = root.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
});

// Mobile menu
const burgerBtn = document.getElementById("burgerBtn");
const navLinks = document.getElementById("navLinks");
burgerBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// CV button placeholder
document.getElementById("resumeBtn").addEventListener("click", (e) => {
  e.preventDefault();
  alert("Put your CV file in the folder as: Ziad-CV.pdf then change this button link.");
});

// Contact form: open mail client
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const name = encodeURIComponent(data.get("name"));
  const email = encodeURIComponent(data.get("email"));
  const message = encodeURIComponent(data.get("message"));
  const subject = encodeURIComponent(`Portfolio Message from ${decodeURIComponent(name)}`);
  const body = encodeURIComponent(`Name: ${decodeURIComponent(name)}\nEmail: ${decodeURIComponent(email)}\n\n${decodeURIComponent(message)}`);
  window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;
});