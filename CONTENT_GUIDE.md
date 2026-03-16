# Brown Rice UK – Content & Update Guide

Quick reference for updating content across the site. Search for the markers below in the HTML files.

---

## Image Paths – Drop-in Replacement

**Add your photos to these folders, then update paths in HTML if filenames differ.**

### Hero / Banner
| File | Path | Used on |
|------|------|---------|
| `hero-bg.jpg` | `assets/images/hero/hero-bg.jpg` | All page headers, hero section |
| `about-restaurant.jpg` | `assets/images/hero/about-restaurant.jpg` | Homepage about section |

### Menu
| File | Path | Used on |
|------|------|---------|
| `signature-pad-thai.jpg` | `assets/images/menu/signature-pad-thai.jpg` | Homepage, menu page |
| `signature-green-curry.jpg` | `assets/images/menu/signature-green-curry.jpg` | Homepage, menu page |
| `signature-tom-yum.jpg` | `assets/images/menu/signature-tom-yum.jpg` | Homepage, menu page |
| `starter-spring-rolls.jpg` | `assets/images/menu/starter-spring-rolls.jpg` | Menu page |
| `starter-tom-yum.jpg` | `assets/images/menu/starter-tom-yum.jpg` | Menu page |
| `starter-satay.jpg` | `assets/images/menu/starter-satay.jpg` | Menu page |
| `main-massaman.jpg` | `assets/images/menu/main-massaman.jpg` | Menu page |
| `dessert-mango.jpg` | `assets/images/menu/dessert-mango.jpg` | Menu page |
| `dessert-thai-tea.jpg` | `assets/images/menu/dessert-thai-tea.jpg` | Menu page |

### Locations
| File | Path | Used on |
|------|------|---------|
| `location-london.jpg` | `assets/images/locations/location-london.jpg` | Homepage, contact |
| `location-manchester.jpg` | `assets/images/locations/location-manchester.jpg` | Homepage, contact |
| `location-birmingham.jpg` | `assets/images/locations/location-birmingham.jpg` | Homepage, contact |

### Gallery
| File | Path | Used on |
|------|------|---------|
| `gallery-1.jpg` to `gallery-4.jpg` | `assets/images/gallery/gallery-1.jpg` etc. | Homepage, menu page |

**Tip:** Use the same filenames and drop files into the folders—no HTML changes needed.

---

## Where to Update Text

| Page | Section | Search for |
|------|---------|------------|
| **index.html** | Hero | "Authentic Thai Cuisine" |
| **index.html** | About | "A Passion for Thai Flavours" |
| **index.html** | Signature dishes | Card titles and descriptions |
| **index.html** | Pricing | "Lunch Set", "À la Carte", "Sharing Menu" |
| **index.html** | Locations | Addresses, "Mon–Sun 12pm–10pm" |
| **index.html** | Testimonials | Quote text, "— Sarah M." |
| **index.html** | CTA | "Ready to dine with us?" |
| **menu.html** | Intro | "From fragrant curries..." |
| **menu.html** | Menu items | Card titles, descriptions, prices |
| **contact.html** | Contact info | Phone, email, addresses |
| **contact.html** | Opening hours | "12:00 – 22:00" |

---

## Where to Change Prices

| Location | Current | Search for |
|----------|---------|------------|
| **index.html** | Lunch Set £12.95 | `class="price">£12.95` |
| **index.html** | À la Carte From £8 | `class="price">From £8` |
| **index.html** | Sharing £28 pp | `class="price">£28 pp` |
| **menu.html** | All menu items | `class="menu-price"` or `£` |

---

## Where to Add Menu Items

**menu.html** – Duplicate an existing card block inside the relevant category:

```html
<div class="col-sm-6 col-lg-4" data-category="starters">
  <article class="menu-card card card-brownrice h-100">
    <div class="menu-card-img">
      <img src="assets/images/menu/your-new-dish.jpg" alt="Dish name" loading="lazy">
    </div>
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-start gap-2">
        <h5 class="card-title">Dish Name</h5>
        <span class="menu-price text-gold fw-semibold">£X.XX</span>
      </div>
      <p class="card-text text-muted small">Description.</p>
    </div>
  </article>
</div>
```

Add the image to `assets/images/menu/` and use the filename in `src`.

---

## HTML Comment Markers

All pages use comments like:

- `<!-- UPDATE TEXT: ... -->`
- `<!-- ADD PHOTO: ... -->`
- `<!-- CHANGE PRICE: ... -->`
- `<!-- ADD MENU ITEM: ... -->`

Use your editor’s search to find these quickly.
