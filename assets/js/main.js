"use strict";
/* ====== SITE SETTINGS: fill these in. Nothing is invented; empty values are handled gracefully. ====== */
const CONFIG = {
  whatsappNumber: "917023729421",   // digits only with country code, e.g. "91XXXXXXXXXX". Empty = WhatsApp opens its contact picker.
  formEndpoint: "",     // e.g. a Formspree URL "https://formspree.io/f/xxxxxxx". Empty = inquiry is sent via WhatsApp.
  social: { instagram: "https://www.instagram.com/list.n.lift?fqnt=MWxsOTAxMzNwNHlydA%3D%3D&utm_source=qr", facebook: "https://www.facebook.com/people/List-N-Lift/61592805955067/?mibextid=wwXIfr&rdid=pkAHIeyoBCqdBoo9&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Ed1MPUhK2%2F%3Fmibextid%3DwwXIfr", linkedin: "", youtube: "youtube.com/@list-n-lift?si=ALYcKkknANhe2sLT&themeRefresh=1" } // full profile URLs. Empty = icon is hidden.
};

const $ = (s, r = document) => r.querySelector(s);
const waLink = (text) =>
  `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

/* Mobile navigation */
const toggle = $(".nav-toggle"), nav = $("#nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
});

/* Header shadow on scroll */
const header = $(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

/* Footer year + social links */
$("#year").textContent = new Date().getFullYear();
document.querySelectorAll("[data-social]").forEach((a) => {
  const url = CONFIG.social[a.dataset.social];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  else a.parentElement.hidden = true;
});
if (![...document.querySelectorAll("[data-social]")].some((a) => a.href)) $(".social").hidden = true;

/* Scroll reveal for the services grid only */
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".card").forEach((c, i) => { c.style.setProperty("--d", (i % 3) * 80 + "ms"); io.observe(c); });
} else document.querySelectorAll(".card").forEach((c) => c.classList.add("in"));

/* Contact form */
const form = $("#contact-form"), status = $("#form-status");
const say = (msg, ok) => { status.textContent = msg; status.className = "form-status " + (ok ? "ok" : "err"); };
const message = () => {
  const d = Object.fromEntries(new FormData(form));
  return ["Hello List-N-Lift, I'd like to enquire about your services.",
    `Name: ${d.name || "-"}`, `Phone: ${d.phone || "-"}`, d.email ? `Email: ${d.email}` : "",
    `Service: ${d.service || "-"}`, d.message ? `Details: ${d.message}` : ""].filter(Boolean).join("\n");
};
const valid = () => {
  if (form.checkValidity()) return true;
  form.reportValidity(); say("Please fill in the highlighted fields.", false); return false;
};

$("#wa-send").addEventListener("click", () => {
  if (!valid()) return;
  window.open(waLink(message()), "_blank", "noopener");
  say("Opening WhatsApp with your inquiry…", true);
});
$("#wa-float").href = waLink("Hello List-N-Lift, I'd like to know more about your services.");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!valid()) return;
  if (!CONFIG.formEndpoint) {
    window.open(waLink(message()), "_blank", "noopener");
    return say("Email delivery isn’t set up yet, so we opened WhatsApp with your inquiry. Press send there to reach us.", true);
  }
  const btn = form.querySelector("[type=submit]"); btn.disabled = true; say("Sending…", true);
  try {
    const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
    if (!r.ok) throw new Error();
    form.reset(); say("Thanks. Your inquiry has been sent and we’ll get back to you.", true);
  } catch { say("Sending failed. Please try again, or use the WhatsApp button.", false); }
  btn.disabled = false;
});
