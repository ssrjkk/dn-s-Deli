# Dikman's Deli

Static landing page for a deli kitchen on Sytyn Market (Saint Petersburg): technology, full
menu with prices, office lunch delivery, HoReCa supply, contacts.

## Live

- GitHub Pages: https://ssrjkk.github.io/dn-s-Deli/
- The root now serves the light landing. The former dark root is kept in commit `6149451`
  (tag `backup-dark-root-20261206`) for rollback; the `/v2/` preview folder is gone.
- Custom domain: `CNAME.example` holds the intended value `dikmansdeli.ru`. Copy it to `CNAME`
  only after the domain is bought and its DNS points at GitHub Pages.

## Screenshot

![Dikman's Deli storefront](assets/photos/shopfront.webp)

## Run locally

```bash
python -m http.server 8080
```

Open http://localhost:8080/.

## Structure

- `index.html` — the whole site: markup, inline CSS, inline JS (menu toggle, lead-form handling,
  a `CONFIG` object at the end of the file), two JSON-LD blocks: `Restaurant` with the full
  menu and `FAQPage`.
- `404.html` — GitHub Pages 404 page in the same palette; one script picks the site base path
  so the "home" button works both on the project subpath and on a custom domain.
- `privacy.html` — personal-data notice for the lead form; linked from the form and the footer,
  kept out of the index by `robots.txt`.
- `assets/photos/` — 7 `.webp` photos, each with a `_480` variant the page serves through
  `srcset`; the only images the page references.
- `assets/fonts/` — `manrope-var.woff2` (one self-hosted variable font, weights 400-700, subset
  to the characters the page uses) and `OFL.txt`, its license.
- `assets/og.jpg` — the 1200x630 link-preview card.
- `dikmans-deli-horeca.pdf` — the HoReCa deck the "Открыть презентацию" button links to.
- `dikmans-price-2026.xlsx` — the price workbook the HoReCa block downloads.
- `robots.txt`, `sitemap.xml`, `.nojekyll`, `CNAME.example` — crawler and Pages support files.

## Constraints kept

- One font family (Manrope, weights 400/600/700), served from this repository. No Google Fonts,
  no CDN, no external CSS or JS libraries.
- No cart, no search, no filters, no price calculator, no sliders, no popups, no decorative
  animation. The page does carry a lead form (`#zayavka`): name and phone, mailed through the
  client's own channel, with the privacy notice linked next to the button.
- Client-facing text and contact data are empty-safe: fields the owner has not filled in
  (`CONFIG` at the bottom of `index.html`, company requisites) render nothing rather than a
  placeholder.
- The Yandex Metrika snippet is in the page but stays dormant: nothing is fetched until a
  counter id is put into `CONFIG.metrikaId`.
- Light palette only: paper `#FAF7F0`, cream surface `#F3EDE1`, text `#1C1A17`, muted `#524E47`,
  copper `#B87333`, burgundy `#6E2A2A`; white cards and photos on paper.
- The landing is indexable. Only `privacy.html` and `404.html` keep `noindex, follow`.

## Switching to the custom domain

`dikmansdeli.ru` is owned by the client, not yet delegated. When it is ready:

1. DNS at the registrar: `A` records for the apex -> `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`; `AAAA` -> `2606:50c0:8000::153` through
   `2606:50c0:8003::153`; `www` -> `CNAME ssrjkk.github.io`. Leave the existing NS and MX
   records alone, mail runs through them.
2. Copy `CNAME.example` to `CNAME` and commit; enable "Enforce HTTPS" in Pages settings once
   the certificate is issued.
3. Move the origin in one pass: `LIVE` in the harness, `canonical`, `og:url`, the JSON-LD
   `url`/`sameAs`, `CONFIG.domain`, `robots.txt` `Sitemap:`, and the `sitemap.xml` URL.
   `404.html` needs no change — it derives the base from the request path.
4. Re-run the local and live gate passes before and after, so nothing is left on the old host.

## Checks

Verified locally against the files in this branch with a local HTTP server and a headless
Chromium pass (Python + Playwright; the harness itself is not shipped here):

- 180 of 180 gates green on the tree in this commit.
- 555.6 KB transferred for the full desktop page over 10 requests; `index.html` is 79,817 bytes.
- No horizontal scroll and no clipped element at 320, 375, 768, 1024 and 1440 px; no
  measurable layout shift on the desktop pass.
- Zero console errors, zero page errors, zero failed or 4xx/5xx responses on `index.html` and
  on `404.html`; `privacy.html` renders clean in the live pass.
- Exactly one `<h1>`; meta description inside 150-170 characters; `canonical`, Open Graph and
  `theme-color: #FAF7F0` point at the root; JSON-LD parses, its prices trace back to visible
  menu rows and its FAQ section mirrors the accordion item for item.
- Every `<img>` has `alt`, every image loads and reserves a box its CSS keeps, every image
  below the hero is `loading="lazy"`, and every `srcset` candidate exists on disk.
- The shipped font subset contains every glyph the three pages draw, and only weights
  400/600/700 are asked for.
- No style rule targets an element the pages never render.
- Every absolute URL on every page points at the live origin, the two press articles, Yandex
  Maps or the (dormant) counter.
- Each gate is mutation-proved: 57 of 57 deliberate regressions of the artifact turn the gate
  they were written for red.

## Documentation

- [Russian README](README.ru.md)
- [Security policy](SECURITY.md)

## License

The site code has no declared license. The font is under the SIL Open Font License, see
[assets/fonts/OFL.txt](assets/fonts/OFL.txt).

## Author

Sergey Sitnikov.

[Portfolio](https://ssrjkk.github.io/)
