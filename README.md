# Floral Walls of Florida

Static, dependency-free website migrated from the original Floral Walls of Florida site. It is built for GitHub Pages and uses locally stored copies of the original site photography.

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish with GitHub Pages

In the repository settings, enable GitHub Pages for the `main` branch and the root folder. The `CNAME` file configures `floralwallsofflorida.com` as the custom domain. At the domain's DNS provider, point the apex domain to GitHub Pages using its published A records and point `www` to `adavalos1490.github.io`; then enable HTTPS in the repository's Pages settings.

The contact form is static: submitting it opens a prefilled email draft to `floralwallsofflorida@gmail.com`. The visitor must send the email themselves.

The original Testimonials page contained no testimonial text, and its Terms and Conditions page did not contain policy copy. The migrated pages make those omissions explicit rather than inventing content.
