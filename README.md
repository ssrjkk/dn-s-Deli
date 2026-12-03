# Dikman's Deli

Static landing page for a deli kitchen on Sytyn Market (Saint Petersburg): technology, full
menu with prices, office lunch delivery, HoReCa supply, contacts.

## Live

- GitHub Pages: https://ssrjkk.github.io/dn-s-Deli/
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

- `index.html` — the whole site: markup, inline CSS, one JSON-LD block. No JavaScript.
- `404.html` — GitHub Pages 404 page in the same palette; one script picks the site base path
  so the "home" button works both on the project subpath and on a custom domain.
- `assets/photos/` — 7 `.webp` files, the only images the page references.
- `assets/fonts/` — `manrope-var.woff2` (one self-hosted variable font, weights 400-700, subset
  to the characters the page uses) and `OFL.txt`, its license.
- `Пастрами_2_Чёрный_премиум.pdf` — the HoReCa deck the "Открыть презентацию" button links to.
- `robots.txt`, `sitemap.xml`, `.nojekyll`, `CNAME.example` — crawler and Pages support files.

## Constraints kept

- One font family (Manrope, weights 400/600/700), served from this repository. No Google Fonts,
  no CDN, no external CSS or JS libraries.
- No cart, no order form, no search, no filters, no sliders, no popups, no decorative animation.
- Dark palette only: background `#0E0D0C`, surface `#151311`, text `#F4F1EA`, muted `#A9A195`,
  accent `#D4A562`.

## Checks

Verified locally against the files in this branch with a local HTTP server and a headless
Chromium pass (Python + Playwright; the harness itself is not shipped here):

- 755 KB transferred for the full page over 9 requests; `index.html` is 47 KB.
- No horizontal scroll and no clipped element at 375, 768 and 1440 px.
- Zero console errors, zero page errors, zero failed or 4xx/5xx responses on `index.html`
  and on `404.html`.
- Exactly one `<h1>`; meta description 163 characters; `canonical`, Open Graph and
  `theme-color: #0E0D0C` present; JSON-LD parses as valid JSON.
- Every `<img>` has `alt`, every image loads (`naturalWidth > 0`), and every image below the
  hero is `loading="lazy"`.
- The phone link, the Yandex Maps link and the HoReCa PDF all resolve.

## Documentation

- [Russian README](README.ru.md)
- [Security policy](SECURITY.md)

## License

The site code has no declared license. The font is under the SIL Open Font License, see
[assets/fonts/OFL.txt](assets/fonts/OFL.txt).

## Author

Sergey Sitnikov.

[Portfolio](https://ssrjkk.github.io/)
