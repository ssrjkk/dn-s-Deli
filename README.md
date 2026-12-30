# Dikman’s Deli

**English** · [Русский](README.ru.md)

Production static website for **Дикман’s Deli** — a delicatessen kitchen at Sytny Market (Saint Petersburg) specializing in slow-cooked boneless chicken, rotisserie grill, office lunches, and ready-to-serve B2B supplies for bars, cafes without a kitchen, and retail.

**Live website:** https://dikmansdeli.ru/

[![Dikman’s Deli — live website preview](assets/preview.webp)](https://dikmansdeli.ru/)

## What Was Built

- **Design & Content** — warm delicatessen palette (`#F5EFE4` / `#5A2E1F` / `#D9A23B`) with a dedicated dark B2B section (`#17120F`), brand logo & mascot, founder story with portrait and ISTOMA oven kitchen photography, 5-flavor showcase, `#sosedi` promo banner, and winter street-facade gallery.
- **Menu & Ordering Flow** — featured hits + 5 accessible category tabs (30 items, keyboard arrow navigation, full `no-js` fallback for crawlers) + downloadable 2-page A4 print menu PDF, pre-order kulinaria, and office lunch offer («6th lunch free»).
- **B2B / HoReCa** — dedicated dark screen for bars, cafes without a kitchen, and retail (min. order from 10,000 ₽), embedded EAC Declaration of Conformity card & PDF, custom 4-page A4 HoReCa presentation PDF, XLSX terms & order workbook, and a validated lead form.
- **Contacts & Navigation** — street-level Yandex Maps widget, Telegram channel, WhatsApp, FAQ accordion, responsive mobile drawer with `inert` background lock, and a sticky mobile action bar (`Call / WhatsApp / Route`).

## Engineering Highlights

- **Zero dependencies & zero build step** — pure HTML, inline CSS/JS, no frameworks, no bundlers, no external CSS/JS CDNs.
- **Locally hosted typography** — subsetted WOFF2 files (`Unbounded`, `Manrope`, `IBM Plex Mono`) covering 100% of rendered glyphs with zero requests to Google Fonts.
- **Responsive media** — adaptive `.webp` sets (`srcset`/`sizes`) with explicit dimensions and `aspect-ratio` to prevent layout shift.
- **SEO & Accessibility** — clean Cyrillic metadata, Open Graph + Twitter Cards, `Restaurant` (with `geo`, `sameAs`, and 30-item `hasMenu`) and `FAQPage` JSON-LD, WCAG AA contrast across the page, verified across 13 device profiles (`320px`–`1920px`, portrait & landscape).
- **Production deployment** — hosted on REG.RU (`https://dikmansdeli.ru/`) with Let’s Encrypt SSL, HTTP→HTTPS 301 redirect, and branded `404.html`.

## Project Structure

| Path | Purpose |
|---|---|
| `index.html` | Complete landing page (markup, inline CSS/JS, `CONFIG`, JSON-LD) |
| `404.html` | Branded 404 error page |
| `privacy.html` | Personal data policy (152-FZ), excluded from search indexing |
| `assets/fonts/` | Local WOFF2 subsets (`Unbounded`, `Manrope`, `IBM Plex Mono`) + `OFL.txt` |
| `assets/img/` | Logo, mascot, founder & kitchen photography, winter shopfront, and dish `.webp` sets |
| `assets/og.jpg`, `favicon-48.png`, `apple-touch-icon.png` | 1200×630 Open Graph preview card and site icons |
| `dikmans-deli-horeca.pdf` | 4-page A4 B2B commercial presentation |
| `dikmans-price-2026.xlsx` | B2B terms and office lunch order workbook |
| `docs/dikmans-deli-declaration.pdf` | EAC Declaration of Conformity (valid through 01.06.2029) |
| `docs/dikmans-deli-menu.pdf` | Printable 2-page A4 menu |
| `robots.txt`, `sitemap.xml` | Search engine directives |

## Local Preview

```bash
python -m http.server 8080
```

Open http://localhost:8080/.

## Documentation & License

- [Russian README](README.ru.md)
- [Security Policy](SECURITY.md)
- Fonts are licensed under SIL Open Font License 1.1 — see [assets/fonts/OFL.txt](assets/fonts/OFL.txt).

## Author

Sergey Sitnikov — [Portfolio](https://ssrjkk.github.io/)

**Optional analytics:** when a Metrica counter is configured, `lead_handoff_attempt` measures a valid form handoff attempt only. Clipboard success only means the draft was copied; the static site cannot confirm delivery of an email or a completed lead. No counter is configured by default.
