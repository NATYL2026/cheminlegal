# Chemin Légal

Source of [cheminlegal.com](https://cheminlegal.com): a free French-language guide to the legal routes for studying, training and working abroad, the main scholarships, and the scams to avoid.

## How it's built

- One static page: `index.html` (HTML, CSS and JavaScript, no build step).
- The routes, scholarships and deadlines live in the `ROUTES`, `SCHOLARSHIPS` and `DEADLINES` arrays in the page's script. Update those to change the content.
- Hosted on Cloudflare Pages: every push to `main` goes live automatically.

## Keeping it accurate

Every fact on the page is dated. Re-check each route and scholarship against its official link at least every 3 months, and update the "Dernière vérification" date in the footer and the hero.

## Visitor statistics

Click tracking is wired in through `track()` and reports to GoatCounter once the script tag in `<head>` is uncommented with the account code. Tracked events: profile filter (`profil/...`), level filter (`niveau/...`), official links (`lien-officiel/...`) and the WhatsApp links (`whatsapp/haut` at the top, `whatsapp/bas` in the footer).

## Actualités (news)

News posts live in `actualites/`, one HTML file per post, styled by `actualites/style.css`. Cloudflare Pages serves `actualites/loterie-dv-2027.html` at `/actualites/loterie-dv-2027`.

To add a post:

1. Copy an existing post, rename it (short slug, no accents), and change the title, description, canonical URL, dates (`article:published_time`, `article:modified_time`, the JSON-LD and the visible dates) and the text.
2. Add it at the top of the list in `actualites/index.html`, and swap it into the "Ce qui vient de changer" block on the home page.
3. Add its URL to `sitemap.xml`.

Every post starts with a one-line answer, cites the official site, and gets a "mis à jour le" date whenever it changes.
