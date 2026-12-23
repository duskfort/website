# Duskfort website

The site at [duskfort.com](https://duskfort.com), served by GitHub Pages. Plain HTML, CSS and JS, with no build step.

## Features

- **How to join**: the Java and Bedrock versions, a button that copies the server address, and steps for each edition (phones and tablets start on Bedrock), with a note for consoles.
- **Discord button**, and `/discord`, a short link that goes to the invite.
- **Donate button**, and `/donate`, a short link that goes to our Ko-fi page.
- **Staff page**: a card per person with their Minecraft picture, which flips to their Discord picture when you point at it or tap it.
- **FAQ page**: short questions and answers from `config.js`.
- **Rules page**: the full server rules and punishments from `config.js`.
- **Privacy policy**, and a "Chunk not found" page with a Respawn button for wrong addresses.
- **Animated background**: string lights and stars that move away from the mouse. A Pause button turns it off and the browser remembers it; it starts off for people whose device asks for less motion.
- **Link preview** when the site is shared on Discord or elsewhere.
- No cookies or tracking, and it works with screen readers.

## Updating

Versions, the server IP, the Discord invite, the donation link, the staff list, the FAQ and the rules are all in [`config.js`](config.js). Edit, commit and push; Pages redeploys within a minute or two.

If you change `style.css` or `site.js`, raise the `?v=` number on their links in `index.html`, `404.html`, `privacy/index.html`, `staff/index.html`, `faq/index.html` and `rules/index.html`, so browsers don't mix old and new files.

## Pages

- `/`: home
- `/discord`: redirects to the Discord invite in `config.js`
- `/donate`: redirects to the donation link in `config.js`
- `/staff`: staff list from `config.js`; each person has two square pictures in `staff/`, `minecraft` (normal) and `discord` (on hover)
- `/faq`: questions and answers from `config.js`; add, remove or reorder lines under `faq`
- `/rules`: the rules from `config.js`, under `rules`; keep the numbers the same as in the game
- `/privacy`: privacy policy
- anything else: `404.html`

## Running locally

```
python -m http.server 8080
```

Then open http://localhost:8080. Your 404 page only appears on GitHub Pages; locally, open `/404.html` directly.
