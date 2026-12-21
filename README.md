# Duskfort website

The site at [duskfort.com](https://duskfort.com), served by GitHub Pages. Plain HTML, CSS and JS, with no build step.

## Updating

Versions, the server IP, the Discord invite and the staff list are all in [`config.js`](config.js). Edit, commit and push; Pages redeploys within a minute or two.

If you change `style.css` or `site.js`, raise the `?v=` number on their links in `index.html`, `404.html`, `privacy/index.html` and `staff/index.html`, so browsers don't mix old and new files.

## Pages

- `/`: home
- `/discord`: redirects to the Discord invite in `config.js`
- `/staff`: staff list from `config.js`; each person has two square pictures in `staff/`, `minecraft` (normal) and `discord` (on hover)
- `/privacy`: privacy policy
- anything else: `404.html`

## Running locally

```
python -m http.server 8080
```

Then open http://localhost:8080. Your 404 page only appears on GitHub Pages; locally, open `/404.html` directly.
