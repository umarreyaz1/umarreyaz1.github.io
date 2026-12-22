// EDIT: the email address the contact form sends to
const CONTACT_EMAIL = "umarreyaz1@gmail.com";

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
// Each photo can have a "group" (workplace). With 2+ groups, buttons appear to filter by group.
// Only PAGE_SIZE photos show at first; "Show more photos" reveals the next batch.
const PAGE_SIZE = 9;
const gallerySection = document.getElementById("gallery");
const galleryGrid = document.getElementById("gallery-grid");
const galleryTabs = document.getElementById("gallery-tabs");
const galleryMore = document.getElementById("gallery-more");
const tilts = [-2, 1.5, -1, 2, -1.5, 1];
const text = (v) => (typeof v === "string" ? v.trim() : "");

const galleryItems = galleryList
  .filter((item) => item && typeof item === "object")
  .map((item, i) => ({ photo: item.photo, caption: text(item.caption), group: text(item.group), index: i }));

const cards = galleryItems.map((item, i) => {
  const card = document.createElement("figure");
  card.className = "moment reveal";
  card.style.setProperty("--tilt", `${tilts[i % tilts.length]}deg`);

  const open = document.createElement("button");
  open.type = "button";
  open.className = "moment-open";
  open.setAttribute("aria-label", item.caption ? `Enlarge photo: ${item.caption}` : "Enlarge photo");

  const img = document.createElement("img");
  img.loading = "lazy";
  img.alt = item.caption;
  setPhoto(img, item.photo, PLACEHOLDERS.gallery);
  open.appendChild(img);
  open.addEventListener("click", () => openLightbox(item));
  card.appendChild(open);

  if (item.caption || item.group) {
    const figcaption = document.createElement("figcaption");
    if (item.group) {
      const label = document.createElement("span");
      label.className = "moment-group";
      label.textContent = item.group;
      figcaption.appendChild(label);
    }
    figcaption.appendChild(document.createTextNode(item.caption));
    card.appendChild(figcaption);
  }
  galleryGrid.appendChild(card);
  return card;
});

let activeGroup = "";          // "" means "All"
let shownCount = PAGE_SIZE;
const currentList = () => (activeGroup ? galleryItems.filter((it) => it.group === activeGroup) : galleryItems);

function renderGallery() {
  const list = currentList();
  cards.forEach((card) => (card.hidden = true));
  list.forEach((it, k) => (cards[it.index].hidden = k >= shownCount));
  const remaining = list.length - shownCount;
  galleryMore.hidden = remaining <= 0;
  galleryMore.querySelector(".gm-label").textContent = `Show more photos (${remaining})`;
}

// Group buttons (only when there are at least two different groups)
const groups = [...new Set(galleryItems.map((it) => it.group).filter(Boolean))];
if (groups.length >= 2) {
  const makeTab = (label, value, count) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "gallery-tab";
    b.setAttribute("aria-pressed", String(value === activeGroup));
    b.append(label);
    const c = document.createElement("span");
    c.className = "count";
    c.textContent = count;
    b.appendChild(c);
    b.addEventListener("click", () => {
      activeGroup = value;
      shownCount = PAGE_SIZE;
      galleryTabs.querySelectorAll(".gallery-tab").forEach((t) => t.setAttribute("aria-pressed", String(t === b)));
      renderGallery();
    });
    galleryTabs.appendChild(b);
  };
  makeTab("All", "", galleryItems.length);
  groups.forEach((g) => makeTab(g, g, galleryItems.filter((it) => it.group === g).length));
  galleryTabs.hidden = false;
}

galleryMore.addEventListener("click", () => {
  shownCount += PAGE_SIZE;
  renderGallery();
});
renderGallery();

// Hide the whole section (and links to it) if the gallery list is empty
if (galleryItems.length === 0) {
  gallerySection.hidden = true;
  document.querySelectorAll('a[href="#gallery"]').forEach((a) => (a.hidden = true));
}

// ---------- Lightbox (full-size photo viewer) ----------
// Arrows move through the photos of the currently selected group.
const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector(".lb-img");
const lbCaption = lightbox.querySelector(".lb-caption");
const lbCount = lightbox.querySelector(".lb-count");
const lbPrev = lightbox.querySelector(".lb-prev");
const lbNext = lightbox.querySelector(".lb-next");
let lbList = [];
let lbIndex = 0;
let lastFocus = null;

function showLightbox(i) {
  lbIndex = (i + lbList.length) % lbList.length;
  const item = lbList[lbIndex];
  const thumb = cards[item.index].querySelector("img");
  lbImg.src = thumb.src;
  lbImg.alt = item.caption;
  lbCaption.textContent = item.group && item.caption ? `${item.group}: ${item.caption}` : item.group || item.caption;
  lbCount.textContent = lbList.length > 1 ? `${lbIndex + 1} / ${lbList.length}` : "";
}
function openLightbox(item) {
  lastFocus = document.activeElement;
  lbList = currentList();
  showLightbox(lbList.indexOf(item));
  lbPrev.hidden = lbNext.hidden = lbList.length < 2;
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
  if (e.key === "ArrowLeft" && lbList.length > 1) showLightbox(lbIndex - 1);
  if (e.key === "ArrowRight" && lbList.length > 1) showLightbox(lbIndex + 1);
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
