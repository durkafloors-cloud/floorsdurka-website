# Production release checklist for v1.0.0

This checklist records the original restoration release. PR #1 was merged and v1.0.0 was deployed through Workers Builds. See the [v1.0.1 release checklist](releases/v1.0.1.md#production-release-checklist) for the current review and approval process.

## Before approval

- [x] Record the user's local visual acceptance of the restored site, including the layout and presentation of the photo crops.
- [x] Set the supplied Worker name `floorsdurka-website`, configure native Previews in `wrangler.jsonc` and select Node.js 24 in `.nvmrc`.
- [ ] In Cloudflare Workers & Pages, verify that `floorsdurka-website` is the intended production Worker in the owning account. Record its active production version ID.
- [ ] Inventory the Worker's bindings, custom domains and routes in the dashboard. Verify the proposed configuration against the inventory and preserve the existing connections. Confirm the production hostname and HTTPS. This project review requires no DNS changes.
- [x] The owner confirmed that Workers Builds uses `main` for production.
- [ ] Recheck the connected repository, production branch and build settings immediately before release. Verify Node.js 24, build command `npm run build`, deploy command `npx wrangler deploy` and native Preview command `npx wrangler preview`. Confirm that native Previews are enabled and use separate build variables.
- [ ] Set `PUBLIC_SITE_RELEASE=true` only for the approved production build. Leave it unset or false for preview builds. Check the build-time variable effective in both scopes. GitHub Actions builds a local release fixture solely to test metadata.
- [ ] Confirm the owner's approval of the business details, Polish copy and product names, including Nesto/Nestro. Visual acceptance is recorded separately above.
- [x] Restore both original legal documents from the historical transcriptions and review them against screenshots 43–49.
- [ ] Obtain formal approval for the text to be published after owner and legal review of the actual hosting, email and business data flows. If revisions are approved, apply them separately and preserve the historical transcriptions under `docs/legacy/`. Review crawler directives and sitemap policy when approving publication. Restoration of the original text does not clear this release blocker.
- [ ] Review the successful CI run, its axe reports and the screenshot comparisons before moving the PR out of draft. Check that the active Worker version has a retained, known-good rollback target and record both the version ID and the associated source revision.
- [ ] Obtain explicit production release approval for v1.0.0 after the remaining checks are complete.

## After an authorized release

- Verify that Workers Builds deployed the expected source revision and Worker version. Check the configured custom domain over HTTPS and confirm that traffic reaches the intended deployment.
- Open the homepage, Oferta, Kontakt and the approved legal routes on desktop and mobile. Verify the images, navigation, telephone and email links, and review the browser console.
- Verify that `/index.php` redirects to `/` with HTTP 301, and that an unknown path returns the branded page with HTTP 404.
- Check canonical URLs, production `robots.txt`, sitemap entries and the approved crawler directives for the legal routes. Verify that a non-production preview still has noindex metadata and an empty sitemap.
- Inspect Workers Builds and Workers logs for new errors. If HTTPS, routing, assets, legal content or indexing is wrong, pause further releases and follow the rollback procedure.

## Rollback

In the existing Worker's Cloudflare dashboard, open **Deployments** and roll back to the recorded known-good version. Verify that the deployment sends traffic to that version on the same custom domain, then repeat the HTTP, navigation and indexing checks against it. Rollback restores a Worker version and its asset bundle. Confirm that resources required by that version are still available. Keep the affected commit and version IDs in the incident record. Coordinate a reviewed revert or follow-up fix before the next production build so Git and the deployed version converge. [Cloudflare Workers rollback procedure](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
