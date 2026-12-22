# Small Business Website Starter

A clean, fast, one-page website starter kit that helps small businesses build a
professional online presence — no frameworks, no build step, no dependencies.
Just HTML, CSS and a little JavaScript you can host anywhere for free.

**Live demo:** enable GitHub Pages (see [Deploy](#deploy-for-free-with-github-pages)
below) and your site is online in about a minute.

## What's included

- **Hero section** with a clear headline, call-to-action buttons and a booking card
- **Trust bar** for your numbers (customers, years, rating)
- **Services** cards with prices
- **How it works** in three simple steps
- **About** section with space for your story and a photo
- **Customer reviews**
- **FAQ** accordion (works without JavaScript)
- **Quote request form** that pre-fills an email or WhatsApp message
- **SEO basics**: title, meta description, Open Graph tags and LocalBusiness
  structured data
- Fully **responsive** with a mobile menu, keyboard-friendly focus states,
  a skip link, and reduced-motion support

## Quick start

1. Click **Use this template** (or clone / download this repository).
2. Open `index.html` in your browser to see the site.
3. Replace the placeholders (see below), then deploy.

To preview with a local server instead:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Make it yours

Everything you need to change is marked. Work through this checklist:

- [ ] **Business name** — search `index.html` for `Your Business` and replace every match
- [ ] **City / area** — search for `Your City`
- [ ] **Phone and email** — search for `555` and `yourbusiness.example`
- [ ] **Services and prices** — edit the three cards in the Services section,
      and the matching options in the quote form
- [ ] **About story** — replace the placeholder text and swap the panel for a
      real photo of you, your team, or your work
- [ ] **Reviews** — replace with real customer quotes (ask permission first)
- [ ] **FAQ answers** — edit the questions customers actually ask you
- [ ] **Form destination** — set your email (and optionally your WhatsApp
      number) at the top of `assets/js/main.js`
- [ ] **Colors and fonts** — change the variables at the top of
      `assets/css/styles.css`; the whole site updates
- [ ] **Structured data** — update the `LocalBusiness` block in `index.html`
      so search engines show the right name, phone and hours

## Receiving form submissions directly

By default the quote form opens the visitor's email app (or WhatsApp) with the
message pre-filled — zero setup, works anywhere.

If you'd rather receive submissions straight into your inbox:

1. Create a free form at [Formspree](https://formspree.io) (or a similar service).
2. In `index.html`, add `action="https://formspree.io/f/YOUR_FORM_ID" method="POST"`
   to the `<form id="quote-form">` tag.
3. Remove the form handler at the bottom of `assets/js/main.js` so the browser
   submits the form normally.

## Deploy for free with GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select
   `main` and `/ (root)`, then save.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`
   within a minute or two. You can add a custom domain in the same settings page.

The same files also work as-is on Netlify, Vercel, Cloudflare Pages, or any
basic web host — just upload the folder.

## Project structure

```
.
├── index.html            # The whole one-page site
├── 404.html              # Friendly "page not found" page
├── assets/
│   ├── css/styles.css    # All styling (colors/fonts at the top)
│   └── js/main.js        # Mobile menu, scroll reveal, quote form
├── LICENSE               # MIT
└── README.md
```

## License

MIT — free to use, copy and modify for personal or commercial projects.
See [LICENSE](LICENSE).

---

Created by **Benson Elijah** of [Proxima Creative Co](https://github.com/bensonelijah) —
Shopify store design, development and conversion optimization.
Need a store or website that turns visitors into buyers?
Email [bensonshopifyexpert@gmail.com](mailto:bensonshopifyexpert@gmail.com)
or message on [WhatsApp](https://wa.me/2349012500624).
