/* Kitty card — the create flow */
(function () {
  "use strict";

  const LDG = window.LDG;
  const K = LDG.KITTY;
  const { $, $$, esc } = LDG;

  LDG.ready(function () {
    const els = {
      steps: [$("#step1"), $("#step2"), $("#step3"), $("#step4")],
      dots: $$("#dots i"),
      backBtn: $("#backBtn"),
      backLabel: $("#backLabel"),
      occGrid: $("#occGrid"),
      customRow: $("#customRow"),
      customInput: $("#customInput"),
      customGo: $("#customGo"),
      step2Chip: $("#step2Chip"),
      step2Emoji: $("#step2Emoji"),
      step2Label: $("#step2Label"),
      toInput: $("#toInput"),
      fromInput: $("#fromInput"),
      toMsgBtn: $("#toMsgBtn"),
      chipEmoji: $("#chipEmoji"),
      chipLabel: $("#chipLabel"),
      forChip: $("#forChip"),
      msgInput: $("#msgInput"),
      count: $("#count"),
      msgError: $("#msgError"),
      previewBtn: $("#previewBtn"),
      liveCard: $("#liveCard"),
      asidePreviewBtn: $("#asidePreviewBtn"),
      themeStrip: $("#themeStrip"),
      themeNote: $("#themeNote"),
      songRow: $("#songRow"),
      songBtn: $("#songBtn"),
      songBody: $("#songBody"),
      songInput: $("#songInput"),
      songSave: $("#songSave"),
      songHint: $("#songHint"),
      songSaved: $("#songSaved"),
      ideasRow: $("#ideasRow"),
      ideasBtn: $("#ideasBtn"),
      ideasBody: $("#ideasBody"),
      ideaList: $("#ideaList"),
      themeRow: $("#themeRow"),
      themeBtn: $("#themeBtn"),
      themeBody: $("#themeBody"),
      howRow: $("#howRow"),
      howBtn: $("#howBtn"),
      howBody: $("#howBody"),
      readyBtn: $("#readyBtn"),
      readyCard: $("#readyCard"),
      readyEmoji: $("#readyEmoji"),
      readyOcc: $("#readyOcc"),
      readySub: $("#readySub"),
      playBtn: $("#playBtn"),
      playLabel: $("#playLabel"),
      dateRow: $("#dateRow"),
      dateInput: $("#dateInput"),
      buyBtn: $("#buyBtn"),
      paidBox: $("#paidBox"),
      paidSub: $("#paidSub"),
      giftLink: $("#giftLink"),
      copyLink: $("#copyLink"),
      openPreview: $("#openPreview"),
      previewModal: $("#previewModal"),
      modalCard: $("#modalCard"),
      modalReplay: $("#modalReplay"),
      modalTitle: $("#modalTitle"),
    };

    const state = {
      step: 1,
      aud: LDG.currentAudience(),
      occ: "just-because",
      customOccasion: "",
      to: "",
      from: "",
      msg: "",
      th: "default",
      song: null,
      timing: "link",
      date: "",
      paid: false,
      link: "",
    };

    function todayISO() {
      const d = new Date();
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      return d.toISOString().slice(0, 10);
    }

    function persist() {
      LDG.saveDraft("kitty", {
        aud: state.aud,
        occ: state.occ,
        customOccasion: state.customOccasion,
        to: state.to,
        from: state.from,
        msg: state.msg,
        th: state.th,
        song: state.song,
        timing: state.timing,
        date: state.date,
      });
    }

    function occLabel() {
      if (state.customOccasion) return state.customOccasion;
      const found = K.byId(state.occ);
      return (found && found.label) || "Just because";
    }

    function occEmoji() {
      if (state.customOccasion) return "✏️";
      const found = K.byId(state.occ);
      return (found && found.emoji) || "💗";
    }

    function previewGift() {
      return {
        aud: state.aud,
        occ: state.customOccasion ? "custom" : state.occ,
        customOccasion: state.customOccasion,
        th: state.th,
        to: state.to || "Mia",
        from: state.from || "Sam",
        msg: state.msg.trim() || "Your words will land here, one at a time.",
      };
    }

    function finalGift() {
      return {
        aud: state.aud,
        occ: state.customOccasion ? "custom" : state.occ,
        customOccasion: state.customOccasion,
        occLabel: occLabel(),
        th: state.th,
        to: state.to,
        from: state.from,
        msg: state.msg.trim(),
        song: state.song,
      };
    }

    /* ---------------------------------------------------------- steps */
    function showStep(n) {
      state.step = n;
      els.steps.forEach((el, i) => {
        if (el) el.hidden = i !== n - 1;
      });
      els.dots.forEach((dot, i) => {
        dot.classList.toggle("is-on", i < n);
        dot.classList.toggle("is-now", i === n - 1);
      });
      els.backLabel.textContent = n === 1 ? "All gifts" : "Back";
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      if (n === 2) {
        setTimeout(() => (state.to ? els.fromInput : els.toInput).focus(), 120);
      }
      if (n === 3) {
        setTimeout(() => els.msgInput.focus(), 160);
      }
      if (n === 4) renderReady();
    }

    els.backBtn.addEventListener("click", function () {
      if (state.step === 1) {
        window.location.href = "/kitty-card/";
        return;
      }
      showStep(state.step - 1);
    });

    /* ---------------------------------------------------------- step 1 */
    function renderOccasions() {
      els.occGrid.innerHTML =
        K.occasionButtons(state.customOccasion ? "" : state.occ) +
        `<button class="k-occ-btn is-custom${state.customOccasion ? " is-sel" : ""}" type="button" id="occCustom" data-custom="1">
          <span class="emoji" aria-hidden="true">✏️</span>
          <span>Write your own occasion</span>
        </button>`;
    }

    els.occGrid.addEventListener("click", function (e) {
      const customBtn = e.target.closest("[data-custom]");
      if (customBtn) {
        els.customRow.hidden = false;
        els.customInput.focus();
        return;
      }
      const btn = e.target.closest("[data-occ]");
      if (!btn) return;
      state.occ = btn.dataset.occ;
      state.customOccasion = "";
      persist();
      updateChips();
      showStep(2);
    });

    els.customInput.addEventListener("input", function () {
      if (els.customInput.value.trim()) {
        state.customOccasion = els.customInput.value.trim();
        state.occ = "custom";
        updateChips();
      }
    });

    els.customGo.addEventListener("click", function () {
      const value = els.customInput.value.trim();
      if (!value) {
        els.customInput.focus();
        LDG.showToast("Give the occasion a name first.");
        return;
      }
      state.customOccasion = value;
      state.occ = "custom";
      persist();
      renderOccasions();
      updateChips();
      showStep(2);
    });

    els.customInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        els.customGo.click();
      }
    });

    function updateChips() {
      const label = occLabel();
      els.step2Emoji.textContent = occEmoji();
      els.step2Label.textContent = label;
      els.chipEmoji.textContent = occEmoji();
      els.chipLabel.textContent = label;
      els.forChip.textContent = `For ${LDG.firstName(state.to || "Mia")}, from ${state.from || "Sam"}`;
      els.readyEmoji.textContent = occEmoji();
      els.readyOcc.textContent = label;
    }

    /* ---------------------------------------------------------- step 2 */
    function stepTwo() {
      const to = els.toInput.value.trim();
      const from = els.fromInput.value.trim();
      if (!to) {
        LDG.showToast("Whose name goes at the top?");
        els.toInput.focus();
        return;
      }
      if (!from) {
        LDG.showToast("And who is it from?");
        els.fromInput.focus();
        return;
      }
      state.to = to;
      state.from = from;
      persist();
      updateChips();
      updatePlaceholders();
      showStep(3);
      renderLive();
    }

    els.toMsgBtn.addEventListener("click", stepTwo);
    els.toInput.addEventListener("input", function () {
      state.to = els.toInput.value.trim();
      updateChips();
      persist();
    });
    els.fromInput.addEventListener("input", function () {
      state.from = els.fromInput.value.trim();
      updateChips();
      persist();
    });
    [els.toInput, els.fromInput].forEach((input) => {
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          stepTwo();
        }
      });
    });

    function updatePlaceholders() {
      els.msgInput.placeholder = `Write a message for ${LDG.firstName(state.to || "them")}…`;
      els.playLabel.textContent = `See how ${LDG.firstName(state.to || "they")} will open it`;
      els.modalTitle.textContent = `What ${LDG.firstName(state.to || "they")} sees`;
      els.buyBtn.textContent = `Send it to ${LDG.firstName(state.to || "them")} · Free`;
    }

    /* ---------------------------------------------------------- step 3 */
    function updateCount() {
      const len = els.msgInput.value.length;
      els.count.textContent = `${len}/300`;
      els.msgError.hidden = len === 0 || LDG.wordCount(els.msgInput.value) >= 1;
      els.msgInput.classList.toggle("is-error", !els.msgError.hidden);
    }

    els.msgInput.addEventListener("input", function () {
      state.msg = els.msgInput.value;
      updateCount();
      renderLive();
      persist();
    });

    els.msgInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        els.readyBtn.click();
      }
    });

    function renderLive() {
      K.renderCard(els.liveCard, previewGift());
    }

    function themeStrip() {
      els.themeStrip.innerHTML = K.THEMES.map(
        (t) => `<button class="k-theme${t.id === state.th ? " is-sel" : ""}" type="button" data-theme="${t.id}" title="${esc(t.note)}">
          <span class="k-theme-thumb t-${t.id}"><i></i></span>
          <span class="k-theme-name">${esc(t.name)}</span>
        </button>`
      ).join("");
      const theme = K.themeById(state.th);
      els.themeNote.textContent = theme.note;
    }

    els.themeStrip.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-theme]");
      if (!btn) return;
      state.th = btn.dataset.theme;
      $$(".k-theme", els.themeStrip).forEach((b) => b.classList.toggle("is-sel", b === btn));
      els.themeNote.textContent = K.themeById(state.th).note;
      renderLive();
      persist();
    });

    function toggleRow(row, body, btn, force) {
      const open = typeof force === "boolean" ? force : body.hidden;
      body.hidden = !open;
      row.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    }

    els.songBtn.addEventListener("click", function () {
      toggleRow(els.songRow, els.songBody, els.songBtn);
      if (!els.songBody.hidden) els.songInput.focus();
    });
    els.themeBtn.addEventListener("click", function () {
      toggleRow(els.themeRow, els.themeBody, els.themeBtn);
    });
    els.ideasBtn.addEventListener("click", function () {
      toggleRow(els.ideasRow, els.ideasBody, els.ideasBtn);
    });
    els.howBtn.addEventListener("click", function () {
      toggleRow(els.howRow, els.howBody, els.howBtn);
    });

    els.songSave.addEventListener("click", function () {
      const raw = els.songInput.value.trim();
      if (!raw) {
        els.songInput.focus();
        return;
      }
      const song = LDG.parseSongLink(raw);
      if (!song) {
        LDG.showToast("That doesn't look like a link. Try Spotify or YouTube.");
        els.songInput.focus();
        return;
      }
      state.song = song;
      persist();
      els.songInput.value = "";
      els.songHint.hidden = true;
      els.songSaved.hidden = false;
      const label = song.provider === "spotify" ? `Spotify ${song.type}` : song.provider === "youtube" ? "YouTube" : "a link";
      els.songSaved.innerHTML = `Added: ${esc(label)} · <button type="button" id="songRemove" style="text-decoration:underline">Remove</button>`;
      $("#songRemove").addEventListener("click", function () {
        state.song = null;
        persist();
        els.songSaved.hidden = true;
        els.songHint.hidden = false;
        els.songSaved.innerHTML = "";
      });
      LDG.showToast("Song added. It will wait under the card.");
    });

    $(".k-row-body", els.songRow) &&
      els.songInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          els.songSave.click();
        }
      });

    function renderIdeas() {
      const ideas = K.starterList({ occ: state.customOccasion ? "custom" : state.occ });
      els.ideaList.innerHTML = ideas
        .map((text) => `<button class="k-idea" type="button">${esc(text)}</button>`)
        .join("");
    }

    els.ideaList.addEventListener("click", function (e) {
      const btn = e.target.closest(".k-idea");
      if (!btn) return;
      els.msgInput.value = btn.textContent;
      state.msg = els.msgInput.value;
      updateCount();
      renderLive();
      persist();
      LDG.showToast("Borrowed. Make it sound like you.");
      els.msgInput.focus();
    });

    els.readyBtn.addEventListener("click", function () {
      const text = els.msgInput.value.trim();
      if (LDG.wordCount(text) < 2) {
        els.msgError.hidden = false;
        els.msgInput.classList.add("is-error");
        els.msgInput.focus();
        LDG.showToast("Give it a few words first — even three will do.");
        return;
      }
      state.msg = text;
      persist();
      updateChips();
      updatePlaceholders();
      showStep(4);
    });

    /* ---------------------------------------------------------- step 4 */
    function renderReady() {
      K.renderCard(els.readyCard, finalGift(), { big: true });
      updateChips();
      updatePlaceholders();
      const words = LDG.wordCount(state.msg);
      els.readySub.textContent = `${K.themeById(state.th).name} · ${words} ${words === 1 ? "word" : "words"} · from ${state.from || "you"}`;
      els.dateInput.min = todayISO();
      if (!els.dateInput.value) {
        const d = new Date();
        d.setDate(d.getDate() + 7);
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        els.dateInput.value = d.toISOString().slice(0, 10);
      }
      els.dateRow.hidden = state.timing !== "date";
      $$("[data-choice]").forEach((b) => b.classList.toggle("is-sel", b.dataset.choice === state.timing));
    }

    $$("[data-choice]").forEach((btn) => {
      btn.addEventListener("click", function () {
        state.timing = btn.dataset.choice;
        $$("[data-choice]").forEach((b) => b.classList.toggle("is-sel", b === btn));
        els.dateRow.hidden = state.timing !== "date";
        if (state.timing === "date") {
          setTimeout(() => els.dateInput.focus(), 80);
        }
        persist();
      });
    });

    els.dateInput.addEventListener("change", function () {
      if (els.dateInput.value < todayISO()) {
        LDG.showToast("Kitty can't travel backwards. Pick today or later.");
        els.dateInput.value = todayISO();
      }
      state.date = els.dateInput.value;
      persist();
    });

    /* preview modal -------------------------------------------------- */
    function openPreview() {
      K.renderCard(els.modalCard, previewGift(), { big: true });
      els.previewModal.classList.add("is-open");
      els.previewModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("k-locked");
      const card = $(".k-card", els.modalCard);
      setTimeout(() => card && card.classList.add("is-playing"), 60);
      setTimeout(() => $("#previewModal [data-close-modal]").focus(), 220);
    }

    function closePreview() {
      els.previewModal.classList.remove("is-open");
      els.previewModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("k-locked");
    }

    els.previewBtn.addEventListener("click", openPreview);
    els.asidePreviewBtn.addEventListener("click", openPreview);
    els.playBtn.addEventListener("click", openPreview);
    $$("[data-close-modal]").forEach((b) => b.addEventListener("click", closePreview));
    els.previewModal.addEventListener("click", function (e) {
      if (e.target === els.previewModal) closePreview();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && els.previewModal.classList.contains("is-open")) closePreview();
    });
    els.modalReplay.addEventListener("click", function () {
      const card = $(".k-card", els.modalCard);
      if (!card) return;
      card.classList.remove("is-playing");
      void card.offsetWidth;
      card.classList.add("is-playing");
    });

    /* checkout ------------------------------------------------------- */
    els.buyBtn.addEventListener("click", async function () {
      if (state.step !== 4) return;
      if (state.timing === "date" && !els.dateInput.value) {
        LDG.showToast("Pick the day Kitty should deliver it.");
        els.dateInput.focus();
        return;
      }
      state.date = state.timing === "date" ? els.dateInput.value : "";
      els.buyBtn.disabled = true;
      const oldLabel = els.buyBtn.textContent;
      els.buyBtn.textContent = "Sealing the envelope…";
      try {
        const payload = {
          v: 1,
          k: "kitty",
          aud: state.aud,
          occ: state.customOccasion ? "custom" : state.occ,
          occLabel: occLabel(),
          th: state.th,
          to: state.to || "you",
          from: state.from || "me",
          msg: state.msg.trim(),
          made: new Date().toISOString().slice(0, 10),
          live: state.timing === "date" ? state.date : "now",
          song: state.song
            ? {
                u: state.song.url,
                p: state.song.provider,
                t: state.song.type,
                i: state.song.id,
                n: "",
              }
            : null,
        };
        const code = await LDG.packGift(payload);
        state.link = `${location.origin}/kitty-card/open/#k=${code}`;
        state.paid = true;
        els.paidBox.hidden = false;
        els.giftLink.value = state.link;
        els.openPreview.href = state.link;
        els.paidSub.textContent =
          state.timing === "date"
            ? `Kitty will keep it safe until ${new Date(state.date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long" })}. The link will show a little waiting screen.`
            : "Kitty has the card. Send them the link, or keep it safe for the right moment.";
        els.buyBtn.textContent = "Sent · your link is ready";
        els.buyBtn.disabled = true;
        persist();
        els.paidBox.scrollIntoView({ behavior: "smooth", block: "center" });
        LDG.showToast("Sealed. Your private card link is ready.");
      } catch (err) {
        els.buyBtn.disabled = false;
        els.buyBtn.textContent = oldLabel;
        LDG.showToast("Something went wrong making the link. Try again.");
      }
    });

    /* A click selects the whole link, so a manual copy never loses the end. */
    els.giftLink.addEventListener("focus", () => els.giftLink.select());
    els.giftLink.addEventListener("click", () => els.giftLink.select());

    els.copyLink.addEventListener("click", async function () {
      if (!els.giftLink.value) return;
      try {
        await navigator.clipboard.writeText(els.giftLink.value);
      } catch (err) {
        els.giftLink.select();
        document.execCommand("copy");
      }
      els.copyLink.textContent = "Copied";
      setTimeout(() => (els.copyLink.textContent = "Copy"), 1800);
      LDG.showToast("Link copied. Go make someone's day.");
    });

    /* ---------------------------------------------------------- init */
    if (LDG.freshNavigation && LDG.freshNavigation()) LDG.clearDraft("kitty");
    const draft = LDG.loadDraft("kitty");
    if (draft && typeof draft === "object") {
      state.aud = draft.aud ? LDG.normalizeAudience(draft.aud) : state.aud;
      state.occ = draft.occ === "custom" ? "custom" : (K.byId(draft.occ) ? draft.occ : state.occ);
      state.customOccasion = typeof draft.customOccasion === "string" ? draft.customOccasion : "";
      state.to = typeof draft.to === "string" ? draft.to : "";
      state.from = typeof draft.from === "string" ? draft.from : "";
      state.msg = typeof draft.msg === "string" ? draft.msg.slice(0, 300) : "";
      state.th = K.themeById(draft.th).id;
      state.song = draft.song && typeof draft.song === "object" && draft.song.url ? draft.song : null;
      state.timing = draft.timing === "date" ? "date" : "link";
      state.date = typeof draft.date === "string" ? draft.date : "";
    }

    const params = new URLSearchParams(location.search);
    const occasionParam = params.get("occasion");
    let jumpToNames = false;
    if (occasionParam === "custom") {
      const label = (params.get("label") || "").trim();
      if (label) {
        state.customOccasion = label.slice(0, 42);
        state.occ = "custom";
        jumpToNames = true;
      }
    } else if (occasionParam && K.byId(occasionParam)) {
      state.occ = occasionParam;
      state.customOccasion = "";
      jumpToNames = true;
    }

    renderOccasions();
    if (state.customOccasion) {
      els.customRow.hidden = false;
      els.customInput.value = state.customOccasion;
    }
    themeStrip();
    renderIdeas();
    updateChips();
    els.toInput.value = state.to;
    els.fromInput.value = state.from;
    els.msgInput.value = state.msg;
    els.dateInput.value = state.date;
    updateCount();
    renderLive();
    if (state.song) {
      els.songHint.hidden = true;
      els.songSaved.hidden = false;
      const label = state.song.provider === "spotify" ? `Spotify ${state.song.type}` : state.song.provider === "youtube" ? "YouTube" : "a link";
      els.songSaved.innerHTML = `Added: ${esc(label)} · <button type="button" id="songRemove" style="text-decoration:underline">Remove</button>`;
      $("#songRemove").addEventListener("click", function () {
        state.song = null;
        persist();
        els.songSaved.hidden = true;
        els.songHint.hidden = false;
        els.songSaved.innerHTML = "";
      });
    }
    updatePlaceholders();

    if (jumpToNames) {
      showStep(2);
    } else {
      showStep(1);
    }
    persist();
  });
})();
