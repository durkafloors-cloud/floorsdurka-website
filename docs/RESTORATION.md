# Floors Durka restoration

## Repository baseline

Started from `a931357182985e07a78e63cee3823e5689c496b4` on `restore/legacy-website-v1`, matching the local tracking ref. The local `origin/main` pointed to `9cd4258`. No release tag or repository license notice was present. The working tree contained untracked WebStorm settings. The checkout contained the brief, README and reference files. Build, startup and test verification were inapplicable to this baseline because it contained no app, package manifest, lockfile, CI or test configuration.

The restored site was verified on Linux x86-64 with Node 24.22.1, npm 11.19.1, Chrome 158.0.8127.88, Astro 7.4.14 and Wrangler 4.171.1. The browser suite uses the loopback interface and Wrangler’s local runtime.

## Evidence and asset mapping

All 13 reference WebPs were inspected. The archive contained 21 regular files and was extracted with Python's tar data filter into the ignored `references/extracted/` directory. The supplied reference files remain outside the application build.

| Capture suffix | Page or section | Asset and reconstruction |
| --- | --- | --- |
| 36 | Header and hero | Recovered `logo-59a75361.jpg` and `14-1-d4892472.jpg`. The hero is top-aligned on desktop and centered on mobile. |
| 37 | Promocje, Podłogi, Porady | Three photographic crops at `442×256+112+93`, `442×248+582+93` and `442×294+1052+93`. |
| 38 | Experience | Herringbone photograph cropped at `327×410+1172+168`. The archive's `olejowoskbielony1-1fb5d192.jpg` shows straight grain and was left in the references. |
| 39 | Quality and briquette transition | Rebuilt the visible heading and dark background. Used this frame to estimate the section transition and padding. |
| 41 | Briquettes | Collage cropped at `657×657+863+19` with its original product labels. |
| 42 | Footer | Recovered logo and transcribed contact information. |
| 43–45 | Privacy policy | [Historical transcription](legacy/polityka-prywatnosci.md), in reading order. Removed the repeated introduction to the purposes list. |
| 46–49 | GDPR clause | [Historical transcription](legacy/klauzula-informacyjna.md). Joined the two parts of section 11 and retained numbering and wording. |

Crop notation is width × height + x + y in source pixels. The five photo originals are missing. The screenshot crops retain compression and low-resolution detail, and Astro generates responsive variants from them. No replacement photos were sourced. The offer and contact pages, original legal URLs, Google privacy link target, social URLs and any content beyond the legal screenshots were unavailable.

The recovered CSS includes Arvo and Josefin Sans declarations. The recovered Arvo regular, bold and extra files and the bundled Fontsource Arvo regular and bold all contain `Óó` and lack `ĄĆĘŁŃŚŹŻąćęłńśźż`, as verified with `fc-scan` against all 18 uppercase and lowercase Polish diacritics. Chromium's rendered-font inspection showed Arvo for `Óó` and Liberation Serif for the other 16 at weights 400 and 700 on Linux. Georgia or the system serif can resolve differently on other systems. Mixed letter shapes and widths are most visible in large headings such as “podłogi” and can affect line breaks. The review retains Arvo and the existing fallback stack to preserve the slab-serif identity. The SIL Open Font License 1.1 notice is shipped with the fonts. The build uses no recovered builder CSS, icon fonts or scripts.

## Content and layout decisions

- The offer and contact pages use verified text and contact details in inferred layouts. The briquette “Informacje” button goes to `/oferta#brykiety` and “Szczegóły” goes to `/kontakt`. The hero links go to the corresponding offer and contact pages. Promotions and advice link to the original email address.
- Normalized spacing, capitalization, punctuation and the dash-separated oak sizes. Corrected “pozawala” to “pozwala” and “pełnych auta” to “pełnych aut”. Replaced “Nazwa Strony” in the footer copyright with “Floors Zbigniew Durka” and retained the year shown in the reference. The body copy uses “Nesto” and the collage says “Nestro”. Confirm the intended product spelling.
- Desktop comparisons show close section placement, hero photo framing and card composition. Typeface metrics and revised punctuation affect line wraps and the title width. The hero subtitle uses a darker green for readability. Footer links and contact details use white for contrast. The recovered images and crops preserve the compositions but differ in compression and sharpness. The briquettes frame is mid-section, while the full reconstructed section includes the padding visible in captures 39 and 42.
- The header retains Home, Oferta and Kontakt. The unknown social and search controls, legacy editor button and floating back-to-top control are omitted. On narrow screens the navigation stays visible and the multi-column sections stack. There were no mobile reference captures.
- The legal routes render the original text directly from `docs/legacy/`, with the shared layout rendering the document title. The archived Markdown remains unchanged. The legal approval requirement is recorded in the internal release checklist.

## Restored legal documents

The privacy policy was compared with screenshots 43–45, including the cookie and analytics paragraphs, the six processing purposes, and the final “Obowiązywanie Regulaminu” and “Kontakty” sections. The information clause was compared with screenshots 46–49, including the administrator's name, address, tax ID, telephone and email, all 11 numbered sections and the continuation of section 11. The pages retain the archived punctuation, paragraph breaks and wording, including “sensytywnych” and “nie zpseudonimizowanych”. The transcription normalizes incidental spacing and rejoins text across screenshots. The Google privacy reference appears as text because the original link destination is unavailable. Content after the last visible line of either document could not be verified and was not reconstructed.

