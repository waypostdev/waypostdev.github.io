/* The recipient experience for open when / bunny letters */
(function () {
  "use strict";
  const LDG = window.LDG;
  const { $, $$ } = LDG;

  const ROSES = `<svg viewBox="0 0 320 150" fill="none" aria-hidden="true">
    <g stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
      <path d="M160 146c-6-34-16-58-34-80" />
      <path d="M160 146c4-40 14-64 34-84" />
      <path d="M160 146c-2-30-2-52-4-72" />
      <path d="M133 110c-14-2-26-10-32-22 14-2 26 4 32 16" />
      <path d="M186 118c14-2 26-10 32-22-14-2-26 4-32 16" />
      <path d="M150 126c-12 0-22-4-28-12 12-3 22 1 28 9" />
      <circle cx="124" cy="62" r="17" />
      <path d="M113 62c0-7 6-12 13-11s11 8 8 14-12 6-16 1" />
      <path d="M119 60c1-4 6-6 9-3" />
      <circle cx="196" cy="54" r="15" />
      <path d="M186 54c0-6 5-10 11-9s9 7 6 12-10 5-13 1" />
      <circle cx="160" cy="62" r="20" />
      <path d="M147 62c0-8 7-14 15-13s13 9 10 16-14 7-18 1" />
      <path d="M154 60c1-4 6-7 10-4" />
    </g>
  </svg>`;

  const POSTMARK = `<svg viewBox="0 0 60 60" fill="none">
    <circle cx="30" cy="30" r="21" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.4 2.4"/>
    <circle cx="30" cy="30" r="15" stroke="currentColor" stroke-width="0.8"/>
    <path d="M18 30h24M30 18v24" stroke="currentColor" stroke-width="0.8" opacity="0.7"/>
    <path d="M11 21c4-2 9-3 14-3M11 39c4 2 9 3 14 3" stroke="currentColor" stroke-width="1" opacity="0.7"/>
  </svg>`;

  const PS_LINES = {
    miss: "I miss you too.",
    "bad-day": "Tomorrow is allowed to be better.",
    "cant-sleep": "Now put the phone down.",
    laugh: "You're allowed to laugh at this again.",
    goodbye: "One goodbye closer to the next hello.",
    counting: "The number is going down, I promise.",
    doubt: "Ask me anything. I'm here.",
    proud: "I'm still telling everyone.",
    birthday: "Happy birthday, my favourite person.",
    raining: "I like thinking of you in the same rain.",
    lonely: "You're not on your own in this.",
    love: "Read it again whenever you need to.",
    poem: "A small poem, kept.",
    randomly: "No reason needed. Just this.",
  };

  function hashString(value) {
    let h = 5381;
    for (let i = 0; i < value.length; i++) h = ((h << 5) + h + value.charCodeAt(i)) >>> 0;
    return h.toString(16);
  }

  const COUNT_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

  function countWord(n) {
    return COUNT_WORDS[n] || String(n);
  }

  function parseHash() {
    const raw = (location.hash || "").replace(/^#/, "");
    if (!raw) return "";
    const params = new URLSearchParams(raw);
    return params.get("g") || "";
  }

  function normalizeSong(s) {
    if (!s) return null;
    const url = s.u || s.url;
    if (!url) return null;
    /* Older gifts stored anything unfamiliar as a plain link. Re-read the URL
       so Spotify short links and Apple Music links become players too. */
    const parsed = LDG.parseSongLink(url);
    const known = parsed && parsed.provider !== "link" ? parsed : null;
    return {
      url,
      provider: (known && known.provider) || s.p || s.provider || "link",
      type: (known && known.type) || s.t || s.type || "link",
      id: (known && known.id) || s.i || s.id || "",
      note: s.n || s.note || "",
    };
  }

  function normalizeGift(g) {
    if (!g || typeof g !== "object") return null;
    const letters = Array.isArray(g.letters)
      ? g.letters
          .map((l) => ({
            moment: l.m || l.moment,
            body: String(l.b != null ? l.b : l.body || ""),
            roses: !!(l.r != null ? l.r : l.roses),
            song: normalizeSong(l.s || l.song),
            photo: String(l.p || l.photo || ""),
            video: String(l.v != null ? l.v : l.video || ""),
          }))
          .filter((l) => l.moment && LDG.momentById(l.moment))
      : [];
    if (!letters.length) return null;
    return {
      v: g.v || 1,
      kind: g.k || "letters",
      theme: g.th === "bunny" ? "bunny" : "open",
      audience: g.aud === "friends" || g.aud === "couples" ? g.aud : "all",
      to: String(g.to || "you"),
      from: String(g.from || "me"),
      made: g.made || "",
      live: g.live || "now",
      letters,
    };
  }

  LDG.ready(async () => {
    const code = parseHash();
    const root = $("#giftRoot");
    const invalid = $("#invalidGift");

    let gift = null;
    if (code) {
      try {
        gift = normalizeGift(await LDG.unpackGift(code));
      } catch (err) {
        gift = null;
      }
    }

    if (!gift) {
      if (root) root.hidden = true;
      if (invalid) invalid.hidden = false;
      return;
    }

    const themeKey = gift.theme;
    const theme = LDG.THEMES[themeKey] || LDG.THEMES.open;
    const audience = gift.audience;
    const sign = LDG.signOff(audience);
    document.body.classList.remove("theme-open", "theme-bunny");
    document.body.classList.add(theme.themeClass);
    document.body.dataset.theme = themeKey;
    document.title = `For ${LDG.firstName(gift.to)} — ${theme.name}`;

    if (root) root.hidden = false;
    if (invalid) invalid.hidden = true;

    const openedKey = `ldg-opened:${themeKey}:${hashString(code)}`;
    const opened = new Set();
    try {
      const raw = localStorage.getItem(openedKey);
      if (raw) JSON.parse(raw).forEach((id) => opened.add(id));
    } catch (err) {
      /* noop */
    }

    function saveOpened() {
      try {
        localStorage.setItem(openedKey, JSON.stringify(Array.from(opened)));
      } catch (err) {
        /* noop */
      }
    }

    const els = {
      openStage: $("#openStage"),
      owScene: $("#owScene"),
      owGrid: $("#owGrid"),
      owName: $("#owName"),
      owSub: $("#owSub"),
      owOpen: $("#owOpen"),
      owBringAll: $("#owBringAll"),
      owReplay: $("#owReplay"),
      giftBadge: $("#giftBadge"),
      introSealed: $("#introSealed"),
      footTheme: $("#footTheme"),
      replyBtn: $("#replyBtn"),
      replyNameInline: $("#replyNameInline"),
      reader: $("#reader"),
      letterSheet: $("#letterSheet"),
      lvMoment: $("#lvMoment"),
      lvStamp: $("#lvStamp"),
      lvDear: $("#lvDear"),
      lvBody: $("#lvBody"),
      lvRoses: $("#lvRoses"),
      lvPhoto: $("#lvPhoto"),
      lvPhotoImg: $("#lvPhotoImg"),
      lvVideo: $("#lvVideo"),
      lvVideoCard: $("#lvVideoCard"),
      lvVideoTitle: $("#lvVideoTitle"),
      lvVideoNote: $("#lvVideoNote"),
      lvVideoFrame: $("#lvVideoFrame"),
      lvRadio: $("#lvRadio"),
      lvSign: $("#lvSign"),
      lvSignWord: $("#lvSignWord"),
      lvFoot: $("#lvFoot"),
      lvPS: $("#lvPS"),
      rvWhen: $("#rvWhen"),
      rvPeek: $("#rvPeek"),
      rvStamp: $("#rvStamp"),
      rvOpenIt: $("#rvOpenIt"),
      rvNotYet: $("#rvNotYet"),
      rvFold: $("#rvFold"),
      replyModal: $("#replyModal"),
      replyForm: $("#replyForm"),
      replySuccess: $("#replySuccess"),
      replyBody: $("#replyBody"),
      replyFrom: $("#replyFrom"),
      replyToLine: $("#replyToLine"),
      replyContext: $("#replyContext"),
      replySeal: $("#replySeal"),
      replyLink: $("#replyLink"),
      copyReply: $("#copyReply"),
      openReply: $("#openReply"),
    };

    const letters = gift.letters;
    const toName = LDG.firstName(gift.to);
    const fromName = gift.from;
    const returning = opened.size > 0;
    let index = 0;
    let lastRead = -1;
    let readerState = "sealed";
    let openTimer = 0;

    /* ---------------------------------------------------------------- intro */
    els.openStage.hidden = false;
    els.owName.textContent = returning ? `Welcome back, ${toName}` : `${toName},`;
    els.owName.classList.toggle("is-welcome", returning);
    els.owSub.textContent = `${countWord(letters.length)} ${letters.length === 1 ? "letter" : "letters"} from ${fromName}`;
    els.replyNameInline.textContent = fromName;
    els.giftBadge.textContent = `A gift for ${toName}, ${sign.sealedLower}`;
    if (els.introSealed) els.introSealed.textContent = sign.sealedLower;
    els.footTheme.textContent = `${theme.name} · delivered by ${themeKey === "bunny" ? "bunny" : "swallow"}`;

    /* ---------------------------------------------------------------- grid */
    const activeGrid = els.owGrid;

    if (themeKey === "bunny") {
      activeGrid.innerHTML = letters
        .map((letter, i) => {
          const m = LDG.momentById(letter.moment, audience) || { label: "…" };
          const isOpen = opened.has(letter.moment);
          const rot = i % 2 ? 1.1 : -1.3;
          return `
            <button class="ow-note${isOpen ? " is-opened" : ""}" type="button" data-index="${i}" style="--rot:${rot}deg" aria-label="${isOpen ? "Read again" : "Open"} the letter for when ${LDG.esc(m.label)}">
              <span class="ow-note-paper">
                <span class="bw-pin" aria-hidden="true"></span>
                <span class="bw-postmark" aria-hidden="true">${POSTMARK}</span>
                <span class="bw-stamp">${LDG.stampHTML(theme.stampTop, theme.stampBottom, String(i + 1).padStart(2, "0"))}</span>
                <span class="bw-copy">
                  <span class="bw-when">${isOpen ? "Opened · " : ""}Open when</span>
                  <span class="bw-moment">${LDG.esc(m.label)}</span>
                </span>
              </span>
            </button>`;
        })
        .join("");
    } else {
      activeGrid.innerHTML = letters
        .map((letter, i) => {
          const m = LDG.momentById(letter.moment, audience) || { label: "…" };
          const isOpen = opened.has(letter.moment);
          const s = i + 1;
          const nx = (53 * s) % 11 - 5;
          const ny = (29 * s) % 13 - 6;
          return `
            <button class="ow-note${isOpen ? " is-opened" : ""}" type="button" data-index="${i}" style="--nx:${nx}px;--ny:${ny}px" aria-label="${isOpen ? "Read again" : "Open"} the letter for when ${LDG.esc(m.label)}">
              <span class="ow-note-paper">
                <span class="ow-note-seal" aria-hidden="true"></span>
                <span class="ow-note-kicker">${isOpen ? "Opened · " : ""}Open when</span>
                <span class="ow-note-moment">${LDG.esc(m.label)}</span>
              </span>
            </button>`;
        })
        .join("");
    }

    activeGrid.querySelectorAll("[data-index]").forEach((card) => {
      card.addEventListener("click", () => openReader(Number(card.dataset.index)));
    });

    /* ------------------------------------------------------------- the window */
    let windowScene = null;
    const markDelivered = (i, instant) => {
      const card = activeGrid.querySelector(`[data-index="${i}"]`);
      if (!card) return;
      card.classList.add("is-delivered");
      if (instant) return;
      card.classList.add("is-newly-delivered");
      setTimeout(() => card.classList.remove("is-newly-delivered"), 1100);
    };

    if (LDG.WindowScene && els.owScene) {
      windowScene = LDG.WindowScene.mount(els.owScene, {
        theme: themeKey,
        toName,
        fromName,
        count: letters.length,
      });
      if (windowScene) {
        windowScene.onStart = () => {
          activeGrid.querySelectorAll("[data-index]").forEach((card) => card.classList.remove("is-delivered", "is-newly-delivered"));
          els.openStage.classList.add("is-arriving");
          els.owOpen.hidden = true;
          els.owReplay.hidden = true;
          els.owBringAll.hidden = false;
        };
        windowScene.onDeliver = markDelivered;
        windowScene.onComplete = () => {
          els.owBringAll.hidden = true;
          els.owReplay.hidden = false;
        };
        els.owOpen.addEventListener("click", () => windowScene.play());
        els.owBringAll.addEventListener("click", () => windowScene.finish());
        els.owReplay.addEventListener("click", () => windowScene.play());
        if (returning && !windowScene.isComplete) windowScene.finish();
        if (windowScene.isComplete) {
          letters.forEach((_, i) => markDelivered(i, true));
          els.openStage.classList.add("is-arriving");
          els.owOpen.hidden = true;
          els.owBringAll.hidden = true;
          els.owReplay.hidden = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        }
      }
    }

    /* ---------------------------------------------------------------- reader */
    let activeVideo = null;

    function resetVideo() {
      if (!els.lvVideo) return;
      els.lvVideoFrame.hidden = true;
      els.lvVideoFrame.innerHTML = "";
      els.lvVideoCard.hidden = false;
    }

    function videoFrame(parsed) {
      if (parsed.provider === "file") {
        const video = document.createElement("video");
        video.src = parsed.url;
        video.controls = true;
        video.autoplay = true;
        video.setAttribute("playsinline", "");
        return video;
      }
      const frame = document.createElement("iframe");
      if (parsed.provider === "youtube") {
        frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(parsed.id)}?autoplay=1&rel=0`;
      } else if (parsed.provider === "vimeo") {
        frame.src = `https://player.vimeo.com/video/${encodeURIComponent(parsed.id)}?autoplay=1`;
      } else {
        frame.src = `https://www.tiktok.com/embed/v2/${encodeURIComponent(parsed.id)}`;
      }
      frame.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen");
      frame.setAttribute("allowfullscreen", "");
      frame.setAttribute("loading", "lazy");
      frame.setAttribute("title", parsed.label);
      return frame;
    }

    function fillLetter(i) {
      const letter = letters[i];
      const m = LDG.momentById(letter.moment, audience) || { label: "…" };
      els.lvMoment.textContent = `Open when ${m.label}`;
      els.lvStamp.innerHTML = LDG.stampHTML(theme.stampTop, theme.stampBottom, String(i + 1).padStart(2, "0"), "is-sm is-tilt");
      els.lvDear.textContent = toName;
      els.lvBody.textContent = letter.body || "…";
      els.lvSign.textContent = fromName;
      if (els.lvSignWord) els.lvSignWord.textContent = sign.letter;
      els.lvFoot.textContent = `${sign.sealed} · delivered by ${themeKey === "bunny" ? "bunny" : "swallow"}`;
      els.lvPS.textContent = PS_LINES[letter.moment] || "Keep this one.";
      els.lvRoses.hidden = !letter.roses;
      els.lvRoses.innerHTML = letter.roses ? ROSES : "";
      if (els.lvPhoto) {
        const photo = letter.photo.indexOf("data:image/") === 0 ? letter.photo : "";
        els.lvPhoto.hidden = !photo;
        els.lvPhotoImg.hidden = !photo;
        if (photo) els.lvPhotoImg.src = photo;
        else els.lvPhotoImg.removeAttribute("src");
      }
      activeVideo = letter.video ? LDG.parseVideoLink(letter.video) : null;
      if (els.lvVideo) {
        els.lvVideo.hidden = !activeVideo;
        els.lvVideo.classList.toggle("is-portrait", Boolean(activeVideo && activeVideo.portrait));
        resetVideo();
        if (activeVideo) {
          els.lvVideoTitle.textContent = activeVideo.provider === "link" ? "A video link" : "A video for you";
          els.lvVideoNote.textContent =
            activeVideo.provider === "link"
              ? `Watch on ${activeVideo.label}`
              : `${activeVideo.label} · tap to play`;
        }
      }
      els.lvRadio.innerHTML = "";
      if (letter.song) mountRadio(els.lvRadio, letter.song);
      els.rvWhen.textContent = m.label;
      els.rvPeek.textContent = `…when ${m.label}`;
      els.rvStamp.innerHTML = LDG.stampHTML(theme.stampTop, theme.stampBottom, String(i + 1).padStart(2, "0"), "is-sm");
    }

    function markOpened(i) {
      const letter = letters[i];
      if (!letter || opened.has(letter.moment)) return;
      opened.add(letter.moment);
      saveOpened();
      const card = activeGrid.querySelector(`[data-index="${i}"]`);
      if (!card) return;
      card.classList.add("is-opened");
      const kicker = card.querySelector(".ow-note-kicker");
      if (kicker) kicker.textContent = "Opened · open when";
      const when = card.querySelector(".bw-when");
      if (when) when.textContent = "Opened · open when";
      const status = card.querySelector(".ec-open span:first-child");
      if (status) status.textContent = "Read it again";
    }

    function openReader(i) {
      if (!letters[i]) return;
      index = i;
      lastRead = i;
      clearTimeout(openTimer);
      readerState = "sealed";
      fillLetter(i);
      els.reader.classList.remove("is-letter", "is-opening");
      els.rvOpenIt.disabled = false;
      els.reader.classList.add("is-open");
      els.reader.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const stage = els.reader.querySelector(".reader-stage");
      if (stage) stage.scrollTop = 0;
    }

    function revealLetter() {
      if (readerState !== "opening") return;
      readerState = "letter";
      els.reader.classList.add("is-letter");
      markOpened(index);
      const stage = els.reader.querySelector(".reader-stage");
      if (stage) stage.scrollTop = 0;
    }

    function openIt() {
      if (readerState !== "sealed") return;
      readerState = "opening";
      els.rvOpenIt.disabled = true;
      els.reader.classList.add("is-opening");
      clearTimeout(openTimer);
      openTimer = setTimeout(revealLetter, 880);
    }

    async function foldIt() {
      if (readerState !== "letter") return;
      readerState = "folding";
      const anim = els.letterSheet.animate(
        [
          { transform: "translateY(0) scale(1)", opacity: 1 },
          { transform: "translateY(30px) scale(0.96)", opacity: 0 },
        ],
        { duration: 260, easing: "cubic-bezier(.4,0,.7,.4)" }
      );
      await anim.finished.catch(() => {});
      els.reader.classList.remove("is-letter", "is-opening");
      readerState = "sealed";
      els.rvOpenIt.disabled = false;
      resetVideo();
      const stage = els.reader.querySelector(".reader-stage");
      if (stage) stage.scrollTop = 0;
    }

    function closeReader() {
      clearTimeout(openTimer);
      readerState = "sealed";
      resetVideo();
      els.reader.classList.remove("is-open", "is-letter", "is-opening");
      els.reader.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function mountRadio(container, song) {
      let current = song;
      const ready = LDG.resolveSong(song).then((resolved) => {
        if (resolved) current = resolved;
        return current;
      });

      const labelFor = (value) => {
        if (value.note) return value.note;
        if (value.provider === "spotify" || value.provider === "spotify-short") return "A song on Spotify";
        if (value.provider === "youtube") return "A song on YouTube";
        if (value.provider === "apple") return "A song on Apple Music";
        if (value.provider === "soundcloud") return "A song on SoundCloud";
        if (value.provider === "deezer") return "A song on Deezer";
        if (value.provider === "audio") return "A song from a file";
        return "A song for this letter";
      };

      const showIdle = () => {
        container.innerHTML = `
          <div class="radio" role="button" tabindex="0" aria-label="Play the song">
            <span class="r-dial" aria-hidden="true"></span>
            <span class="r-copy"><small>A song, left for you</small><b>${LDG.esc(labelFor(song))}</b></span>
            <button class="r-play" type="button" aria-label="Play the song">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>
            </button>
          </div>`;
        const row = container.querySelector(".radio");
        const start = () => showPlaying();
        row.addEventListener("click", start);
        row.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            start();
          }
        });
      };

      const showPlaying = () => {
        container.innerHTML = `
          <div class="radio is-playing">
            <div class="r-top">
              <span class="r-dial" aria-hidden="true"></span>
              <span class="r-copy"><small>Now playing</small><b>${LDG.esc(labelFor(song))}</b></span>
              <button class="r-play" type="button" aria-label="Stop the song">
                <svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>
              </button>
            </div>
            <div class="r-embed" id="lvSongEmbed"><span class="r-embed-pending">Tuning the radio…</span></div>
          </div>`;
        container.querySelector(".r-play").addEventListener("click", (event) => {
          event.stopPropagation();
          showIdle();
        });
        const embed = container.querySelector("#lvSongEmbed");
        ready.then((resolved) => {
          if (!embed || !container.contains(embed)) return;
          if (
            !resolved ||
            resolved.provider === "spotify-short" ||
            (resolved.provider === "spotify" && !resolved.id)
          ) {
            embed.innerHTML = `<p class="r-embed-note">Spotify didn’t answer. The song can still open there.</p><a class="btn btn-paper btn-sm" href="${LDG.esc(resolved ? resolved.url : song.url)}" target="_blank" rel="noreferrer">Open it on Spotify ↗</a>`;
            return;
          }
          if (resolved && resolved.provider === "spotify" && resolved.id && !song.note && resolved.title) {
            song.note = resolved.title;
            const label = container.querySelector(".r-copy b");
            if (label) label.textContent = resolved.title;
          }
          embed.innerHTML = LDG.songEmbed(resolved || song);
          const audio = embed.querySelector("audio");
          if (audio) {
            const attempt = audio.play();
            if (attempt && attempt.catch) attempt.catch(() => {});
          }
          if (embed.querySelector("iframe")) {
            embed.scrollIntoView({ block: "nearest", behavior: "smooth" });
          }
        });
      };

      showIdle();
    }

    $("#readerClose").addEventListener("click", closeReader);
    document.querySelectorAll("[data-close-reader]").forEach((el) => el.addEventListener("click", closeReader));
    if (els.lvVideoCard) {
      els.lvVideoCard.addEventListener("click", () => {
        if (!activeVideo) return;
        if (activeVideo.provider === "link") {
          window.open(activeVideo.url, "_blank", "noopener");
          return;
        }
        resetVideo();
        const player = videoFrame(activeVideo);
        if (activeVideo.provider === "file") {
          player.addEventListener("loadedmetadata", () => {
            els.lvVideo.classList.toggle("is-portrait", player.videoHeight > player.videoWidth);
          });
        }
        els.lvVideoFrame.appendChild(player);
        if (activeVideo.provider !== "file") {
          const name =
            activeVideo.provider === "youtube"
              ? "YouTube"
              : activeVideo.provider === "vimeo"
                ? "Vimeo"
                : activeVideo.provider === "tiktok"
                  ? "TikTok"
                  : activeVideo.label;
          const out = document.createElement("a");
          out.className = "letter-video-link";
          out.href = activeVideo.url;
          out.target = "_blank";
          out.rel = "noreferrer";
          out.textContent = `Open on ${name} ↗`;
          els.lvVideoFrame.appendChild(out);
        }
        els.lvVideoFrame.hidden = false;
        els.lvVideoCard.hidden = true;
      });
    }
    els.rvOpenIt.addEventListener("click", openIt);
    els.rvNotYet.addEventListener("click", closeReader);
    els.rvFold.addEventListener("click", foldIt);
    document.addEventListener("keydown", (event) => {
      if (!els.reader.classList.contains("is-open")) return;
      if (event.key === "Escape") closeReader();
    });

    /* ---------------------------------------------------------------- reply */
    function openReplyModal() {
      els.replyForm.hidden = false;
      els.replySuccess.hidden = true;
      els.replyBody.value = "";
      els.replyFrom.value = toName;
      els.replyToLine.textContent = `Dear ${fromName},`;
      const target = letters[lastRead] || letters[0];
      const m = LDG.momentById(target.moment, audience);
      els.replyContext.textContent = lastRead >= 0 && m
        ? `About the letter for when ${m.label}.`
        : "About the letters they sent you.";
      els.replyModal.classList.add("is-open");
      els.replyModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      setTimeout(() => els.replyBody.focus(), 250);
    }

    function closeReplyModal() {
      els.replyModal.classList.remove("is-open");
      els.replyModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    els.replyBtn.addEventListener("click", openReplyModal);
    $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeReplyModal));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && els.replyModal.classList.contains("is-open")) closeReplyModal();
    });

    els.replySeal.addEventListener("click", async () => {
      const body = els.replyBody.value.trim();
      if (!body) {
        LDG.showToast("Your reply is still blank.");
        els.replyBody.focus();
        return;
      }
      const target = letters[lastRead] || letters[0];
      const m = LDG.momentById(target.moment, audience);
      const payload = {
        v: 1,
        k: "reply",
        th: themeKey,
        aud: audience,
        from: els.replyFrom.value.trim() || toName,
        to: fromName,
        label: m ? `open when ${m.label}` : "your letters",
        b: body,
        d: new Date().toISOString().slice(0, 10),
      };
      els.replySeal.disabled = true;
      els.replySeal.innerHTML = "Sealing…";
      const encoded = await LDG.packGift(payload);
      const link = `${location.origin}/reply/#r=${encoded}`;
      els.replySeal.disabled = false;
      els.replySeal.innerHTML = `Seal the reply <span class="arr" aria-hidden="true">→</span>`;
      els.replyForm.hidden = true;
      els.replySuccess.hidden = false;
      els.replyLink.value = link;
      els.openReply.href = link;
      $("#replySendName").textContent = fromName;
    });

    els.copyReply.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(els.replyLink.value);
      } catch (err) {
        els.replyLink.select();
        document.execCommand("copy");
      }
      els.copyReply.textContent = "Copied";
      setTimeout(() => (els.copyReply.textContent = "Copy"), 1800);
      LDG.showToast("Reply link copied. Send it back to them.");
    });
  });
})();
