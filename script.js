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
// Each photo can have a "group" (workplace), shown as a small label above its caption.
const gallerySection = document.getElementById("gallery");
const galleryGrid = document.getElementById("gallery-grid");
const tilts = [-2, 1.5, -1, 2, -1.5, 1];
const text = (v) => (typeof v === "string" ? v.trim() : "");

const galleryItems = galleryList
  .filter((item) => item && typeof item === "object")
  .map((item, i) => ({ photo: item.photo, caption: text(item.caption), group: text(item.group), sensitive: item.sensitive === true, index: i }));

// Photos marked  sensitive: true  in photos.js (e.g. surgery) start blurred behind a warning.
// Visitors click "View photo" to see one, and "Hide" to blur it again (card and viewer stay in sync).
const revealed = new Set();
function makeVeil(onShow) {
  const veil = document.createElement("div");
  veil.className = "veil";
  veil.innerHTML =
    '<svg class="ic" aria-hidden="true"><use href="#i-eye-off"/></svg>' +
    "<strong>Sensitive content</strong>" +
    "<span>This photo may show graphic medical content. Viewer discretion is advised.</span>";
  const show = document.createElement("button");
  show.type = "button";
  show.className = "veil-btn";
  show.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-eye"/></svg>View photo';
  show.addEventListener("click", onShow);
  veil.appendChild(show);
  return veil;
}
function makeHideBtn(onHide) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "hide-btn";
  b.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-eye-off"/></svg>Hide';
  b.addEventListener("click", onHide);
  return b;
}
function setRevealed(item, on) {
  if (on) revealed.add(item.index);
  else revealed.delete(item.index);
  const card = cards[item.index];
  card.classList.toggle("revealed", on);
  card.querySelector(".moment-open").disabled = !on;
  if (!lightbox.hidden && lbList[lbIndex] === item) updateLbVeil(item);
}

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
  const media = document.createElement("div");
  media.className = "moment-media";
  media.appendChild(open);
  if (item.sensitive) {
    card.classList.add("is-sensitive");
    open.disabled = true;
    const veil = makeVeil(() => { setRevealed(item, true); open.focus(); });
    media.append(veil, makeHideBtn(() => { setRevealed(item, false); veil.querySelector(".veil-btn").focus(); }));
  }
  card.appendChild(media);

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

// Carousel: one row of cards; the arrows slide one "page" (the cards in view) at a time.
const carPrev = document.querySelector(".car-prev");
const carNext = document.querySelector(".car-next");
const galleryCount = document.getElementById("gallery-count");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function carouselMetrics() {
  const cs = getComputedStyle(galleryGrid);
  const gap = parseFloat(cs.columnGap) || 0;
  const inner = galleryGrid.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const step = cards.length ? cards[0].offsetWidth + gap : inner;
  const perView = Math.max(1, Math.round((inner + gap) / step));
  return { step, perView };
}
function updateCarousel() {
  const n = cards.length;
  const { step, perView } = carouselMetrics();
  const max = galleryGrid.scrollWidth - galleryGrid.clientWidth;
  const all = n <= perView || max <= 2;
  carPrev.hidden = carNext.hidden = all;
  const first = Math.min(Math.round(galleryGrid.scrollLeft / step), Math.max(0, n - perView));
  const last = Math.min(n, first + perView);
  carPrev.disabled = galleryGrid.scrollLeft <= 2;
  carNext.disabled = last >= n || galleryGrid.scrollLeft >= max - 2;
  galleryCount.textContent = all ? "" : first + 1 === last ? `${last} of ${n}` : `${first + 1}–${last} of ${n}`;
}
function slide(dir) {
  const { step, perView } = carouselMetrics();
  galleryGrid.scrollBy({ left: dir * step * perView, behavior: reduceMotion ? "instant" : "smooth" });
}
carPrev.addEventListener("click", () => slide(-1));
carNext.addEventListener("click", () => slide(1));
galleryGrid.addEventListener("scroll", updateCarousel, { passive: true });
window.addEventListener("resize", updateCarousel);
window.addEventListener("load", updateCarousel);
updateCarousel();

// Hide the whole section (and links to it) if the gallery list is empty
if (galleryItems.length === 0) {
  gallerySection.hidden = true;
  document.querySelectorAll('a[href="#gallery"]').forEach((a) => (a.hidden = true));
}

// ---------- Lightbox (full-size photo viewer) ----------
// Arrows move through all the photos.
const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector(".lb-img");
const lbCaption = lightbox.querySelector(".lb-caption");
const lbCount = lightbox.querySelector(".lb-count");
const lbPrev = lightbox.querySelector(".lb-prev");
const lbNext = lightbox.querySelector(".lb-next");
let lbList = [];
let lbIndex = 0;
const lbMedia = lightbox.querySelector(".lb-media");
const lbVeil = makeVeil(() => { setRevealed(lbList[lbIndex], true); lbHide.focus(); });
const lbHide = makeHideBtn(() => { setRevealed(lbList[lbIndex], false); lbVeil.querySelector(".veil-btn").focus(); });
lbMedia.append(lbVeil, lbHide);
function updateLbVeil(item) {
  const veiled = item.sensitive && !revealed.has(item.index);
  lbMedia.classList.toggle("veiled", veiled);
  lbHide.hidden = !item.sensitive || veiled;
}
let lastFocus = null;

function showLightbox(i) {
  lbIndex = (i + lbList.length) % lbList.length;
  const item = lbList[lbIndex];
  const thumb = cards[item.index].querySelector("img");
  lbImg.src = thumb.src;
  lbImg.alt = item.caption;
  lbCaption.textContent = item.group && item.caption ? `${item.group}: ${item.caption}` : item.group || item.caption;
  lbCount.textContent = lbList.length > 1 ? `${lbIndex + 1} / ${lbList.length}` : "";
  updateLbVeil(item);
}
function openLightbox(item) {
  lastFocus = document.activeElement;
  lbList = galleryItems;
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
