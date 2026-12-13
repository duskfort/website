# Duskfort website

The site at [duskfort.com](https://duskfort.com), served by GitHub Pages. Plain HTML, CSS and JS, with no build step.

## Updating

Versions, the server IP and the Discord invite are all in [`config.js`](config.js). Edit, commit and push; Pages redeploys within a minute or two.

## Pages

- `/`: home
- `/discord`: redirects to the Discord invite in `config.js`
- anything else: `404.html`

## Running locally

```
python -m http.server 8080
```

Then open http://localhost:8080. Your 404 page only appears on GitHub Pages; locally, open `/404.html` directly.
