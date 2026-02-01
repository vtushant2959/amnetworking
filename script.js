// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Contact Form Submission
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){
  e.preventDefault();
  alert("Thank you! Your message has been sent successfully.");
  form.reset();
});
