/* Optional reading-order switch. All questions remain readable without JS. */
(function () {
  "use strict";
  const page = document.querySelector(".gt-examinations");
  if (!page) return;
  const controls = page.querySelector(".ex-views");
  const subject = page.querySelector("#ex-by-subject");
  const essay = page.querySelector("#ex-by-essay");
  if (!controls || !subject || !essay) return;
  const buttons = [...controls.querySelectorAll("[data-ex-view]")];
  function setView(view) {
    subject.hidden = view !== "subject";
    essay.hidden = view !== "essay";
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.exView === view)));
  }
  function syncHash() {
    const hash = location.hash.slice(1);
    if (!hash) return;
    const target = document.getElementById(hash);
    if (!target || !page.contains(target)) return;
    setView(essay.contains(target) ? "essay" : "subject");
    requestAnimationFrame(() => target.scrollIntoView({block: "start"}));
  }
  buttons.forEach(button => button.addEventListener("click", () => setView(button.dataset.exView)));
  controls.hidden = false;
  window.addEventListener("hashchange", syncHash);
  syncHash();
})();
