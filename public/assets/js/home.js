/* Home page: audience tabs set the moments used by the letter builder */
(function () {
  "use strict";
  const LDG = window.LDG;
  const { $, $$ } = LDG;

  LDG.ready(() => {
    const tabs = $$(".wp-tab[data-aud]");
    const note = $("#audNote");
    if (!tabs.length) return;

    const notes = {
      all: "Showing <b>all gifts</b>. Choose <b>For Friends</b> or <b>For Couples</b> to set the moments in the letter builder.",
      friends: "Showing gifts for <b>friends</b>. The letter builder will offer friendship moments — including a poem and a little randomness.",
      couples: "Showing gifts for <b>couples</b>. The letter builder will offer the moments you'd send across the miles.",
    };

    function setLinks(aud) {
      $$("[data-aud-link]").forEach((link) => {
        const base = link.getAttribute("href").split("?")[0];
        link.setAttribute("href", aud === "all" ? base : `${base}?aud=${aud}`);
      });
    }

    function apply(aud, persist) {
      const value = LDG.normalizeAudience(aud);
      if (persist) LDG.saveAudience(value);
      tabs.forEach((tab) => {
        const on = tab.dataset.aud === value;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
      });
      if (note) note.innerHTML = notes[value];
      setLinks(value);
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => apply(tab.dataset.aud, true));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const next = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        apply(next.dataset.aud, true);
        next.focus();
      });
    });

    apply(LDG.savedAudience(), false);
  });
})();
