const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("booking-form");
const toast = document.querySelector(".toast");
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  toast.textContent = "Thanks! This is a portfolio demo — appointment requests are not sent.";
  toast.classList.add("show");
  form.reset();
  window.setTimeout(() => toast.classList.remove("show"), 4200);
});
