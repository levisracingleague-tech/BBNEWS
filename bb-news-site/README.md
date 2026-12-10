# BB NEWS Website — v0.3 (Newsroom Edition)

Independent BB NEWS sports media website inspired by the clean editorial approach of sports-news portals (not a copy of another site's design). Includes the BB NEWS monogram provided by the owner and genuine user-provided BFC/BFP thumbnail designs.

## Run locally
Open `index.html` in a browser. For local server testing, run `python -m http.server 8000` from this folder, then open http://localhost:8000.

## Deploy (GitHub + Vercel)
1. Create a GitHub repository (`bb-news-website`).
2. Upload the **contents of this folder** to the repository root (`index.html`, `styles.css`, `script.js`, `assets/`, `vercel.json`).
3. In Vercel, click **Add New → Project**, import the repository, select **Other** framework, leave build command blank and deploy. Root directory is the repository root.
4. Changes pushed to the connected GitHub repository can trigger new deployments.

## Content notes
- Fixtures/results intentionally display verified-data placeholders. No fake matches, scores or times.
- News blocks contain only project announcements established by BB NEWS; not external BFC reporting.
- The video cards using thumbnails are labelled **design preview** and link to the BB NEWS YouTube channel, not fabricated video URLs.
- BFC/BFP logos and footage are included only as user-provided assets/designs; ensure publication rights for any third-party footage.
- The live YouTube channel URL is `https://www.youtube.com/@BB-News-kljhn`.
- BB NEWS RETRO covers BFC Seasons 1–8; recent programmes cover S11.

## Files
- `index.html` — responsive newsroom homepage
- `styles.css` — layout, colors, mobile design
- `script.js` — mobile navigation, Upcoming/Results switcher, year
- `assets/` — BB NEWS icon and user-provided thumbnail designs
- `vercel.json` — static deployment config
