/* Kitty card — shared data, themes and card rendering */
(function () {
  "use strict";

  const LDG = window.LDG;
  const { esc } = LDG;

  const OCCASIONS = [
    { id: "just-because", emoji: "💗", label: "Just because" },
    { id: "love", emoji: "💙", label: "Love You" },
    { id: "boyfriend-day", emoji: "👨", label: "Boyfriend Day" },
    { id: "kiss", emoji: "😘", label: "Sending Kiss" },
    { id: "no-reason", emoji: "💖", label: "No Reason" },
    { id: "forgive", emoji: "😢", label: "Forgive Me" },
    { id: "miss-you", emoji: "🫶", label: "I miss you" },
    { id: "hug", emoji: "🤗", label: "Sending Hug" },
    { id: "sorry", emoji: "🥺", label: "Sorry" },
    { id: "good-morning", emoji: "☀️", label: "Good morning" },
    { id: "thinking", emoji: "💭", label: "Thinking of you" },
    { id: "good-night", emoji: "🌙", label: "Good night" },
    { id: "birthday", emoji: "🎂", label: "Birthday" },
    { id: "anniversary", emoji: "💍", label: "Anniversary" },
    { id: "thank-you", emoji: "🌸", label: "Thank you" },
    { id: "proud", emoji: "⭐", label: "I'm proud of you" },
    { id: "congrats", emoji: "🎉", label: "Congratulations" },
    { id: "valentines", emoji: "❤️", label: "Valentine's Day" },
    { id: "christmas", emoji: "🎄", label: "Christmas" },
    { id: "mothers-day", emoji: "💐", label: "Mother's Day" },
    { id: "fathers-day", emoji: "🧔", label: "Father's Day" },
    { id: "get-well", emoji: "🩹", label: "Get well soon" },
    { id: "friendship", emoji: "🤝", label: "Friendship" },
    { id: "new-year", emoji: "🎆", label: "New Year" },
  ];

  const THEMES = [
    {
      id: "default",
      name: "Kitty's own",
      note: "Cream and pink, with hearts and little paw prints.",
    },
    {
      id: "long-distance",
      name: "Long Distance",
      note: "Air mail stripes and a stamp from far away.",
    },
    {
      id: "rose",
      name: "Rose Garden",
      note: "Roses, softly, like they were pressed yesterday.",
    },
    {
      id: "moon",
      name: "Moonlit Garden",
      note: "A deep blue garden under a paper moon.",
    },
    {
      id: "pressed",
      name: "Pressed Flowers",
      note: "Sage paper and a little sprig of something.",
    },
    {
      id: "golden",
      name: "Golden Hour",
      note: "Warm light, long shadows, the good part of the day.",
    },
    {
      id: "birthday",
      name: "Birthday",
      note: "Candles, confetti, and one very pleased cat.",
    },
    {
      id: "confetti",
      name: "Confetti Pop",
      note: "For the news worth throwing paper at.",
    },
  ];

  const STARTERS = {
    "just-because": [
      "No special reason for this card. Kitty just wanted you to know that someone thinks you're pretty wonderful.",
      "This came for no reason at all. That's the whole point of it.",
      "You crossed my mind today, and I liked it there. Kitty agreed to deliver this.",
    ],
    love: [
      "You are loved. Not for any occasion, and not for anything you did. Just you.",
      "Kitty was asked to say something, and it turned out to be very simple: I love you.",
      "Some things don't need a reason. You're one of them. I love you.",
    ],
    "miss-you": [
      "Kitty has a tiny confession: someone has been missing you a little extra today. Actually, more than a little.",
      "The days are fine. They'd just be better with you in them.",
      "I keep saving things to tell you later. There's quite a pile now.",
    ],
    hug: [
      "Consider this a hug that travelled further than it should have. Kitty did the squeezing.",
      "No advice. No fixing. Just a small warm thing, delivered.",
      "If I could be there, I'd wrap you up and not say anything for a while.",
    ],
    sorry: [
      "I'm sorry. Not the small kind — the kind that sits with you until it's properly said.",
      "I got this wrong, and I'd rather say so than pretend I didn't. I'm sorry.",
      "You deserved better from me. I'm sorry, and I'm listening.",
    ],
    "good-morning": [
      "Good morning. Whatever today is, you don't have to face it before coffee.",
      "A small cat has been sent to your morning. Please accept its company.",
      "The sun is up, which feels ambitious of it. So are you. Good morning.",
    ],
    "good-night": [
      "Good night. Put the day down now. Kitty will watch the door.",
      "Everything can wait until morning. Including the things you're still turning over.",
      "Sleep well. I hope the quiet finds you kindly.",
    ],
    thinking: [
      "Kitty doesn't need a reason to think of you. You come up all the time, actually.",
      "This little card is just proof: you are thought of, and you are loved.",
      "You were in my head all afternoon. It was the best part of the afternoon.",
    ],
    birthday: [
      "Someone who loves you asked Kitty to bring you this little wish: may this year be soft and kind to you.",
      "Happy birthday. I hope the day is exactly as much as you want it to be.",
      "Another year of you. What excellent news. Happy birthday.",
    ],
    anniversary: [
      "Another year of choosing each other, and I'd choose it again. Happy anniversary.",
      "Kitty has been keeping count. So have I. Every one of them was worth it.",
      "Same person, more time, still my favourite plan. Happy anniversary.",
    ],
    "thank-you": [
      "Thank you — for the big things, and especially for the small ones you thought no one noticed.",
      "Kitty was told to deliver this with a very serious message: thank you.",
      "I don't say it enough. Thank you for being on my side of things.",
    ],
    congrats: [
      "You did the thing. Kitty has prepared a small celebration, and I am insufferably proud.",
      "Congratulations! I've been telling people. Some of them didn't ask.",
      "Look at you. All that work, and it turned into something real. Congratulations.",
    ],
    christmas: [
      "Merry Christmas. The best present is knowing you're out there being you.",
      "A small cat, a small card, and a very large amount of love. Merry Christmas.",
      "I hope the day is warm and loud and exactly what you needed.",
    ],
    valentines: [
      "Happy Valentine's Day. You're still my favourite person to be in the middle of a crowd with.",
      "The shops are full of hearts. Kitty is unimpressed. I am not.",
      "Be mine, again, for the hundredth time. Happy Valentine's Day.",
    ],
    lonely: [
      "You're not on your own in this. I'm on the other end of the map, but I'm here.",
      "Kitty has been sent because someone wanted you to have company, even this kind.",
      "Call me. Even if you don't have anything to say.",
    ],
  };

  const GENERIC = [
    "Kitty was asked to bring you this, and Kitty takes its work very seriously.",
    "No big speech. Just a small cat, carrying a small card, from someone who means it.",
    "You are thought of, and you are loved. That's the whole message.",
  ];

  function byId(id) {
    return OCCASIONS.find((o) => o.id === id) || null;
  }

  function themeById(id) {
    return THEMES.find((t) => t.id === id) || THEMES[0];
  }

  function occasionLabel(gift) {
    if (gift && gift.customOccasion) return String(gift.customOccasion);
    const found = gift && byId(gift.occ);
    return (found && found.label) || (gift && gift.occLabel) || "Just because";
  }

  function occasionEmoji(gift) {
    if (gift && gift.customOccasion) return "✏️";
    const found = gift && byId(gift.occ);
    return (found && found.emoji) || (gift && gift.emoji) || "💗";
  }

  function wordsHTML(text) {
    return String(text || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word, i) => `<span class="k-word" style="--i:${i}">${esc(word)}</span>`)
      .join(" ");
  }

  function countWords(text) {
    return (String(text || "").trim().match(/\S+/g) || []).length;
  }

  function cardHTML(gift, opts) {
    const options = opts || {};
    const theme = themeById(gift.th);
    const label = occasionLabel(gift);
    const to = LDG.firstName(gift.to || "you");
    const from = String(gift.from || "").trim() || "me";
    const sign = LDG.signOff(gift.aud);
    const msg = String(gift.msg || "").trim() || `A little card, carrying a little ${sign.noun}.`;
    const words = countWords(msg);
    const fit = msg.length > 260 ? " k-card--tight k-card--tiny" : msg.length > 180 ? " k-card--tight" : "";
    const scene = options.scene ? " k-card--scene" : "";
    const portrait = options.scene ? "/assets/img/kitty-sit.svg" : "/assets/img/kitty-peek.svg";
    return `<article class="k-card k-card--${esc(theme.id)}${options.big ? " k-card--lg" : ""}${fit}${scene}" data-card-theme="${esc(theme.id)}" data-words="${words}" style="--words:${words}">
      <div class="k-card-inner">
        <div class="k-card-head">
          <span class="k-rule"></span>
          <span class="k-occ">${esc(label)}</span>
          <span class="k-rule"></span>
        </div>
        <div class="k-portrait">
          <span class="k-spark s1" aria-hidden="true">✦</span>
          <span class="k-spark s2" aria-hidden="true">✦</span>
          <span class="k-spark s3" aria-hidden="true">✦</span>
          <img src="${portrait}" alt="A ginger cat sitting with a pink collar" />
        </div>
        <p class="k-dear">Dear <b>${esc(to)}</b></p>
        <p class="k-message">${wordsHTML(msg)}</p>
        <p class="k-sign">${sign.card}, <b>${esc(from)}</b><span class="k-heart" aria-hidden="true">${sign.heart}</span></p>
        <p class="k-foot">a little message from Kitty</p>
      </div>
    </article>`;
  }

  function renderCard(el, gift, opts) {
    if (!el) return null;
    el.innerHTML = cardHTML(gift, opts);
    return el.firstElementChild;
  }

  function occasionButtons(selected) {
    return OCCASIONS.map(
      (o) => `<button class="k-occ-btn${o.id === selected ? " is-sel" : ""}" type="button" data-occ="${o.id}">
        <span class="emoji" aria-hidden="true">${o.emoji}</span>
        <span>${esc(o.label)}</span>
      </button>`
    ).join("");
  }

  function starterList(gift) {
    const base = STARTERS[gift.occ] || GENERIC;
    return base;
  }

  const CITY = `<svg class="k-city" viewBox="0 0 1440 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
    <g fill="currentColor">
      <rect x="-10" y="118" width="76" height="92"/>
      <rect x="10" y="96" width="30" height="22"/>
      <rect x="66" y="82" width="52" height="128"/>
      <rect x="82" y="60" width="20" height="22"/>
      <rect x="118" y="132" width="66" height="78"/>
      <rect x="130" y="116" width="18" height="16"/>
      <rect x="184" y="64" width="46" height="146"/>
      <rect x="196" y="42" width="10" height="22"/>
      <rect x="230" y="104" width="72" height="106"/>
      <rect x="252" y="88" width="24" height="16"/>
      <rect x="302" y="128" width="44" height="82"/>
      <rect x="346" y="72" width="58" height="138"/>
      <rect x="362" y="52" width="16" height="20"/>
      <rect x="404" y="108" width="42" height="102"/>
      <rect x="446" y="88" width="68" height="122"/>
      <rect x="470" y="66" width="14" height="22"/>
      <rect x="514" y="124" width="30" height="86"/>
      <rect x="544" y="66" width="54" height="144"/>
      <rect x="556" y="46" width="18" height="20"/>
      <rect x="598" y="112" width="58" height="98"/>
      <rect x="656" y="92" width="38" height="118"/>
      <rect x="694" y="128" width="58" height="82"/>
      <rect x="752" y="58" width="48" height="152"/>
      <rect x="766" y="38" width="12" height="20"/>
      <rect x="800" y="110" width="62" height="100"/>
      <rect x="862" y="86" width="38" height="124"/>
      <rect x="900" y="122" width="68" height="88"/>
      <rect x="968" y="70" width="52" height="140"/>
      <rect x="982" y="50" width="14" height="20"/>
      <rect x="1020" y="108" width="42" height="102"/>
      <rect x="1062" y="84" width="66" height="126"/>
      <rect x="1088" y="62" width="16" height="22"/>
      <rect x="1128" y="126" width="54" height="84"/>
      <rect x="1182" y="94" width="40" height="116"/>
      <rect x="1222" y="72" width="58" height="138"/>
      <rect x="1238" y="50" width="14" height="22"/>
      <rect x="1280" y="116" width="50" height="94"/>
      <rect x="1330" y="88" width="62" height="122"/>
      <rect x="1352" y="66" width="16" height="22"/>
      <rect x="1392" y="128" width="58" height="82"/>
      <!-- rooftops and chimneys -->
      <rect x="70" y="74" width="7" height="8"/>
      <rect x="150" y="56" width="6" height="8"/>
      <rect x="352" y="62" width="6" height="10"/>
      <rect x="552" y="56" width="6" height="10"/>
      <rect x="758" y="48" width="6" height="10"/>
      <rect x="974" y="60" width="6" height="10"/>
      <rect x="1226" y="62" width="6" height="10"/>
      <rect x="1360" y="78" width="6" height="10"/>
    </g>
    <g fill="#f4cf92">
      <rect x="16" y="108" width="7" height="9" opacity=".9"/>
      <rect x="33" y="108" width="7" height="9" opacity=".4"/>
      <rect x="16" y="126" width="7" height="9" opacity=".5"/>
      <rect x="76" y="96" width="8" height="10" opacity=".85"/>
      <rect x="94" y="96" width="8" height="10" opacity=".5"/>
      <rect x="76" y="116" width="8" height="10" opacity=".75"/>
      <rect x="130" y="144" width="7" height="9" opacity=".8"/>
      <rect x="148" y="144" width="7" height="9" opacity=".45"/>
      <rect x="166" y="144" width="7" height="9" opacity=".65"/>
      <rect x="194" y="80" width="8" height="11" opacity=".9"/>
      <rect x="212" y="80" width="8" height="11" opacity=".5"/>
      <rect x="194" y="102" width="8" height="11" opacity=".7"/>
      <rect x="240" y="118" width="8" height="10" opacity=".8"/>
      <rect x="260" y="118" width="8" height="10" opacity=".4"/>
      <rect x="240" y="140" width="8" height="10" opacity=".6"/>
      <rect x="312" y="140" width="7" height="9" opacity=".7"/>
      <rect x="330" y="140" width="7" height="9" opacity=".4"/>
      <rect x="356" y="86" width="8" height="11" opacity=".9"/>
      <rect x="374" y="86" width="8" height="11" opacity=".55"/>
      <rect x="356" y="108" width="8" height="11" opacity=".75"/>
      <rect x="414" y="122" width="7" height="9" opacity=".75"/>
      <rect x="430" y="122" width="7" height="9" opacity=".4"/>
      <rect x="456" y="102" width="8" height="10" opacity=".9"/>
      <rect x="476" y="102" width="8" height="10" opacity=".5"/>
      <rect x="456" y="124" width="8" height="10" opacity=".7"/>
      <rect x="522" y="136" width="6" height="8" opacity=".55"/>
      <rect x="554" y="82" width="8" height="11" opacity=".9"/>
      <rect x="570" y="82" width="8" height="11" opacity=".45"/>
      <rect x="554" y="104" width="8" height="11" opacity=".7"/>
      <rect x="608" y="126" width="8" height="10" opacity=".8"/>
      <rect x="628" y="126" width="8" height="10" opacity=".5"/>
      <rect x="608" y="148" width="8" height="10" opacity=".65"/>
      <rect x="664" y="106" width="7" height="9" opacity=".9"/>
      <rect x="678" y="106" width="7" height="9" opacity=".5"/>
      <rect x="704" y="140" width="8" height="10" opacity=".7"/>
      <rect x="724" y="140" width="8" height="10" opacity=".4"/>
      <rect x="760" y="74" width="8" height="11" opacity=".95"/>
      <rect x="778" y="74" width="8" height="11" opacity=".5"/>
      <rect x="760" y="96" width="8" height="11" opacity=".7"/>
      <rect x="810" y="124" width="8" height="10" opacity=".8"/>
      <rect x="830" y="124" width="8" height="10" opacity=".45"/>
      <rect x="870" y="100" width="7" height="9" opacity=".8"/>
      <rect x="884" y="100" width="7" height="9" opacity=".4"/>
      <rect x="910" y="136" width="8" height="10" opacity=".7"/>
      <rect x="932" y="136" width="8" height="10" opacity=".5"/>
      <rect x="976" y="86" width="8" height="11" opacity=".9"/>
      <rect x="994" y="86" width="8" height="11" opacity=".5"/>
      <rect x="976" y="108" width="8" height="11" opacity=".7"/>
      <rect x="1028" y="122" width="7" height="9" opacity=".75"/>
      <rect x="1044" y="122" width="7" height="9" opacity=".4"/>
      <rect x="1072" y="98" width="8" height="10" opacity=".9"/>
      <rect x="1092" y="98" width="8" height="10" opacity=".5"/>
      <rect x="1072" y="120" width="8" height="10" opacity=".65"/>
      <rect x="1138" y="140" width="8" height="9" opacity=".7"/>
      <rect x="1156" y="140" width="8" height="9" opacity=".45"/>
      <rect x="1190" y="108" width="7" height="10" opacity=".85"/>
      <rect x="1204" y="108" width="7" height="10" opacity=".4"/>
      <rect x="1230" y="88" width="8" height="11" opacity=".9"/>
      <rect x="1248" y="88" width="8" height="11" opacity=".5"/>
      <rect x="1230" y="110" width="8" height="11" opacity=".7"/>
      <rect x="1290" y="130" width="7" height="9" opacity=".7"/>
      <rect x="1306" y="130" width="7" height="9" opacity=".4"/>
      <rect x="1338" y="102" width="8" height="10" opacity=".9"/>
      <rect x="1356" y="102" width="8" height="10" opacity=".5"/>
      <rect x="1338" y="124" width="8" height="10" opacity=".65"/>
      <rect x="1400" y="142" width="8" height="10" opacity=".75"/>
      <rect x="1420" y="142" width="8" height="10" opacity=".4"/>
    </g>
  </svg>`;

  function mountCity() {
    document.querySelectorAll("[data-k-city]").forEach((el) => {
      const cls = el.closest(".kl-hero") ? "kl-city" : "k-city";
      el.innerHTML = CITY.replace('class="k-city"', `class="${cls}"`);
    });
  }

  function mountCards() {
    document.querySelectorAll("[data-k-card]").forEach((el) => {
      const gift = {
        occ: el.dataset.occ || "just-because",
        occLabel: el.dataset.occLabel || "",
        customOccasion: el.dataset.custom || "",
        th: el.dataset.theme || "default",
        to: el.dataset.to || "Mia",
        from: el.dataset.from || "Sam",
        msg: el.dataset.msg || "",
        aud: LDG.currentAudience(),
      };
      renderCard(el, gift, { big: el.dataset.big === "1" });
      el.removeAttribute("data-k-card");
    });
  }

  LDG.KITTY = {
    OCCASIONS,
    THEMES,
    byId,
    themeById,
    occasionLabel,
    occasionEmoji,
    cardHTML,
    renderCard,
    wordsHTML,
    countWords,
    occasionButtons,
    starterList,
    mountCity,
    mountCards,
    city: CITY,
  };
})();
