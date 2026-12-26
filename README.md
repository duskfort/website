# Duskfort website

The site at [duskfort.com](https://duskfort.com), served by GitHub Pages. Plain HTML, CSS and JS, with no build step.

## Features

- **How to join**: the Java and Bedrock versions, a button that copies the server address, and steps for each edition (phones and tablets start on Bedrock), with a note for consoles. While `bedrock` in `config.js` is `'none'`, a notice says Bedrock isn't supported yet, and its button is refused and points to the notice.
- **Dusk scene** under the Java steps: a traveler reaches the fort before night falls. The art is our own (`scene.png`), with nothing from Minecraft in it, and the Pause button stops it.
- **Discord button**, and `/discord`, a short link that goes to the invite.
- **Donate button**, and `/donate`, a short link that goes to our Ko-fi page.
- **Staff page**: a small chart of admins and moderators. Each person's Minecraft picture and name change to their Discord ones when you point at the card or tap the picture. Open roles show a `?` and a link to apply on Discord. While an admin role is open, a flickering red line and a sign show the mods still go to KC1508.
- **FAQ page**: short questions and answers from `config.js`.
- **Rules page**: the full server rules and punishments from `config.js`.
- **Updates page**: every changelog from `changelog.md`, newest first. Clicking a version opens it. Every version but the newest says inside that it's deprecated, with a link to the newest. `/update` goes there too.
- **Privacy policy**, and a "Chunk not found" page with a Respawn button for wrong addresses.
- **Animated background**: string lights and stars that move away from the mouse. A Pause button turns it off and the browser remembers it; it starts off for people whose device asks for less motion.
- **Search engines**: a description on every page, plus `sitemap.xml` and `robots.txt`.
- **Link preview** when the site is shared on Discord or elsewhere.
- No cookies or tracking, and it works with screen readers.

## Updating

Versions, the server IP, the Discord invite, the donation link, the staff list, the FAQ and the rules are all in [`config.js`](config.js). Edit, commit and push; Pages redeploys within a minute or two.

Changelogs are in [`changelog.md`](changelog.md), a plain text file with the newest version on top. Start each version with `# 1.1.0 - January 1, 2027`, then `Java 26.4.1` and `Bedrock 26.50` (or `Bedrock none`, which shows a notice that it's not supported yet) on their own lines, each section with `## In-game additions` and each change with `- `. Two spaces before the `- ` make it a detail of the line above, and backticks around a command show it in a dark box like on Discord, with a label when you point at it ("Discord command" under a heading with Discord in it, otherwise "In-game command").

If you change `style.css` or `site.js`, raise the `?v=` number on their links in `index.html`, `404.html`, `privacy/index.html`, `staff/index.html`, `faq/index.html`, `rules/index.html` and `updates/index.html`, so browsers don't mix old and new files.

A new page needs its own description and `canonical` link, and a line in `sitemap.xml`.

## Pages

- `/`: home
- `/discord`: redirects to the Discord invite in `config.js`
- `/donate`: redirects to the donation link in `config.js`
- `/staff`: `admins` (two) and `mods` (three) from `config.js`. For each person:
  - `minecraft` and `discord`: square pictures in `staff/`. Without `minecraft` the card counts as an open role; without `discord` the picture doesn't change
  - `handle`: their Discord name without the `@`, shown together with the Discord picture
  - `job`: a short description, optional
  - `covering`: a second, brown tag for a role an admin fills in for. It goes away with the red line and the sign once both admins are filled
- `/faq`: questions and answers from `config.js`; add, remove or reorder lines under `faq`
- `/rules`: the rules from `config.js`, under `rules`; keep the numbers the same as in the game
- `/updates`: the changelogs from `changelog.md`; `/updates/?v=1.0.0` opens one, by the exact version name in the file
- `/updates/1.0.0`: opens that version too. `404.html` sends it to `/updates/?v=1.0.0`, so it works for every version without extra files (only on GitHub Pages, not in the local preview)
- `/update`: redirects to `/updates`
- `/privacy`: privacy policy
- anything else: `404.html`

## Running locally

```
python -m http.server 8080
```

Then open http://localhost:8080. Your 404 page only appears on GitHub Pages; locally, open `/404.html` directly.
