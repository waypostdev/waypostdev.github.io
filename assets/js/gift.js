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

  /* Pull a gift code out of the address, tolerating links that picked up
     spaces, quotes, a whole pasted URL, or an encoded # on the way. */
  function parseGiftCode(param) {
    const name = param || "g";
    let raw = (location.hash || "").replace(/^#/, "");
    if (!raw) {
      const encoded = location.href.match(new RegExp("(?:#|%23)" + name + "=([^&\\s]+)", "i"));
      if (encoded) raw = encoded[1];
    }
    if (!raw) return "";
    const tagged = raw.match(new RegExp("(?:^|[?&#])" + name + "=([^&\\s]+)"));
    if (tagged) raw = tagged[1];
    try {
      raw = decodeURIComponent(raw);
    } catch (err) {
      /* keep the raw value */
    }
    return raw.replace(/[\s"'<>]+/g, "");
  }

  function stampHTML(top, bottom, num, cls = "") {
    return `<span class="stamp ${cls}"><span class="stamp-in"><span class="stamp-word">${esc(top)}</span><svg class="stamp-heart" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C6 14.5 1 11 1 6.6A5.3 5.3 0 0112 4a5.3 5.3 0 0111 2.6C23 11 18 14.5 12 21z" fill="currentColor"/></svg><span class="stamp-word">${esc(bottom)}</span><span class="stamp-num">${esc(num)}</span></span></span>`;
  }

  /* Raw DEFLATE decoder used when the browser has no DecompressionStream
     (older Safari, some in-app browsers). Adapted from tiny-inflate v1.0.3.

     The MIT License (MIT)

     Copyright (c) 2015-present Devon Govett

     Permission is hereby granted, free of charge, to any person obtaining a copy
     of this software and associated documentation files (the "Software"), to deal
     in the Software without restriction, including without limitation the rights
     to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
     copies of the Software, and to permit persons to whom the Software is
     furnished to do so, subject to the following conditions:

     The above copyright notice and this permission notice shall be included in all
     copies or substantial portions of the Software.

     THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
     IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
     FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
     AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
     LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
     OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
     SOFTWARE. */
  const inflateRaw = (function () {
    const TINF_OK = 0;

    function Tree() {
      this.table = new Uint16Array(16);
      this.trans = new Uint16Array(288);
    }

    function Data(source, dest) {
      this.source = source;
      this.sourceIndex = 0;
      this.tag = 0;
      this.bitcount = 0;
      this.dest = dest;
      this.destLen = 0;
      this.ltree = new Tree();
      this.dtree = new Tree();
    }

    const sltree = new Tree();
    const sdtree = new Tree();
    const lengthBits = new Uint8Array(30);
    const lengthBase = new Uint16Array(30);
    const distBits = new Uint8Array(30);
    const distBase = new Uint16Array(30);
    const clcidx = new Uint8Array([
      16, 17, 18, 0, 8, 7, 9, 6,
      10, 5, 11, 4, 12, 3, 13, 2,
      14, 1, 15,
    ]);
    const codeTree = new Tree();
    const lengths = new Uint8Array(288 + 32);
    const offs = new Uint16Array(16);

    function buildBitsBase(bits, base, delta, first) {
      let i, sum;
      for (i = 0; i < delta; ++i) bits[i] = 0;
      for (i = 0; i < 30 - delta; ++i) bits[i + delta] = (i / delta) | 0;
      for (sum = first, i = 0; i < 30; ++i) {
        base[i] = sum;
        sum += 1 << bits[i];
      }
    }

    function buildFixedTrees(lt, dt) {
      let i;
      for (i = 0; i < 7; ++i) lt.table[i] = 0;
      lt.table[7] = 24;
      lt.table[8] = 152;
      lt.table[9] = 112;
      for (i = 0; i < 24; ++i) lt.trans[i] = 256 + i;
      for (i = 0; i < 144; ++i) lt.trans[24 + i] = i;
      for (i = 0; i < 8; ++i) lt.trans[24 + 144 + i] = 280 + i;
      for (i = 0; i < 112; ++i) lt.trans[24 + 144 + 8 + i] = 144 + i;
      for (i = 0; i < 5; ++i) dt.table[i] = 0;
      dt.table[5] = 32;
      for (i = 0; i < 32; ++i) dt.trans[i] = i;
    }

    function buildTree(t, lengths, off, num) {
      let i, sum;
      for (i = 0; i < 16; ++i) t.table[i] = 0;
      for (i = 0; i < num; ++i) t.table[lengths[off + i]]++;
      t.table[0] = 0;
      for (sum = 0, i = 0; i < 16; ++i) {
        offs[i] = sum;
        sum += t.table[i];
      }
      for (i = 0; i < num; ++i) {
        if (lengths[off + i]) t.trans[offs[lengths[off + i]]++] = i;
      }
    }

    function getBit(d) {
      if (!d.bitcount--) {
        d.tag = d.source[d.sourceIndex++];
        d.bitcount = 7;
      }
      const bit = d.tag & 1;
      d.tag >>>= 1;
      return bit;
    }

    function readBits(d, num, base) {
      if (!num) return base;
      while (d.bitcount < 24) {
        d.tag |= d.source[d.sourceIndex++] << d.bitcount;
        d.bitcount += 8;
      }
      const val = d.tag & (0xffff >>> (16 - num));
      d.tag >>>= num;
      d.bitcount -= num;
      return val + base;
    }

    function decodeSymbol(d, t) {
      while (d.bitcount < 24) {
        d.tag |= d.source[d.sourceIndex++] << d.bitcount;
        d.bitcount += 8;
      }
      let sum = 0;
      let cur = 0;
      let len = 0;
      let tag = d.tag;
      do {
        cur = 2 * cur + (tag & 1);
        tag >>>= 1;
        ++len;
        sum += t.table[len];
        cur -= t.table[len];
      } while (cur >= 0);
      d.tag = tag;
      d.bitcount -= len;
      return t.trans[sum + cur];
    }

    function decodeTrees(d, lt, dt) {
      const hlit = readBits(d, 5, 257);
      const hdist = readBits(d, 5, 1);
      const hclen = readBits(d, 4, 4);
      let i, num, length;
      for (i = 0; i < 19; ++i) lengths[i] = 0;
      for (i = 0; i < hclen; ++i) lengths[clcidx[i]] = readBits(d, 3, 0);
      buildTree(codeTree, lengths, 0, 19);
      for (num = 0; num < hlit + hdist; ) {
        const sym = decodeSymbol(d, codeTree);
        if (sym === 16) {
          const prev = lengths[num - 1];
          for (length = readBits(d, 2, 3); length; --length) lengths[num++] = prev;
        } else if (sym === 17) {
          for (length = readBits(d, 3, 3); length; --length) lengths[num++] = 0;
        } else if (sym === 18) {
          for (length = readBits(d, 7, 11); length; --length) lengths[num++] = 0;
        } else {
          lengths[num++] = sym;
        }
      }
      buildTree(lt, lengths, 0, hlit);
      buildTree(dt, lengths, hlit, hdist);
    }

    function inflateBlockData(d, lt, dt) {
      while (true) {
        /* Stop bad or cut-off links instead of looping past the buffer. */
        if (d.destLen >= d.dest.length || d.sourceIndex > d.source.length + 8) {
          throw new Error("Data error");
        }
        const sym = decodeSymbol(d, lt);
        if (sym === 256) return TINF_OK;
        if (sym < 256) {
          d.dest[d.destLen++] = sym;
        } else {
          const code = sym - 257;
          const length = readBits(d, lengthBits[code], lengthBase[code]);
          const dist = decodeSymbol(d, dt);
          const start = d.destLen - readBits(d, distBits[dist], distBase[dist]);
          for (let i = start; i < start + length; ++i) {
            if (d.destLen >= d.dest.length) throw new Error("Data error");
            d.dest[d.destLen++] = d.dest[i];
          }
        }
      }
    }

    function inflateUncompressedBlock(d) {
      while (d.bitcount > 8) {
        d.sourceIndex--;
        d.bitcount -= 8;
      }
      let length = d.source[d.sourceIndex + 1];
      length = 256 * length + d.source[d.sourceIndex];
      let invlength = d.source[d.sourceIndex + 3];
      invlength = 256 * invlength + d.source[d.sourceIndex + 2];
      if (length !== (~invlength & 0xffff)) throw new Error("Data error");
      d.sourceIndex += 4;
      if (d.destLen + length > d.dest.length) throw new Error("Data error");
      for (let i = length; i; --i) d.dest[d.destLen++] = d.source[d.sourceIndex++];
      d.bitcount = 0;
      return TINF_OK;
    }

    function uncompress(source, dest) {
      const d = new Data(source, dest);
      let bfinal, btype, res;
      do {
        bfinal = getBit(d);
        btype = readBits(d, 2, 0);
        if (btype === 0) res = inflateUncompressedBlock(d);
        else if (btype === 1) res = inflateBlockData(d, sltree, sdtree);
        else if (btype === 2) {
          decodeTrees(d, d.ltree, d.dtree);
          res = inflateBlockData(d, d.ltree, d.dtree);
        } else {
          res = -3;
        }
        if (res !== TINF_OK) throw new Error("Data error");
      } while (!bfinal);
      return d.destLen < d.dest.length ? d.dest.slice(0, d.destLen) : d.dest;
    }

    buildFixedTrees(sltree, sdtree);
    buildBitsBase(lengthBits, lengthBase, 4, 3);
    buildBitsBase(distBits, distBase, 2, 1);
    lengthBits[28] = 0;
    lengthBase[28] = 258;

    return uncompress;
  })();

  /* Inflate a deflate-raw payload without knowing its final size. */
  function inflateJSON(bytes) {
    const sizes = [
      Math.max(8192, bytes.length * 8),
      bytes.length * 32,
      bytes.length * 128,
      1 << 20,
      1 << 23,
    ];
    let lastErr = null;
    for (const size of sizes) {
      try {
        const out = inflateRaw(bytes, new Uint8Array(size));
        return JSON.parse(new TextDecoder().decode(out));
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error("Could not read this gift");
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
        const code = "z" + b64urlEncode(new Uint8Array(buffer));
        /* Never hand out a link we cannot read back. */
        try {
          const back = await unpackGift(code);
          if (JSON.stringify(back) === json) return code;
        } catch (err) {
          /* fall through to plain */
        }
      } catch (err) {
        /* fall through to plain */
      }
    }
    return "j" + b64urlEncode(bytes);
  }

  async function unpackGift(code) {
    if (!code) throw new Error("Empty gift code");
    const cleaned = String(code).replace(/^#/, "").replace(/^[gkr]=/, "");
    const mode = cleaned[0];
    const data = cleaned.slice(1).replace(/[\s]+/g, "");
    const bytes = b64urlDecode(data);
    if (mode === "z") {
      if (typeof DecompressionStream !== "undefined") {
        try {
          const ds = new DecompressionStream("deflate-raw");
          const stream = new Blob([bytes]).stream().pipeThrough(ds);
          const buffer = await new Response(stream).arrayBuffer();
          return JSON.parse(new TextDecoder().decode(new Uint8Array(buffer)));
        } catch (err) {
          /* Older Safari and some in-app browsers: decode it ourselves. */
        }
      }
      return inflateJSON(bytes);
    }
    if (mode === "j") {
      return JSON.parse(new TextDecoder().decode(bytes));
    }
    throw new Error("Unknown gift format");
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

  function parseSongLink(raw) {
    const value = String(raw || "").trim();
    if (!value) return null;
    try {
      const url = new URL(value);
      const host = url.hostname.replace(/^www\./, "");
      if (host === "open.spotify.com") {
        const parts = url.pathname.split("/").filter(Boolean);
        const type = parts[0];
        const id = parts[1];
        if (id && ["track", "album", "playlist", "episode"].includes(type)) {
          return { provider: "spotify", type, id, url: url.toString(), label: `Spotify ${type}` };
        }
      }
      if (host === "youtu.be") {
        const id = url.pathname.split("/").filter(Boolean)[0];
        if (id) return { provider: "youtube", type: "video", id, url: url.toString(), label: "YouTube" };
      }
      if (host.endsWith("youtube.com")) {
        const id = url.searchParams.get("v");
        if (id) return { provider: "youtube", type: "video", id, url: url.toString(), label: "YouTube" };
        const parts = url.pathname.split("/").filter(Boolean);
        if (parts[0] === "shorts" && parts[1]) {
          return { provider: "youtube", type: "video", id: parts[1], url: url.toString(), label: "YouTube" };
        }
      }
      return { provider: "link", type: "link", id: "", url: url.toString(), label: host };
    } catch (err) {
      return null;
    }
  }

  function songEmbed(song) {
    if (!song) return "";
    if (song.provider === "spotify") {
      return `<iframe src="https://open.spotify.com/embed/${song.type || "track"}/${encodeURIComponent(song.id)}?utm_source=generator" height="152" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" title="A song they left for you"></iframe>`;
    }
    if (song.provider === "youtube") {
      return `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(song.id)}" height="200" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen title="A song they left for you"></iframe>`;
    }
    return `<a class="btn btn-paper btn-sm" href="${esc(song.url)}" target="_blank" rel="noreferrer">Open the song ↗</a>`;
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
    parseGiftCode,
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
    songEmbed,
    scrollToEl,
    ready,
  };
})();
