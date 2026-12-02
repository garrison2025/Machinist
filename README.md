# Machining Desk

Production: https://machiningdesk.com/ · Contact: contact@machiningdesk.com

Independent browser-side machining calculators and basic thread references. Node 22 static build, Cloudflare Pages project machinist, production branch main, command `npm run build`, output dist. Fixed 32 tools / 114 planned routes; no external calculation API, account, runtime dependency or paid dependency.

## Verify and maintain
`npm test`, `npm run build`; `RELEASE_PROFILE=production npm run build` verifies the actual approved release configuration. Index approval is controlled by data/release-config.json and reviewed route gates. Preview is noindex. No ads and no unapproved standard tables are published. See live /build-id.json and latest main CI for current production commit; a green build does not prove actual Google/Bing indexing.

Verified release baseline: bf895f4, [complete CI](https://github.com/garrison2025/Machinist/actions/runs/46786740204), [live audit](https://github.com/garrison2025/Machinist/actions/runs/46786740204/job/143138547752). 105 of 114 routes approved, all 32 tools in bounded scope, 52 priority phrases mapped to 22 approved targets. See [current acceptance](docs/current-acceptance.md). See [remaining route review](docs/remaining-route-publication.md), [prior cache and lock review](docs/final-bounded-keyword-release.md) and [production closeout](docs/production-closeout.md). Historical documents describe their own dates and do not override current release configuration.

Pure GitHub Actions, monthly schedule UTC 03:17 on the eighth. Playwright and Lighthouse have separate test-only lockfiles installed via npm ci. No Workers or outside scheduler. Strict release checks validate version, sitemap, full route metadata and excluded data. Standard limits, live competitor interactions, controlled US search rankings, physical devices, ad/CMP, mailbox delivery, search-console submission and actual rollback are separate acceptance items.
