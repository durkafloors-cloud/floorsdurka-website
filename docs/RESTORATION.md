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

The recovered CSS includes Arvo and Josefin Sans declarations. The recovered Arvo regular and bold files are Latin subsets. Fontconfig inspection showed the extra Arvo cache file contains only a small Latin set and lacks the Polish extended letters advertised by the recovered CSS. The site uses the locally bundled Fontsource Arvo regular and bold. Its package includes the SIL Open Font License 1.1 and Latin faces. Letters absent in Arvo, including ą, ć, ę, ł, ń, ś, ź and ż, fall back to Georgia or the system serif and can have slightly different metrics. The redistribution notice is shipped with the fonts. No recovered builder CSS, icon fonts or scripts are used.

## Content and layout decisions

- The offer and contact pages use verified text and contact details in inferred layouts. The briquette “Informacje” button goes to `/oferta#brykiety` and “Szczegóły” goes to `/kontakt`. The hero links go to the corresponding offer and contact pages. Promotions and advice link to the original email address.
- Normalized spacing, capitalization, punctuation and the dash-separated oak sizes. Corrected “pozawala” to “pozwala” and “pełnych auta” to “pełnych aut”. Replaced “Nazwa Strony” in the footer copyright with “Floors Zbigniew Durka” and retained the year shown in the reference. The body copy uses “Nesto” and the collage says “Nestro”. Confirm the intended product spelling.
- Desktop comparisons show close section placement, hero photo framing and card composition. Typeface metrics and revised punctuation affect line wraps and the title width. The hero subtitle uses a darker green for readability. Footer links and contact details use white for contrast. The recovered images and crops preserve the compositions but differ in compression and sharpness. The briquettes frame is mid-section, while the full reconstructed section includes the padding visible in captures 39 and 42.
- The header retains Home, Oferta and Kontakt. The unknown social and search controls, legacy editor button and floating back-to-top control are omitted. On narrow screens the navigation stays visible and the multi-column sections stack. There were no mobile reference captures.
- Legal screenshots preserve the visible historical wording, including references to analytics, cookies, profiling and data sharing. The original Google link target is unverified and there is no evidence about text below the final visible lines of either document. Public route drafts use a conspicuous review label and contain release review notes. Their original legal copy stays in this repository under `docs/legacy/`.

## Release review

The owner should approve the copy, photo crops and product names. Before publication, replace the legal drafts with approved texts informed by the actual Cloudflare request logs and settings, Gmail and telephone correspondence, retention, recipients, transfers and data rights processes. The application uses no analytics, nonessential cookies, external embeds or forms. Hosting and correspondence can still involve processing personal data.

Confirm the actual Worker name, existing bindings, routes and production branch in the Cloudflare dashboard before connecting or updating Workers Builds. The supplied repository had no Worker config. Local preview passes a temporary Worker name. Default builds block indexing and omit sitemap URLs. A production-only `PUBLIC_SITE_RELEASE=true` setting adds canonical public pages to the sitemap. Legal drafts stay excluded pending approval. See [Workers branch configuration](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) and [Static Assets routing](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/).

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

Local evidence is in `review/screenshots/` and `review/comparisons/`. The comparison pairs show the reference on the left and the 1600 px preview on the right, scaled equally. Chrome captures are available for the five requested widths and for each secondary page. These are local review files excluded from Git and `dist/`.

The local draft body is in `review/DRAFT-PR.md`. The initial repository lookup failed. After access was restored, GitHub confirmed write access to `durkafloors-cloud/floorsdurka-website` and the owner confirmed that Cloudflare Workers Builds uses `main` for production. The review branch is `restore/legacy-website-v1`.
