// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Set current year in footer
document.getElementById("current-year").textContent = new Date().getFullYear();

// Handle contact form submission
window.handleFormSubmit = function (event) {
  event.preventDefault();
  const form = event.target;
  const messageElement = document.getElementById("contact-message");

  messageElement.textContent =
    "Thank you for your message, Damilare will be in touch soon!";
  messageElement.classList.remove("hidden", "text-red-400");
  messageElement.classList.add("text-green-400");

  form.reset();

  setTimeout(() => {
    messageElement.classList.add("hidden");
  }, 5000);

  return false;
};
