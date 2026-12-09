# Nebuliris — Portfolio

Source code of [nebuliris.fr](https://nebuliris.fr), my personal portfolio: projects, background, skills and contact.

A static site (HTML, CSS, vanilla JavaScript) with a starry background inspired by the Iris Nebula (NGC 7023).

## Structure

```
.
├── site/                       # Everything that is served
│   ├── index.html
│   ├── style.css
│   ├── script.js               # Stars, shooting stars, nav, reveal animations
│   ├── nebula.webp             # Generated nebula background
│   ├── og-image.png            # Link preview image
│   ├── favicon.*, apple-touch-icon.png
│   ├── robots.txt
│   └── sitemap.xml
└── docker-compose.yml          # nginx container serving ./site
```

## Run locally

```bash
docker compose up -d
```

The site is then available at http://localhost:8080.

Without Docker, opening `site/index.html` in a browser is enough.

## Notes

- `style.css` and `script.js` are loaded with a `?v=` version query so a CDN cache picks up changes. Bump it after editing them.
