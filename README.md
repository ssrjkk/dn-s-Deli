# Dikman’s Deli

Static landing page for the delicatessen kitchen at Sytny Market (Saint Petersburg): story & slow-cooking process, five flavors, menu with featured hits & category tabs, pre-order kulinaria, office lunches, B2B supply for bars/cafes without a kitchen, gallery, contacts, and FAQ.

## Live site

- GitHub Pages: https://ssrjkk.github.io/dn-s-Deli/
- Previous dark root preserved at commit `6149451` (tag `backup-dark-root-20261206`).
- Custom domain target: `dikmansdeli.ru` (see `CNAME.example`).

## Screenshot

![Dikman’s Deli shopfront](assets/img/shopfront-800.webp)

## Local preview

```bash
python -m http.server 8080
```

Open http://localhost:8080/.

## Structure

- `index.html` — complete landing page with inline CSS/JS, accessible menu tabs, mobile navigation drawer, lead form, `CONFIG` block, and `Restaurant` + `FAQPage` JSON-LD.
- `404.html`, `privacy.html` — matching brand palette; `privacy.html` is excluded from indexing via `noindex` and `robots.txt`.
- `assets/img/` — brand logo, mascot, and responsive `.webp` photography.
- `assets/fonts/` — locally hosted WOFF2 subsets (`Unbounded`, `Manrope`, `IBM Plex Mono`) with `OFL.txt`.
- `dikmans-deli-horeca.pdf` — 4-page A4 B2B presentation.
- `dikmans-price-2026.xlsx` — B2B terms and office lunch order sheet.
- `docs/dikmans-deli-declaration.pdf` — EAC declaration of conformity (valid through 01.06.2029).
- `docs/dikmans-deli-menu.pdf` — printable 2-page A4 menu.

## Docs

- [Russian README](README.ru.md)
- [Security Policy](SECURITY.md)