| Historical wording | Current architecture and review question |
| --- | --- |
| Google Analytics, cookie consent and the “ZGADZAM SIĘ” control | The restored build has no analytics, consent UI or tracking cookies. The quoted control label is part of the historical text. |
| Profiling, online monitoring and IP or cookies as inputs | The static site implements no profiling or behavioral monitoring. Review Cloudflare request logs and other account-level features separately. |
| Query submission and collection of name, email and city | The site has no web form or application database. Contact uses email and telephone links. Confirm what the business actually receives and retains. |
| Data categories, legal bases, recipients, transfers, retention and rights procedures | The code does not establish these business practices. Verify them against actual hosting, correspondence and business operations before approval. |

Both routes remain non-indexed and excluded from the sitemap while the restored text awaits formal approval. Rendering these historical documents does not establish legal compliance.

## Release review

The owner should approve the business copy and product names. Before publication, obtain approval for both legal texts based on actual Cloudflare settings, hosting and correspondence. Keep the original transcriptions available for comparison if approved revisions are required.

Wrangler targets the supplied Worker name `floorsdurka-website`. The top-level static asset and routing options apply to the release and native Worker Previews. The required `previews` block is empty because this static site needs no Preview-specific runtime bindings. Existing Cloudflare bindings, routes and domains still need dashboard verification before release. Local preview passes a temporary Worker name. Default builds block indexing and omit sitemap URLs. A production-only `PUBLIC_SITE_RELEASE=true` setting adds canonical public pages to the sitemap. Legal drafts stay excluded pending approval. [Workers branch configuration](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) · [Native Preview configuration](https://developers.cloudflare.com/workers/previews/configuration/)

Use the [production release checklist](RELEASE-CHECKLIST.md) for owner approvals, dashboard verification, rollout checks and rollback. The owner confirmed `main` is the production branch. The repository specifies Node.js 24 via `.nvmrc` and documents the build, deploy and native Preview commands. Formal approval of the legal text intended for production is still required.

## Verification

| Check | Command | Result |
| --- | --- | --- |
| Clean lockfile install | `npm ci --offline --cache /tmp/floorsdurka-npm-cache --no-audit --no-fund` | Passed, 349 packages installed. |
| Static build | `ASTRO_TELEMETRY_DISABLED=1 npm run build` | Passed, six HTML pages and two metadata endpoints generated. |
| Type and template checks | `ASTRO_TELEMETRY_DISABLED=1 npm run check` | Passed, zero errors, warnings or hints. |
| Browser and Wrangler routing | `PLAYWRIGHT_CHROME=1 npm test` | Passed, six tests in 10.4 seconds across all five widths and the Wrangler HTTP checks. |
| Production metadata | `PUBLIC_SITE_RELEASE=true ASTRO_TELEMETRY_DISABLED=1 npm run build -- --outDir ./review/release-dist` followed by assertions on generated HTML, robots.txt and sitemap.xml | Passed, sitemap contains the three public routes, public canonicals are extensionless and legal drafts remain noindex. |

The initial sandboxed install could not execute the esbuild binary. The same clean install succeeded with sandbox escalation. npm reported a deprecated transitive dependency and install-script notices for esbuild and workerd. The initial build exposed a missing extended Arvo font import, which was removed after inspection. The first type check included extracted legacy scripts and reported 103 hints. The project now excludes the reference and review directories. A release build to `/tmp` encountered a cross-filesystem rename error. Building inside the checkout exposed an Astro file-format canonical URL ending in `.html`. The layout now uses the extensionless route for both the canonical URL and active navigation. The initial browser run flagged cancelled lazy-image requests when leaving pages. The test now treats Chrome-aborted image requests as cancellations and verifies that every homepage image decodes before capture.

## Review evidence and PR

Playwright writes full-page home screenshots at 1600, 1440, 768, 390 and 375 px, plus section and secondary-page captures at 1600 px, to `review/screenshots/`. It generates 13 labeled pairs in `review/comparisons/`. Homepage comparisons show the corresponding photographic section and the reference at half width. Legal comparisons normalize both panels to 800 px and show the historical excerpts beside the restored text in the current site's layout. The first axe run measured the mobile footer links at 23.2 px high. A 24 px minimum fixes the targets with less than one pixel of extra height per link at that width. The homepage retains the original palette, section order and images.

The [Restoration CI workflow](../.github/workflows/ci.yml) runs on pull requests and pushes to `main` with Node.js 24 and read-only repository permissions. Download `restoration-review` from the associated [Actions run](https://github.com/durkafloors-cloud/floorsdurka-website/actions/workflows/ci.yml) for the comparison pairs, full-page captures, Playwright HTML report and axe JSON attachments. Review files are excluded from Git and the deployed asset bundle.

The review update passed clean `npm ci`, `npm run check`, `npm run build` and `npm test` locally. All 11 Chromium tests passed against two local Wrangler servers. Coverage includes internal link destinations and fragments, decoded image candidates and favicon, accessibility scans on all five pages and the 404 at 1440 and 390 px, and production and preview crawler metadata. The local release fixture verified that both legal drafts retain noindex metadata and headers and stay outside the sitemap. axe reports include checks that still require human judgment.

[Draft PR #1](https://github.com/durkafloors-cloud/floorsdurka-website/pull/1) tracks the review on `restore/legacy-website-v1`. Production deployment and DNS changes are outside this review.

The user accepted the restored site visually after reviewing it locally. Release preparation for v1.0.0 leaves the accepted site unchanged. The [release checklist](RELEASE-CHECKLIST.md) records visual acceptance and the remaining legal, business copy and Cloudflare checks. Production release still requires explicit approval.

The legal restoration passed `npm run check`, `npm run build` and all 13 Playwright tests locally. The two added tests match the rendered wording against the full archived transcriptions, verify headings, lists and line breaks, and check that the documents contain no active consent controls or third-party embeds. Existing accessibility, routing, network and sitemap tests also passed.
