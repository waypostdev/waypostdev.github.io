/* Kitty card — opening the card, song, replay and reply */
(function () {
  "use strict";

  const LDG = window.LDG;
  const K = LDG.KITTY;
  const { $ } = LDG;

  function parseHash() {
    if (LDG.parseGiftCode) return LDG.parseGiftCode("k");
    const raw = (location.hash || "").replace(/^#/, "");
    if (!raw) return "";
    return new URLSearchParams(raw).get("k") || "";
  }

  function todayISO() {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  }

  function formatDay(iso) {
    const d = new Date(iso + "T12:00:00");
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  }

  function normalizeGift(g) {
    if (!g || typeof g !== "object") return null;
    const custom = g.occ === "custom" || (!g.occ && g.customOccasion);
    return {
      occ: custom ? "custom" : String(g.occ || "just-because"),
      customOccasion: custom ? String(g.customOccasion || g.occLabel || "") : "",
      occLabel: String(g.occLabel || ""),
      aud: LDG.normalizeAudience(g.aud),
      th: K.themeById(g.th).id,
      to: String(g.to || "you"),
      from: String(g.from || "me"),
      msg: String(g.msg || ""),
      made: String(g.made || ""),
      live: String(g.live || "now"),
      song: g.song && typeof g.song === "object" && g.song.u ? g.song : null,
    };
  }

  function fillPetals(el, count) {
    if (!el) return;
    let html = "";
    for (let i = 0; i < count; i += 1) {
      const x = (i * 37 + 8) % 100;
      const delay = ((i * 1.9) % 11).toFixed(2);
      const dur = 9 + (i % 5) * 1.6;
      const size = 5 + (i % 3) * 3;
      const drift = ((i % 5) - 2) * 22;
      html += `<i class="k-petal k-petal--${i % 3 === 0 ? "dot" : "heart"}" style="--x:${x}%;--d:${delay}s;--t:${dur}s;--s:${size}px;--drift:${drift}px"></i>`;
    }
    el.innerHTML = html;
  }

  function burstConfetti(el) {
    if (!el) return;
    const colors = ["#f6b4c8", "#f8c9d8", "#e6d3f4", "#f3d594", "#fff1f4"];
    let html = "";
    for (let i = 0; i < 34; i += 1) {
      const x = (i * 29 + 7) % 100;
      const delay = ((i * 0.13) % 2.2).toFixed(2);
      const dur = 3 + ((i * 7) % 17) / 10;
      const size = 4 + (i % 4) * 2.2;
      const drift = ((i % 7) - 3) * 20;
      const rot = (i * 47) % 360;
      html += `<i class="k-confetti k-confetti--${i % 3 === 0 ? "dot" : "heart"}" style="--x:${x}%;--d:${delay}s;--t:${dur}s;--s:${size}px;--drift:${drift}px;--rot:${rot}deg;--c:${colors[i % colors.length]}"></i>`;
    }
    el.innerHTML = html;
    el.classList.remove("is-live");
    void el.offsetWidth;
    el.classList.add("is-live");
  }

  LDG.ready(async function () {
    const root = $("#giftRoot");
    const invalid = $("#invalidGift");
    const code = parseHash();

    let gift = null;
    if (code) {
      try {
        gift = normalizeGift(await LDG.unpackGift(code));
      } catch (err) {
        gift = null;
      }
    }

    if (!gift || !gift.msg) {
      if (root) root.hidden = true;
      if (invalid) invalid.hidden = false;
      return;
    }

    if (gift.th !== "default") document.body.classList.add("k-theme-" + gift.th);
    document.body.dataset.theme = gift.th;

    const toName = LDG.firstName(gift.to);
    const fromName = String(gift.from || "someone").trim();
    const sign = LDG.signOff(gift.aud);
    const occLabel = K.occasionLabel(gift);
    document.title = `For ${toName} — a kitty card`;

    const els = {
      gate: $("#gate"),
      gateTo: $("#gateTo"),
      gateFrom: $("#gateFrom"),
      gateSign: $("#gateSign"),
      gateNote: $("#gateNote"),
      gatePetals: $("#gatePetals"),
      openBtn: $("#openBtn"),
      waitBox: $("#waitBox"),
      waitDate: $("#waitDate"),
      waitText: $("#waitText"),
      stage: $("#stage"),
      cardScene: $("#cardScene"),
      stageCard: $("#stageCard"),
      confetti: $("#confetti"),
      stagePetals: $("#stagePetals"),
      sendName: $("#sendName"),
      songBox: $("#songBox"),
      songHead: $("#songHead"),
      songEmbed: $("#songEmbed"),
      replayBtn: $("#replayBtn"),
      replyBtn: $("#replyBtn"),
      footFrom: $("#footFrom"),
      footTo: $("#footTo"),
      replyModal: $("#replyModal"),
      replyForm: $("#replyForm"),
      replySuccess: $("#replySuccess"),
      replyBody: $("#replyBody"),
      replyFrom: $("#replyFrom"),
      replyToLine: $("#replyToLine"),
      replySeal: $("#replySeal"),
      replyLink: $("#replyLink"),
      copyReply: $("#copyReply"),
      openReply: $("#openReply"),
      replySendName: $("#replySendName"),
    };

    /* A click selects the whole reply link, so a manual copy never loses the end. */
    if (els.replyLink) {
      els.replyLink.addEventListener("focus", () => els.replyLink.select());
      els.replyLink.addEventListener("click", () => els.replyLink.select());
    }

    root.hidden = false;
    invalid.hidden = true;

    els.gateTo.textContent = toName;
    els.gateFrom.textContent = fromName;
    if (els.gateSign) els.gateSign.textContent = sign.card;
    els.sendName.textContent = fromName;
    fillPetals(els.gatePetals, 16);
    fillPetals(els.stagePetals, 10);
    els.footFrom.textContent = fromName;
    els.footTo.textContent = toName;

    /* card is built up front, hidden behind the gate */
    K.renderCard(els.stageCard, gift, { big: true, scene: true });

    if (gift.song) {
      const song = {
        provider: gift.song.p || "link",
        type: gift.song.t || "track",
        id: gift.song.i || "",
        url: gift.song.u,
      };
      els.songHead.textContent =
        song.provider === "spotify"
          ? "They left you a song on Spotify"
          : song.provider === "youtube"
            ? "They left you a song on YouTube"
            : "They left you a song";
      els.songEmbed.innerHTML = LDG.songEmbed(song);
      els.songBox.hidden = false;
    }

    /* chosen delivery day */
    const isFuture = /^\d{4}-\d{2}-\d{2}$/.test(gift.live) && gift.live > todayISO();
    if (isFuture) {
      els.openBtn.disabled = true;
      els.openBtn.classList.add("is-locked");
      els.gateNote.hidden = true;
      els.waitBox.hidden = false;
      els.waitDate.textContent = formatDay(gift.live);
      els.waitText.textContent = `${fromName} asked Kitty to keep this until then. The card will be waiting right here, exactly where it was left.`;
      const tap = $(".k-tap", els.openBtn);
      if (tap) tap.textContent = "Not yet";
    }

    let opened = false;

    function openCard() {
      if (isFuture || opened) return;
      opened = true;
      els.gate.classList.add("is-gone");
      els.openBtn.disabled = true;
      window.setTimeout(function () {
        els.gate.hidden = true;
        els.stage.hidden = false;
        els.stage.classList.add("is-in");
        requestAnimationFrame(function () {
          window.setTimeout(function () {
            els.stage.classList.add("is-out");
            const card = $(".k-card", els.stageCard);
            if (card) card.classList.add("is-playing");
            burstConfetti(els.confetti);
          }, 280);
        });
      }, 360);
    }

    els.openBtn.addEventListener("click", openCard);

    els.gate.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCard();
      }
    });

    els.replayBtn.addEventListener("click", function () {
      const card = $(".k-card", els.stageCard);
      if (!card) return;
      els.stage.classList.remove("is-out");
      card.classList.remove("is-playing");
      els.confetti.classList.remove("is-live");
      els.confetti.innerHTML = "";
      void els.stage.offsetWidth;
      requestAnimationFrame(function () {
        els.stage.classList.add("is-out");
        card.classList.add("is-playing");
        burstConfetti(els.confetti);
      });
      LDG.showToast("Once more, from the beginning.");
    });

    /* ------------------------------------------------------------- reply */
    function resetReply() {
      els.replyForm.hidden = false;
      els.replySuccess.hidden = true;
      els.replyBody.value = "";
      els.replyBody.classList.remove("is-error");
      els.replyFrom.value = toName === "you" ? "" : toName;
      els.replyToLine.textContent = `Dear ${fromName},`;
      els.replySeal.disabled = false;
      els.replySeal.innerHTML = `Seal it <span aria-hidden="true">${sign.heart}</span>`;
    }

    function openReply() {
      resetReply();
      els.replyModal.classList.add("is-open");
      els.replyModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("k-locked");
      window.setTimeout(function () {
        if (document.activeElement !== els.replyBody) els.replyBody.focus();
      }, 260);
    }

    function closeReply() {
      els.replyModal.classList.remove("is-open");
      els.replyModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("k-locked");
      els.replyBtn.focus();
    }

    els.replyBtn.addEventListener("click", openReply);
    document.querySelectorAll("[data-close-reply]").forEach(function (b) {
      b.addEventListener("click", closeReply);
    });
    els.replyModal.addEventListener("click", function (e) {
      if (e.target === els.replyModal) closeReply();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && els.replyModal.classList.contains("is-open")) closeReply();
    });

    els.replySeal.addEventListener("click", async function () {
      const body = els.replyBody.value.trim();
      if (LDG.wordCount(body) < 2) {
        els.replyBody.classList.add("is-error");
        els.replyBody.focus();
        LDG.showToast("Give them a few words first.");
        return;
      }
      const from = els.replyFrom.value.trim() || toName;
      els.replySeal.disabled = true;
      els.replySeal.textContent = "Sealing…";
      try {
        const encoded = await LDG.packGift({
          v: 1,
          k: "reply",
          th: "kitty",
          aud: gift.aud,
          from,
          to: fromName,
          label: "the kitty card",
          b: body,
          d: todayISO(),
        });
        const link = `${location.origin}/reply/#r=${encoded}`;
        els.replyLink.value = link;
        els.openReply.href = link;
        els.replySendName.textContent = fromName;
        els.replyForm.hidden = true;
        els.replySuccess.hidden = false;
        els.replySeal.disabled = false;
        els.replySeal.innerHTML = `Seal it <span aria-hidden="true">${sign.heart}</span>`;
        LDG.showToast("Sealed. Send the link back to them.");
      } catch (err) {
        els.replySeal.disabled = false;
        els.replySeal.innerHTML = `Seal it <span aria-hidden="true">${sign.heart}</span>`;
        LDG.showToast("Something went wrong sealing that. Try again.");
      }
    });

    els.copyReply.addEventListener("click", async function () {
      if (!els.replyLink.value) return;
      try {
        await navigator.clipboard.writeText(els.replyLink.value);
      } catch (err) {
        els.replyLink.select();
        document.execCommand("copy");
      }
      els.copyReply.textContent = "Copied";
      window.setTimeout(function () {
        els.copyReply.textContent = "Copy";
      }, 1800);
      LDG.showToast("Reply link copied.");
    });
  });
})();
