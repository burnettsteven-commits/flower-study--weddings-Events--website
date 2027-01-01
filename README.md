# Flower Study Weddings & Events website

Plain HTML, CSS and a little JavaScript. There is nothing to install or build.
Each page is one `.html` file. Photos are in `img/`.

## Put it online

GitHub stores the site. Cloudflare Pages serves it to visitors.
GitHub's own free hosting (GitHub Pages) is fine for a preview, but its terms say
it is not for running an online business.

1. Put these files in a GitHub repository. `index.html` must be at the top level.
2. In Cloudflare, create a Pages project and connect that repository.
   Leave the build command empty and set the output folder to `/`.
3. Check the temporary address Cloudflare gives you, on your phone and a computer.
4. Add `www.flowerstudyweddings.co.uk` as a custom domain in Cloudflare and follow
   its instructions. Keep Squarespace running until the new site shows on that address.
   If your domain was bought through Squarespace, cancel only the website plan, not the domain.
5. In Google Search Console, submit `https://www.flowerstudyweddings.co.uk/sitemap.xml`.

`_redirects` sends your old Squarespace addresses to the new pages, so existing
Google results and links keep working.

## Common changes

| To change | Edit |
| --- | --- |
| Wedding prices | `our-pricing.html`, and the short list in `weddings.html` |
| Phone, email, address | every page: search for `07904 948921` and replace |
| Portfolio photos | add the photo to `img/`, copy a `<figure>` block in `portfolio.html` |
| Send the form without an email app | set `FORM_ENDPOINT` at the top of `site.js` |

Prices are shown with VAT because UK consumer law expects the total price.
