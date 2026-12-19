# List-N-Lift website

Static site (HTML, CSS, vanilla JS). No build step, no dependencies.

## Files
- `index.html` – the full one-page site (SEO meta tags, Open Graph, JSON-LD)
- `assets/css/style.css`, `assets/js/main.js`, `assets/favicon.svg`
- `404.html`, `robots.txt`, `.nojekyll`

## Before you publish: edit `CONFIG` at the top of `assets/js/main.js`
| Setting | What to enter | If left empty |
|---|---|---|
| `whatsappNumber` | Digits with country code, e.g. `91XXXXXXXXXX` | WhatsApp opens its contact picker with your message pre-filled |
| `formEndpoint` | A form service URL (e.g. Formspree) | The form sends the inquiry through WhatsApp instead |
| `social.*` | Full profile URLs | That icon is hidden; the footer block hides if none are set |

GitHub Pages has no server, so email delivery needs a form service.

## Deploy on GitHub Pages
1. Create a GitHub repository and upload everything in this folder (keep `index.html` at the root).
2. Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`.
3. Your site goes live at `https://<username>.github.io/<repo>/` after a minute or two.

## After you have the live URL
- Add `<link rel="canonical" href="YOUR-URL">` and `og:url` in `index.html`.
- Add a `sitemap.xml` and a `Sitemap:` line in `robots.txt`.
- Submit the URL in Google Search Console.

## Content note
All copy is generic and describes the services only. It contains no testimonials, statistics or contact details. Review the About and Why Choose Us text so it matches how you actually work.
