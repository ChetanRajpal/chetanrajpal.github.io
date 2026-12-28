# Chetan Rajpal | Portfolio

Personal portfolio for Chetan Rajpal, AI & DevOps Engineer.

Live site: https://chetanrajpal.github.io/

## Structure

- `index.html`: the whole single-page site (hero, about, skills, recommendations, journey, contact)
- `assets/css/styles.css`: all styles, with the variables at the top of the file
- `assets/js/site-ui.js`: theme toggle, mobile navigation, header offset, loader
- `assets/js/main.js`: Engineer text animation, recommendation carousel, work tabs, copy-email, scroll-spy
- `assets/js/home-page.js`: "Read more" clamp for long recommendations
- `assets/img/`: portrait, favicon and recommendation photos

## Editing content

- Recommendations: copy one `<article class="projects__card recommendation-card">` block in `index.html`, then change the photo, name, subtitle and quote.
- Skills: edit the `<article class="skills__card">` blocks in the Skills section.
- Experience and education: edit the `<div class="work__card">` blocks in the Journey section.
- Resume download: place the PDF at `assets/pdf/Chetan-Rajpal-Resume.pdf`.

## Deploying

The site is static. Push the files to the `chetanrajpal.github.io` repository and GitHub Pages serves them from the root. There is no build step.
