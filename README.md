# Haisai

Worker support, on your terms. A prototype from Team Haisai (B2), JAPAN BY CHOICE Global Builders Hackathon, Beppu, December 2026.

Haisai helps a worker in Japan organize a workplace concern, prepare a clear record in their own words, and choose whether to seek human support. This is a client-side demo: nothing is sent or stored.

## Files

| File | What it holds |
|---|---|
| `index.html` | Page content and the five stages |
| `assets/style.css` | Design. Colours and fonts are variables at the top |
| `assets/i18n.js` | All visible text, in English, 日本語 and မြန်မာ. Edit wording here |
| `assets/app.js` | Demo logic: stage navigation, language switching, guide replies, draft generation |
| `assets/favicon.svg` | Tab icon |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |

## Languages

The page opens in the browser's language if it is English, Japanese or Burmese, otherwise English. You can force one with `?lang=ja` or `?lang=my` in the URL.

Every string has a key in `assets/i18n.js`. A key missing from one language falls back to English. The Japanese and Burmese text was machine-drafted, so a native speaker should check it.

## Publish with GitHub Pages

1. Open the repository on GitHub, then **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Pick the branch (e.g. `main`) and the folder `/ (root)`, then **Save**.
4. After a minute the site is at `https://karegeo.github.io/haisai/`.

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit `http://localhost:8000`.
