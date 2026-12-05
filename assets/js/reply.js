/* Reads back a reply written on the recipient page */
(function () {
  "use strict";
  const LDG = window.LDG;
  const { $ } = LDG;

  const THEME_META = {
    open: { name: "Open when letters", top: "LOVE", bottom: "POST", cls: "theme-open", write: "/open-when-letters/write/" },
    bunny: { name: "Bunny letters", top: "HOP", bottom: "POST", cls: "theme-bunny", write: "/bunny-letters/write/" },
    kitty: { name: "Kitty card", top: "MEOW", bottom: "POST", cls: "theme-open", write: "/kitty-card/create/" },
  };

  function parseReply() {
    if (LDG.parseGiftCode) return LDG.parseGiftCode("r");
    const raw = (location.hash || "").replace(/^#/, "");
    if (!raw) return "";
    return new URLSearchParams(raw).get("r") || "";
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T12:00:00");
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  LDG.ready(async () => {
    const code = parseReply();
    let reply = null;
    if (code) {
      try {
        reply = await LDG.unpackGift(code);
      } catch (err) {
        reply = null;
      }
    }
    const root = $("#replyRoot");
    const invalid = $("#invalidReply");

    if (!reply || typeof reply !== "object" || !reply.b) {
      root.hidden = true;
      invalid.hidden = false;
      return;
    }

    const themeKey = reply.th === "bunny" ? "bunny" : reply.th === "kitty" ? "kitty" : "open";
    const meta = THEME_META[themeKey];
    const sign = LDG.signOff(reply.aud);
    document.body.classList.add(meta.cls);

    const from = String(reply.from || "They").trim();
    const to = String(reply.to || "you").trim();
    const label = String(reply.label || "your letters");
    root.hidden = false;
    invalid.hidden = true;
    document.title = `${from} wrote back — Waypost`;

    $("#replyEyebrow").textContent = `A reply from ${from}`;
    $("#replyHeadH1").textContent = `${from} wrote back.`;
    $("#replyLede").textContent = `About ${label}.`;
    $("#replyTheme").textContent = meta.name;
    $("#replyDate").textContent = formatDate(reply.d);
    $("#replyLabel").textContent = label.charAt(0).toUpperCase() + label.slice(1);
    $("#replyStamp").innerHTML = LDG.stampHTML(meta.top, meta.bottom, "01", "is-sm is-tilt");
    $("#replyTo").textContent = LDG.firstName(to);
    $("#replyBodyText").textContent = reply.b;
    $("#replyFrom").textContent = from;
    $("#replySignWord").textContent = sign.letter;
    $("#replyFoot").textContent = `${sign.sealed} · sent back to you`;
    $("#replyCTA").href = meta.write;
    $("#replyCTA").innerHTML = themeKey === "kitty"
      ? `Make a kitty card <span class="arr" aria-hidden="true">→</span>`
      : `Write your own letters <span class="arr" aria-hidden="true">→</span>`;
    $("#replyFooterNote").textContent = `Now it's your turn, ${LDG.firstName(to)}.`;
  });
})();
