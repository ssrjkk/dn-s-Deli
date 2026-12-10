# Dikman’s Deli

**English** · [Русский](README.ru.md)

Static landing page for **Дикман’s Deli** — a delicatessen kitchen at Sytny Market (Saint Petersburg) serving slow-cooked boneless chicken, rotisserie grill, office lunches, and ready-to-serve B2B supplies for bars, cafes without a kitchen, and retail.

**Live site:** https://ssrjkk.github.io/dn-s-Deli/

[![Dikman’s Deli landing page preview](assets/preview.webp)](https://ssrjkk.github.io/dn-s-Deli/)

## Highlights

- **Single-file, zero-dependency architecture** — plain HTML, inline CSS/JS, no build step, no bundler, no external CSS/JS CDNs.
- **Locally hosted typography** — subsetted WOFF2 files (`Unbounded`, `Manrope`, `IBM Plex Mono`) covering 100% of rendered glyphs with zero requests to Google Fonts.
- **Responsive photography** — adaptive `.webp` sets (`srcset`/`sizes`) with explicit dimensions and `aspect-ratio` to prevent layout shift.
- **Full product & B2B flow**:
  - Full-bleed hero, `#sosedi` promo banner, founder story with portrait & kitchen photography, 5-flavor showcase;
  - Featured menu hits + 5 accessible category tabs (keyboard arrow navigation, all 30 items visible in `no-js` mode) + downloadable 2-page A4 print menu PDF;
  - Pre-order kulinaria, office lunch promo («6th lunch free»), and a dedicated dark B2B section with EAC declaration card, HoReCa PDF presentation, XLSX order/terms sheet, and validated lead form;
  - Gallery, live Yandex Maps widget, Telegram channel & WhatsApp links, FAQ accordion, mobile drawer with `inert` background lock, and sticky mobile action bar.
- **SEO & Accessibility** — clean Cyrillic branding in metadata, Open Graph + Twitter Cards, `Restaurant` (with `geo`, `sameAs`, and 30-item `hasMenu`) and `FAQPage` JSON-LD, WCAG AA contrast across the entire page, verified across 13 device profiles (`320px`–`1920px`, portrait & landscape).

## Project Structure

| Path | Purpose |
|---|---|
| `index.html` | Complete landing page (markup, styles, scripts, `CONFIG`, JSON-LD) |
| `404.html` | Branded 404 page with dynamic `<base>` for both subpath and custom domain |
| `privacy.html` | Personal data policy (152-FZ), excluded from search indexing |
| `assets/fonts/` | Local WOFF2 subsets (`Unbounded`, `Manrope`, `IBM Plex Mono`) + `OFL.txt` |
| `assets/img/` | Brand logo, mascot, founder & kitchen photography, and dish `.webp` sets |
| `assets/og.jpg`, `favicon-48.png`, `apple-touch-icon.png` | 1200×630 Open Graph preview card and site icons |
| `dikmans-deli-horeca.pdf` | 4-page A4 B2B commercial presentation |
| `dikmans-price-2026.xlsx` | B2B terms and office lunch order workbook |
| `docs/dikmans-deli-declaration.pdf` | EAC Declaration of Conformity (valid through 01.06.2029) |
| `docs/dikmans-deli-menu.pdf` | Printable 2-page A4 menu |
| `robots.txt`, `sitemap.xml`, `.nojekyll`, `CNAME.example` | Search engine and GitHub Pages configuration |

## Local Preview

```bash
python -m http.server 8080
```

Open http://localhost:8080/.

## Custom Domain Migration (`dikmansdeli.ru`)

Target domain config is prepared in `CNAME.example`:

1. Point DNS at the registrar: `A` records (`185.199.108.153` – `185.199.111.153`), `AAAA` (`2606:50c0:8000::153` – `8003::153`), and `www` `CNAME` → `ssrjkk.github.io` (keep existing `MX` records untouched).
2. Copy `CNAME.example` → `CNAME` and replace `https://ssrjkk.github.io/dn-s-Deli/` with `https://dikmansdeli.ru/` in `index.html`, `robots.txt`, and `sitemap.xml`.
3. Enable **Enforce HTTPS** in GitHub Pages settings.

*(Previous dark root version is preserved at commit `6149451`, tag `backup-dark-root-20261206`.)*

## Documentation & License

- [Russian README](README.ru.md)
- [Security Policy](SECURITY.md)
- Fonts are licensed under SIL Open Font License 1.1 — see [assets/fonts/OFL.txt](assets/fonts/OFL.txt).

## Author

Sergey Sitnikov — [Portfolio](https://ssrjkk.github.io/)
