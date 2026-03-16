# Brown Rice UK – Restaurant Website

Premium static website for Brown Rice UK Thai restaurant. Ready for deployment.

## Quick Start

1. Open `index.html` in a browser, or run a local server:
   ```bash
   python -m http.server 8000
   ```
2. Add your photos to `assets/images/` (see `CONTENT_GUIDE.md`)
3. Update text, prices, and contact info as needed

## Structure

```
BROWNRICE_WEB/
├── index.html          # Homepage
├── menu.html           # Menu with category filter
├── contact.html        # Contact, locations, map placeholder
├── faq.html            # FAQ accordion
├── privacy.html        # Privacy policy
├── terms.html          # Terms of use
├── assets/
│   ├── css/style.css   # All styles
│   ├── js/script.js    # Navbar, scroll, animations
│   ├── js/menu-filter.js
│   └── images/         # Drop photos here
├── CONTENT_GUIDE.md     # Where to update text, prices, photos
├── SEO.md              # SEO checklist before launch
└── README.md
```

## Content Updates

- **CONTENT_GUIDE.md** – Text, prices, menu items, image paths
- **assets/images/README.md** – Image filenames for drop-in replacement
- **SEO.md** – Canonical URLs, schema, Open Graph before launch

## Tech

- HTML5, CSS3, vanilla JavaScript
- Bootstrap 5 (CDN)
- Google Fonts: Cormorant Garamond, Source Sans 3
- Font Awesome 6
- No build step – static files only

## Deployment

Upload the folder to any static host (Netlify, Vercel, GitHub Pages, etc.). Update canonical URLs and schema in HTML to match your domain.
