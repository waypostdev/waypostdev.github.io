/* The writing flow for Open when letters and Bunny letters */
(function () {
  "use strict";
  const LDG = window.LDG;
  const { $, $$ } = LDG;

  LDG.ready(() => {
    const themeKey = document.body.dataset.theme === "bunny" ? "bunny" : "open";
    const theme = LDG.THEMES[themeKey];
    const audience = LDG.currentAudience();
    const moments = LDG.momentsFor(audience);
    const min = 1;
    const max = 10;

    const els = {
      stepMoments: $("#stepMoments"),
      stepNames: $("#stepNames"),
      stepCompose: $("#stepCompose"),
      stepReady: $("#stepReady"),
      grid: $("#writeMomentGrid"),
      count: $("#writeMomentCount"),
      hint: $("#writeMomentHint"),
      momentsNext: $("#momentsNext"),
      momentsNextLabel: $("#momentsNextLabel"),
      to: $("#toName"),
      from: $("#fromName"),
      ncTo: $("#ncTo"),
      ncFrom: $("#ncFrom"),
      ncStamp: $("#ncStamp"),
      ncCount: $("#ncCount"),
      namesNext: $("#namesNext"),
      chipTo: $("#chipTo"),
      chipFrom: $("#chipFrom"),
      railList: $("#railList"),
      railCount: $("#railCount"),
      railProgress: $("#railProgress"),
      deskMoment: $("#deskMoment"),
      deskNo: $("#deskNo"),
      deskTotal: $("#deskTotal"),
      deskStatus: $("#deskStatus"),
      deskTo: $("#deskTo"),
      wpTitle: $("#wpTitle"),
      wpStamp: $("#wpStamp"),
      wpDear: $("#wpDear"),
      body: $("#letterBody"),
      wpSign: $("#wpSign"),
      wpSignWord: $("#wpSignWord"),
      wpCount: $("#wpCount"),
      photoSlot: $("#photoSlot"),
      photoThumb: $("#photoThumb"),
      photoPreview: $("#photoPreview"),
      photoSub: $("#photoSub"),
      photoInput: $("#photoInput"),
      photoPaste: $("#photoPaste"),
      photoRemove: $("#photoRemove"),
      videoSlot: $("#videoSlot"),
      videoThumb: $("#videoThumb"),
      videoSub: $("#videoSub"),
      videoInput: $("#videoInput"),
      videoAdd: $("#videoAdd"),
      videoFile: $("#videoFile"),
      videoRemove: $("#videoRemove"),
      autosave: $("#autosaveNote"),
      rosesBtn: $("#rosesBtn"),
      rosesSub: $("#rosesSub"),
      songBtn: $("#songBtn"),
      songSub: $("#songSub"),
      nextLetter: $("#nextLetter"),
      savedNote: $("#savedNote"),
      rpCount: $("#rpCount"),
      rpDate: $("#rpDate"),
      envStack: $("#envStack"),
      rpCaption: $("#rpCaption"),
      checkout: $("#checkout"),
      coFeature1: $("#coFeature1"),
      coDateWrap: $("#coDateWrap"),
      coDate: $("#coDate"),
      sealBtn: $("#sealBtn"),
      sealedTitle: $("#sealedTitle"),
      sealedSub: $("#sealedSub"),
      linkBox: $("#linkBox"),
      giftLink: $("#giftLink"),
      copyLink: $("#copyLink"),
      openPreview: $("#openPreview"),
      readyNoteText: $("#readyNoteText"),
      ideasModal: $("#ideasModal"),
      ideaList: $("#ideaList"),
      songModal: $("#songModal"),
      songUrl: $("#songUrl"),
      songNote: $("#songNote"),
      removeSong: $("#removeSong"),
      removeLetter: $("#removeLetter"),
      addMoment: $("#addMoment"),
      editNames: $("#editNames"),
      ideasBtn: $("#ideasBtn"),
      saveSong: $("#saveSong"),
      previewBtn: $("#previewBtn"),
    };

    if (LDG.freshNavigation && LDG.freshNavigation()) LDG.clearDraft(themeKey);
    const draft = LDG.loadDraft(themeKey) || {};
    const urlMoments = (LDG.getParam("moments") || "")
      .split(",")
      .map((s) => s.trim())
      .filter((id) => moments.some((m) => m.id === id));

    const draftMoments = Array.isArray(draft.moments)
      ? draft.moments.filter((id) => moments.some((m) => m.id === id))
      : [];
    const initialMoments = Array.from(new Set(urlMoments.length ? urlMoments : draftMoments));

    const state = {
      aud: audience,
      moments: (initialMoments.length ? initialMoments : [moments[0].id]).slice(0, max),
      names: {
        to: (draft.names && draft.names.to) || "",
        from: (draft.names && draft.names.from) || "",
      },
      letters: draft.letters && typeof draft.letters === "object" ? draft.letters : {},
      timing: draft.timing === "date" ? "date" : "now",
      date: draft.date || "",
      sealed: !!(draft.sealed || draft.paid),
      link: draft.link || "",
    };

    if (els.sealedTitle) els.sealedTitle.textContent = `${LDG.signOff(audience).sealed}.`;

    let current = Math.max(0, state.moments.findIndex((id) => !letterFor(id).body && !letterFor(id).roses && !letterFor(id).song));
    if (current < 0) current = 0;
    let returnToCompose = false;
    let saveTimer = null;
    let toastTimer = null;
    let linkTimer = null;

    function letterFor(id) {
      const l = state.letters[id];
      if (!l || typeof l !== "object") return { body: "", roses: false, song: null, photo: "", video: "" };
      return {
        body: typeof l.body === "string" ? l.body : "",
        roses: !!l.roses,
        song: l.song && l.song.url ? l.song : null,
        photo: typeof l.photo === "string" && l.photo.indexOf("data:image/") === 0 ? l.photo : "",
        video: typeof l.video === "string" && /^https?:\/\//i.test(l.video) ? l.video : "",
      };
    }

    function persist() {
      state.moments = state.moments.slice(0, max);
      state.aud = audience;
      LDG.saveAudience(audience);
      LDG.saveDraft(themeKey, state);
      if (els.savedNote) els.savedNote.lastChild.textContent = " Saved on this device";
      if (els.autosave) {
        els.autosave.textContent = "Saving…";
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
          els.autosave.textContent = "Saved";
        }, 500);
      }
      /* A sealed link is a snapshot of the letters. If the letter changes
         afterwards — a video, photo or song added later — the old link must
         not be the one we hand back. Rebuild it once the typing settles. */
      if (state.sealed) {
        clearTimeout(linkTimer);
        linkTimer = setTimeout(refreshSealedLink, 700);
      }
    }

    function writtenCount() {
      return state.moments.filter((id) => {
        const l = letterFor(id);
        return l.body.trim().length > 0;
      }).length;
    }

    function showStep(n) {
      [els.stepMoments, els.stepNames, els.stepCompose, els.stepReady].forEach((el, i) => {
        if (!el) return;
        el.classList.toggle("is-active", i === n);
      });
      $$("[data-dot]").forEach((dot) => {
        const i = Number(dot.dataset.dot);
        dot.classList.toggle("is-on", i === n);
        dot.classList.toggle("is-done", i < n);
      });
      if (n === 0) renderMoments();
      if (n === 1) renderNames();
      if (n === 2) renderCompose();
      if (n === 3) renderReady();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    /* ---------------------------------------------------------- moments */
    function momentCard(moment, selected) {
      const n = moments.indexOf(moment) + 1;
      return `
        <button class="moment${selected ? " is-selected" : ""}" type="button"
                data-moment="${moment.id}" aria-pressed="${selected}">
          <span class="moment-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <span class="mom-stamp">${LDG.stampHTML(theme.stampTop, theme.stampBottom, String(n).padStart(2, "0"), "is-sm")}</span>
          <span class="moment-env" aria-hidden="true"><span class="env-body"></span><span class="env-flap"></span><span class="env-heart">♥</span></span>
          <span class="moment-copy"><span class="moment-pre">Open when</span><span class="moment-name">${LDG.esc(moment.label)}</span></span>
        </button>`;
    }

    function renderMoments() {
      if (!els.grid) return;
      els.grid.innerHTML = moments.map((m) => momentCard(m, state.moments.includes(m.id))).join("");
      $$(".moment", els.grid).forEach((btn) => {
        btn.addEventListener("click", () => toggleMoment(btn.dataset.moment, btn));
      });
      updateMomentsBar();
    }

    function toggleMoment(id, btn) {
      const idx = state.moments.indexOf(id);
      if (idx >= 0) {
        state.moments.splice(idx, 1);
        btn.classList.remove("is-selected");
        btn.setAttribute("aria-pressed", "false");
      } else {
        if (state.moments.length >= max) {
          LDG.showToast("Ten letters is the limit — any more and the envelopes get jealous.");
          return;
        }
        state.moments.push(id);
        btn.classList.add("is-selected");
        btn.setAttribute("aria-pressed", "true");
      }
      persist();
      updateMomentsBar();
    }

    function updateMomentsBar() {
      const n = state.moments.length;
      els.count.textContent = String(n);
      if (n === 0) {
        els.hint.textContent = "Pick at least one moment. One letter is a lovely start.";
        els.momentsNext.disabled = true;
        els.momentsNextLabel.textContent = "Choose a moment";
      } else {
        els.hint.textContent = n === max
          ? "A full set. They're going to need a bigger shelf."
          : "One letter is enough. Add more whenever you like.";
        els.momentsNext.disabled = false;
        els.momentsNextLabel.textContent = returnToCompose ? "Back to the letters" : "Next: their names";
      }
    }

    els.momentsNext.addEventListener("click", () => {
      if (state.moments.length < min) return;
      if (returnToCompose) {
        returnToCompose = false;
        if (current >= state.moments.length) current = state.moments.length - 1;
        showStep(2);
      } else {
        showStep(1);
      }
    });

    /* ---------------------------------------------------------- names */
    function renderNames() {
      els.to.value = state.names.to;
      els.from.value = state.names.from;
      updateNamePreview();
      if (els.ncStamp) els.ncStamp.innerHTML = LDG.stampHTML(theme.stampTop, theme.stampBottom, "01", "is-sm is-tilt");
    }

    function updateNamePreview() {
      const to = state.names.to.trim();
      const from = state.names.from.trim();
      const sign = LDG.signOff(state.aud);
      els.ncTo.textContent = to || "Someone far away";
      els.ncFrom.textContent = from ? `${sign.letter}, ${from}` : `${sign.letter}, me`;
      els.ncCount.textContent = `${state.moments.length} ${state.moments.length === 1 ? "letter" : "letters"}`;
      els.chipTo.textContent = to || "them";
      els.chipFrom.textContent = from || "you";
    }

    [els.to, els.from].forEach((input) => {
      input.addEventListener("input", () => {
        state.names.to = els.to.value.slice(0, 40);
        state.names.from = els.from.value.slice(0, 40);
        updateNamePreview();
        persist();
      });
    });

    els.namesNext.addEventListener("click", () => {
      if (!els.to.value.trim()) {
        LDG.showToast("Whose name goes on the envelope?");
        els.to.focus();
        return;
      }
      state.names.to = els.to.value.trim();
      state.names.from = els.from.value.trim() || "me";
      els.from.value = state.names.from;
      persist();
      updateNamePreview();
      const firstUnwritten = state.moments.findIndex((id) => !letterFor(id).body.trim());
      current = firstUnwritten >= 0 ? firstUnwritten : 0;
      showStep(2);
    });

    /* ---------------------------------------------------------- compose */
    function renderCompose() {
      if (!state.moments.length) {
        showStep(0);
        return;
      }
      if (current < 0 || current >= state.moments.length) current = 0;
      updateNamePreview();
      renderRail();
      loadLetter();
    }

    function renderRail() {
      const total = state.moments.length;
      const written = writtenCount();
      els.railCount.textContent = `${Math.min(current + 1, total)} / ${total}`;
      els.railProgress.style.width = `${total ? (written / total) * 100 : 0}%`;
      els.railList.innerHTML = state.moments
        .map((id, i) => {
          const m = LDG.momentById(id, state.aud);
          const l = letterFor(id);
          const isWritten = l.body.trim().length > 0;
          return `
            <button class="rail-item${i === current ? " is-active" : ""}${isWritten ? " is-written" : ""}" type="button" data-index="${i}">
              <span class="rail-env" aria-hidden="true"></span>
              <span class="rail-copy">
                <b>Open when ${LDG.esc(m ? m.label : "…")}</b>
                <span>${isWritten ? "written" : "empty"}</span>
              </span>
            </button>`;
        })
        .join("");
      $$(".rail-item", els.railList).forEach((btn) => {
        btn.addEventListener("click", () => {
          saveLetter();
          current = Number(btn.dataset.index);
          renderRail();
          loadLetter();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }

    function loadLetter() {
      const id = state.moments[current];
      const m = LDG.momentById(id, state.aud) || { label: "…", ideas: [] };
      const l = letterFor(id);
      const total = state.moments.length;
      els.deskMoment.textContent = `Open when ${m.label}`;
      els.deskNo.textContent = String(current + 1);
      els.deskTotal.textContent = String(total);
      els.deskStatus.textContent = l.body.trim() ? "written" : "not written yet";
      els.deskTo.textContent = `Dear ${LDG.firstName(state.names.to)}`;
      els.wpTitle.textContent = m.label;
      els.wpDear.textContent = LDG.firstName(state.names.to);
      els.wpSign.textContent = state.names.from || "me";
      if (els.wpSignWord) els.wpSignWord.textContent = LDG.signOff(state.aud).letter;
      els.body.value = l.body;
      els.body.placeholder = m.ideas && m.ideas[0] ? m.ideas[0] : "Write it the way you'd say it out loud…";
      els.wpCount.textContent = `${LDG.wordCount(l.body)} ${LDG.wordCount(l.body) === 1 ? "word" : "words"}`;
      if (els.wpStamp) els.wpStamp.innerHTML = LDG.stampHTML(theme.stampTop, theme.stampBottom, String(current + 1).padStart(2, "0"), "is-sm is-tilt");
      els.rosesBtn.classList.toggle("is-on", l.roses);
      els.rosesBtn.setAttribute("aria-pressed", String(l.roses));
      els.rosesSub.textContent = l.roses ? "Roses added — click to remove" : "A bunch left on their sill";
      els.songBtn.classList.toggle("is-on", Boolean(l.song));
      els.songBtn.setAttribute("aria-pressed", String(Boolean(l.song)));
      els.songSub.textContent = l.song ? songLabel(l.song) : "Something to play while they read";
      renderPhoto();
      renderVideo();
      els.nextLetter.innerHTML = current === total - 1
        ? `Read it all back <span class="arr" aria-hidden="true">→</span>`
        : `Next letter <span class="arr" aria-hidden="true">→</span>`;
      autosize();
    }

    function songLabel(song) {
      if (!song) return "Something to play while they read";
      if (song.note) return song.note;
      if (song.provider === "spotify" || song.provider === "spotify-short") return "A song on Spotify";
      if (song.provider === "youtube") return "A song on YouTube";
      if (song.provider === "apple") return "A song on Apple Music";
      if (song.provider === "soundcloud") return "A song on SoundCloud";
      if (song.provider === "deezer") return "A song on Deezer";
      if (song.provider === "audio") return "A song from a file";
      return "A song for this letter";
    }

    /* ---------------------------------------------------------------- photo */
    function renderPhoto() {
      if (!els.photoPreview) return;
      const l = letterFor(state.moments[current]);
      const has = Boolean(l.photo);
      els.photoPreview.hidden = !has;
      if (has) els.photoPreview.src = l.photo;
      else els.photoPreview.removeAttribute("src");
      els.photoThumb.classList.toggle("has-photo", has);
      els.photoRemove.hidden = !has;
      els.photoSub.textContent = has
        ? "This photo rides with the letter. Paste another, or remove it."
        : "Paste with Ctrl+V (⌘V on a Mac), drop one here, or choose a file.";
    }

    function setPhoto(data) {
      const id = state.moments[current];
      if (!id) return;
      const l = letterFor(id);
      state.letters[id] = { body: l.body, roses: l.roses, song: l.song, photo: data || "", video: l.video };
      renderPhoto();
      persist();
    }

    /* ---------------------------------------------------------------- video */
    /* Device files can't ride inside the gift link, so the videos we host live
       in /assets/media. A pasted file (or its Windows path) is matched to its
       hosted copy by name, then by exact byte size. */
    let videoLibrary = null;
    function loadVideoLibrary() {
      if (!videoLibrary) {
        videoLibrary = fetch("/assets/media/library.json?v=20261210", { cache: "no-store" })
          .then((res) => (res.ok ? res.json() : { videos: [] }))
          .catch(() => ({ videos: [] }));
      }
      return videoLibrary;
    }

    function fileLabel(value) {
      const raw = String(value || "").trim().replace(/^["']|["']$/g, "");
      let name = raw.split(/[\\/]/).pop() || "";
      try {
        name = decodeURIComponent(name);
      } catch (err) {}
      return name;
    }

    async function hostedVideoFor(name, bytes) {
      const library = await loadVideoLibrary();
      const items = Array.isArray(library.videos) ? library.videos : [];
      const wanted = fileLabel(name).toLowerCase();
      if (wanted) {
        const byName = items.find((item) => String(item.name || "").toLowerCase() === wanted);
        if (byName) return byName;
      }
      if (bytes) {
        const bySize = items.find((item) => Number(item.bytes) === Number(bytes));
        if (bySize) return bySize;
      }
      return null;
    }

    function hostedVideoUrl(item) {
      return new URL(item.url, window.location.origin).href;
    }

    function renderVideo() {
      if (!els.videoSlot) return;
      const l = letterFor(state.moments[current]);
      const parsed = l.video ? LDG.parseVideoLink(l.video) : null;
      const has = Boolean(parsed);
      els.videoSlot.classList.toggle("is-on", has);
      els.videoThumb.classList.toggle("has-video", has);
      els.videoRemove.hidden = !has;
      els.videoSub.textContent = has
        ? `${parsed.label} added. It will open with the letter.`
        : "Paste a YouTube, TikTok, or Vimeo link — or a direct video URL.";
    }

    function setVideo(url) {
      const id = state.moments[current];
      if (!id) return;
      const l = letterFor(id);
      state.letters[id] = { body: l.body, roses: l.roses, song: l.song, photo: l.photo, video: url || "" };
      renderVideo();
      persist();
    }

    async function addVideoFile(file) {
      if (!file) return false;
      const looksVideo = /^video\//.test(file.type) || /\.(mp4|m4v|mov|webm)$/i.test(file.name || "");
      if (!looksVideo) {
        LDG.showToast("That file isn’t a video.");
        return false;
      }
      const item = await hostedVideoFor(file.name, file.size);
      if (!item) {
        LDG.showToast("That video isn’t hosted yet — paste a video link instead.");
        return false;
      }
      setVideo(hostedVideoUrl(item));
      LDG.showToast("Video added. It will open with the letter.");
      return true;
    }

    async function addVideo(raw) {
      const value = String(raw || "").trim();
      if (!value) {
        LDG.showToast("Paste a video link, or choose a video file.");
        if (els.videoInput) els.videoInput.focus();
        return;
      }
      if (!/^https?:\/\//i.test(value)) {
        const item = await hostedVideoFor(value);
        if (item) {
          setVideo(hostedVideoUrl(item));
          if (els.videoInput) els.videoInput.value = "";
          LDG.showToast("Video added. It will open with the letter.");
          return;
        }
      }
      const parsed = LDG.parseVideoLink(value);
      if (!parsed) {
        LDG.showToast("Paste a full video link that starts with https://");
        if (els.videoInput) els.videoInput.focus();
        return;
      }
      setVideo(parsed.url);
      if (els.videoInput) els.videoInput.value = "";
      LDG.showToast(`${parsed.label} added. It will open with the letter.`);
    }

    if (els.videoAdd && els.videoInput) {
      els.videoAdd.addEventListener("click", () => addVideo(els.videoInput.value));
      els.videoInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          addVideo(els.videoInput.value);
        }
      });
      els.videoInput.addEventListener("paste", (event) => {
        const files = event.clipboardData && event.clipboardData.files;
        if (files && files.length) return;
        setTimeout(() => addVideo(els.videoInput.value), 0);
      });
    }

    if (els.videoFile) {
      els.videoFile.addEventListener("change", () => {
        const file = els.videoFile.files && els.videoFile.files[0];
        els.videoFile.value = "";
        addVideoFile(file);
      });
    }

    if (els.videoSlot) {
      ["dragenter", "dragover"].forEach((name) => {
        els.videoSlot.addEventListener(name, (event) => {
          event.preventDefault();
          els.videoSlot.classList.add("is-drag");
        });
      });
      ["dragleave", "dragend", "drop"].forEach((name) => {
        els.videoSlot.addEventListener(name, (event) => {
          event.preventDefault();
          els.videoSlot.classList.remove("is-drag");
        });
      });
      els.videoSlot.addEventListener("drop", (event) => {
        const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
        if (file) addVideoFile(file);
      });
    }

    if (els.videoRemove) {
      els.videoRemove.addEventListener("click", () => {
        setVideo("");
        LDG.showToast("Video removed from this letter.");
      });
    }

    function readImage(file) {
      return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          URL.revokeObjectURL(url);
          resolve(img);
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          reject(new Error("That image could not be read."));
        };
        img.src = url;
      });
    }

    /* Shrink inside the browser. The photo travels inside the link, so a
       letter-sized picture is the difference between a link that sends and
       one that gets cut in half by a chat app. */
    async function shrinkPhoto(file) {
      if (!file || !/^image\//.test(file.type)) throw new Error("Choose an image file for the photo.");
      const img = await readImage(file);
      const longest = Math.max(img.naturalWidth, img.naturalHeight);
      if (!longest) throw new Error("That image could not be read.");
      const steps = [
        { edge: 820, quality: 0.7 },
        { edge: 680, quality: 0.64 },
        { edge: 560, quality: 0.58 },
      ];
      let data = "";
      for (const step of steps) {
        const scale = Math.min(1, step.edge / longest);
        const width = Math.max(1, Math.round(img.naturalWidth * scale));
        const height = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fffaf0";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        let candidate = "";
        try {
          candidate = canvas.toDataURL("image/webp", step.quality);
        } catch (err) {
          candidate = "";
        }
        if (candidate.indexOf("data:image/webp") !== 0) {
          candidate = canvas.toDataURL("image/jpeg", step.quality);
        }
        data = candidate;
        if (data.length <= 90000) break;
      }
      if (!data) throw new Error("That photo could not be added.");
      if (data.length > 180000) throw new Error("That photo is still too big. Try a smaller one.");
      return data;
    }

    async function addPhoto(file) {
      if (!file) return;
      if (els.photoSub) els.photoSub.textContent = "Shrinking the photo…";
      try {
        const data = await shrinkPhoto(file);
        setPhoto(data);
        LDG.showToast("Photo added. It will open with the letter.");
      } catch (err) {
        LDG.showToast(err && err.message ? err.message : "That photo could not be added.");
        renderPhoto();
      }
    }

    if (els.photoPaste) {
      els.photoPaste.addEventListener("click", async () => {
        if (!navigator.clipboard || !navigator.clipboard.read) {
          LDG.showToast("Press Ctrl+V inside the page to paste the photo.");
          return;
        }
        try {
          const items = await navigator.clipboard.read();
          for (const item of items) {
            const type = item.types.find((t) => t.indexOf("image/") === 0);
            if (!type) continue;
            const blob = await item.getType(type);
            await addPhoto(new File([blob], "photo", { type }));
            return;
          }
          LDG.showToast("There is no image on the clipboard. Copy a photo first.");
        } catch (err) {
          LDG.showToast("The browser blocked the clipboard. Click the page and press Ctrl+V.");
        }
      });
    }

    if (els.photoInput) {
      els.photoInput.addEventListener("change", () => {
        const file = els.photoInput.files && els.photoInput.files[0];
        els.photoInput.value = "";
        addPhoto(file);
      });
    }

    if (els.photoRemove) {
      els.photoRemove.addEventListener("click", () => {
        setPhoto("");
        LDG.showToast("Photo removed from this letter.");
      });
    }

    if (els.photoSlot) {
      ["dragenter", "dragover"].forEach((name) => {
        els.photoSlot.addEventListener(name, (event) => {
          event.preventDefault();
          els.photoSlot.classList.add("is-drag");
        });
      });
      ["dragleave", "dragend", "drop"].forEach((name) => {
        els.photoSlot.addEventListener(name, (event) => {
          event.preventDefault();
          els.photoSlot.classList.remove("is-drag");
        });
      });
      els.photoSlot.addEventListener("drop", (event) => {
        const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
        if (!file) return;
        if (/^video\//.test(file.type)) addVideoFile(file);
        else addPhoto(file);
      });
    }

    document.addEventListener("paste", (event) => {
      if (!els.stepCompose.classList.contains("is-active")) return;
      const data = event.clipboardData;
      if (!data) return;
      const files = Array.from(data.files || []);
      let video = files.find((file) => /^video\//.test(file.type)) || null;
      if (!video) {
        const entry = Array.from(data.items || []).find(
          (item) => item.kind === "file" && /^video\//.test(item.type)
        );
        if (entry) video = entry.getAsFile();
      }
      if (video) {
        event.preventDefault();
        addVideoFile(video);
        return;
      }
      let image = files.find((file) => /^image\//.test(file.type)) || null;
      if (!image) {
        const item = Array.from(data.items || []).find(
          (entry) => entry.kind === "file" && /^image\//.test(entry.type)
        );
        if (item) image = item.getAsFile();
      }
      if (!image) return;
      event.preventDefault();
      addPhoto(image);
    });

    function saveLetter() {
      const id = state.moments[current];
      if (!id) return;
      const existing = letterFor(id);
      state.letters[id] = {
        body: els.body.value,
        roses: existing.roses,
        song: existing.song,
        photo: existing.photo,
        video: existing.video,
      };
      els.deskStatus.textContent = els.body.value.trim() ? "written" : "not written yet";
      const railActive = $(".rail-item.is-active span:last-child", els.railList);
      persist();
      renderRail();
    }

    let inputTimer = null;
    els.body.addEventListener("input", () => {
      const words = LDG.wordCount(els.body.value);
      els.wpCount.textContent = `${words} ${words === 1 ? "word" : "words"}`;
      autosize();
      els.deskStatus.textContent = els.body.value.trim() ? "written" : "not written yet";
      clearTimeout(inputTimer);
      inputTimer = setTimeout(saveLetter, 350);
    });

    /* The body saves 350 ms after the last keystroke. Anything that reads the
       letters — sealing, copying, previewing — has to flush that first. */
    function flushLetter() {
      clearTimeout(inputTimer);
      saveLetter();
    }

    function autosize() {
      els.body.style.height = "auto";
      els.body.style.height = Math.max(260, els.body.scrollHeight) + "px";
    }

    els.nextLetter.addEventListener("click", () => {
      saveLetter();
      if (current < state.moments.length - 1) {
        current += 1;
        renderRail();
        loadLetter();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const unwritten = state.moments.filter((id) => !letterFor(id).body.trim());
        if (unwritten.length) {
          LDG.showToast(`${unwritten.length} ${unwritten.length === 1 ? "letter is" : "letters are"} still empty. They'll open a blank page.`);
          const first = state.moments.findIndex((id) => !letterFor(id).body.trim());
          current = first;
          renderRail();
          loadLetter();
          return;
        }
        showStep(3);
      }
    });

    els.removeLetter.addEventListener("click", () => {
      if (state.moments.length <= min) {
        LDG.showToast("Keep one letter — add another before removing this one.");
        return;
      }
      const id = state.moments[current];
      state.moments.splice(current, 1);
      delete state.letters[id];
      current = Math.min(current, state.moments.length - 1);
      persist();
      renderRail();
      loadLetter();
      LDG.showToast("Letter removed. You can add it back any time.");
    });

    els.addMoment.addEventListener("click", () => {
      saveLetter();
      returnToCompose = true;
      showStep(0);
    });

    els.editNames.addEventListener("click", () => {
      saveLetter();
      showStep(1);
    });

    els.rosesBtn.addEventListener("click", () => {
      const id = state.moments[current];
      const l = letterFor(id);
      l.roses = !l.roses;
      state.letters[id] = { body: l.body, roses: l.roses, song: l.song, photo: l.photo, video: l.video };
      els.rosesBtn.classList.toggle("is-on", l.roses);
      els.rosesBtn.setAttribute("aria-pressed", String(l.roses));
      els.rosesSub.textContent = l.roses ? "Roses added — click to remove" : "A bunch left on their sill";
      persist();
      if (l.roses) LDG.showToast("A bunch of roses will be waiting beside this letter.");
    });

    /* ideas */
    els.ideasBtn.addEventListener("click", () => {
      const m = LDG.momentById(state.moments[current], state.aud);
      const ideas = (m && m.ideas) || [];
      els.ideaList.innerHTML = ideas
        .map(
          (idea, i) => `
          <button class="idea" type="button" data-idea="${i}">
            <span>Opening ${i + 1}</span>${LDG.esc(idea)}
          </button>`
        )
        .join("");
      $$(".idea", els.ideaList).forEach((btn) => {
        btn.addEventListener("click", () => {
          const text = ideas[Number(btn.dataset.idea)] || "";
          const currentVal = els.body.value.trim();
          els.body.value = currentVal ? `${currentVal}\n\n${text}` : text;
          els.body.dispatchEvent(new Event("input"));
          els.body.focus();
          closeModals();
        });
      });
      openModal(els.ideasModal);
    });

    /* song */
    els.songBtn.addEventListener("click", () => {
      const l = letterFor(state.moments[current]);
      els.songUrl.value = l.song ? l.song.url : "";
      els.songNote.value = l.song && l.song.note ? l.song.note : "";
      els.removeSong.style.display = l.song ? "" : "none";
      openModal(els.songModal);
      setTimeout(() => els.songUrl.focus(), 200);
    });

    els.saveSong.addEventListener("click", async () => {
      const parsed = LDG.parseSongLink(els.songUrl.value);
      if (!parsed) {
        LDG.showToast("Paste a Spotify, YouTube, Apple Music or SoundCloud link.");
        els.songUrl.focus();
        return;
      }
      const resolved = (await LDG.resolveSong(parsed)) || parsed;
      const id = state.moments[current];
      const l = letterFor(id);
      state.letters[id] = {
        body: l.body,
        roses: l.roses,
        photo: l.photo,
        video: l.video,
        song: {
          url: resolved.url,
          provider: resolved.provider,
          type: resolved.type,
          id: resolved.id,
          note: els.songNote.value.trim() || resolved.title || "",
        },
      };
      els.songBtn.classList.add("is-on");
      els.songBtn.setAttribute("aria-pressed", "true");
      els.songSub.textContent = songLabel(state.letters[id].song);
      persist();
      closeModals();
      LDG.showToast("A little radio will play this beside the letter.");
    });

    els.removeSong.addEventListener("click", () => {
      const id = state.moments[current];
      const l = letterFor(id);
      state.letters[id] = { body: l.body, roses: l.roses, song: null, photo: l.photo, video: l.video };
      els.songBtn.classList.remove("is-on");
      els.songBtn.setAttribute("aria-pressed", "false");
      els.songSub.textContent = "Something to play while they read";
      persist();
      closeModals();
    });

    function openModal(el) {
      el.classList.add("is-open");
      el.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function closeModals() {
      $$(".modal").forEach((m) => {
        m.classList.remove("is-open");
        m.setAttribute("aria-hidden", "true");
      });
      document.body.style.overflow = "";
    }
    $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModals));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModals();
    });

    /* ---------------------------------------------------------- ready */
    function renderReady() {
      updateNamePreview();
      const total = state.moments.length;
      els.rpCount.textContent = `${total} ${total === 1 ? "letter" : "letters"}`;
      els.rpDate.textContent = `For ${state.names.to || "them"}`;
      els.coFeature1.textContent = `${total} sealed ${total === 1 ? "letter" : "letters"}, each labelled for its moment`;
      els.rpCaption.textContent = total === 1
        ? "One envelope, for the day they need it."
        : `${total} envelopes, one for each moment.`;

      const list = state.moments.slice();
      const top = list[0];
      const middle = list[Math.floor(list.length / 2)] || list[0];
      const bottom = list[list.length - 1];
      const order = [bottom, middle, top].filter(Boolean);
      els.envStack.innerHTML = order
        .map((id) => {
          const m = LDG.momentById(id, state.aud) || { label: "…" };
          return `
            <div class="stack-env">
              <span class="se-to"><small>To</small>${LDG.esc(LDG.firstName(state.names.to))}</span>
              <span class="se-stamp">${LDG.stampHTML(theme.stampTop, theme.stampBottom, "0" + (state.moments.indexOf(id) + 1), "is-sm")}</span>
              <span class="se-moment">open when ${LDG.esc(m.label)}</span>
            </div>`;
        })
        .join("");

      els.checkout.classList.toggle("is-sealed", state.sealed);
      els.linkBox.hidden = !state.sealed;
      if (state.sealed && state.link) {
        els.giftLink.value = state.link;
        els.openPreview.href = state.link;
        els.sealedSub.textContent = `${total} ${total === 1 ? "letter is" : "letters are"} sealed and waiting.`;
      }
      if (state.timing === "date" && state.date) {
        els.coDate.value = state.date;
      } else if (!els.coDate.value) {
        const d = new Date();
        d.setDate(d.getDate() + 7);
        els.coDate.value = d.toISOString().slice(0, 10);
        state.date = els.coDate.value;
      }
      els.coDateWrap.classList.toggle("is-on", state.timing === "date");
      $$("[data-timing]").forEach((btn) => btn.classList.toggle("is-on", btn.dataset.timing === state.timing));
      persist();
    }

    $$("[data-timing]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.timing = btn.dataset.timing;
        $$("[data-timing]").forEach((b) => b.classList.toggle("is-on", b === btn));
        els.coDateWrap.classList.toggle("is-on", state.timing === "date");
        persist();
      });
    });
    els.coDate.addEventListener("change", () => {
      state.date = els.coDate.value;
      persist();
    });

    function giftPayload() {
      return {
        v: 1,
        k: "letters",
        th: themeKey,
        aud: state.aud,
        to: state.names.to || "you",
        from: state.names.from || "me",
        made: new Date().toISOString().slice(0, 10),
        live: state.timing === "date" ? state.date : "now",
        letters: state.moments.map((id) => {
          const l = letterFor(id);
          const letter = {
            m: id,
            b: l.body,
            r: l.roses ? 1 : 0,
            s: l.song ? { u: l.song.url, p: l.song.provider, t: l.song.type, i: l.song.id, n: l.song.note || "" } : null,
          };
          if (l.photo) letter.p = l.photo;
          if (l.video) letter.v = l.video;
          return letter;
        }),
      };
    }

    async function makeLink(force, quiet) {
      if (force) {
        els.sealBtn.disabled = true;
        els.sealBtn.innerHTML = state.sealed ? `Making the link…` : `Sealing…`;
      }
      const code = await LDG.packGift(giftPayload());
      const link = `${location.origin}${theme.pageBase}open/#g=${code}`;
      if (link !== state.link) {
        if (!quiet && link.length > 120000) {
          LDG.showToast("This link is long because it carries a photo. Send it as a message rather than a caption.");
        }
        state.link = link;
        persist();
      }
      if (force) {
        els.sealBtn.disabled = false;
        els.sealBtn.innerHTML = `Seal &amp; get the link <span class="arr" aria-hidden="true">→</span>`;
      }
      return link;
    }

    function showLink(link) {
      state.link = link;
      els.linkBox.hidden = false;
      els.giftLink.value = link;
      els.openPreview.href = link;
    }

    /* Keeps a sealed draft honest: the visible link always matches the
       letters as they are right now, including anything added after sealing. */
    async function refreshSealedLink() {
      if (!state.sealed) return;
      const link = await makeLink(false, true);
      showLink(link);
    }

    els.sealBtn.addEventListener("click", async () => {
      if (state.timing === "date" && !els.coDate.value) {
        LDG.showToast("Pick the day the link should open.");
        els.coDate.focus();
        return;
      }
      state.date = els.coDate.value;
      state.sealed = true;
      const link = await makeLink(true);
      els.checkout.classList.add("is-sealed");
      showLink(link);
      els.sealedSub.textContent = `${state.moments.length} ${state.moments.length === 1 ? "letter is" : "letters are"} sealed and waiting.`;
      els.readyNoteText.textContent = "This link is the only copy — send it to them, or keep it somewhere safe and send it later.";
      persist();
      els.linkBox.scrollIntoView({ behavior: "smooth", block: "center" });
      LDG.showToast("Sealed. Your private link is ready.");
    });

    els.previewBtn.addEventListener("click", async () => {
      const w = window.open("about:blank", "_blank");
      flushLetter();
      const link = await makeLink(false);
      showLink(link);
      if (w) w.location.href = link;
      else LDG.showToast("Pop-up blocked — the link is below.");
    });

    /* A click selects the whole link, so a manual copy never loses the end. */
    els.giftLink.addEventListener("focus", () => els.giftLink.select());
    els.giftLink.addEventListener("click", () => els.giftLink.select());

    els.copyLink.addEventListener("click", async () => {
      /* Build the link from the letters as they are right now, so a video or
         song added a moment ago can never be left out of the copied link. */
      if (state.sealed) flushLetter();
      const value = state.sealed ? await makeLink(false, true) : els.giftLink.value;
      if (!value) return;
      if (state.sealed) showLink(value);
      try {
        await navigator.clipboard.writeText(value);
      } catch (err) {
        els.giftLink.select();
        document.execCommand("copy");
      }
      els.copyLink.textContent = "Copied";
      setTimeout(() => (els.copyLink.textContent = "Copy"), 1800);
      LDG.showToast("Link copied. Go make someone's day.");
    });

    if (els.openPreview) {
      els.openPreview.addEventListener("click", async (event) => {
        if (!state.sealed) return;
        event.preventDefault();
        flushLetter();
        const link = await makeLink(false, true);
        showLink(link);
        const w = window.open(link, "_blank", "noopener");
        if (!w) location.href = link;
      });
    }

    $$("[data-back]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.back === "0") showStep(0);
        else if (btn.dataset.back === "2") {
          current = 0;
          showStep(2);
        }
      });
    });

    /* back buttons inside steps (names/compose) */
    $$("[data-back-step]").forEach((btn) => {
      btn.addEventListener("click", () => showStep(Number(btn.dataset.backStep)));
    });

    /* start */
    if (state.sealed && state.link) {
      showStep(3);
    } else {
      showStep(0);
    }
    if (state.sealed && state.link) {
      els.giftLink.value = state.link;
      els.openPreview.href = state.link;
    }
    updateNamePreview();
  });
})();
