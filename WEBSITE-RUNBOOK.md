# pacs008 Website Runbook

Domain: pacs008.com · Repository: sebastienrousseau/pacs008.github.io · Worker: pacs008
Last verified: 2026-12-08

This file is part 2 of `WEBSITE-STANDARD.md` with the placeholders filled.
It sits at the repository root rather than in `docs/`, because `docs/` is
this site's content directory and ssg would publish it as a page.

## 1. Hosting and deploy
- [x] Workers named by product and type
  (2026-12-29: `pacs008` is now `pacs008-site` and `pacs008-preview` is now
  `pacs008-site-preview`; earlier entries use the old names.)
- [x] wrangler config: preview and env.production, route pacs008.com/*
  (2026-12-08: `wrangler.jsonc`; `wrangler deploy --dry-run` for both
  environments read the assets and the Worker without error)
- [x] not_found_handling 404-page; html_handling auto-trailing-slash
  (2026-12-08, `wrangler dev`: `/no-such-page` 404, `/404` 404 through
  `worker/notFound.js`, `/about` 307 to `/about/`)
- [x] Deploy workflow: preview on pull requests, production from main
  (`.github/workflows/deploy-cloudflare.yml`: dry run on pull requests,
  preview on `feat/**` pushes, production on `main`)
- [x] Deploy token created by the owner and stored as a secret
  (`gh secret list`: CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID, 2026-12-05)
- [x] GitHub Pages kept as fallback until one release has shipped.
  Not applicable: the migration brief retires Pages once the Worker serves
  the live domain; see the Log.

## 2. Cloudflare zone
- [ ] DNSSEC on, DS at registrar, AD returned. Pending: owner zone script
- [x] Apex and www proxied; verification records DNS-only
  (2026-12-08: `dig` returns Cloudflare anycast addresses for pacs008.com
  and www; verification records pending: owner zone script)
- [ ] SPF -all, DMARC reject, null MX, empty DKIM (or real mail records). Pending: owner zone script
- [ ] CAA. Pending: owner zone script
- [ ] Full (strict), TLS >= 1.2, TLS 1.3, Always HTTPS, HTTPS rewrites. Pending: owner zone script
- [ ] HSTS 12 months, includeSubDomains, preload; preload list submitted. Pending: owner zone script
- [x] Redirect 1: retired paths, ordered first. Served by the Worker, not the
  zone: `public/_redirects` (written by `scripts/generate-redirects.mjs`)
  sends every form of the 332 moved URLs to its replacement with a 301
  (`wrangler dev`, 2026-12-08: `/fr/2026-readiness`, `/fr/2026-readiness/`
  and `/fr/2026-readiness/index.html` each 301 to `/fr/preparation-2026/`)
- [ ] Redirect 2: www to apex, one hop, both schemes. Pending: owner zone script
- [ ] Redirect 3: /index.html to directory. Pending: owner zone script
- [ ] Redirect 4: trailing slash. Pending: owner zone script
- [ ] Security headers rule, CSP covering every third-party host. Pending: owner zone script
  (the pages carry a meta CSP: img-src cloudcdn.pro, form-action self; no forms post to a third party)
- [ ] Cache rule for fingerprinted assets. Pending: owner zone script
- [ ] WAF managed rules and the scanner/method block rule. Pending: owner zone script
- [ ] Rate limit, log read after one week. Pending: owner zone script
- [ ] Bot Fight Mode off, no AI-crawler block, Email Obfuscation off. Pending: owner zone script
- [x] security.txt: Contact https://github.com/sebastienrousseau/pacs008/security/advisories/new,
  Policy https://pacs008.com/security/, Expires 2027-11-30
  (`static/security.txt`, mirrored at `/.well-known/security.txt` by
  `scripts/post-build.mjs`; `tests/post-build.test.ts` checks all five fields)

## 3. Build
- [x] ssg at the latest release, pinned in mise (`mise.toml` cargo:ssg 0.0.77;
  CI installs the v0.0.77 release archive after a SHA-256 check;
  `gh release list -R sebastienrousseau/static-site-generator --limit 1`
  showed v0.0.77 as latest on 2026-12-08)
- [x] Post-build script idempotent; drops unpublished outputs
  (`scripts/post-build.mjs`: a second run left the tree hash unchanged,
  2026-12-08; drops nested sitemap/rss/robots/manifest copies, the news
  sitemap, CNAME and ssg's caches)
- [x] No development host in the output. `localhost` appears only in the API
  pages' code samples, which show how to run the toolkit's own server
  locally; no link, canonical or asset points at a development host.

## 4. Pages and SEO
- [x] Canonical, og:url, hreflang, sitemap and links use /x/
  (`scripts/check-links.mjs` in every build: 1118 canonicals, 22736 hreflang
  alternates and the sitemap resolve to pages)
- [ ] Titles <= 60, descriptions 110 to 160, unique. Not checked in this release.
- [x] One h1 per page (`ssg audit` html5 gate passes, 2026-12-08)
- [x] noindex on 404, thank-you and retired pages; not in the sitemap
  (404.html carries `noindex, follow`; retired URLs are 301s at the host,
  their fallback stubs are out of the sitemap, `tests/redirects.test.ts`)
- [x] JSON-LD valid (`ssg audit` jsonld gate passes, 2026-12-08)
- [x] llms.txt (`static/llms.txt`, published at the root)
- [ ] Every external link 200; forms post to real endpoints. Not checked in this release.
- [ ] Image alt, width and height; social cards. Social card pending:
  og:image uses the CDN's github-pacs008.png (3600x1600) until a 1200x630
  card is published on cloudcdn.pro.

## 5. Search consoles
- [ ] Google Search Console verified; sitemap submitted; old ones removed. Pending: owner
- [ ] Bing Webmaster Tools verified; sitemap submitted. Pending: owner
- [ ] Ahrefs Webmaster Tools verified; site audit run. Pending: owner
- [ ] Fixed issues sent for validation after the release. Pending: owner

## 6. Release
- [ ] feat/v<next> pull request, preview checked, merged by the owner

## 7. Verification (live domain, after deploy)
- [ ] Every check in WEBSITE-STANDARD.md section 7 passes

## Log
- 2026-12-08: moved from GitHub Pages to Workers static assets on
  feat/v0.0.4; ssg audit made to pass (redirect stubs completed, JSON-LD
  offset fix for U+0130), images moved to cloudcdn.pro except the opaque
  apple-touch-icon, which the CDN does not have yet.
