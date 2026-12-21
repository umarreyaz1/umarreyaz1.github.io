// EDIT: the email address the contact form sends to
const CONTACT_EMAIL = "your.email@example.com";

// (Photos are set in photos.js. Nothing to edit below this line.)

document.documentElement.classList.add("js");

// ---------- Photos from photos.js ----------
const PLACEHOLDERS = {
  profile: "images/profile.svg",
  about: "images/portrait.svg",
  gallery: "images/photo-placeholder.svg",
};

// If photos.js has a typo, keep the rest of the site working and show placeholders
let mainPhotos = {};
let galleryList = [];
try {
  mainPhotos = MAIN_PHOTOS && typeof MAIN_PHOTOS === "object" ? MAIN_PHOTOS : {};
  galleryList = Array.isArray(GALLERY) ? GALLERY : [];
} catch (err) {
  console.warn("photos.js could not be read. Check it for a missing quote \" or comma.", err);
}

// Show photos/<name>, or the placeholder if the name is empty or the file is missing
function setPhoto(img, name, placeholder) {
  const clean = typeof name === "string" ? name.trim() : "";
  img.onerror = () => {
    img.onerror = null;
    img.src = placeholder;
    if (clean) console.warn(`Photo not found: photos/${clean} (check the spelling and capital letters)`);
  };
  img.src = clean ? `photos/${clean}` : placeholder;
}

document.querySelectorAll(".js-profile-photo").forEach((img) => setPhoto(img, mainPhotos.profile, PLACEHOLDERS.profile));
document.querySelectorAll(".js-about-photo").forEach((img) => setPhoto(img, mainPhotos.about, PLACEHOLDERS.about));

// ---------- Gallery ----------
const gallerySection = document.getElementById("gallery");
const galleryGrid = document.getElementById("gallery-grid");
const tilts = [-2, 1.5, -1, 2, -1.5, 1];
const galleryItems = galleryList.filter((item) => item && typeof item === "object");

galleryItems.forEach((item, i) => {
  const caption = typeof item.caption === "string" ? item.caption.trim() : "";

  const card = document.createElement("figure");
  card.className = "moment reveal";
  card.style.setProperty("--tilt", `${tilts[i % tilts.length]}deg`);

  const open = document.createElement("button");
  open.type = "button";
  open.className = "moment-open";
  open.setAttribute("aria-label", caption ? `Enlarge photo: ${caption}` : "Enlarge photo");

  const img = document.createElement("img");
  img.loading = "lazy";
  img.alt = caption;
  setPhoto(img, item.photo, PLACEHOLDERS.gallery);
  open.appendChild(img);
  open.addEventListener("click", () => openLightbox(i));

  card.appendChild(open);
  if (caption) {
    const figcaption = document.createElement("figcaption");
    figcaption.textContent = caption;
    card.appendChild(figcaption);
  }
  galleryGrid.appendChild(card);
});

// Hide the whole section (and its menu links) if the gallery list is empty
if (galleryItems.length === 0) {
  gallerySection.hidden = true;
  document.querySelectorAll('a[href="#gallery"]').forEach((a) => (a.hidden = true));
}

// ---------- Lightbox (full-size photo viewer) ----------
const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector(".lb-img");
const lbCaption = lightbox.querySelector(".lb-caption");
const lbCount = lightbox.querySelector(".lb-count");
const lbPrev = lightbox.querySelector(".lb-prev");
const lbNext = lightbox.querySelector(".lb-next");
let lbIndex = 0;
let lastFocus = null;

function showLightbox(i) {
  lbIndex = (i + galleryItems.length) % galleryItems.length;
  const thumb = galleryGrid.querySelectorAll(".moment img")[lbIndex];
  lbImg.src = thumb.src;
  lbImg.alt = thumb.alt;
  lbCaption.textContent = thumb.alt;
  lbCount.textContent = galleryItems.length > 1 ? `${lbIndex + 1} / ${galleryItems.length}` : "";
}
function openLightbox(i) {
  lastFocus = document.activeElement;
  showLightbox(i);
  lbPrev.hidden = lbNext.hidden = galleryItems.length < 2;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightbox.querySelector(".lb-close").focus();
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => showLightbox(lbIndex - 1));
lbNext.addEventListener("click", () => showLightbox(lbIndex + 1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft" && galleryItems.length > 1) showLightbox(lbIndex - 1);
  if (e.key === "ArrowRight" && galleryItems.length > 1) showLightbox(lbIndex + 1);
});

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Mobile menu ----------
const burger = document.querySelector(".burger");
const navLinks = document.getElementById("nav-links");
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// ---------- Fade elements in as they scroll into view ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ---------- Only one FAQ open at a time ----------
const faqItems = document.querySelectorAll(".faq details");
faqItems.forEach((item) =>
  item.addEventListener("toggle", () => {
    if (item.open) faqItems.forEach((other) => other !== item && (other.open = false));
  })
);

// ---------- Contact form ----------
// GitHub Pages has no server, so open the visitor's email app pre-filled
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = `${data.get("reason")} - from ${data.get("name")}`;
  const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
  window.location.href =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
