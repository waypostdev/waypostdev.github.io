/* Shared data, encoding and small helpers for Waypost */
(function () {
  "use strict";

  const MOMENTS = [
    {
      id: "miss",
      label: "you miss me",
      aud: ["friends", "couples"],
      ideas: [
        "I keep reaching for my phone to tell you this.",
        "The bed is too big and the couch is too empty and I keep looking at the door.",
        "Tell me about your day. The boring version. I want all of it.",
      ],
    },
    {
      id: "bad-day",
      label: "you had a bad day",
      aud: ["friends", "couples"],
      ideas: [
        "First: breathe. Whatever it was, it doesn't get to have the whole day.",
        "If I were there, I'd put the kettle on and let you talk for an hour without fixing anything.",
        "You don't have to be okay on your own. That's what I'm for.",
      ],
    },
    {
      id: "cant-sleep",
      label: "you can't sleep",
      aud: ["friends", "couples"],
      ideas: [
        "It's late and your brain has decided to be loud. Let me be louder.",
        "Here's a slow one: describe a room we've been in together — the light, the noise, the way it smelled.",
        "Put your phone face down after this. I'll be here in the morning.",
      ],
    },
    {
      id: "laugh",
      label: "you need a laugh",
      aud: ["friends"],
      ideas: [
        "Remember the time we laughed so hard in public that a stranger had to look away?",
        "Your laugh is the first thing I miss and the first thing I hear in a crowded room.",
        "Be ridiculous today. For me. It suits you.",
      ],
    },
    {
      id: "goodbye",
      label: "we just said goodbye",
      aud: ["friends", "couples"],
      ideas: [
        "The airport always wins, doesn't it.",
        "I'm not sad because you left. I'm sad because the ordinary days without you are still days.",
        "One goodbye closer to the next hello.",
      ],
    },
    {
      id: "counting",
      label: "you're counting the days",
      aud: ["couples"],
      ideas: [
        "I counted this morning. I won't tell you the number because you'll make fun of me.",
        "The calendar is doing that thing again where it moves too slowly.",
        "What's the first thing we're doing when I see you? Be specific.",
      ],
    },
    {
      id: "doubt",
      label: "you doubt us",
      friendLabel: "you doubt yourself",
      aud: ["friends", "couples"],
      ideas: [
        "If you're reading this, you've been in your head again. Come out. I'm here.",
        "Nothing about us is unclear to me.",
        "Ask me the question. I'd rather answer it than have you wonder.",
      ],
    },
    {
      id: "proud",
      label: "you're proud of yourself",
      aud: ["friends", "couples"],
      ideas: [
        "I saw what you did and I've been telling everyone about it.",
        "You are the most quietly stubborn person I know. I love that about you.",
        "You don't need me to be proud of you. But I am. Fiercely.",
      ],
    },
    {
      id: "birthday",
      label: "it's your birthday",
      aud: ["friends", "couples"],
      ideas: [
        "Happy birthday to the person who made distance feel like a detail.",
        "I wish I were there to make a fool of myself with a terrible cake.",
        "This year I hope you get everything you're too humble to ask for.",
      ],
    },
    {
      id: "raining",
      label: "it's raining",
      aud: ["friends", "couples"],
      ideas: [
        "It's raining here too. I checked.",
        "Put something warm on. I'm not there to steal your hoodie, so it's all yours.",
        "I like thinking of you listening to the same rain.",
      ],
    },
    {
      id: "lonely",
      label: "you feel lonely",
      aud: ["friends", "couples"],
      ideas: [
        "You're not on your own in this. I'm on the other end of the map, but I'm here.",
        "I know it's not the same as a hand on your back. I'd give anything for it to be.",
        "Call me. Even if you don't have anything to say.",
      ],
    },
    {
      id: "love",
      label: "you need to hear I love you",
      aud: ["couples"],
      ideas: [
        "I love you. I know you know. I just like saying it in a way you can keep.",
        "The distance has never made me love you less. If anything, it's made me very annoying about it.",
        "I'd choose the same stupid, expensive, inconvenient love again.",
      ],
    },
    {
      id: "poem",
      label: "you need a poem",
      aud: ["friends"],
      ideas: [
        "I tried to write you a poem and it rhymed “you” with “you.” So: you. Just you.",
        "Some people get sonnets. You get this, which is technically also a sonnet if you're generous.",
        "If I could post you the sky, I would. For now: a letter, a stamp, and all of me.",
      ],
    },
    {
      id: "randomly",
      label: "you want something random",
      aud: ["friends"],
      ideas: [
        "No big occasion. No reason. Just a letter that found you.",
        "This one is for a Tuesday. Any Tuesday. The kind that needs a small, good thing.",
        "Pick this one when you can't decide. I'd have picked it for you.",
      ],
    },
  ];

  const AUDIENCE_KEY = "waypost-audience";

  function normalizeAudience(value) {
    return value === "friends" || value === "couples" ? value : "all";
  }

  function savedAudience() {
    try {
      return normalizeAudience(localStorage.getItem(AUDIENCE_KEY));
    } catch (err) {
      return "all";
    }
  }

  function saveAudience(aud) {
    try {
      localStorage.setItem(AUDIENCE_KEY, normalizeAudience(aud));
    } catch (err) {
      /* storage may be unavailable */
    }
  }

  function currentAudience() {
    return normalizeAudience(getParam("aud") || savedAudience());
  }

  function audienceName(aud) {
    const value = normalizeAudience(aud);
    return value === "friends" ? "friends" : value === "couples" ? "couples" : "everyone";
  }

  const SIGNOFFS = {
    couples: {
      letter: "all my love",
      card: "with love",
      sealed: "Sealed with love",
      sealedLower: "sealed with love",
      noun: "love",
      heart: "♥",
    },
    friends: {
      letter: "all my best",
      card: "with warmth",
      sealed: "Sealed with care",
      sealedLower: "sealed with care",
      noun: "warmth",
      heart: "✦",
    },
  };

  function signOff(aud) {
    return normalizeAudience(aud) === "couples" ? SIGNOFFS.couples : SIGNOFFS.friends;
  }

  function momentsFor(aud) {
    const value = normalizeAudience(aud);
    const list = value === "all" ? MOMENTS.slice() : MOMENTS.filter((m) => m.aud.includes(value));
    return list.map((m) => momentById(m.id, value));
  }

  const THEMES = {
    open: {
      key: "open",
      name: "Open when letters",
      pageBase: "/open-when-letters/",
      themeClass: "theme-open",
      stampTop: "LOVE",
      stampBottom: "POST",
      delivered: "delivered by swallow",
    },
    bunny: {
      key: "bunny",
      name: "Bunny letters",
      pageBase: "/bunny-letters/",
      themeClass: "theme-bunny",
      stampTop: "HOP",
      stampBottom: "POST",
      delivered: "delivered by bunny",
    },
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));
  }

  function momentById(id, aud) {
    const moment = MOMENTS.find((m) => m.id === id) || null;
    if (!moment) return null;
    if (normalizeAudience(aud) === "friends" && moment.friendLabel) {
      return { ...moment, label: moment.friendLabel };
    }
    return moment;
  }

  function getParam(name) {
    return new URLSearchParams(location.search).get(name);
  }

  function stampHTML(top, bottom, num, cls = "") {
    return `<span class="stamp ${cls}"><span class="stamp-in"><span class="stamp-word">${esc(top)}</span><svg class="stamp-heart" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C6 14.5 1 11 1 6.6A5.3 5.3 0 0112 4a5.3 5.3 0 0111 2.6C23 11 18 14.5 12 21z" fill="currentColor"/></svg><span class="stamp-word">${esc(bottom)}</span><span class="stamp-num">${esc(num)}</span></span></span>`;
  }

  function b64urlEncode(bytes) {
    let binary = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function b64urlDecode(str) {
    const normalized = str.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  async function packGift(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    if (typeof CompressionStream !== "undefined") {
      try {
        const cs = new CompressionStream("deflate-raw");
        const stream = new Blob([bytes]).stream().pipeThrough(cs);
        const buffer = await new Response(stream).arrayBuffer();
        return "z" + b64urlEncode(new Uint8Array(buffer));
      } catch (err) {
        /* fall through to plain */
      }
    }
    return "j" + b64urlEncode(bytes);
  }

  async function unpackGift(code) {
    if (!code) throw new Error("Empty gift code");
    const mode = code[0];
    const data = code.slice(1);
    let bytes = b64urlDecode(data);
    if (mode === "z") {
      if (typeof DecompressionStream === "undefined") throw new Error("This browser cannot open compressed links");
      const ds = new DecompressionStream("deflate-raw");
      const stream = new Blob([bytes]).stream().pipeThrough(ds);
      const buffer = await new Response(stream).arrayBuffer();
      bytes = new Uint8Array(buffer);
    } else if (mode !== "j") {
      throw new Error("Unknown gift format");
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  async function buildGiftLink(pageBase, gift) {
    const code = await packGift(gift);
    return `${location.origin}${pageBase}#g=${code}`;
  }

  function draftKey(themeKey) {
    return "ldg-draft-" + themeKey;
  }

  function saveDraft(themeKey, state) {
    try {
      localStorage.setItem(draftKey(themeKey), JSON.stringify({ ...state, savedAt: Date.now() }));
    } catch (err) {
      /* storage may be unavailable */
    }
  }

  function loadDraft(themeKey) {
    try {
      const raw = localStorage.getItem(draftKey(themeKey));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      return parsed;
    } catch (err) {
      return null;
    }
  }

  function clearDraft(themeKey) {
    try {
      localStorage.removeItem(draftKey(themeKey));
    } catch (err) {
      /* noop */
    }
  }

  /* True when the page was opened by following a link or typing the address,
     rather than reloaded or restored from history. Creators use this to start
     a brand-new gift instead of restoring the previous one. */
  function freshNavigation() {
    try {
      const entry = performance.getEntriesByType("navigation")[0];
      return !entry || entry.type === "navigate";
    } catch (err) {
      return false;
    }
  }

  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("ldgToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "ldgToast";
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = message;
    requestAnimationFrame(() => el.classList.add("is-on"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-on"), 3400);
  }

  function wordCount(text) {
    return (String(text).trim().match(/\S+/g) || []).length;
  }

  function firstName(name) {
    return String(name || "").trim().split(/\s+/)[0] || "you";
  }

  function spotifyTarget(url) {
    const parts = url.pathname.split("/").filter(Boolean);
    const at = parts.findIndex((part) =>
      ["track", "album", "playlist", "episode", "show", "artist"].includes(part)
    );
    if (at >= 0 && parts[at + 1]) return { type: parts[at], id: parts[at + 1] };
    return null;
  }

  function parseSongLink(raw) {
    let value = String(raw || "").trim();
    if (!value) return null;
    if (!/^https?:\/\//i.test(value)) {
      if (!/^[\w.-]+\.[a-z]{2,}(?:[/:?#]|$)/i.test(value)) return null;
      value = "https://" + value;
    }
    let url;
    try {
      url = new URL(value);
    } catch (err) {
      return null;
    }
    if (!/^https?:$/.test(url.protocol)) return null;
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "open.spotify.com") {
      const target = spotifyTarget(url);
      if (target) {
        return { provider: "spotify", type: target.type, id: target.id, url: url.toString(), label: `Spotify ${target.type}` };
      }
      return { provider: "spotify-short", type: "link", id: "", url: url.toString(), label: "Spotify" };
    }
    if (host === "spotify.link" || host === "spotify.app.link") {
      /* The mobile share sheet hands out these short links. They carry no
         track id, so the reader expands them through Spotify's oEmbed API. */
      return { provider: "spotify-short", type: "link", id: "", url: url.toString(), label: "Spotify" };
    }
    if (host === "music.apple.com" || host.endsWith(".music.apple.com")) {
      return { provider: "apple", type: "song", id: "", url: url.toString(), label: "Apple Music" };
    }
    if (host === "soundcloud.com" || host.endsWith(".soundcloud.com")) {
      return { provider: "soundcloud", type: "song", id: "", url: url.toString(), label: "SoundCloud" };
    }
    if (host === "deezer.com" || host.endsWith(".deezer.com")) {
      const match = url.pathname.match(/\/(track|album|playlist)\/(\d+)/);
      if (match) {
        return { provider: "deezer", type: match[1], id: match[2], url: url.toString(), label: "Deezer" };
      }
    }
    if (/\.(mp3|m4a|aac|wav|ogg|oga|opus|flac)$/i.test(url.pathname)) {
      return { provider: "audio", type: "audio", id: "", url: url.toString(), label: "Audio file" };
    }
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      if (id) return { provider: "youtube", type: "video", id, url: url.toString(), label: "YouTube" };
    }
    if (host === "youtube.com" || host.endsWith(".youtube.com")) {
      const id =
        url.searchParams.get("v") ||
        (url.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{6,})/) || [])[1] ||
        "";
      if (id) return { provider: "youtube", type: "video", id, url: url.toString(), label: "YouTube" };
    }
    return { provider: "link", type: "link", id: "", url: url.toString(), label: host };
  }

  /* Short Spotify links are opaque; its oEmbed endpoint is CORS-open and
     follows them, so the reader can turn one into a real embed URL. */
  async function resolveSong(song) {
    if (!song) return null;
    let current = song;
    if (!current.provider || current.provider === "link") {
      const parsed = parseSongLink(current.url);
      if (parsed && parsed.provider !== "link") {
        current = { ...current, provider: parsed.provider, type: parsed.type, id: parsed.id };
      }
    }
    if (current.provider !== "spotify-short" && !(current.provider === "spotify" && !current.id)) {
      return current;
    }
    try {
      const res = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(current.url)}`, {
        mode: "cors",
      });
      if (!res.ok) return current;
      const data = await res.json();
      const source = String(data.iframe_url || data.html || "");
      const match = source.match(/\/embed\/(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]+)/);
      if (!match) return current;
      return {
        ...current,
        provider: "spotify",
        type: match[1],
        id: match[2],
        title: data.title || "",
        height: Number(data.height) || 152,
      };
    } catch (err) {
      return current;
    }
  }

  /* A video travels inside the gift link as a URL, never as a file — a clip
     is far too big to fit in a link. YouTube, Vimeo and TikTok get players;
     a direct video URL gets a plain <video>; anything else is a link out. */
  function parseVideoLink(raw) {
    let value = String(raw || "").trim();
    if (!value) return null;
    if (!/^https?:\/\//i.test(value)) {
      if (!/^[\w.-]+\.[a-z]{2,}(?:[/:?#]|$)/i.test(value)) return null;
      value = "https://" + value;
    }
    let url;
    try {
      url = new URL(value);
    } catch (err) {
      return null;
    }
    if (!/^https?:$/.test(url.protocol)) return null;
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0] || "";
      if (id) return { provider: "youtube", id, url: url.toString(), label: "YouTube video", portrait: false };
    }
    if (host === "youtube.com" || host.endsWith(".youtube.com")) {
      const id =
        url.searchParams.get("v") ||
        (url.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{6,})/) || [])[1] ||
        "";
      if (id) return { provider: "youtube", id, url: url.toString(), label: "YouTube video", portrait: false };
    }
    if (host === "vimeo.com" || host.endsWith(".vimeo.com")) {
      const id = (url.pathname.match(/(\d{5,})/) || [])[1] || "";
      if (id) return { provider: "vimeo", id, url: url.toString(), label: "Vimeo video", portrait: false };
    }
    if (host === "tiktok.com" || host.endsWith(".tiktok.com")) {
      const id = (url.pathname.match(/\/video\/(\d{6,})/) || [])[1] || "";
      if (id) return { provider: "tiktok", id, url: url.toString(), label: "TikTok video", portrait: true };
      return { provider: "link", id: "", url: url.toString(), label: "TikTok link", portrait: true };
    }
    if (/\.(mp4|webm|ogv|mov|m4v)$/i.test(url.pathname)) {
      return { provider: "file", id: "", url: url.toString(), label: "Video", portrait: false };
    }
    return { provider: "link", id: "", url: url.toString(), label: host, portrait: false };
  }

  function songEmbed(song) {
    if (!song) return "";
    let item = song;
    if (!item.provider || item.provider === "link") {
      const parsed = parseSongLink(item.url);
      if (parsed && parsed.provider !== "link") {
        item = { ...item, provider: parsed.provider, type: parsed.type, id: parsed.id };
      }
    }
    if (item.provider === "spotify-short") {
      return `<div class="r-embed-pending" data-spotify-url="${esc(item.url)}">Tuning the radio…</div>`;
    }
    if (item.provider === "spotify" && item.id) {
      const height = Number(item.height) || 152;
      return `<iframe src="https://open.spotify.com/embed/${esc(item.type || "track")}/${encodeURIComponent(item.id)}?utm_source=generator" height="${height}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" title="A song they left for you"></iframe>`;
    }
    if (item.provider === "youtube" && item.id) {
      return `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(item.id)}?autoplay=1&rel=0" height="200" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen title="A song they left for you"></iframe>`;
    }
    if (item.provider === "apple") {
      const src = item.url.replace(
        /^https?:\/\/(?:geo\.|embed\.)?music\.apple\.com\//i,
        "https://embed.music.apple.com/"
      );
      const height = /[?&]i=|\/song\//.test(item.url) ? 175 : 450;
      const join = src.includes("?") ? "&" : "?";
      return `<iframe src="${esc(src + join + "theme=auto")}" height="${height}" loading="lazy" allow="autoplay *; encrypted-media *; clipboard-write" title="A song they left for you"></iframe>`;
    }
    if (item.provider === "soundcloud") {
      const src =
        "https://w.soundcloud.com/player/?url=" +
        encodeURIComponent(item.url) +
        "&color=%23c96f5f&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=false";
      return `<iframe src="${esc(src)}" height="166" loading="lazy" allow="autoplay" title="A song they left for you"></iframe>`;
    }
    if (item.provider === "deezer" && item.id) {
      return `<iframe src="https://widget.deezer.com/widget/dark/${esc(item.type || "track")}/${encodeURIComponent(item.id)}" height="220" loading="lazy" allow="autoplay; encrypted-media" title="A song they left for you"></iframe>`;
    }
    if (item.provider === "audio") {
      return `<audio controls autoplay preload="metadata" src="${esc(item.url)}">Your browser can’t play this audio. <a href="${esc(item.url)}" target="_blank" rel="noreferrer">Open the file</a>.</audio>`;
    }
    let host = "the web";
    try {
      host = new URL(item.url).hostname.replace(/^www\./, "");
    } catch (err) {
      /* keep the generic label */
    }
    return `<p class="r-embed-note">This song only plays on ${esc(host)}.</p><a class="btn btn-paper btn-sm" href="${esc(item.url)}" target="_blank" rel="noreferrer">Open it on ${esc(host)} ↗</a>`;
  }

  function scrollToEl(el) {
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 20;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  window.LDG = {
    MOMENTS,
    THEMES,
    AUDIENCE_KEY,
    $,
    $$,
    esc,
    normalizeAudience,
    savedAudience,
    saveAudience,
    currentAudience,
    audienceName,
    signOff,
    momentsFor,
    momentById,
    getParam,
    stampHTML,
    packGift,
    unpackGift,
    buildGiftLink,
    saveDraft,
    loadDraft,
    clearDraft,
    freshNavigation,
    showToast,
    wordCount,
    firstName,
    parseSongLink,
    parseVideoLink,
    resolveSong,
    songEmbed,
    scrollToEl,
    ready,
  };
})();
