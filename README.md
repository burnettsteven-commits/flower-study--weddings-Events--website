# Flower Study Weddings & Events website

Plain HTML, CSS and a little JavaScript. There is nothing to install or build.
The website is everything in the `public` folder: one `.html` file per page, with photos in `public/img`.

## How it goes online

GitHub stores the site and Cloudflare serves it. `wrangler.jsonc` gives Cloudflare its settings.
Every change saved to the `main` branch goes live automatically once Cloudflare is connected.

- Project name in Cloudflare: `flower-study--weddings-events--website`
- Build command: leave empty
- If Cloudflare asks for an output folder: `public`

`public/_redirects` sends the old Squarespace addresses to the new pages.

## Common changes

| To change | Edit (in `public`) |
| --- | --- |
| Wedding prices | `our-pricing.html`, and the short list in `weddings.html` |
| Phone, email, address | every page: search for `07904 948921` and replace |
| Portfolio photos | add the photo to `img`, then copy a `<figure>` block in `portfolio.html` |
| Send the form without an email app | set `FORM_ENDPOINT` at the top of `site.js` |

## Visit dashboard

`/insights` shows visits, sources and contact actions. It needs a secret named `DASH_PASSWORD`
(Cloudflare project, Settings, Variables and Secrets). Never put the password in this repository.
