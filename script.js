document.addEventListener("DOMContentLoaded", () => {
  // 1. Dark / Light Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const htmlEl = document.documentElement;

  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  htmlEl.setAttribute("data-theme", savedTheme);
  themeToggle.innerHTML = savedTheme === "dark" ? "&#9728;" : "&#9790;";

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-theme");
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    themeToggle.innerHTML = nextTheme === "dark" ? "&#9728;" : "&#9790;";
  });

  // 2. Mobile Navigation Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const emailAddress = document.getElementById("emailAddress").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const subjectError = document.getElementById("subjectError");
    const messageError = document.getElementById("messageError");

    // Reset previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";

    let isValid = true;

    if (fullName.length < 2) {
      nameError.textContent = "Please enter your full name (at least 2 characters).";
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailAddress)) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (subject.length < 3) {
      subjectError.textContent = "Please enter a subject.";
      isValid = false;
    }

    if (message.length < 10) {
      messageError.textContent = "Please write a message of at least 10 characters.";
      isValid = false;
    }

    if (isValid) {
      formFeedback.textContent = `Thank you, ${fullName}! Your message has been validated and is ready to send.`;
      formFeedback.classList.add("success");
      contactForm.reset();
    } else {
      formFeedback.textContent = "Please fix the highlighted fields above before submitting.";
      formFeedback.classList.add("error");
    }
  });
});
