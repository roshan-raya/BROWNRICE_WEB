# SEO Setup Notes

## Before going live

1. **Canonical URLs** – Replace `https://www.brownrice.co.uk` with your actual domain in:
   - `index.html` (canonical, og:url, JSON-LD)
   - `menu.html`
   - `contact.html`
   - `faq.html`
   - `privacy.html`
   - `terms.html`

2. **JSON-LD schema** – Update the restaurant schema in `index.html` with your real:
   - Address, phone, email
   - Social media URLs (sameAs)
   - Opening hours if different

3. **Open Graph image** – Add `og:image` for social sharing:
   ```html
   <meta property="og:image" content="https://www.yoursite.com/assets/images/og-image.jpg">
   ```

4. **Favicon** – Add `favicon.ico` (32×32 or 16×16) to `assets/images/logo/` for older browsers.

5. **Sitemap** – Create `sitemap.xml` listing all pages when you deploy.

6. **robots.txt** – Add if needed for search engine crawling.
