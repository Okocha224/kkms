// =========================================================
// Petit script du site : menu mobile, en-tête au défilement,
// apparition des blocs, et formulaire qui ouvre WhatsApp.
// =========================================================

const WHATSAPP_NUMBER = "224624393910";

// 1. Menu mobile (bouton « burger »)
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const header = document.getElementById("header");

function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  nav.classList.toggle("is-open", open);
  header.classList.toggle("is-open", open);
}

burger.addEventListener("click", () => {
  setMenu(burger.getAttribute("aria-expanded") !== "true");
});

// Fermer le menu quand on clique sur un lien ou qu'on appuie sur Échap
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// 2. En-tête qui devient foncé quand on descend
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 3. Apparition douce des blocs quand ils entrent à l'écran
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}

// 4. Formulaire de devis → message WhatsApp pré-rempli
const form = document.getElementById("devis-form");

function showError(input, errorId, show) {
  input.setAttribute("aria-invalid", String(show));
  const err = document.getElementById(errorId);
  err.hidden = !show;
  if (show) input.setAttribute("aria-describedby", errorId);
  else input.removeAttribute("aria-describedby");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nom = form.nom;
  const tel = form.tel;
  const nomOk = nom.value.trim().length >= 2;
  const telOk = tel.value.replace(/\D/g, "").length >= 8;

  showError(nom, "nom-err", !nomOk);
  showError(tel, "tel-err", !telOk);

  if (!nomOk) return nom.focus();
  if (!telOk) return tel.focus();

  const message =
    `Bonjour KKMS, je souhaite un devis de nettoyage.\n\n` +
    `• Nom : ${nom.value.trim()}\n` +
    `• Téléphone : ${tel.value.trim()}\n` +
    `• Type de locaux : ${form.type.value}\n` +
    (form.msg.value.trim() ? `• Besoin : ${form.msg.value.trim()}\n` : "");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

// 5. Année automatique dans le pied de page
document.getElementById("annee").textContent = new Date().getFullYear();
