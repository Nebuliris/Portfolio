# Nebuliris — Portfolio

Source code of [nebuliris.fr](https://nebuliris.fr), my personal portfolio.

The site opens on a telescope eyepiece pointed at the Iris Nebula (NGC 7023). The "Voyager dans mon univers" button zooms into it, then the page becomes the *Catalogue Nebuliris*: an old-style star atlas listing my projects, background and skills in tabs. The browser remembers the visit, so later visits open straight on the catalogue; the "Paramètres" tab can replay the intro.

Plain HTML, CSS and JavaScript, no framework.

## Structure

```
.
├── site/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── nebula.webp
│   ├── portrait.webp
│   ├── og-image.png
│   ├── favicon.*, apple-touch-icon.png
│   ├── robots.txt
│   └── sitemap.xml
└── docker-compose.yml
```

- `site/` is everything that is served.
- `docker-compose.yml` runs an nginx container serving `./site`.

## Run locally

```bash
docker compose up -d
```

Then open http://localhost:8080. Without Docker, opening `site/index.html` in a browser is enough.

## Support

If you like my work, you can [buy me a coffee](https://buymeacoffee.com/nebuliris) ☕

## Notes

`style.css` and `script.js` are loaded with a `?v=` query so the CDN cache picks up changes. Bump it after editing them.
