# Notes for the owner

Working name on the site: **Brads Windows**. There is no logo file. The mark in the header is an SVG window drawn in the page, with the name set in Cormorant Garamond.

## What was asked

A production-ready static marketing and ordering site, hosted free on GitHub Pages from the repository root on `main`, at `https://byrnesphone-droid.github.io/brads-windows/`.

The business is online only and sells across the UK. It is **supply only**: made-to-measure uPVC windows, uPVC doors, and aluminium windows and doors (including bi-folds, sliding patio doors and aluminium casements). The customer receives the goods **six weeks after the order is placed**. The look should be high-end: dark charcoal, off-white, and a brass accent. No invented reviews, prices, accreditations, guarantees, company numbers, awards, phone numbers or email addresses.

Pages: Home, uPVC Windows, uPVC Doors, Aluminium, How to Measure, Delivery, FAQ, Get a Quote / Order, Contact, Privacy, and `404.html`. Also `.nojekyll`, `sitemap.xml`, `robots.txt`, an SVG favicon, and per-page titles, descriptions and Open Graph tags.

The quote form is multi-item and validated in the browser. It posts to Formspree only when a real form id is set. Until then it explains that online ordering is being set up and that the details were not sent. Copy says the quote will be confirmed and an invoice sent. There is no checkout.

## Decisions and defaults

- **Paths.** Every page lives in the repository root. Links and assets are relative (`assets/css/styles.css`, `quote.html`), so they resolve under `/brads-windows/`. `404.html` writes a `<base>` tag so a missing URL such as `/brads-windows/something` still loads the stylesheet and the home link. Canonical, Open Graph and sitemap URLs use the full GitHub Pages address.
- **Six weeks.** The site says delivery is six weeks after the order is placed. A quote request is not the order. The order is placed when the customer accepts the quote and Brads Windows confirms it. The form says an invoice will be sent. No deposit percentage, courier name or delivery price is stated, because none was supplied.
- **Measurements.** The measuring guide tells the customer to measure the aperture in millimetres (three widths, three heights, both diagonals) and to order the size they want manufactured. The site does not subtract a standard clearance. A worked example shows a 10 mm clearance only as something the customer or their installer might already have decided to deduct. The customer is told, in the guide, on the product pages, in the FAQ and in the footer, that they are responsible for measurements on a supply-only order.
- **Contact details.** `assets/js/config.js` has `CONTACT_EMAIL` and `CONTACT_PHONE`. Both are empty strings. Empty values are not rendered. The contact page points people to the quote form.
- **Form endpoint.** `FORM_ENDPOINT` in that same file is `https://formspree.io/f/YOUR_FORM_ID`. While the URL contains `YOUR_FORM_ID`, or is not a real `https://formspree.io/f/…` address, submit is blocked after validation and a message is shown. Entries stay on the page.
- **Structured data.** Each page has Organization and LocalBusiness JSON-LD with the name, the site URL, a description, and the United Kingdom as the area served. There is no street address, telephone, email, price range or company number.
- **Type.** Self-hosted Latin subsets of Cormorant Garamond (500, 600, italic 500) and Outfit (300–600), from the Google Fonts project via Fontsource. Both are under the SIL Open Font License; the licence texts are `assets/fonts/OFL-cormorant-garamond.txt` and `assets/fonts/OFL-outfit.txt`.
- **Photographs** are illustrations of architecture and glazing, not products made by Brads Windows. Captions on the pages say so. They were downloaded, resized and saved as JPEG. See credits below.
- **No build step.** The HTML files are the site. `/tmp` held a one-off generator while the pages were written; it is not part of the repository.

## Placeholders still to fill

1. **Trading name.** “Brads Windows” is a working name. To change it, update the visible wordmark (the text “Brads” / “Windows” in each page header and footer), the `<title>` and meta description on each page, `sitemap` is unaffected, and the JSON-LD `"name"` on each page. The header mark is repeated in every HTML file.
2. **Logo.** Replace the inline SVG in the header and footer, and replace `assets/favicon.svg`, when a real logo exists.
3. **Formspree.** Create a form at [formspree.io](https://formspree.io/) and set `FORM_ENDPOINT` in `assets/js/config.js` to the URL you are given, for example `https://formspree.io/f/abcdexyz`. Do not leave `YOUR_FORM_ID` in the value. The id must be letters and digits only. After that, a valid submission is sent as JSON. The customer sees: “We will confirm your quote and send an invoice.”
4. **Email and telephone.** Set `CONTACT_EMAIL` and `CONTACT_PHONE` in `assets/js/config.js` when they exist. Leave them as `""` until then. They appear in the footer and on the contact page, and nowhere else is a fake address shown.
5. **Privacy contact.** The privacy page asks people to use the quote form, with “Privacy” at the start of the notes, until a real email exists. Update that paragraph when you have one.
6. **Anything you do not want claimed.** The six-week line is stated as the lead time, not as a written guarantee with a remedy. If the real lead time differs, change the hero, the promise band, the delivery page and the FAQ together.

## Image credits

All four photographs are used under the [Unsplash License](https://unsplash.com/license) (free for commercial and non-commercial use; attribution is not required and is given anyway). They were re-encoded as progressive JPEG. They do not show Brads Windows products.

| File | What it shows | Photographer | Source |
| --- | --- | --- | --- |
| `assets/img/hero.jpg` | Contemporary house at dusk with long runs of glazing | [R ARCHITECTURE](https://unsplash.com/@rarchitecture_melbourne) | https://images.unsplash.com/photo-1600585154340-be6161a56a0c — photographer confirmed from an Unsplash API attribution on this image |
| `assets/img/upvc-door.jpg` | Recessed entrance in a dark facade | [R ARCHITECTURE](https://unsplash.com/@rarchitecture_melbourne) | https://images.unsplash.com/photo-1600585154526-990dced4db0d — same architectural series, credited to R ARCHITECTURE |
| `assets/img/aluminium.jpg` | Sliding glass doors with a slim dark frame | [R ARCHITECTURE](https://unsplash.com/@rarchitecture_melbourne) | https://images.unsplash.com/photo-1600573472550-8090b5e0745e — same architectural series, credited to R ARCHITECTURE |
| `assets/img/upvc-windows.jpg` | White sash windows in a sitting room | [NeONBRAND](https://unsplash.com/@neonbrand) | https://unsplash.com/photos/Wp7t4cWN-68 — photographer taken from the Unsplash API record for this photo (`photo-1505691938895-1758d7feb511`) |

If you replace a photograph, replace the caption on the page and this table together.

## How to update

- **Copy, navigation, footer.** Edit the HTML file for that page. The header and footer are repeated in each file so the site does not depend on JavaScript to render them.
- **Quote form behaviour.** `assets/js/config.js` for the endpoint and contact details. `assets/js/main.js` for validation rules (millimetre limits, the UK postcode check, the message shown before Formspree is connected).
- **Appearance.** `assets/css/styles.css`. Colours are the variables at the top.
- **Search.** `sitemap.xml` and `robots.txt` already point at the GitHub Pages URL. Add a new public page to both, and give that page its own `<title>`, meta description and Open Graph tags.
- **GitHub Pages.** Source should be the `main` branch, folder `/` (the repository root). `.nojekyll` is present so Jekyll does not process the site.

## Local preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/`. To mimic the project-site subpath, serve a parent folder in which this directory is named `brads-windows`, then open `http://localhost:8080/brads-windows/`.
