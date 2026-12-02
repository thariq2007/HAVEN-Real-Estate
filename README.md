# HAVEN — Real Estate Campaign Website (Template 06)

A complete, responsive, static real estate campaign landing page built for **HAVEN**, a fictional architectural real estate brand. Designed as **Website 06** of an 8-website reusable campaign template library, it features an editorial brochure aesthetic with warm earthy tones, serif display typography, and zero framework dependencies.

> **Disclaimer:** All property names, specifications, starting prices, locations, and testimonials included in this template are fictional placeholder content for demonstration purposes only and do not represent actual properties for sale.

---

## Technology Stack

- **HTML5** — Semantic structure and accessible landmarks
- **CSS3** — Custom properties, CSS Grid, Flexbox, and responsive media queries
- **Vanilla JavaScript** — Centralized configuration hydration, category filtering, modal details, form validation, and Intersection Observer animations
- **No frameworks, build tools, or backend required** — Runs directly by opening `index.html` in any modern browser

---

## Features

- **Editorial Architectural Design** — Warm limestone (`#F5F3EE`), travertine (`#E9E5DC`), deep sage-pine (`#34483D`), and brushed brass (`#B99A70`) palette paired with `Cormorant Garamond` and `Plus Jakarta Sans` typography
- **Centralized Configuration (`js/config.js`)** — Update brand name, hero copy, properties, development showcase, testimonials, and contact details from a single file
- **Interactive Property Portfolio** — Category filter buttons (`All Spaces`, `Apartments`, `Villas`), hover transitions, and a `View Details` modal that pre-fills the enquiry form
- **Frontend-Only Enquiry Form** — Client-side validation for name, email, phone, property type, budget range, and message with accessible error/success feedback
- **Responsive Navigation & Smooth UX** — Sticky header, active section highlighting on scroll, mobile drawer menu, scroll-reveal animations, and a back-to-top button

---

## Folder Structure

```text
haven-real-estate/
│
├── index.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── config.js
│   └── script.js
│
├── assets/
│   ├── images/
│   └── icons/
│
├── README.md
└── .gitignore
```

---

## How to Run Locally

1. Download or clone the `haven-real-estate` folder.
2. Double-click `index.html` to open it directly in your browser (Chrome, Edge, Firefox, or Safari).
3. *(Optional)* For local development with live reload, serve the folder using any static server, such as:
   ```bash
   npx serve .
   ```
   or Python:
   ```bash
   python -m http.server 8080
   ```

---

## How to Customize Brand Information

Open `js/config.js` and edit the `window.HAVEN_CONFIG` object:

- **Brand & Announcement:** Update `brand.name`, `brand.description`, `brand.copyright`, and `announcement`.
- **Hero & Brand Story:** Modify `hero` and `brandIntro` headings, descriptions, and image paths.
- **Featured Development & Lifestyle:** Update `featuredDevelopment` and `lifestyleSection` copy and metadata.
- **Testimonials & Contact Info:** Replace placeholder quotes in `testimonialsSection.items` and update `footer.contact` and `footer.socials` before going live.
- **Color Palette & Fonts:** Edit the CSS custom properties in `:root` at the top of `css/style.css`.

---

## How to Replace Property Details and Images

1. **Images:** Place your architectural photographs in `assets/images/` (recommended: compressed `.jpg` or `.webp`, 1200–1600px wide for heroes/banners and 1000–1200px wide for cards).
2. **Property Data:** In `js/config.js`, update each entry inside `properties`:
   - `name`, `category` (`"apartment"` or `"villa"`), `type`, `area`, `price`, `summary`, `highlights`, `image`, and `imageAlt`.
3. **Dropdown Options:** Update `enquirySection.propertyTypes` and `enquirySection.budgetRanges` in `js/config.js` to match your campaign offerings.

---

## Deployment

### GitHub Pages
1. Push the `haven-real-estate` folder contents to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch** (`main`, `/ (root)`), then click **Save**.

### Netlify
1. Log in to Netlify and choose **Add new site → Deploy manually** (or connect your Git repository).
2. Drag and drop the `haven-real-estate` folder (no build command or publish directory configuration needed).
3. Your static campaign site will be live immediately.
