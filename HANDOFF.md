# VibeShortsAI Site — Handoff

## Overview
Recovered the static website from `https://vibeshorts.ai/`, stored it in a GitHub repository, embedded a featured YouTube video, and deployed it to GitHub Pages.

## Repository & Deployment
- **Local Workspace:** `/home/antigravity/vibeshorts-site`
- **GitHub Repository:** https://github.com/MeldwithAI/vibeshorts-site (Visibility: `public`, Branch: `main`)
- **GitHub Pages URL:** https://meldwithai.github.io/vibeshorts-site/ (built from `main` `/`)
- **Antigravity Project:** `VibeShorts Site` (`d6bcf8ba-8157-40e0-a133-4a73687b8e4d`)

### Recent Commits
- `679c642` — `Embed featured YouTube video`
- `f6c8e2a` — `Initial commit: copy vibeshorts.ai static site`

## Files
- `index.html` — Main HTML document (Cloudflare's runtime-injected bot-challenge script was stripped; added `#featured-video` section between `.ticker` and `#showcase`).
- `style.css` — Site stylesheet (added `.featured-video` and `.video-embed` responsive 16:9 styling).
- `app.js` — Interactive hero spotlight, filterable gallery, and modal dialogs.
- `vibeshortsai-logo.png` — Brand logo (`1254x1254` PNG).

## External Dependencies & Links
- **YouTube Embed:** `https://www.youtube.com/embed/K4KuK52KRq0`
- **Fonts:** Google Fonts (`DM Sans`, `Space Grotesk`) loaded in `style.css`.
- **Demo Stock Videos & Posters:** Hosted externally on `assets.mixkit.co` (referenced in `app.js`).
- **CTAs:** Waitlist (`https://forms.gle/TnCnA5PhhzRXhFEq6`) and Studio (`https://app.vibeshorts.ai/`).

## Pending Next Steps (Custom Domain `vibeshorts.ai`)
`vibeshorts.ai` is currently behind Cloudflare (`server: cloudflare`) and still points to the previous host. Choose one of the following to cut over `vibeshorts.ai`:

### Option A: Cloudflare Pages (Recommended)
1. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select `MeldwithAI/vibeshorts-site` (`main` branch, empty build command, output directory `/`).
2. Add `vibeshorts.ai` (and `www.vibeshorts.ai` if used) under **Custom domains** and confirm replacing the existing DNS record.
3. Optionally disable GitHub Pages and set `MeldwithAI/vibeshorts-site` back to `private`.

### Option B: GitHub Pages Custom Domain
1. Add a `CNAME` file containing `vibeshorts.ai` to the root of `main` (or set it in **Settings → Pages → Custom domain**).
2. In **Cloudflare DNS**, point `@` and `www` to `meldwithai.github.io` (or GitHub's `A` records) and set **SSL/TLS → Overview** to **Full (strict)**.
3. Keep `MeldwithAI/vibeshorts-site` `public` (required for GitHub Pages on GitHub Free).
