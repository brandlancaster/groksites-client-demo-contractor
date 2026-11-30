# Bowerholt Construction — portfolio demo (Grok Sites)

Static, mobile-first sample website for **Bowerholt Construction**, a *fictional* general contractor in the Millwright District of **Northhaven, Oregon** (a fictional town). Built as a portfolio demo for [Grok Sites](https://gs-groksites.pages.dev).

Plain HTML/CSS/JS. No build step. **Demo only** — every page is `noindex, nofollow`. A slim banner and footer line state that this is a demo and that the business is fictional.

Live: https://gs-demo-contractor.pages.dev  
Cloudflare Pages project: `gs-demo-contractor`  
GitHub: https://github.com/brandlancaster/groksites-client-demo-contractor

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, services, featured before/after work, process, sample testimonial, CTA |
| `services.html` | Remodels, additions, kitchens & baths, commercial build-outs |
| `projects.html` | Sample project gallery with before/after comparison sliders |
| `about.html` | Company profile (sample) and process (`#process`) |
| `contact.html` | Quote form (project type, budget range, timeline) and a map placeholder |
| `404.html` | Not-found page (Cloudflare Pages serves it automatically) |
| `styles.css` | Shared styles. Theme colors are CSS variables in `:root` |
| `script.js` | Mobile menu, before/after sliders, sample form, footer year |
| `favicon.svg`, `og-image.jpg` | Icon and 1200×630 social preview |
| `images/` | Generated sample photographs (optimized WebP). Source JPEGs live in `images/src/` and are not deployed |

Preview locally:

```bash
python3 -m http.server 8981
```

Then open http://127.0.0.1:8981/

## How to edit

**Colors and typography.** Change the CSS variables at the top of `styles.css` (`--ink`, `--bg`, `--copper`, `--forest`, `--brass`, and the font stacks `--font` / `--display`). The site uses Fraunces and Source Sans 3 from Google Fonts, with Georgia and system-ui fallbacks.

**Copy.** Edit the HTML files directly. Header, nav, and footer are repeated on every page — if you change a nav label, phone number, or email, update all six HTML files.

**Contact / quote form.** `#quote-form` is front-end only. In `script.js`, the submit handler prevents the default action and shows a sample confirmation. Nothing is sent. To wire it later, replace that handler with a form service or backend.

**Sample content.** Testimonials are labeled “Sample testimonial.” The license number (`CCB-000000`) is marked as a sample and is not a real credential. Project photographs are generated imagery for this demo, not a real portfolio. Phone `(555) 0142`, email `hello@bowerholt.example.com`, and the Millwright Road address are placeholders.

**Photographs.** Replace files in `images/` with real, approved project photos (keep the same filenames, or update the `src` attributes). Keep images reasonably small; the current WebP files are resized for a fast static site. Originals can be stored in `images/src/` (gitignored).

**Map.** The contact page uses a stylized SVG placeholder, not a live map embed. Replace `.map-ph` on `contact.html` with a real map only when a real address is approved.

## Fictional business details

- **Name:** Bowerholt Construction
- **Location:** Millwright District, Northhaven, Oregon (fictional)
- **Phone:** (555) 0142
- **Email:** hello@bowerholt.example.com
- **Palette:** espresso ink `#1A1511`, parchment `#F3EBE0`, copper `#C45C32`, forest `#2A3528`, brass `#C4A15A`


**Photographs on GitHub.** The GitHub `push_files` tool only accepts text, so `images/*.webp` and `og-image.jpg` may be missing from the GitHub copy. They are committed in the local repo and are deployed to Cloudflare Pages.

## Deploy notes

This repo is static and can be published from the repo root (no output directory). Do not deploy `_preview/` or `images/src/`. A custom 404 should point at `404.html`.
