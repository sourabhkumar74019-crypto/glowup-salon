// Apna WhatsApp number yahan likhein: 91 ke saath, sirf digits (jaise 91XXXXXXXXXX)
const WHATSAPP_NUMBER = "";

// Mobile menu
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });

// Purani date select na ho
const form = document.getElementById("form");
const now = new Date();
form.elements.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.getElementById("year").textContent = now.getFullYear();

// Booking WhatsApp par bhejein
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  let text = `Hello Glamora, I would like to book an appointment.
Name: ${d.name}
Phone: ${d.phone}
Service: ${d.service}
Date: ${d.date}
Time: ${d.time}`;
  if (shade) text += `\nNail shade: ${shade}`;
  if (d.notes) text += `\nNotes: ${d.notes}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

// Service tabs: photo aur text badlein
const lookImg = document.getElementById("look-img");
const tabs = document.querySelectorAll(".tabs button");
tabs.forEach((tab) => tab.addEventListener("click", () => {
  tabs.forEach((t) => t.setAttribute("aria-pressed", t === tab));
  lookImg.src = `images/${tab.dataset.img}.jpg`;
  lookImg.alt = `${tab.textContent} area at Glamora`;
  document.getElementById("look-text").textContent = tab.dataset.text;
}));

// Nail shade chunna
let shade = "";
const shades = document.querySelectorAll(".shades button");
shades.forEach((button) => button.addEventListener("click", () => {
  shade = button.textContent;
  shades.forEach((b) => b.setAttribute("aria-pressed", b === button));
  document.getElementById("shade-note").textContent = `${shade} aapki booking mein jud gaya.`;
}));

// Gallery photo badi dekhein
const viewer = document.getElementById("viewer");
document.querySelectorAll(".shot").forEach((shot) => shot.addEventListener("click", () => {
  const img = viewer.querySelector("img");
  img.src = shot.querySelector("img").src;
  img.alt = shot.querySelector("img").alt;
  viewer.showModal();
}));
