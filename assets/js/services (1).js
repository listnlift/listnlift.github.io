"use strict";
/* Service detail popups. Content comes from the hidden .detail block inside each service card in index.html. */
(function () {
  const dlg = document.getElementById("svc-modal");
  if (!dlg) return;
  const root = document.documentElement;
  let current = "";
  const open = (card) => {
    current = card.querySelector("h3").textContent.trim();
    dlg.querySelector("#svc-title").textContent = current;
    dlg.querySelector(".modal-intro").textContent = card.querySelector(".detail p").textContent;
    dlg.querySelector(".modal-list").innerHTML = card.querySelector(".detail ul").innerHTML;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    root.classList.add("no-scroll");
    dlg.querySelector(".modal-body").scrollTop = 0;
  };
  const close = () => { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); root.classList.remove("no-scroll"); };
  document.querySelectorAll(".card[data-service]").forEach((c) => {
    c.addEventListener("click", () => open(c));
    c.addEventListener("pointermove", (e) => {            // green spotlight follows the cursor
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });   // click on backdrop
  dlg.addEventListener("close", () => root.classList.remove("no-scroll"));
  dlg.querySelector(".modal-close").addEventListener("click", close);
  dlg.querySelector("#svc-close").addEventListener("click", close);
  dlg.querySelector("#svc-enquire").addEventListener("click", () => {
    close();
    const sel = document.querySelector("#contact-form select[name=service]");
    if (sel) [...sel.options].forEach((o) => { if (o.textContent.trim() === current) sel.value = o.value || o.textContent; });
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => { const n = document.getElementById("name"); if (n) n.focus({ preventScroll: true }); }, 700);
  });
})();
