/* Landing pages: pick the moments, then carry the selection into the writer */
(function () {
  "use strict";
  const LDG = window.LDG;
  const { $, $$ } = LDG;

  LDG.ready(() => {
    const themeKey = document.body.dataset.theme || "open";
    const theme = LDG.THEMES[themeKey] || LDG.THEMES.open;
    const grid = $("#momentGrid");
    if (!grid) return;

    const audience = LDG.currentAudience();
    const moments = LDG.momentsFor(audience);

    const barCount = $("#momentCount");
    const hint = $("#momentHint");
    const startBtn = $("#startBtn");
    const startLabel = $("#startLabel");
    const max = 10;
    const min = 1;

    const draft = LDG.loadDraft(themeKey);
    const initial = Array.isArray(draft && draft.moments)
      ? draft.moments.filter((id) => moments.some((m) => m.id === id))
      : [];
    if (!initial.length && moments.length) initial.push(moments[0].id);
    const selected = new Set(initial.slice(0, max));

    function cardMarkup(moment) {
      const n = moments.indexOf(moment) + 1;
      return `
        <button class="moment${selected.has(moment.id) ? " is-selected" : ""}" type="button"
                data-moment="${moment.id}" aria-pressed="${selected.has(moment.id)}">
          <span class="moment-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <span class="mom-stamp">${LDG.stampHTML(theme.stampTop, theme.stampBottom, String(n).padStart(2, "0"), "is-sm")}</span>
          <span class="moment-env" aria-hidden="true">
            <span class="env-body"></span>
            <span class="env-flap"></span>
            <span class="env-heart">♥</span>
          </span>
          <span class="moment-copy"><span class="moment-pre">Open when</span><span class="moment-name">${LDG.esc(moment.label)}</span></span>
        </button>`;
    }

    function render() {
      grid.innerHTML = moments.map(cardMarkup).join("");
      grid.querySelectorAll(".moment").forEach((btn) => {
        btn.addEventListener("click", () => toggle(btn.dataset.moment));
      });
      update();
    }

    function toggle(id) {
      const card = grid.querySelector(`[data-moment="${id}"]`);
      if (selected.has(id)) {
        selected.delete(id);
        card.classList.remove("is-selected");
        card.setAttribute("aria-pressed", "false");
      } else {
        if (selected.size >= max) {
          LDG.showToast("Ten letters is the limit — any more and the envelopes get jealous.");
          return;
        }
        selected.add(id);
        card.classList.add("is-selected");
        card.setAttribute("aria-pressed", "true");
      }
      update();
    }

    function update() {
      const n = selected.size;
      barCount.textContent = String(n);
      if (n === 0) {
        hint.textContent = "Pick at least one moment. One letter is a lovely start.";
        startBtn.disabled = true;
        startLabel.textContent = "Choose a moment";
      } else {
        hint.textContent = n === max
          ? "A full set. They're going to need a bigger shelf."
          : n === 1
            ? "One letter is enough. Add more whenever you like."
            : "Lovely. You can change these while you write.";
        startBtn.disabled = false;
        startLabel.textContent = draft && draft.letters && Object.keys(draft.letters).length
          ? "Continue writing"
          : `Continue with ${n} ${n === 1 ? "letter" : "letters"}`;
      }
    }

    function go() {
      if (selected.size < min) return;
      LDG.saveAudience(audience);
      const url = `${theme.pageBase}write/?moments=${Array.from(selected).join(",")}&aud=${audience}`;
      location.href = url;
    }

    render();
    startBtn.addEventListener("click", go);

    $$("[data-start]").forEach((el) => {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        LDG.scrollToEl($("#moments"));
        const first = grid.querySelector(".moment");
        if (first) setTimeout(() => first.focus({ preventScroll: true }), 500);
      });
    });

    $$("[data-go-write]").forEach((el) => {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        if (selected.size >= min) go();
        else {
          LDG.scrollToEl($("#moments"));
          LDG.showToast("Choose at least one moment first.");
        }
      });
    });

    // hero postmark date
    const postDate = $("#postDate");
    if (postDate) {
      const now = new Date();
      postDate.textContent = now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();
    }
  });
})();
