// =========================================
// CONFIG
// =========================================
// Change this to your deployed backend URL when going live
const API_BASE_URL = "http://localhost:5000";

// =========================================
// THEME TOGGLE (Dark / Light Mode)
// =========================================
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("portfolio-theme", theme);
}

// Load saved theme or fall back to system preference
const savedTheme = localStorage.getItem("portfolio-theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// =========================================
// MOBILE MENU TOGGLE
// =========================================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// =========================================
// ACTIVE NAV LINK ON SCROLL
// =========================================
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("active");
    if (item.getAttribute("href") === `#${current}`) {
      item.classList.add("active");
    }
  });
});

// =========================================
// FOOTER YEAR
// =========================================
document.getElementById("year").textContent = new Date().getFullYear();

// =========================================
// CONTACT FORM VALIDATION + SUBMISSION
// =========================================
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const submitBtn = document.getElementById("submitBtn");
const submitText = document.getElementById("submitText");
const submitLoader = document.getElementById("submitLoader");
const formStatus = document.getElementById("formStatus");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(input, errorEl, condition, message) {
  if (!condition) {
    input.classList.add("invalid");
    errorEl.textContent = message;
    return false;
  }
  input.classList.remove("invalid");
  errorEl.textContent = "";
  return true;
}

function validateForm() {
  const nameValid = validateField(
    nameInput,
    nameError,
    nameInput.value.trim().length >= 2,
    "Please enter your name (min 2 characters)."
  );

  const emailValid = validateField(
    emailInput,
    emailError,
    EMAIL_REGEX.test(emailInput.value.trim()),
    "Please enter a valid email address."
  );

  const messageValid = validateField(
    messageInput,
    messageError,
    messageInput.value.trim().length >= 10,
    "Message should be at least 10 characters."
  );

  return nameValid && emailValid && messageValid;
}

// Real-time validation as user types
[nameInput, emailInput, messageInput].forEach((input) => {
  input.addEventListener("input", validateForm);
});

function setLoading(isLoading) {
  submitBtn.disabled = isLoading;
  submitText.classList.toggle("hidden", isLoading);
  submitLoader.classList.toggle("hidden", !isLoading);
}

function showStatus(message, type) {
  formStatus.textContent = message;
  formStatus.classList.remove("success", "error");
  formStatus.classList.add(type);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  formStatus.textContent = "";

  if (!validateForm()) {
    showStatus("Please fix the errors above before submitting.", "error");
    return;
  }

  const payload = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    message: messageInput.value.trim(),
  };

  setLoading(true);

  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (response.ok) {
      showStatus("✅ Message sent successfully! I'll get back to you soon.", "success");
      form.reset();
    } else {
      showStatus(`❌ ${data.message || "Something went wrong. Please try again."}`, "error");
    }
  } catch (err) {
    console.error("Contact form error:", err);
    showStatus("❌ Unable to reach the server. Please try again later.", "error");
  } finally {
    setLoading(false);
  }
});
