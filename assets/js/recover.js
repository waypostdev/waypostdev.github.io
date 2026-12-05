/* Recover a gift link from the drafts saved in this browser. */
(function () {
  "use strict";

  const LDG = window.LDG;
  const { $, esc } = LDG;

  const KINDS = [
    {
      key: "open",
      label: "Open when letters",
      page: "/open-when-letters/open/",
      hash: "g",
      kind: "letters",
    },
    {
      key: "bunny",
      label: "Bunny letters",
      page: "/bunny-letters/open/",
      hash: "g",
      kind: "letters",
    },
    {
      key: "kitty",
      label: "Kitty card",
      page: "/kitty-card/open/",
      hash: "k",
      kind: "kitty",
    },
  ];

  function codeFromLink(link) {
    if (!link) return "";
    const hash = String(link).split("#")[1] || "";
    return hash.replace(/^\?/, "").replace(/^[gkr]=/, "");
  }

  async function readLink(link) {
    const code = codeFromLink(link);
    if (!code) return null;
    try {
      return await LDG.unpackGift(code);
    } catch (err) {
      return null;
    }
  }

  function lettersPayload(draft, themeKey) {
    const moments = Array.isArray(draft.moments) ? draft.moments.slice() : [];
    const letters =
      draft.letters && typeof draft.letters === "object" ? draft.letters : {};
    if (!moments.length) {
      Object.keys(letters).forEach((id) => moments.push(id));
    }
    return {
      v: 1,
      k: "letters",
      th: themeKey,
      aud: draft.aud || "friends",
      to: (draft.names && draft.names.to) || "you",
      from: (draft.names && draft.names.from) || "me",
      made: new Date().toISOString().slice(0, 10),
      live: draft.timing === "date" ? draft.date : "now",
      letters: moments.map((id) => {
        const l = letters[id] || {};
        return {
          m: id,
          b: typeof l.body === "string" ? l.body : "",
          r: l.roses ? 1 : 0,
          s: l.song
            ? {
                u: l.song.url,
                p: l.song.provider,
                t: l.song.type,
                i: l.song.id,
                n: l.song.note || "",
              }
            : null,
        };
      }),
    };
  }

  function kittyPayload(draft) {
    const found = LDG.KITTY.byId(draft.occ);
    return {
      v: 1,
      k: "kitty",
      aud: draft.aud || "friends",
      occ: draft.customOccasion ? "custom" : draft.occ,
      occLabel: draft.customOccasion || (found && found.label) || "Just because",
      th: draft.th,
      to: draft.to || "you",
      from: draft.from || "me",
      msg: String(draft.msg || "").trim(),
      made: new Date().toISOString().slice(0, 10),
      live: draft.timing === "date" ? draft.date : "now",
      song: draft.song
        ? {
            u: draft.song.url,
            p: draft.song.provider,
            t: draft.song.type,
            i: draft.song.id,
            n: "",
          }
        : null,
    };
  }

  async function candidate(kind) {
    const draft = LDG.loadDraft(kind.key);
    if (!draft) return null;

    const saved = await readLink(draft.link);
    if (
      saved &&
      saved.k === kind.kind &&
      (kind.kind !== "letters" || !saved.th || saved.th === kind.key)
    ) {
      return {
        kind,
        draft,
        link: draft.link,
        gift: saved,
        source: "saved",
      };
    }

    if (kind.kind === "letters" && !(draft.sealed || draft.paid)) return null;
    if (kind.kind === "kitty" && !String(draft.msg || "").trim()) return null;

    const payload =
      kind.kind === "kitty"
        ? kittyPayload(draft)
        : lettersPayload(draft, kind.key);
    if (kind.kind === "letters" && !payload.letters.length) return null;

    const code = await LDG.packGift(payload);
    return {
      kind,
      draft,
      link: `${location.origin}${kind.page}#${kind.hash}=${code}`,
      gift: payload,
      source: "rebuilt",
    };
  }

  function savedDate(draft) {
    if (!draft || !draft.savedAt) return "";
    try {
      return new Date(draft.savedAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch (err) {
      return "";
    }
  }

  function titleFor(found) {
    const d = found.draft;
    if (found.kind.kind === "kitty") {
      return `To ${d.to || "you"}, from ${d.from || "me"}`;
    }
    return `To ${(d.names && d.names.to) || "you"}, from ${(d.names && d.names.from) || "me"}`;
  }

  function metaFor(found) {
    const bits = [];
    const when = savedDate(found.draft);
    if (when) bits.push(`Saved ${when}`);
    if (found.kind.kind === "letters") {
      const count = found.gift.letters ? found.gift.letters.length : 0;
      bits.push(count === 1 ? "1 letter" : `${count} letters`);
    } else if (found.gift.msg) {
      bits.push(`${LDG.wordCount(found.gift.msg)} words`);
    }
    return bits.join(" &middot; ");
  }

  function cardHTML(found) {
    const verified = found.source === "saved";
    return `
      <article class="recover-card" data-link="${esc(found.link)}">
        <div class="recover-card-top">
          <div>
            <p class="recover-kicker">${esc(found.kind.label)}</p>
            <h2>${esc(titleFor(found))}</h2>
            <p class="recover-meta">${metaFor(found)}</p>
          </div>
          <span class="recover-badge ${verified ? "ok" : "warn"}">${
            verified ? "Verified link" : "Rebuilt here"
          }</span>
        </div>
        <div class="recover-linkrow">
          <input class="recover-input" type="text" readonly value="${esc(
            found.link
          )}" aria-label="Recovered gift link" />
          <button class="btn btn-sm" type="button" data-copy>Copy link</button>
        </div>
        <div class="recover-actions">
          <a class="btn btn-ghost btn-sm" href="${esc(
            found.link
          )}" target="_blank" rel="noopener">Open gift <span class="arr" aria-hidden="true">&rarr;</span></a>
          <span class="recover-source">${
            verified
              ? "The exact link saved on this device."
              : "A fresh, verified link rebuilt from the draft on this device."
          }</span>
        </div>
      </article>`;
  }

  async function copyText(text, button) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      const input = button
        .closest(".recover-card")
        .querySelector(".recover-input");
      input.focus();
      input.select();
      document.execCommand("copy");
    }
    const old = button.textContent;
    button.textContent = "Copied";
    setTimeout(() => {
      button.textContent = old;
    }, 1600);
  }

  LDG.ready(async function () {
    const list = $("#recoverList");
    const empty = $("#recoverEmpty");
    if (!list || !empty) return;

    const found = [];
    for (const kind of KINDS) {
      const item = await candidate(kind);
      if (item) found.push(item);
    }

    if (!found.length) {
      empty.hidden = false;
      return;
    }

    list.innerHTML = found.map(cardHTML).join("");
    list.hidden = false;

    list.addEventListener("click", function (event) {
      const button = event.target.closest("[data-copy]");
      if (!button) return;
      const card = button.closest(".recover-card");
      if (!card) return;
      copyText(card.dataset.link, button);
    });

    list.querySelectorAll(".recover-input").forEach((input) => {
      input.addEventListener("focus", () => input.select());
      input.addEventListener("click", () => input.select());
    });
  });
})();
