# Moving the site to your own domain (checklist)

Nothing here costs money until you buy the domain yourself. We do not buy anything.

1. Buy the domain from a registrar you choose. Prefer one with free DNS management and no forced add-ons.
2. Decide the main address: `www.yourdomain` (simplest for GitHub Pages) or the bare `yourdomain` (needs 4 A records).
3. DNS (at your registrar):
   - www: CNAME record `www` -> `scmguide.github.io` (use the GitHub account/org name that hosts the repo).
   - Bare domain: A records to GitHub Pages IPs (copy the current list from GitHub's custom-domain docs: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site ), and optionally AAAA records.
4. In the repo: run `tools/set-domain.sh scmguide.github.io www.yourdomain` (rewrites canonical, Open Graph, JSON-LD, robots.txt, sitemap.xml, guide pages, js/siteconfig.js, writes CNAME). Review the diff, commit, push.
5. GitHub repo Settings > Pages: enter the custom domain, wait for the DNS check, tick "Enforce HTTPS" when it appears (free certificate, can take up to an hour).
6. Old address: GitHub redirects scmguide.github.io to the custom domain automatically once the custom domain is set (project/user site). Check it with a browser and curl -I.
7. Search Console: add the new domain property, submit the new sitemap, use "Change of address" only if the old site was a separate verified property.
8. Update outside links you control (LinkedIn page, profiles, any QR codes). Nothing is changed for you without telling you.
9. Verify: canonical points to the new domain, robots.txt sitemap line is new, HTTPS works, certificate valid, no mixed content.
Known fixed spots: js/siteconfig.js is the single source for the address used by downloads, certificates and the counter.
