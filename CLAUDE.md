# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio for Uchhas Dewan, hosted on GitHub Pages at `https://uchhasdewan1847.github.io`. Static site — no build step, no package manager. Every push to `main` auto-deploys via GitHub Pages (no workflow file in this repo — Pages is configured to deploy directly from the branch).

## Local Development

Serve with VS Code's **Live Server** extension on port 5500 (the `.vscode/launch.json` is wired to `localhost:5500`). Alternatively:

```bash
python3 -m http.server 5500
```

Then open `http://localhost:5500` in a browser.

## Git Remote

Uses **SSH**: `git@github.com:UchhasDewan1847/UchhasDewan1847.github.io.git`. Push with `git push origin main`.

## Architecture

One shared stylesheet (`css/styles.css`) and one shared script (`js/scripts.js`) used by all pages. No framework, no bundler.

**Pages:**
- `index.html` — main portfolio (hero, about, projects, experience, skills, education, contact, cert teaser, books teaser, societies one-liner)
- `certificates.html` — dedicated certificates page with filter tabs
- `projects.html` — dedicated projects page with filter tabs
- `books.html` — dedicated books page with filter tabs (Favorites / Currently Reading / Completed)

**`js/scripts.js` sections (order matters — each guarded for the page it applies to):**
1. Dark mode toggle (localStorage, applies to all pages)
2. Font size toggle — guarded with `if (fontToggle)`; cycles `normal → large → xl` via `data-font` on `<html>`, persisted in localStorage
3. Scroll reveal — `IntersectionObserver` on `.reveal` elements, adds `.visible` class
4. Certificate filters — `if (filterBtns.length)`, toggles `.hidden` on `.cert-card-v2`
5. Project filters — `if (projFilterBtns.length)`, toggles `.hidden` on `.proj-card`
6. Book filters — `if (bookFilterBtns.length)`, toggles `.hidden` on `.book-card`
7. Active nav highlight — `IntersectionObserver` on `section[id]`, only meaningful on `index.html`

**Key CSS patterns:**
- Theme variables on `:root` and `[data-theme="dark"]` — all colors go through variables, never hardcoded
- `.reveal` starts `opacity:0; transform:translateY(28px)` — JS adds `.visible` to animate in. If JS fails, content stays invisible, so always test JS before pushing
- `.cert-card-v2` used for both Coursera and extracurricular certs; extracurriculars additionally get `.cert-img-card`
- Hero (`<header class="hero-header">`) sits **outside** `.content-wrap` so it spans full viewport width

## External CDNs

All loaded in `<head>` of each page that needs them:

```html
<!-- Fonts -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" />
<!-- Icons -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
<!-- Tech logos (index.html only) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/devicon@2.16.0/devicon.min.css" />
```

`certificates.html` and `projects.html` do **not** include devicon (not needed there).

## Favicon and Social Previews

`favicon.svg` (repo root) is a generated placeholder: `#007acc` rounded square with white "UD" initials, linked via `<link rel="icon" type="image/svg+xml" href="favicon.svg" />` in every page's `<head>`.

Every page's `<head>` also carries a meta description and `og:type`/`og:title`/`og:description`/`og:url`/`twitter:card` tags for link previews. There is no `og:image` yet — the only candidate photo (`resources/coverpic.jpeg`) is a tight portrait crop that center-crops badly to the 1200×630 og:image ratio (cuts off the face). Add `og:image` once a proper landscape banner exists.

## Resources Layout

```
resources/
  CV/Uchhas_Dewan_CV.pdf                     — downloadable CV (linked from hero)
  coverpic.jpeg                              — hero cover photo (referenced in CSS, not HTML); portrait 2:3 source, cropped via background-position
  propicJun26.jpeg, propicjul26.jpeg         — earlier hero photos, no longer referenced; safe to delete
  certificates/
    Coursera_pics/*.jpg                      — certificate screenshots (case-sensitive: capital C)
    extraCurricular/*.jpeg                   — extracurricular cert photos
    seminer/*.jpg                            — workshop/seminar certificate photos
  medal/                                     — award medal photos, each in three sizes: `NameN.jpeg` (original), `NameN-full.jpeg` (lightbox link target), `NameN-web.jpeg` (displayed thumbnail)
  Campus/                                    — UCD campus life photos (e.g. UCDpictrue1.jpeg); no longer referenced since the Societies section was condensed to one line — safe to delete
  books/                                     — not yet created; convention for future book cover images
```

Filenames with special characters (`(`, `,`) must be URL-encoded in HTML `src`/`href` attributes:
- `(` → `%28`, `)` → `%29`, `,` → `%2C`

## Owner Info

- **Name:** Uchhas Dewan
- **Email:** uchhasdewan47@gmail.com
- **Current status:** MSc in Advanced AI student at University College Dublin (UCD), Dublin, Ireland (Sept 2026–Present)
- **Prior role:** Software Engineer at SuffixIt Ltd, Dhaka, Bangladesh (Jan 2025–Aug 2026; ~3 years total incl. Junior/Intern stints)
- **Target roles:** ML Engineering, AI Engineering, MLOps
- **CV:** `resources/CV/Uchhas_Dewan_CV.pdf`
