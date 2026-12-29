# Mohamed Ashraf, portfolio

A three-page portfolio. Plain HTML, CSS and a little JavaScript: no build step, no dependencies, no framework.

## Files

- `index.html` — home: about, skills, selected work, education, contact.
- `emart.html` — the Emart project page.
- `vip-app.html` — the VIP App project page.
- `styles.css` — all styling.
- `app.js` — the soft glow that follows the cursor on desktop.
- `avatar.jpg` — the portrait in the hero.
- `emart-card.jpg`, `emart-hero.jpg`, `emart-detail.jpg`, `emart-admin.jpg` — screenshots of the Emart app, captured from it running.

## Publishing

This folder is ready for GitHub Pages as it stands: Settings → Pages → Deploy from a branch → branch `main`, folder `/ (root)` → Save. It is served from `https://mahammedashraf5500-lang.github.io/`.

Any static host works the same way. Netlify: drag this folder onto app.netlify.com/drop.

## Editing

All the text is in the three HTML files. The colours live at the top of `styles.css` in the `.ma-page` block (`--ma-green`, `--ma-mint`, `--ma-ink`, `--ma-glass`).

The avatar is `avatar.jpg`, a square 512x512 crop of Mohamed's photo, shown in a white-ring circle. To swap it, replace that file with another square photo.

Fonts load from Google Fonts (Instrument Serif and Inter). The cursor glow only runs on devices with a mouse, and hover effects sit behind `@media (hover: hover)` so touch screens do not get stuck states. Everything switches off for anyone who has reduced motion turned on.
