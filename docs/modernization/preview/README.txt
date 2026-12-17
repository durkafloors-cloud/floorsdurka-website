FLOORS DURKA | MODERNIZATION REVIEW

PREVIEW THE DESIGN:
Unzip this archive and open preview/index.html in your browser.
All pages and pictures are included locally. Navigation, photo gallery and
telephone/email links work; this is a static offline review, not the live site.
Do not upload the offline preview to production.

APPLY THE CHANGES:
The changes/ folder contains only new and modified files based on repository
main commit 628c19e8bb32e0dc964c91e107ca41fb5e75f257.
1. Clone or update https://github.com/durkafloors-cloud/floorsdurka-website.git
2. Create a review branch, e.g. git switch -c modernization/wood-floor-vcard
3. Copy the CONTENTS of changes/ into the root of your checked-out repository,
   preserving folders and replacing corresponding files only. Review git diff.
4. npm ci
5. npm run check
6. npm run build
7. npx playwright install chromium
8. npm test
9. Commit and open a pull request. Approve photo permissions, captions, and
   actual mobile/desktop rendering before merging or deploying.

Validation: Astro check and static build passed; static HTML audit checked all
six pages, internal links, fragment targets, one H1 per page, and image assets.
Browser/axe tests could not run locally because Chromium binary was unavailable
and download failed. Wrangler could not start in this sandbox. Run the existing
CI in GitHub/Cloudflare before release.

GitHub integration rejected branch creation and blob writes with HTTP 403.
No branch was created and main/production were not modified.

See changes/docs/modernization/DESIGN.md for photo provenance and design notes.
