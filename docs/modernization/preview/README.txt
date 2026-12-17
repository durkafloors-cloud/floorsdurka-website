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
   preserving folders and replacing corresponding files. Remove the obsolete
   src/components/Briquettes.astro and src/assets/briquettes.webp from that
   review checkout. Review git diff.
4. npm ci
5. npm run check
6. npm run build
7. npx playwright install chromium
8. npm test
9. Commit and open a pull request. Approve photo permissions, captions, and
   actual mobile/desktop rendering before merging or deploying.

The offline preview was rebuilt with Astro and checked in Chromium at desktop
and mobile widths. All six pages retain noindex, nofollow. Local navigation,
fragment links and image assets were checked with the files opened directly.

See changes/docs/modernization/DESIGN.md for photo provenance and design notes.
