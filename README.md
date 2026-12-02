# Ceramics Graduate Portfolio

A pure portfolio website (no storefront or e-commerce elements) designed for a recent pottery school graduate to showcase their unpublished ceramic works, artistic background, studio process, and Instagram account.

## How to Customize

### 1. Update Your Name, School & Instagram Account Placeholder
Open `script.js` and edit `PORTFOLIO_CONFIG` at the top:

```js
const PORTFOLIO_CONFIG = {
  artistName: "Your Name",
  schoolName: "[Pottery School Name]",
  graduationYear: "2026",
  instagramHandle: "@your_pottery_handle",
  instagramUrl: "https://instagram.com/your_pottery_handle",
  email: "hello@yourpotterystudio.com",
  city: "City, Country"
};
```

This automatically updates your Instagram handle, Instagram link, artist name, pottery school name, and email across the entire page.

### 2. Replace Image Placeholders With Photos of Your Unpublished Works
1. Save your photos inside the `images/` folder (see `images/README.txt` for suggested filenames).
2. In `index.html`, replace any `<div class="image-placeholder ...">...</div>` block with an `<img>` element:
   ```html
   <img src="images/work-01.jpg" alt="Tall Neck Vessel in speckled stoneware" />
   ```
3. Update each `<article class="work-card">` in `index.html` with your piece title, dimensions, `data-clay`, `data-firing`, `data-year`, and short description.

### 3. Preview Locally
Open `index.html` directly in any web browser, or serve the folder locally:
```bash
python -m http.server 8000
```
