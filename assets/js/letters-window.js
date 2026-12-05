/* The night window on the open-when recipient page.
   A closed casement window, red curtains, a swallow courier and a sill
   that collects one little envelope per letter. */
(function () {
  "use strict";
  const LDG = window.LDG;
  if (!LDG) return;

  const esc = LDG.esc || ((value) => String(value == null ? "" : value));
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function clipName(name, fallback) {
    const value = String(name || fallback || "").trim() || fallback;
    return value.length > 14 ? value.slice(0, 13) + "…" : value;
  }

  function sceneSVG() {
    const stars = [
      [88, 54, 1.1, 0.85, -0.4], [112, 72, 0.8, 0.55, -1.2], [142, 47, 1.4, 0.9, -2.1],
      [176, 63, 0.7, 0.5, -0.8], [206, 44, 1, 0.7, -1.6], [238, 59, 0.8, 0.6, -2.6],
      [268, 47, 1.2, 0.85, -0.2], [312, 52, 0.7, 0.5, -1.9], [324, 90, 1, 0.6, -1.1],
      [96, 92, 0.7, 0.45, -2.4], [126, 106, 0.9, 0.55, -0.6], [160, 88, 0.6, 0.4, -1.4],
      [190, 100, 0.8, 0.5, -2.9], [250, 84, 0.7, 0.45, -0.9], [300, 108, 0.9, 0.55, -2.2],
      [86, 130, 0.8, 0.4, -1.7], [322, 128, 0.7, 0.4, -0.3], [216, 76, 0.6, 0.35, -2.7],
    ];
    return `
    <svg class="nw-paint" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="nw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a1e1f"/>
          <stop offset="0.55" stop-color="#23181a"/>
          <stop offset="1" stop-color="#170f12"/>
        </linearGradient>
        <radialGradient id="nw-roomglow" cx="50%" cy="42%" r="58%">
          <stop offset="0" stop-color="#6b4a3a" stop-opacity="0.5"/>
          <stop offset="1" stop-color="#6b4a3a" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="nw-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0b1029"/>
          <stop offset="0.42" stop-color="#192046"/>
          <stop offset="0.7" stop-color="#35315c"/>
          <stop offset="0.88" stop-color="#7a5570"/>
          <stop offset="1" stop-color="#c18472"/>
        </linearGradient>
        <linearGradient id="nw-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#29365f"/>
          <stop offset="0.55" stop-color="#1b2549"/>
          <stop offset="1" stop-color="#101731"/>
        </linearGradient>
        <radialGradient id="nw-horizon" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#f0b18c" stop-opacity="0.55"/>
          <stop offset="1" stop-color="#f0b18c" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="nw-moonglow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff2c9" stop-opacity="0.55"/>
          <stop offset="0.45" stop-color="#ffe6a8" stop-opacity="0.18"/>
          <stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="nw-candle-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#ffd382" stop-opacity="0.5"/>
          <stop offset="0.45" stop-color="#ffbd63" stop-opacity="0.16"/>
          <stop offset="1" stop-color="#ffbd63" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="nw-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stop-color="#e8803e"/>
          <stop offset="0.55" stop-color="#ffc25e"/>
          <stop offset="1" stop-color="#fff3c4"/>
        </linearGradient>
        <linearGradient id="nw-curtain" x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0" stop-color="#521516"/>
          <stop offset="0.28" stop-color="#7d2928"/>
          <stop offset="0.52" stop-color="#621c1d"/>
          <stop offset="0.76" stop-color="#852d2a"/>
          <stop offset="1" stop-color="#4a1214"/>
        </linearGradient>
        <linearGradient id="nw-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f0cc85"/>
          <stop offset="0.45" stop-color="#d5a44f"/>
          <stop offset="1" stop-color="#946327"/>
        </linearGradient>
        <linearGradient id="nw-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#5a3c2a"/>
          <stop offset="0.5" stop-color="#432b1d"/>
          <stop offset="1" stop-color="#2a190f"/>
        </linearGradient>
        <linearGradient id="nw-sill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#805a3b"/>
          <stop offset="0.35" stop-color="#5b3e29"/>
          <stop offset="1" stop-color="#332116"/>
        </linearGradient>
        <radialGradient id="nw-paperglow" cx="50%" cy="45%" r="55%">
          <stop offset="0" stop-color="#ffe6b3" stop-opacity="0.12"/>
          <stop offset="1" stop-color="#ffe6b3" stop-opacity="0"/>
        </radialGradient>
        <clipPath id="nw-skyclip">
          <rect x="68" y="38" width="264" height="200" rx="1.5"/>
        </clipPath>
        <mask id="nw-moonmask">
          <rect x="240" y="30" width="100" height="90" fill="#000"/>
          <circle cx="292" cy="76" r="16" fill="#fff"/>
          <circle cx="300" cy="70" r="15" fill="#000"/>
        </mask>
        <g id="nw-curtain-def">
          <path d="M22 16 H84 C82 64 76 112 78 142 C72 154 70 164 74 174 C86 180 94 190 92 200 C80 208 76 220 78 238 C80 262 74 282 68 300 H12 C18 254 14 206 16 160 C18 112 18 62 22 16 Z" fill="url(#nw-curtain)"/>
          <g fill="none" stroke-linecap="round">
            <path d="M32 20 C30 76 28 130 32 176 C34 214 30 258 26 296" stroke="#360b0d" stroke-width="5" opacity="0.35"/>
            <path d="M48 19 C46 70 44 128 48 176 C50 214 44 258 40 296" stroke="#a3443e" stroke-width="2" opacity="0.35"/>
            <path d="M60 18 C58 62 54 110 56 146 C60 186 54 246 50 296" stroke="#360b0d" stroke-width="3" opacity="0.28"/>
            <path d="M72 18 C70 58 66 104 68 140 C72 178 66 242 62 298" stroke="#9a3d38" stroke-width="1.4" opacity="0.32"/>
          </g>
          <path d="M73 172 C80 166 90 168 95 177" stroke="url(#nw-gold)" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M91 180 C96 187 96 196 91 204" stroke="#d5a44f" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <circle cx="91" cy="207" r="3" fill="#d5a44f"/>
          <g fill="none" stroke="#c99a51" stroke-width="1.6" opacity="0.85">
            <circle cx="35" cy="19" r="2.4"/>
            <circle cx="49" cy="19" r="2.4"/>
            <circle cx="63" cy="19" r="2.4"/>
            <circle cx="77" cy="19" r="2.4"/>
          </g>
          <path d="M20 26 C40 21 62 21 82 25" stroke="#360b0d" stroke-width="2" fill="none" opacity="0.6"/>
        </g>
      </defs>

      <rect width="400" height="300" fill="url(#nw-wall)"/>
      <ellipse cx="200" cy="140" rx="250" ry="180" fill="url(#nw-roomglow)"/>

      <!-- window frame -->
      <rect x="48" y="21" width="304" height="238" rx="5" fill="#140c0a" opacity="0.65"/>
      <rect x="52" y="23" width="296" height="234" rx="4" fill="url(#nw-wood)" stroke="#1b100b"/>
      <rect x="59" y="30" width="282" height="220" rx="2" fill="#24150f"/>
      <rect x="64" y="35" width="272" height="204" rx="1.5" fill="#0d090b"/>
      <path d="M62 33 H338" stroke="#7a563b" stroke-width="1" opacity="0.7"/>
      <path d="M56 229 H344" stroke="#1b100b" stroke-width="2" opacity="0.8"/>

      <!-- night outside -->
      <g clip-path="url(#nw-skyclip)">
        <rect x="68" y="38" width="264" height="200" fill="url(#nw-sky)"/>
        <ellipse cx="292" cy="76" rx="62" ry="53" fill="url(#nw-moonglow)"/>
        <circle cx="292" cy="76" r="16" fill="#fff1c8" mask="url(#nw-moonmask)"/>
        <circle cx="292" cy="76" r="18.5" fill="none" stroke="#fff1c8" stroke-width="0.5" opacity="0.22"/>
        ${stars.map(([cx, cy, r, o, d]) => `<circle class="nw-star" cx="${cx}" cy="${cy}" r="${r}" fill="#fff4d8" opacity="${o}" style="animation-delay:${d}s"/>`).join("")}
        <g fill="#fff3cf" opacity="0.7">
          <path d="M138 49 l1.1 3.6 3.6 1.1 -3.6 1.1 -1.1 3.6 -1.1 -3.6 -3.6 -1.1 3.6 -1.1Z"/>
          <path d="M318 112 l0.8 2.6 2.6 0.8 -2.6 0.8 -0.8 2.6 -0.8 -2.6 -2.6 -0.8 2.6 -0.8Z"/>
        </g>
        <path d="M68 198 C110 188 150 190 190 197 C226 203 270 199 332 192 V238 H68Z" fill="#f0b18c" opacity="0.08"/>
        <ellipse cx="200" cy="214" rx="158" ry="27" fill="url(#nw-horizon)"/>
        <rect x="68" y="213" width="264" height="25" fill="url(#nw-sea)"/>
        <path d="M68 213 H332" stroke="#c98f77" stroke-width="0.8" opacity="0.55"/>
        <path d="M68 217 C104 217 126 216 150 216" stroke="#b9d3e1" stroke-width="0.7" opacity="0.18"/>
        <path d="M250 222 H304 M260 227 H296 M256 232 H284 M272 237 H300" stroke="#e2ad87" stroke-width="1" opacity="0.4"/>
        <path d="M78 225 H112 M84 230 H106 M92 235 H118" stroke="#8098b8" stroke-width="0.8" opacity="0.25"/>
        <!-- island and lighthouse -->
        <path d="M70 214 C92 214 104 207 116 204 C126 201 136 203 142 205 C150 198 162 197 172 202 C180 197 192 199 200 205 C206 209 222 212 244 214Z" fill="#0a0f22"/>
        <path d="M114 204 H124 V210 H114Z" fill="#171b2c"/>
        <path d="M113 204 L119 200 L125 204Z" fill="#0a0d18"/>
        <rect x="118" y="205.5" width="2.4" height="2.4" fill="#ffd98e" opacity="0.9"/>
        <path d="M153 204 L155.5 185 H160.5 L163 204Z" fill="#75665c"/>
        <path d="M155.5 189 H160.5" stroke="#b9a48b" stroke-width="0.8" opacity="0.7"/>
        <rect x="154.5" y="182" width="7" height="4" fill="#ffe6a5"/>
        <circle cx="158" cy="184" r="1.4" fill="#fff6cf"/>
        <path d="M153 182 L158 177.5 L163 182Z" fill="#8d3a33"/>
        <path d="M155 183 L116 171 L116 196Z" fill="#ffe9b0" opacity="0.06"/>
        <path d="M152 202 L158 202" stroke="#3c3130" stroke-width="1"/>
        <!-- little sail -->
        <path d="M226 214 H242 L239 217 H229Z" fill="#0a0d18"/>
        <path d="M234 213 V204 L241 213Z" fill="#d7c6ad" opacity="0.85"/>
        <circle cx="94" cy="209" r="1" fill="#ffd98e" opacity="0.65"/>
        <path d="M68 202 C140 200 260 202 332 198" stroke="#f5c5a4" stroke-width="0.6" opacity="0.2"/>
      </g>
      <rect x="68" y="38" width="264" height="200" fill="none" stroke="#080507" stroke-width="4" opacity="0.6"/>
      <rect x="69.5" y="39.5" width="261" height="197" fill="none" stroke="#f5d6a2" stroke-width="0.7" opacity="0.18"/>
      <rect x="68" y="38" width="264" height="200" fill="url(#nw-paperglow)"/>

      <!-- curtains -->
      <use href="#nw-curtain-def"/>
      <use href="#nw-curtain-def" transform="translate(400 0) scale(-1 1)"/>

      <!-- rod sits over the curtain rings -->
      <g>
        <rect x="16" y="12" width="368" height="4.2" rx="2.1" fill="url(#nw-gold)"/>
        <circle cx="14" cy="14" r="5" fill="#c3913f"/>
        <circle cx="386" cy="14" r="5" fill="#c3913f"/>
        <circle cx="14" cy="13" r="2" fill="#f2d497" opacity="0.7"/>
        <circle cx="386" cy="13" r="2" fill="#f2d497" opacity="0.7"/>
        <rect x="30" y="16" width="5" height="11" rx="1.5" fill="#8a5a28"/>
        <rect x="365" y="16" width="5" height="11" rx="1.5" fill="#8a5a28"/>
      </g>

      <!-- sill -->
      <path d="M44 234 H356 L350 249 H50Z" fill="url(#nw-sill)" stroke="#24150e" stroke-width="1"/>
      <path d="M46 235 H354" stroke="#a67a50" stroke-width="1" opacity="0.65"/>
      <rect x="49" y="248" width="302" height="10" rx="2" fill="#322016"/>
      <path d="M53 258 H347" stroke="#7a5638" stroke-width="0.9" opacity="0.45"/>

      <!-- candle -->
      <g class="nw-candle">
        <ellipse cx="43" cy="292" rx="29" ry="8" fill="#000" opacity="0.32"/>
        <circle cx="43" cy="248" r="29" fill="url(#nw-candle-glow)"/>
        <ellipse cx="43" cy="288" rx="21" ry="5.5" fill="url(#nw-gold)"/>
        <path d="M33 287 C35 280 38 277 43 277 C48 277 51 280 53 287Z" fill="#a97935"/>
        <rect x="38" y="250" width="10" height="30" rx="3.5" fill="#f2e3c2"/>
        <path d="M38.2 256 C36.6 262 37.4 269 39 275 C39.6 268 40 262 40 256Z" fill="#e4d0a8"/>
        <path d="M47.2 252 C48.4 260 47.8 270 46.5 277" stroke="#d8c299" stroke-width="1.2" fill="none"/>
        <path d="M43 250 V245" stroke="#332016" stroke-width="1.2"/>
        <g class="nw-flame">
          <path d="M43 246 C47 240 46.5 235 43 231 C39.5 236 39 241 43 246Z" fill="url(#nw-flame)"/>
          <path d="M43 244 C44.6 240 44.4 237 43 234.5 C41.7 237 41.8 240.5 43 244Z" fill="#fff6d0"/>
        </g>
      </g>

      <!-- inkwell and quill -->
      <g class="nw-ink">
        <ellipse cx="356" cy="293" rx="27" ry="7" fill="#000" opacity="0.3"/>
        <path d="M344 272 H368 L366 289 C364 292 348 292 346 289Z" fill="#1d2c49"/>
        <path d="M344 272 H368 L367 277 H345Z" fill="#31476b"/>
        <ellipse cx="356" cy="272" rx="12" ry="4.4" fill="#2c4264"/>
        <ellipse cx="356" cy="272" rx="7.5" ry="2.6" fill="#101827"/>
        <path d="M345 277 C347 284 348 288 350 290" stroke="#5d7497" stroke-width="1" fill="none" opacity="0.6"/>
        <path d="M359 272 C356 256 349 240 336 227" stroke="#e8d6b6" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M358 270 C350 255 343 240 336 227 C344 228 351 237 355 248 C358 258 360 265 361 270Z" fill="#efdfc0"/>
        <path d="M357 267 C350 253 344 239 337 228 C343 231 348 240 352 249Z" fill="#f8eed8" opacity="0.75"/>
        <path d="M357 269 C362 255 366 244 372 235 C367 243 364 252 361 263Z" fill="#e6d3b2"/>
        <path d="M361 268 C363 258 366 249 370 241" stroke="#c9b492" stroke-width="0.8" fill="none"/>
        <path d="M354 266 C349 256 344 245 340 236" stroke="#c9b492" stroke-width="0.7" fill="none" opacity="0.8"/>
      </g>

      <rect width="400" height="300" fill="none" stroke="#0b0709" stroke-width="3" opacity="0.4"/>
    </svg>`;
  }

  function bunnySceneSVG() {
    const stars = [
      [86, 52, 1.1, 0.9, -0.3], [108, 71, 0.8, 0.55, -1.1], [136, 46, 1.3, 0.9, -2],
      [164, 64, 0.7, 0.5, -0.7], [194, 45, 1, 0.7, -1.5], [224, 58, 0.8, 0.6, -2.5],
      [252, 45, 1.2, 0.85, -0.2], [280, 57, 0.7, 0.5, -1.8], [318, 48, 1, 0.7, -1],
      [94, 92, 0.7, 0.45, -2.3], [124, 104, 0.9, 0.55, -0.5], [158, 86, 0.6, 0.4, -1.3],
      [188, 98, 0.8, 0.5, -2.8], [246, 88, 0.7, 0.45, -0.8], [298, 100, 0.9, 0.55, -2.1],
      [84, 128, 0.8, 0.4, -1.6], [318, 126, 0.7, 0.4, -0.3], [214, 74, 0.6, 0.35, -2.6],
    ];
    return `
    <svg class="nw-paint" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2b1e1f"/>
          <stop offset="0.55" stop-color="#23181a"/>
          <stop offset="1" stop-color="#170f12"/>
        </linearGradient>
        <radialGradient id="bw-roomglow" cx="50%" cy="42%" r="58%">
          <stop offset="0" stop-color="#6b4a3a" stop-opacity="0.5"/>
          <stop offset="1" stop-color="#6b4a3a" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="bw-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0a0e28"/>
          <stop offset="0.45" stop-color="#1b214b"/>
          <stop offset="0.76" stop-color="#403860"/>
          <stop offset="1" stop-color="#7a5066"/>
        </linearGradient>
        <linearGradient id="bw-snow" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stop-color="#e6e0ef"/>
          <stop offset="0.55" stop-color="#c9c2da"/>
          <stop offset="1" stop-color="#9d97b6"/>
        </linearGradient>
        <radialGradient id="bw-moonglow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff2c9" stop-opacity="0.5"/>
          <stop offset="0.45" stop-color="#ffe6a8" stop-opacity="0.16"/>
          <stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="bw-candle-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#ffd382" stop-opacity="0.5"/>
          <stop offset="0.45" stop-color="#ffbd63" stop-opacity="0.16"/>
          <stop offset="1" stop-color="#ffbd63" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="bw-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stop-color="#e8803e"/>
          <stop offset="0.55" stop-color="#ffc25e"/>
          <stop offset="1" stop-color="#fff3c4"/>
        </linearGradient>
        <linearGradient id="bw-curtain" x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0" stop-color="#521516"/>
          <stop offset="0.28" stop-color="#7d2928"/>
          <stop offset="0.52" stop-color="#621c1d"/>
          <stop offset="0.76" stop-color="#852d2a"/>
          <stop offset="1" stop-color="#4a1214"/>
        </linearGradient>
        <linearGradient id="bw-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f0cc85"/>
          <stop offset="0.45" stop-color="#d5a44f"/>
          <stop offset="1" stop-color="#946327"/>
        </linearGradient>
        <linearGradient id="bw-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#5a3c2a"/>
          <stop offset="0.5" stop-color="#432b1d"/>
          <stop offset="1" stop-color="#2a190f"/>
        </linearGradient>
        <linearGradient id="bw-sill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#805a3b"/>
          <stop offset="0.35" stop-color="#5b3e29"/>
          <stop offset="1" stop-color="#332116"/>
        </linearGradient>
        <radialGradient id="bw-windowglow" cx="50%" cy="58%" r="55%">
          <stop offset="0" stop-color="#ffe6b3" stop-opacity="0.13"/>
          <stop offset="1" stop-color="#ffe6b3" stop-opacity="0"/>
        </radialGradient>
        <clipPath id="bw-skyclip">
          <rect x="68" y="38" width="264" height="200" rx="1.5"/>
        </clipPath>
        <mask id="bw-moonmask">
          <rect x="240" y="30" width="100" height="90" fill="#000"/>
          <circle cx="294" cy="75" r="15" fill="#fff"/>
          <circle cx="301.5" cy="69" r="14" fill="#000"/>
        </mask>
        <g id="bw-curtain-def">
          <path d="M22 16 H84 C82 64 76 112 78 142 C72 154 70 164 74 174 C86 180 94 190 92 200 C80 208 76 220 78 238 C80 262 74 282 68 300 H12 C18 254 14 206 16 160 C18 112 18 62 22 16 Z" fill="url(#bw-curtain)"/>
          <g fill="none" stroke-linecap="round">
            <path d="M32 20 C30 76 28 130 32 176 C34 214 30 258 26 296" stroke="#360b0d" stroke-width="5" opacity="0.35"/>
            <path d="M48 19 C46 70 44 128 48 176 C50 214 44 258 40 296" stroke="#a3443e" stroke-width="2" opacity="0.35"/>
            <path d="M60 18 C58 62 54 110 56 146 C60 186 54 246 50 296" stroke="#360b0d" stroke-width="3" opacity="0.28"/>
            <path d="M72 18 C70 58 66 104 68 140 C72 178 66 242 62 298" stroke="#9a3d38" stroke-width="1.4" opacity="0.32"/>
          </g>
          <path d="M73 172 C80 166 90 168 95 177" stroke="url(#bw-gold)" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M91 180 C96 187 96 196 91 204" stroke="#d5a44f" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <circle cx="91" cy="207" r="3" fill="#d5a44f"/>
          <g fill="none" stroke="#c99a51" stroke-width="1.6" opacity="0.85">
            <circle cx="35" cy="19" r="2.4"/>
            <circle cx="49" cy="19" r="2.4"/>
            <circle cx="63" cy="19" r="2.4"/>
            <circle cx="77" cy="19" r="2.4"/>
          </g>
          <path d="M20 26 C40 21 62 21 82 25" stroke="#360b0d" stroke-width="2" fill="none" opacity="0.6"/>
        </g>
      </defs>

      <rect width="400" height="300" fill="url(#bw-wall)"/>
      <ellipse cx="200" cy="140" rx="250" ry="180" fill="url(#bw-roomglow)"/>

      <!-- window frame -->
      <rect x="48" y="21" width="304" height="238" rx="5" fill="#140c0a" opacity="0.65"/>
      <rect x="52" y="23" width="296" height="234" rx="4" fill="url(#bw-wood)" stroke="#1b100b"/>
      <rect x="59" y="30" width="282" height="220" rx="2" fill="#24150f"/>
      <rect x="64" y="35" width="272" height="204" rx="1.5" fill="#0d090b"/>
      <path d="M62 33 H338" stroke="#7a563b" stroke-width="1" opacity="0.7"/>
      <path d="M56 229 H344" stroke="#1b100b" stroke-width="2" opacity="0.8"/>

      <!-- the snowy village -->
      <g clip-path="url(#bw-skyclip)">
        <rect x="68" y="38" width="264" height="200" fill="url(#bw-sky)"/>
        <ellipse cx="294" cy="75" rx="58" ry="49" fill="url(#bw-moonglow)"/>
        <circle cx="294" cy="75" r="15" fill="#fff1c8" mask="url(#bw-moonmask)"/>
        <circle cx="294" cy="75" r="17.5" fill="none" stroke="#fff1c8" stroke-width="0.5" opacity="0.22"/>
        ${stars.map(([cx, cy, r, o, d]) => `<circle class="nw-star" cx="${cx}" cy="${cy}" r="${r}" fill="#fff4d8" opacity="${o}" style="animation-delay:${d}s"/>`).join("")}
        <g fill="#fff3cf" opacity="0.7">
          <path d="M132 52 l1 3.2 3.2 1 -3.2 1 -1 3.2 -1 -3.2 -3.2 -1 3.2 -1Z"/>
          <path d="M316 118 l0.8 2.4 2.4 0.8 -2.4 0.8 -0.8 2.4 -0.8 -2.4 -2.4 -0.8 2.4 -0.8Z"/>
        </g>

        <!-- distant hills -->
        <path d="M68 196 C104 180 134 178 164 190 C198 176 236 182 266 194 C292 184 314 186 332 192 V238 H68Z" fill="#1a1e3a"/>
        <path d="M68 208 C104 196 140 194 172 202 C206 192 244 196 274 204 C300 198 320 200 332 204 V238 H68Z" fill="#242544"/>
        <path d="M68 208 C104 196 140 194 172 202 C206 192 244 196 274 204 C300 198 320 200 332 204" stroke="#8f7fa8" stroke-width="0.7" fill="none" opacity="0.35"/>

        <!-- snow field and winding path -->
        <path d="M68 214 C110 206 148 210 180 216 C216 222 258 220 332 212 V238 H68Z" fill="url(#bw-snow)"/>
        <path d="M150 198 C166 204 176 210 190 218 C204 226 216 230 232 234 H296 C272 226 252 218 236 210 C216 200 200 194 184 190 C170 194 158 196 150 198Z" fill="#f3eff8" opacity="0.92"/>
        <path d="M150 198 C166 204 176 210 190 218 C204 226 216 230 232 234" stroke="#b2a9c6" stroke-width="1" fill="none" opacity="0.65"/>
        <path d="M238 234 C252 226 268 218 290 214" stroke="#b2a9c6" stroke-width="1" fill="none" opacity="0.5"/>
        <path d="M84 226 C96 220 106 218 118 219" stroke="#b2a9c6" stroke-width="0.8" fill="none" opacity="0.4"/>

        <!-- cottage -->
        <g>
          <path d="M104 196 V168 L134 148 L166 168 V196Z" fill="#cdb593"/>
          <path d="M100 170 L134 146 L170 170 L166 174 L134 152 L105 174Z" fill="#e8e3ef"/>
          <path d="M106 170 L134 151 L164 170 L160 173 L134 156 L110 173Z" fill="#6e2725"/>
          <path d="M152 156 V130 H160 V160" fill="#6b4b3c"/>
          <path d="M151 130 H161 L160 127 H152Z" fill="#3b2a26"/>
          <path d="M156 124 C150 116 160 112 154 104" stroke="#c9c2d8" stroke-width="2" fill="none" opacity="0.35" stroke-linecap="round"/>
          <path d="M160 124 C154 116 164 112 158 104" stroke="#c9c2d8" stroke-width="1.6" fill="none" opacity="0.28" stroke-linecap="round"/>
          <rect x="122" y="172" width="22" height="24" rx="1" fill="#5a3a28"/>
          <rect x="126" y="175" width="14" height="10" rx="0.5" fill="#ffd489"/>
          <path d="M133 175 V185 M126 180 H140" stroke="#7a4e29" stroke-width="1"/>
          <circle cx="134" cy="182" r="5.5" fill="#ffe1a3" opacity="0.55"/>
          <path d="M120 196 H140" stroke="#8f7557" stroke-width="1" opacity="0.6"/>
        </g>

        <!-- fir trees -->
        <g>
          <path d="M92 210 L86 196 L92 199 L88 188 L94 191 L92 180 L98 191 L102 188 L98 199 L104 196 L98 210Z" fill="#20283f"/>
          <path d="M92 180 L98 191 L94 189Z" fill="#d7d2e3" opacity="0.7"/>
          <path d="M180 208 L174 196 L180 199 L176 188 L182 191 L181 182 L186 191 L190 188 L186 199 L192 196 L186 208Z" fill="#1d243a"/>
          <path d="M181 182 L186 191 L182 189Z" fill="#d7d2e3" opacity="0.6"/>
          <path d="M304 206 L299 196 L304 198 L301 189 L306 192 L305 184 L310 192 L313 190 L309 198 L314 196 L309 206Z" fill="#1d243a"/>
          <path d="M240 204 L237 198 L240 199 L238 194 L241 196 L241 191 L244 196 L247 194 L245 199 L248 198 L245 204Z" fill="#232a42"/>
        </g>

        <!-- fence posts along the path -->
        <g stroke="#6d5e6b" stroke-width="1.1" opacity="0.7">
          <path d="M210 228 v-7M220 226 v-7M230 224 v-7"/>
          <path d="M209 223 l22 -3"/>
        </g>
        <path d="M68 214 C110 206 148 210 180 216 C216 222 258 220 332 212" stroke="#f0ebf7" stroke-width="0.8" fill="none" opacity="0.45"/>
      </g>
      <rect x="68" y="38" width="264" height="200" fill="none" stroke="#080507" stroke-width="4" opacity="0.6"/>
      <rect x="69.5" y="39.5" width="261" height="197" fill="none" stroke="#f5d6a2" stroke-width="0.7" opacity="0.18"/>
      <rect x="68" y="38" width="264" height="200" fill="url(#bw-windowglow)"/>

      <!-- curtains -->
      <use href="#bw-curtain-def"/>
      <use href="#bw-curtain-def" transform="translate(400 0) scale(-1 1)"/>

      <!-- rod sits over the curtain rings -->
      <g>
        <rect x="16" y="12" width="368" height="4.2" rx="2.1" fill="url(#bw-gold)"/>
        <circle cx="14" cy="14" r="5" fill="#c3913f"/>
        <circle cx="386" cy="14" r="5" fill="#c3913f"/>
        <circle cx="14" cy="13" r="2" fill="#f2d497" opacity="0.7"/>
        <circle cx="386" cy="13" r="2" fill="#f2d497" opacity="0.7"/>
        <rect x="30" y="16" width="5" height="11" rx="1.5" fill="#8a5a28"/>
        <rect x="365" y="16" width="5" height="11" rx="1.5" fill="#8a5a28"/>
      </g>

      <!-- sill -->
      <path d="M44 234 H356 L350 249 H50Z" fill="url(#bw-sill)" stroke="#24150e" stroke-width="1"/>
      <path d="M46 235 H354" stroke="#a67a50" stroke-width="1" opacity="0.65"/>
      <rect x="49" y="248" width="302" height="10" rx="2" fill="#322016"/>
      <path d="M53 258 H347" stroke="#7a5638" stroke-width="0.9" opacity="0.45"/>

      <!-- candle -->
      <g class="nw-candle">
        <ellipse cx="43" cy="292" rx="29" ry="8" fill="#000" opacity="0.32"/>
        <circle cx="43" cy="248" r="29" fill="url(#bw-candle-glow)"/>
        <ellipse cx="43" cy="288" rx="21" ry="5.5" fill="url(#bw-gold)"/>
        <path d="M33 287 C35 280 38 277 43 277 C48 277 51 280 53 287Z" fill="#a97935"/>
        <rect x="38" y="250" width="10" height="30" rx="3.5" fill="#f2e3c2"/>
        <path d="M38.2 256 C36.6 262 37.4 269 39 275 C39.6 268 40 262 40 256Z" fill="#e4d0a8"/>
        <path d="M47.2 252 C48.4 260 47.8 270 46.5 277" stroke="#d8c299" stroke-width="1.2" fill="none"/>
        <path d="M43 250 V245" stroke="#332016" stroke-width="1.2"/>
        <g class="nw-flame">
          <path d="M43 246 C47 240 46.5 235 43 231 C39.5 236 39 241 43 246Z" fill="url(#bw-flame)"/>
          <path d="M43 244 C44.6 240 44.4 237 43 234.5 C41.7 237 41.8 240.5 43 244Z" fill="#fff6d0"/>
        </g>
      </g>

      <!-- inkwell and quill -->
      <g class="nw-ink">
        <ellipse cx="356" cy="293" rx="27" ry="7" fill="#000" opacity="0.3"/>
        <path d="M344 272 H368 L366 289 C364 292 348 292 346 289Z" fill="#1d2c49"/>
        <path d="M344 272 H368 L367 277 H345Z" fill="#31476b"/>
        <ellipse cx="356" cy="272" rx="12" ry="4.4" fill="#2c4264"/>
        <ellipse cx="356" cy="272" rx="7.5" ry="2.6" fill="#101827"/>
        <path d="M345 277 C347 284 348 288 350 290" stroke="#5d7497" stroke-width="1" fill="none" opacity="0.6"/>
        <path d="M359 272 C356 256 349 240 336 227" stroke="#e8d6b6" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M358 270 C350 255 343 240 336 227 C344 228 351 237 355 248 C358 258 360 265 361 270Z" fill="#efdfc0"/>
        <path d="M357 267 C350 253 344 239 337 228 C343 231 348 240 352 249Z" fill="#f8eed8" opacity="0.75"/>
        <path d="M357 269 C362 255 366 244 372 235 C367 243 364 252 361 263Z" fill="#e6d3b2"/>
        <path d="M361 268 C363 258 366 249 370 241" stroke="#c9b492" stroke-width="0.8" fill="none"/>
        <path d="M354 266 C349 256 344 245 340 236" stroke="#c9b492" stroke-width="0.7" fill="none" opacity="0.8"/>
      </g>

      <rect width="400" height="300" fill="none" stroke="#0b0709" stroke-width="3" opacity="0.4"/>
    </svg>`;
  }

  function bunnySVG() {
    return `
    <svg class="bw-bunny" viewBox="0 0 120 140" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bw-fur" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stop-color="#fffaf0"/>
          <stop offset="0.65" stop-color="#f4e9d5"/>
          <stop offset="1" stop-color="#ddcbb1"/>
        </linearGradient>
        <linearGradient id="bw-fur-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f0e3cd"/>
          <stop offset="1" stop-color="#cdb99d"/>
        </linearGradient>
      </defs>
      <ellipse cx="64" cy="135" rx="40" ry="5" fill="#000" opacity="0.28"/>
      <circle cx="93" cy="104" r="12" fill="#fffaf0"/>
      <ellipse cx="86" cy="124" rx="21" ry="12" fill="url(#bw-fur-dark)"/>
      <path d="M41 129 C34 106 41 84 61 77 C83 70 97 86 97 107 C97 122 88 132 72 135Z" fill="url(#bw-fur)"/>
      <path d="M44 98 C40 88 44 80 52 76 C48 86 47 94 49 102Z" fill="#e4d3b8" opacity="0.6"/>
      <path d="M40 108 C38 118 43 128 53 132" stroke="#dccbb0" stroke-width="1.2" fill="none" opacity="0.7"/>
      <circle cx="53" cy="65" r="24" fill="url(#bw-fur)"/>
      <path d="M41 52 C33 31 31 9 39 5 C47 2 51 26 51 47Z" fill="url(#bw-fur)" stroke="#dccbb0" stroke-width="0.9"/>
      <path d="M43 46 C39 30 37 15 41 11 C45 14 47 31 47 45Z" fill="#e9b8aa"/>
      <path d="M60 49 C58 27 63 7 71 8 C79 10 74 34 68 53Z" fill="url(#bw-fur)" stroke="#dccbb0" stroke-width="0.9"/>
      <path d="M64 47 C64 29 67 13 71 12 C74 17 70 35 68 48Z" fill="#e9b8aa"/>
      <circle cx="42.5" cy="63.5" r="2.7" fill="#3b2a24"/>
      <circle cx="41.7" cy="62.6" r="0.85" fill="#fff"/>
      <path d="M32 70 C28 70 24 69 20 67 M32 75 C28 76 24 77 20 77" stroke="#c9b492" stroke-width="0.9" fill="none" stroke-linecap="round"/>
      <path d="M36 71 C37 73 40 73 41 71" stroke="#c78e87" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      <g transform="rotate(-7 58 98)">
        <rect x="36" y="85" width="39" height="26" rx="1.5" fill="#fdf6e7" stroke="#b59a72" stroke-width="1"/>
        <path d="M36 85 L55.5 99 L75 85" fill="none" stroke="#c4a883" stroke-width="1"/>
        <path d="M36 111 L53 98 M75 111 L58 98" stroke="#d8c2a2" stroke-width="0.8" fill="none"/>
        <circle cx="55.5" cy="99" r="4.2" fill="#a8433a"/>
        <circle cx="54.3" cy="97.8" r="1.4" fill="#d98a7e" opacity="0.8"/>
      </g>
      <ellipse cx="48" cy="96" rx="7" ry="5" fill="#f7eeda"/>
      <ellipse cx="70" cy="94" rx="6" ry="4.5" fill="#efe2ca"/>
      <path d="M47 87 C44 91 43 95 45 99" stroke="#d8c6aa" stroke-width="1" fill="none" opacity="0.7"/>
      <ellipse cx="45" cy="133" rx="16" ry="6" fill="#f6ecd9"/>
      <ellipse cx="76" cy="134" rx="17" ry="6" fill="#f6ecd9"/>
      <path d="M41 130 C44 128 48 128 51 130" stroke="#d3c0a4" stroke-width="0.8" fill="none"/>
      <path d="M72 131 C75 129 79 129 82 131" stroke="#d3c0a4" stroke-width="0.8" fill="none"/>
    </svg>`;
  }

  function birdSVG() {
    return `
    <svg class="nw-bird" viewBox="0 0 120 84" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="nw-bird-blue" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stop-color="#79b7e8"/>
          <stop offset="0.42" stop-color="#3f7fc9"/>
          <stop offset="1" stop-color="#1c4789"/>
        </linearGradient>
        <linearGradient id="nw-bird-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#5b9ada"/>
          <stop offset="1" stop-color="#173b78"/>
        </linearGradient>
        <linearGradient id="nw-bird-belly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff6e3"/>
          <stop offset="1" stop-color="#dfc9ad"/>
        </linearGradient>
      </defs>
      <g class="nw-bird-inner">
        <path d="M92 40 C102 36 112 32 118 26 C113 38 110 44 103 48 C110 52 115 57 119 64 C109 60 100 55 91 49Z" fill="url(#nw-bird-blue)" stroke="#12346a" stroke-width="0.8"/>
        <g class="nw-wing nw-wing-back">
          <path d="M62 39 C72 23 92 9 113 5 C104 20 92 33 78 44 C72 43 66 41 62 39Z" fill="url(#nw-bird-wing)" stroke="#12346a" stroke-width="0.9"/>
          <path d="M68 38 C78 26 93 15 108 8" stroke="#a9ccef" stroke-width="1" fill="none" opacity="0.5"/>
        </g>
        <path d="M96 42 C84 33 66 30 52 33 C40 36 32 41 30 47 C40 55 55 59 67 57 C78 55 87 50 96 46Z" fill="url(#nw-bird-blue)" stroke="#12346a" stroke-width="1"/>
        <path d="M35 44 C44 50 57 54 68 52 C60 58 47 57 38 52 C34 50 33 47 35 44Z" fill="url(#nw-bird-belly)" opacity="0.95"/>
        <path d="M31 44 C27 40 24 40 22 42 C25 45 28 47 32 47Z" fill="#c96b3d"/>
        <circle cx="33" cy="41" r="8.4" fill="#4d8ccf"/>
        <path d="M28 36 C32 33 38 34 40 38 C36 37 32 38 28 41Z" fill="#8fc4ee" opacity="0.7"/>
        <circle cx="30.6" cy="40.5" r="2.3" fill="#f7f1df"/>
        <circle cx="30" cy="40.7" r="1.15" fill="#121a2b"/>
        <circle cx="29.6" cy="40.2" r="0.4" fill="#fff"/>
        <g class="nw-wing nw-wing-front">
          <path d="M58 44 C68 52 82 58 98 60 C85 68 66 64 54 53 C54 50 56 47 58 44Z" fill="url(#nw-bird-wing)" stroke="#12346a" stroke-width="0.9"/>
          <path d="M64 50 C74 54 84 57 92 58" stroke="#8fbce7" stroke-width="1" fill="none" opacity="0.5"/>
        </g>
        <g class="nw-beak-letter">
          <path d="M22 49 L34 54" stroke="#b58b58" stroke-width="0.9"/>
          <g transform="rotate(-14 17 56)">
            <rect x="2" y="46" width="31" height="20" rx="1.4" fill="#fbf0d8" stroke="#a98a5f" stroke-width="1"/>
            <path d="M2 46 L17.5 57 L33 46" fill="none" stroke="#b79b74" stroke-width="1"/>
            <rect x="25.5" y="48.5" width="4.5" height="5.5" rx="0.4" fill="#b8564c" opacity="0.8"/>
            <circle cx="17.5" cy="57" r="3.4" fill="#a8433a"/>
            <circle cx="16.4" cy="55.9" r="0.9" fill="#d98a7e"/>
          </g>
        </g>
      </g>
    </svg>`;
  }

  function miniHTML() {
    return `<span class="nw-mini"><span class="nw-mini-flap"></span><span class="nw-mini-seal"></span><span class="nw-mini-line"></span>` +
      `<span class="nw-mini-line is-two"></span><span class="nw-mini-stamp"></span></span>`;
  }

  function mount(container, options) {
    if (!container) return null;
    const opts = options || {};
    const count = Math.max(1, Number(opts.count) || 1);
    const toName = clipName(opts.toName, "you");
    const fromName = clipName(opts.fromName, "me");
    const reduce = reducedMotion();
    const isBunny = opts.theme === "bunny";

    container.classList.add("night-window");
    container.style.setProperty("--nw-mini-w", count > 6 ? "24px" : count > 4 ? "30px" : "38px");
    container.innerHTML = `
      ${(isBunny ? bunnySceneSVG() : sceneSVG()).trim()}
      <div class="nw-panes" aria-hidden="true">
        <div class="nw-pane nw-pane-l">
          <span class="nw-glass-grid">
            <span class="nw-glass"></span><span class="nw-glass"></span>
            <span class="nw-glass"></span><span class="nw-glass"></span>
          </span>
        </div>
        <div class="nw-pane nw-pane-r">
          <span class="nw-glass-grid">
            <span class="nw-glass"></span><span class="nw-glass"></span>
            <span class="nw-glass"></span><span class="nw-glass"></span>
          </span>
        </div>
      </div>
      <div class="nw-casing" aria-hidden="true"></div>
      <span class="nw-tag nw-tag-from">from <b>${esc(fromName)}</b></span>
      <span class="nw-tag nw-tag-to">to <b>${esc(toName)}</b></span>
      ${isBunny ? "" : `<div class="nw-delivered" aria-hidden="true"></div>`}
      ${isBunny ? bunnySVG().trim() : birdSVG().trim()}
      <button class="nw-trigger" type="button">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4.5" y="4.5" width="15" height="15" rx="1.6" stroke="currentColor" stroke-width="1.4"/><path d="M12 4.5v15M4.5 12h15" stroke="currentColor" stroke-width="1.2"/></svg>
        <span>Open the window</span>
      </button>
      <button class="nw-skip" type="button" hidden>Skip <span aria-hidden="true">→</span></button>
      <p class="nw-status sr-only" role="status" aria-live="polite"></p>`;

    const paneWrap = container.querySelector(".nw-panes");
    const trigger = container.querySelector(".nw-trigger");
    const triggerText = trigger.querySelector("span");
    const skipBtn = container.querySelector(".nw-skip");
    const bird = container.querySelector(".nw-bird");
    const beakLetter = container.querySelector(".nw-beak-letter");
    const stack = container.querySelector(".nw-delivered");
    const bunny = container.querySelector(".bw-bunny");
    const status = container.querySelector(".nw-status");

    const api = {
      el: container,
      play,
      skip: requestSkip,
      finish: finishAll,
      isComplete: false,
      onDeliver: null,
      onStart: null,
      onComplete: null,
    };

    let playing = false;
    let skipRequested = false;
    let skipResolve = null;
    let skipPromise = Promise.resolve();
    let animations = [];

    const waitOrSkip = (ms) => Promise.race([wait(ms), skipPromise]);

    function track(animation) {
      if (!animation) return animation;
      animations.push(animation);
      return animation;
    }

    function animate(el, frames, timing) {
      return track(el.animate(frames, timing));
    }

    function setClosedCopy() {
      container.setAttribute("aria-label", `A closed window at night. Open it to watch the ${opts.theme === "bunny" ? "bunny" : "swallow"} deliver ${count} ${count === 1 ? "letter" : "letters"}.`);
      status.textContent = "";
    }

    setClosedCopy();

    if (reduce) {
      container.classList.add("is-open", "is-complete", "is-reduced");
      for (let i = 0; i < count; i += 1) {
        appendMini(i, true);
        markDelivered(i, true);
      }
      trigger.hidden = true;
      status.textContent = isBunny
        ? `Window open. ${count} ${count === 1 ? "letter is" : "letters are"} pinned below.`
        : `Window open. ${count} ${count === 1 ? "letter is" : "letters are"} waiting on the sill.`;
      api.isComplete = true;
      return api;
    }

    function appendMini(index, reveal) {
      if (!stack) return null;
      const mini = document.createElement("span");
      mini.className = "nw-mini is-settled";
      mini.style.setProperty("--nw-mini-i", String(index));
      mini.innerHTML = miniHTML().replace(/^<span class="nw-mini">|<\/span>$/g, "");
      if (!reveal) mini.classList.add("is-pre");
      stack.appendChild(mini);
      return mini;
    }

    function markDelivered(index, instant) {
      if (typeof api.onDeliver === "function") api.onDeliver(index, !!instant);
    }

    function clearScene() {
      animations.forEach((animation) => {
        try { animation.cancel(); } catch (err) { /* noop */ }
      });
      animations = [];
      if (stack) stack.innerHTML = "";
      container.querySelectorAll(".nw-flyer").forEach((flyer) => flyer.remove());
      if (bird) {
        bird.classList.remove("is-flying", "is-empty");
        bird.style.opacity = "";
      }
      if (beakLetter) beakLetter.style.opacity = "";
    }

    function finishAll() {
      if (!playing && api.isComplete) return true;
      skipRequested = true;
      if (skipResolve) skipResolve();
      clearScene();
      container.classList.add("is-open", "is-complete");
      container.classList.remove("is-playing");
      for (let i = 0; i < count; i += 1) {
        appendMini(i, true);
        markDelivered(i, true);
      }
      playing = false;
      api.isComplete = true;
      triggerText.textContent = "Deliver them again";
      trigger.classList.remove("is-hidden");
      trigger.disabled = false;
      skipBtn.hidden = true;
      status.textContent = isBunny
        ? `Window open. ${count} ${count === 1 ? "letter pinned below" : "letters pinned below"}.`
        : `Window open. ${count} ${count === 1 ? "letter delivered" : "letters delivered"}.`;
      setCompleteCopy();
      if (typeof api.onComplete === "function") api.onComplete(true);
      return true;
    }

    function setCompleteCopy() {
      container.setAttribute(
        "aria-label",
        isBunny
          ? `An open window at night with a bunny and ${count} ${count === 1 ? "letter" : "letters"} pinned below.`
          : `An open window at night with ${count} delivered ${count === 1 ? "letter" : "letters"} resting on the sill.`
      );
    }

    function requestSkip() {
      skipRequested = true;
      if (skipResolve) skipResolve();
      if (playing) finishAll();
      return true;
    }

    async function openPanes() {
      if (container.classList.contains("is-open")) return;
      container.classList.add("is-open", "is-playing");
      status.textContent = "The window opens.";
      await waitOrSkip(1500);
    }

    async function flyTo(points, duration, easing) {
      const birdBox = bird.getBoundingClientRect();
      const halfW = birdBox.width / 2;
      const halfH = birdBox.height / 2;
      const frames = points.map(([x, y, rotate]) => ({
        transform: `translate(${x - halfW}px, ${y - halfH}px) rotate(${rotate}deg)`,
      }));
      const anim = animate(bird, frames, { duration, easing, fill: "forwards" });
      await anim.finished.catch(() => {});
    }

    async function deliverOne(index) {
      if (isBunny) {
        status.textContent = `A letter arrives. ${index + 1} of ${count}.`;
        if (bunny) {
          const bounce = animate(bunny, [
            { transform: "translateY(0) scale(1)" },
            { transform: "translateY(-7px) scale(1.02)", offset: 0.42 },
            { transform: "translateY(0) scale(1)", offset: 1 },
          ], { duration: 430, easing: "cubic-bezier(.3,.9,.4,1)" });
          await bounce.finished.catch(() => {});
        }
        if (skipRequested) return false;
        markDelivered(index, false);
        status.textContent = `Letter ${index + 1} of ${count} pinned below.`;
        await waitOrSkip(240);
        return !skipRequested;
      }
      const W = container.clientWidth;
      const H = container.clientHeight;
      const enterY = H * 0.33;
      const pace = index === 0 ? 1 : count <= 4 ? 0.68 : index === 1 ? 0.66 : 0.46;
      const loopDuration = index < 2 ? 1450 : 920;

      bird.classList.add("is-flying");
      bird.classList.remove("is-empty");
      beakLetter.style.opacity = "1";
      bird.style.opacity = "1";

      await flyTo([
        [W + W * 0.18, enterY - 12, -5],
        [W * 0.83, enterY + 4, -12],
        [W * 0.66, H * 0.30, -20],
      ], 900 * pace, "cubic-bezier(.18,.72,.28,1)");
      if (skipRequested) return false;

      status.textContent = `A letter arrives. ${index + 1} of ${count}.`;
      await flyTo([
        [W * 0.66, H * 0.30, -20],
        [W * 0.56, H * 0.235, -95],
        [W * 0.40, H * 0.28, -175],
        [W * 0.43, H * 0.405, -255],
        [W * 0.56, H * 0.37, -320],
        [W * 0.55, H * 0.515, -356],
      ], loopDuration * pace, "linear");
      if (skipRequested) return false;

      await flyTo([
        [W * 0.55, H * 0.51, -356],
        [W * 0.52, H * 0.56, -4],
      ], 480 * pace, "ease-in-out");
      if (skipRequested) return false;

      const beakBox = beakLetter.getBoundingClientRect();
      const sceneBox = container.getBoundingClientRect();
      const dropX = beakBox.left - sceneBox.left + beakBox.width / 2;
      const dropY = beakBox.top - sceneBox.top + beakBox.height / 2;
      beakLetter.style.opacity = "0";
      await dropEnvelope(index, dropX, dropY, pace);
      if (skipRequested) return false;

      await flyTo([
        [W * 0.52, H * 0.56, -4],
        [W * 0.66, H * 0.43, 7],
        [W * 1.14, H * 0.18, 12],
      ], 780 * pace, "cubic-bezier(.45,.02,.72,.5)");
      bird.classList.remove("is-flying");
      bird.style.opacity = "0";
      return true;
    }

    async function dropEnvelope(index, startX, startY, pace) {
      const mini = appendMini(index, false);
      const sceneBox = container.getBoundingClientRect();
      const miniBox = mini.getBoundingClientRect();
      const w = miniBox.width;
      const h = miniBox.height;
      const targetX = miniBox.left - sceneBox.left + w / 2;
      const targetY = miniBox.top - sceneBox.top + h / 2;
      const startScale = Math.min(0.85, Math.max(0.45, 18 / w));
      const midScale = startScale + (1 - startScale) * 0.62;
      const endRot = (index + 1) % 3 === 1 ? -6 : (index + 1) % 3 === 0 ? 3 : -4;
      const at = (cx, cy, rot, scale) => `translate(${cx - w / 2}px, ${cy - h / 2}px) rotate(${rot}deg) scale(${scale})`;

      const flyer = document.createElement("span");
      flyer.className = "nw-flyer";
      flyer.innerHTML = miniHTML();
      flyer.style.width = `${w}px`;
      flyer.style.height = `${h}px`;
      container.appendChild(flyer);

      const anim = animate(flyer, [
        { transform: at(startX, startY, -8, startScale), opacity: 1, offset: 0 },
        { transform: at(startX + (targetX - startX) * 0.45 + 6, startY + (targetY - startY) * 0.45 - 8, 5, midScale), opacity: 1, offset: 0.55 },
        { transform: at(targetX, targetY, endRot, 1), opacity: 1, offset: 1 },
      ], { duration: 900 * (pace || 1), easing: "cubic-bezier(.34,.04,.63,1)", fill: "forwards" });

      await anim.finished.catch(() => {});
      flyer.remove();
      if (skipRequested) return;

      mini.classList.remove("is-pre");
      mini.classList.add("is-landed");
      markDelivered(index, false);
      status.textContent = `Letter ${index + 1} of ${count} delivered to the sill.`;
    }

    async function play() {
      if (playing) return;
      if (api.isComplete) {
        resetForReplay();
      }
      playing = true;
      skipRequested = false;
      skipPromise = new Promise((resolve) => { skipResolve = resolve; });
      api.isComplete = false;
      container.classList.remove("is-complete");
      container.classList.add("is-playing");
      trigger.classList.add("is-hidden");
      trigger.disabled = true;
      skipBtn.hidden = false;
      skipBtn.disabled = false;
      clearScene();
      if (stack) stack.innerHTML = "";
      if (typeof api.onStart === "function") api.onStart();
      setClosedCopy();

      await openPanes();
      if (skipRequested) { finishAll(); return; }
      await waitOrSkip(260);
      if (skipRequested) { finishAll(); return; }

      for (let i = 0; i < count; i += 1) {
        const ok = await deliverOne(i);
        if (!ok || skipRequested) { finishAll(); return; }
        await waitOrSkip(i === count - 1 ? 150 : i < 1 ? 240 : 170);
        if (skipRequested) { finishAll(); return; }
      }

      playing = false;
      api.isComplete = true;
      container.classList.remove("is-playing");
      container.classList.add("is-complete");
      triggerText.textContent = "Deliver them again";
      trigger.classList.remove("is-hidden");
      trigger.disabled = false;
      skipBtn.hidden = true;
      setCompleteCopy();
      status.textContent = `All ${count} ${count === 1 ? "letter" : "letters"} delivered.`;
      if (typeof api.onComplete === "function") api.onComplete(false);
    }

    function resetForReplay() {
      skipRequested = false;
      clearScene();
      if (stack) stack.innerHTML = "";
      container.classList.remove("is-complete");
      if (isBunny) {
        container.classList.remove("is-open", "is-playing");
        void container.offsetWidth;
      }
      api.isComplete = false;
      if (typeof api.onStart === "function") api.onStart();
    }

    trigger.addEventListener("click", () => {
      if (playing) return;
      play();
    });
    skipBtn.addEventListener("click", () => {
      if (!playing) return;
      requestSkip();
    });

    api.finish = finishAll;
    container._ldgWindow = api;
    return api;
  }

  LDG.WindowScene = { mount };
})();
