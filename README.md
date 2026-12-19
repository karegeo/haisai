# Haisai

**Hackathon demo, not a real service.** A prototype from Team Haisai (B2), JAPAN BY CHOICE Global Builders Hackathon, Beppu, December 2026.

Haisai helps a foreign worker in Japan who is facing harassment at work. It turns their account into a clear record in their own words, with a Japanese version next to it, and points them to the right free office. It never judges the case, never contacts anyone on the worker's behalf and never takes a fee for a referral (Attorney Act, Article 72). Everything runs in the browser: nothing is sent or stored.

## Pages

| Page | What it shows |
|---|---|
| `index.html` | Landing, the five-step flow (concern → guided interview → two-language record → where to get help → next step), the private incident diary, and "what we deliberately don't do" |
| `partners.html` | Fictional partners: free/pro bono and paid, including joke references (Daredevil, Atticus Finch, Ace Attorney, Better Call Saul), plus "who does what in Japan" |
| `resources.html` | **Real** free services and official law resources: 110/119, TELL Lifeline, Yorisoi, MHLW hotline, Oita Labour Bureau, Houterasu, labour-law translations |
| `privacy.html` | Privacy promises, what is true in this demo vs. design commitments for a real service, how anonymization works, and what no app can protect |
| `contact.html` | A fictional office address, clearly marked as not real |

Haisai is about people, infrastructure and law, not AI: the helper says plainly that it is automated and not a person, and "Talk to a person" goes straight to the free services. In step 3 the record is anonymized by default (name, place, people present, phone numbers and emails), and any other names the worker lists become [hidden A], [hidden B] in both languages.

Every page has the same header, a closing call-to-action block, a multi-column footer and a slim legal bar, and a "[Hackathon demo · not a real service]" suffix in the browser tab title.

## Files

| File | What it holds |
|---|---|
| `assets/style.css` | Design. Colours and fonts are variables at the top |
| `assets/i18n.js` | Text for the header, footer and main flow, in English, 日本語 and မြန်မာ |
| `assets/i18n-pages.js` | Text for the partners, resources and contact pages |
| `assets/i18n-en-simple.js` | Simple English (like Simple English Wikipedia) |
| `assets/i18n-ja-easy.js` | やさしい日本語 (Easy Japanese for foreign residents) |
| `assets/data.js` | Listings: real resources (`RESOURCES`), fictional partners (`PARTNERS`) and the sample case (`SAMPLE`) |
| `assets/shared.js` | Header, footer, language switching, quick exit, toasts |
| `assets/app.js` | Main flow: interview, record builder, diary, help and next-step cards |
| `assets/pages.js` | Renders the partners and resources pages |

To change wording, edit the i18n files. To add or change a listing, edit `assets/data.js`.

## Design rules

The design lives in `assets/style.css`. House rules: no small grey text (body text is dark ink, nothing under 14px), no small uppercase labels above headlines, no rows of checkmark badges, no numbered card grids, and never two buttons side by side (one button per area; other actions are plain links).

When you change a CSS or JS file, bump the `?v=` number on its links in the HTML files so browsers fetch the new version.

## Real numbers

The phone numbers, hours and addresses in `RESOURCES` were checked on 2026-12-19 against the official pages linked from each card. They change, so check them again before a demo and update `CHECKED` in `assets/data.js`.

## Languages

The page opens in the browser's language if it is English, Japanese or Burmese, otherwise English. Force one with `?lang=ja`, `?lang=my`, `?lang=en-simple` or `?lang=ja-easy`. Links between pages keep the chosen language.

Simple English and やさしい日本語 are plain-language versions: short sentences, everyday words, and (for Japanese) few kanji, readings for official terms, and spaces between phrases. A key missing there falls back to normal English or Japanese; any other missing key falls back to English. The record for officials in step 3 always stays in standard Japanese. The Japanese and Burmese text was machine-drafted, so a native speaker should check it.

## Publish with GitHub Pages

Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`. The site is at `https://karegeo.github.io/haisai/`.

## Run locally

Run `python3 -m http.server` in this folder and visit `http://localhost:8000`.
