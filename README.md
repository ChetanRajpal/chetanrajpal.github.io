# Chetan Rajpal

### AI & DevOps Engineer · Cloud · Automation · DevSecOps

> Building reliable cloud platforms and smoother paths from code to production.

**Portfolio:** [chetanrajpal.github.io](https://chetanrajpal.github.io/)

This repository contains the source for my personal portfolio: a one-page introduction to my work, skills, professional recommendations, experience, education, and contact details.

## A little about the site

The portfolio is intentionally lightweight: semantic HTML, custom CSS, and vanilla JavaScript, with Vite helping run and validate it locally. GitHub Pages serves the site directly from the `main` branch.

- Responsive layout with light and dark themes
- Skills and career timeline
- Recommendation cards with a mobile-friendly carousel
- Résumé download and contact form
- Reduced-motion support

## Project map

| Path | What lives there |
| --- | --- |
| `index.html` | Page sections, written content, metadata, and structured data |
| `assets/css/styles.css` | Portfolio layout, responsive styles, and theme colors |
| `assets/css/swiper-bundle.min.css` | Carousel styles |
| `assets/js/site-ui.js` | Theme, navigation, header sizing, and loading-screen behavior |
| `assets/js/main.js` | Carousel setup, animations, scrolling behavior, and small UI helpers |
| `assets/js/home-page.js` | Recommendation-card interactions |
| `assets/img/` | Portraits, recommendation photos, and favicon |
| `assets/pdf/` | Résumé |

## Updating the content

Most portfolio content is currently edited in `index.html`:

- **Skills:** update the cards in the Skills section.
- **Experience and education:** update the timeline entries in the Journey section.
- **Recommendations:** update a recommendation card’s image, name, role, date, and quote.
- **Résumé:** replace `assets/pdf/Chetan-Rajpal-Resume.pdf` with the updated file.
- **Contact details:** update the contact section and verify the form endpoint if it changes.

Keep the existing class names when changing content so the current styling continues to apply. A JSON-driven content setup is a possible next step; it is not part of the current version.

## Run it locally

Install the project dependencies and start Vite:

```bash
npm ci
npm run dev
```

To check the site on a phone connected to the same Wi-Fi:

```bash
npm run dev -- --host 0.0.0.0
```

Open the **Network** URL Vite prints in the terminal. To check a production build:

```bash
npm run build
```

## Publishing

GitHub Pages is configured to publish the repository root from `main`. Changes should go through a pull request; the `main` branch requires an approving review before merge. Once merged, GitHub Pages publishes the updated site at [chetanrajpal.github.io](https://chetanrajpal.github.io/).
