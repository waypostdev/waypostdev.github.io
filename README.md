# Waypost

Small, deliberate gifts for the person on the other end of the map.

Waypost is a free, no-account way to make a long-distance gift and send it as one private link. Write the words now; they wait quietly until the moment they're needed.

## The gifts

Three gifts are live today:

- **Open when letters** — `/open-when-letters/`
  One to ten sealed letters, each marked with a moment: open when you miss me, open when it's your birthday, open when you can't sleep.
- **Bunny letters** — `/bunny-letters/`
  The same letter flow, delivered by a very serious bunny with a satchel.
- **Kitty card** — `/kitty-card/`
  One card, one cat, one day. Pick an occasion, write a few words, and Kitty carries it to their screen.

Two more are on the gift shelf as previews:

- **Friendship Museum** — coming soon
- **A Collection of Memories** — coming soon

The gift shelf shows all five. The three live gifts link through to their builders; the two previews are marked “Coming soon” and are intentionally not clickable yet.

Every live gift is free to make and send. There is no checkout, account, app or paywall.

## Run it

```bash
node server.mjs
```

Then open <http://localhost:4173>. Set `PORT` to use a different port:

```bash
PORT=8080 node server.mjs
```

No build step and no dependencies. The site is plain HTML/CSS/JS served from `public/`.

## Deploy it

Any static host that serves the site at the root of a domain works. The app uses root-absolute paths (`/assets/...`, `/open-when-letters/...`) and builds share links from `location.origin`, so it needs to live at a domain root rather than in a subfolder.

- **Vercel / Netlify / Cloudflare Pages**: publish the `public/` directory; no build command.
- **A Node host**: run `node server.mjs` and point the host at port 4173 (or the `PORT` you set).
- **GitHub Pages**: use a user site (`<username>.github.io`) so the site is served at the domain root; project pages under `/<repo>/` will not resolve the root-absolute links.

## What works

- **Letters builder**: pick 3–10 moments, add names, write each letter (with optional roses and a song), preview the envelope stack, and get a private share link.
- **Letters recipient**: themed intro, envelope shelf, opening a letter, roses, song embed, previous/next and keyboard navigation, and a reply that produces its own link.
- **Kitty builder**: choose an occasion (or write one), names, a 300-character message with a live card preview, eight card themes, optional song, delivery date, and a private card link.
- **Kitty recipient**: a night-sky gate, an optional waiting state when the delivery date is in the future, the card rising in, the message appearing word by word, floating hearts, replay, song, and a reply link.
- **Replies**: both gift types share one reply reader, and every reply gets its own link back.
- **Error states**: invalid, empty, corrupted and not-yet-delivered links each have their own screen.
- **Responsive**: desktop and mobile layouts are checked at 1440 px and 390 px, with no horizontal overflow.

## How links are made

Gift data lives in the URL fragment, so links are self-contained:

- Letters gift: `/open-when-letters/open/#g=<code>` (or `/bunny-letters/open/#g=<code>`)
- Kitty card: `/kitty-card/open/#k=<code>`
- Reply: `/reply/#r=<code>`

The payload is JSON, compressed with `deflate-raw` via `CompressionStream`, then base64url-encoded. There is a raw-JSON fallback for browsers without `CompressionStream`. The fragment never reaches the server.

Drafts and generated links are kept in `localStorage` while writing. Because the data is in the URL, the recipient does not need an account or server-side storage.

## Privacy

No accounts, no analytics, no tracking. Gift contents live in the link itself, and the link fragment is never sent to the server. Anyone with the link can open the gift, so share it the way you'd share a sealed letter.

## Notes

- All copy, layout and artwork are original to Waypost. Type is set in Fraunces, Nunito Sans and Caveat, bundled locally under `public/assets/fonts/`.
- The palette is cream, warm paper, crimson, navy, meadow green and peach.
- The letters pages share one CSS/JS system; the kitty card has its own.
