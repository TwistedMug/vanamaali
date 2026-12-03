# Vanamaali by Lavanya’s Art — Website

Artist portfolio for **Lavanya Mugundhan** (Kerala murals, mixed media, Indian traditional art, art classes) in Katy, Texas.

Plain HTML / CSS / JavaScript. **No build step.** Works on GitHub Pages as-is.

---

## 1. File structure

```
vanamaali/
├── index.html              ← all page sections (hero, about, gallery, services, press, contact)
├── 404.html                ← "page not found" page
├── css/style.css           ← all styles (colors and fonts at the top)
├── js/
│   ├── config.js           ← SETTINGS: form, Google Analytics, Instagram posts
│   ├── gallery-data.js     ← GALLERY: list of artworks + categories
│   └── main.js             ← behaviour (slideshow, parallax, gallery, lightbox, forms)
├── images/
│   ├── hero/               ← 3 hero slideshow images
│   ├── gallery/            ← artwork photos
│   ├── portrait.svg        ← About photo (placeholder)
│   ├── logo.png, logo-badge*.png, favicon.png, apple-touch-icon.png, og-image.jpg, divider.svg
├── tools/optimize_images.py← resize + convert photos to WebP/JPG
├── robots.txt, sitemap.xml, .nojekyll, .gitignore
```

## 2. Publish on GitHub Pages

1. Make a new **public** repository on GitHub, e.g. `vanamaali`.
2. Upload all files in this folder (drag-and-drop on GitHub, or):
   ```bash
   cd vanamaali
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/vanamaali.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**
4. After 1–2 minutes the site is live at `https://twistedmug.github.io/vanamaali/`.
5. Replace `twistedmug.github.io/vanamaali` with the real URL in: `index.html` (canonical + og tags), `sitemap.xml`, `robots.txt`.

**Custom domain (optional):** buy a domain (e.g. `vanamaalibylavanya.com`), add it in Settings → Pages → Custom domain, and follow GitHub's DNS steps. Tick **Enforce HTTPS**.

**Test on your computer first:**
```bash
cd vanamaali
python3 -m http.server 8000
# open http://localhost:8000
```

## 3. Replace the placeholder images (most important step)

The site ships with decorative **placeholder** artwork. Replace it with Lavanya's real photos.

1. Download the best photos from Instagram / Facebook (or the original files from her phone).
2. Name them clearly, e.g. `ganesha-kerala-mural.jpg`, and put them in `images/gallery/`.
3. Run the optimizer (needs Python 3 + Pillow):
   ```bash
   pip install Pillow
   python3 tools/optimize_images.py
   ```
   It makes a small `.webp` and `.jpg` of each photo and prints `src`, `w`, `h`.
4. Open `js/gallery-data.js`. For each photo add a line like:
   ```js
   { src: "images/gallery/ganesha-kerala-mural", title: "Ganesha", category: "Kerala Murals", alt: "Kerala mural of Lord Ganesha", w: 1200, h: 1600 },
   ```
   Do **not** add `ext: "svg"` for real photos. Delete the placeholder lines and the old `.svg` files.
5. **Hero slides:** put 3 wide photos in `images/hero/` (landscape, ≥1600px wide), run the optimizer, then in `index.html` change `hero-1.svg` → `hero-1.jpg` etc.
6. **Portrait:** put `portrait.jpg` in `images/`, run the optimizer, then in `index.html` (About section) replace the `<picture>` block with:
   ```html
   <picture>
     <source srcset="images/portrait.webp" type="image/webp">
     <img src="images/portrait.jpg" alt="Portrait of artist Lavanya Mugundhan" loading="lazy" width="600" height="750">
   </picture>
   ```
7. **Services cards:** change the 4 image paths in the Services section to real photos too.
8. **Categories:** edit `GALLERY_CATEGORIES` in `js/gallery-data.js`. Filter buttons appear only for categories that have items.

## 4. Connect the contact form (email)

GitHub Pages cannot send email itself, so the form uses **Formspree** (free tier: 50 submissions/month).

1. Sign up at <https://formspree.io> with the email that should receive messages.
2. Create a form → copy the endpoint (looks like `https://formspree.io/f/abcdwxyz`).
3. Paste it in `js/config.js` → `formEndpoint`.
4. Send a test message from the live site and confirm the email in Formspree.

The **newsletter** box posts to the same endpoint (with `form=newsletter`), so sign-ups arrive as emails. For a real mailing list later, swap the endpoint for a Mailchimp/Buttondown form URL.

## 5. Instagram & Facebook

- **Instagram:** Instagram's API now needs a business account, a Meta app and token refresh — too fragile for a static site. Instead, this site embeds **hand-picked posts**:
  open a post → `…` → *Copy link* → paste into `instagramPosts` in `js/config.js`. 2–4 posts look best. With an empty list, a "Follow on Instagram" card shows.
- **Facebook:** the official Page Plugin loads automatically from `facebookPageUrl`. It only shows if the Facebook page is **public** (Page settings → no age/country limits).

## 6. Google Analytics

1. Create a GA4 property at <https://analytics.google.com> → Data streams → Web → enter the site URL.
2. Copy the Measurement ID (`G-XXXXXXXXXX`) into `js/config.js` → `gaMeasurementId`.
   Analytics loads only when an ID is set. Contact form submits are tracked as `generate_lead`.

## 7. Change colors and fonts

Top of `css/style.css` (`:root`). Jewel tones: `--emerald`, `--sapphire`, `--ruby`. Neutrals: `--cream`, `--gold`, `--terracotta`.
Fonts are *Cormorant Garamond* (headings) and *Jost* (body) from Google Fonts — change the `<link>` in `index.html` and `--font-head` / `--font-body`.

## 8. Before you launch — checklist

- [ ] Real photos replace all placeholders (gallery, hero, portrait, services)
- [ ] Lavanya has reviewed the About text and services
- [ ] Business hours confirmed (Contact section says "By appointment")
- [ ] `formEndpoint` set and tested
- [ ] Site URL updated in `index.html`, `sitemap.xml`, `robots.txt`
- [ ] (Optional) GA4 ID, Instagram posts
- [ ] Testimonials: only real quotes, with permission (template is hidden in the Press section)
- [ ] Check on a phone: menu, gallery filters, lightbox swipe, form
- [ ] Run Google's PageSpeed Insights: <https://pagespeed.web.dev>

## 9. Features

| Feature | How |
|---|---|
| Responsive, mobile-first | CSS Grid / Flexbox, `min-width` breakpoints |
| Hero slideshow + soft parallax | `main.js` → `initHero` (stops if the visitor prefers reduced motion) |
| Scroll animations | AOS 2.3.4 (CDN) |
| Masonry gallery + filters + lightbox | CSS columns; lightbox has keyboard, swipe, focus trap |
| Lazy loading | `loading="lazy"` on images; Facebook / Instagram load only when scrolled near |
| WebP + JPG fallback | `<picture>` per gallery item; `tools/optimize_images.py` |
| SEO | Title/description, canonical, Open Graph, Twitter card, JSON-LD `LocalBusiness`, sitemap, robots |
| Icons | Font Awesome 6 (CDN) |
| Accessibility | Skip link, alt text, ARIA labels, visible focus, reduced-motion support |

## 10. Ideas for later

- **Blog:** add a `blog/` folder with simple HTML pages, or switch to Jekyll (GitHub Pages builds it for free).
- **Shop:** add Shopify "Buy Button" or Square online checkout links for prints.
- **Class booking:** embed a Calendly or Google Calendar appointment page in the Contact section.
- **Video reel:** add a short muted `<video autoplay loop muted playsinline>` as a hero slide.
