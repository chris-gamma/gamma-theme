# YouTube product videos render again (T72)

Status: in review
Repository: gamma-theme · Branch: `fix/youtube-video-tag` from current `dev`
Verified against: `dev` at `3928271` (2026-12-11)
Specs: `specs/products.md`: requirement 5 of the product media feature (native controls, privacy-enhanced embeds); `specs/storefront-pages.md`: G27's accepted limitation that this row fixes

## Goal
A YouTube video added as product media renders nothing but "Liquid error (snippets/video line 112): external_video_tag does not support String" in the product gallery, found on Gamma-Dev's first YouTube fixture during the product page revamp (T38). The cause is Gamma's change from `266658c`: it turns the URL that `external_video_url` returns into a plain string to swap in `youtube-nocookie.com`, and `external_video_tag` only accepts a media object or the value `external_video_url` returns. Customers should see the player again, still on the privacy-enhanced host with the same player parameters. It fails if the player loads from `www.youtube.com`, loses a parameter, or if Vimeo or uploaded videos change.

## Requirements
1. A YouTube product video renders its player with no Liquid error, from its poster (click to play) and, where a caller sets autoplay, straight away.
2. The player's address uses `https://www.youtube-nocookie.com/embed/` and keeps every parameter Shopify generates today for that call (autoplay, loop and playlist, mute, controls, enablejsapi); the iframe keeps Shopify's attributes (title from the video's alt text, `allow`, `data-video-type="youtube"`).
3. Pausing still works: moving to another gallery slide pauses the YouTube player, as `specs/products.md` requirement 5 describes.
4. Vimeo product videos, uploaded videos and videos from a URL setting (the video block and section) render exactly as on `dev`.
5. The change stays inside the existing `Gamma:` comment's lines in `snippets/video.liquid`; the comment says what the code does now.

## Acceptance criteria
- [x] A1 (R1, R2): on Gamma-Dev's `t38-fixture-variant-specs` product, French and English, at 390 and 1440 px, the YouTube slide has no "Liquid error" text in the rendered page; clicking its poster with real input inserts one iframe whose `src` starts with `https://www.youtube-nocookie.com/embed/` and whose query has the same parameter names and values as Shopify's own URL for that video (captured on `dev` by rendering `external_video_url` alone, or from the filter's documented output), with `data-video-type="youtube"`, a `title` and `allow`. Shown by: the `rendered-check` skill, the page HTML and the iframe's attributes.
- [ ] A2 (R3): with the YouTube player revealed, moving to another slide by the gallery's control or keyboard sends the pause command (observed by a `postMessage` spy on the iframe's window or the player's state); no new console error. Shown by: `rendered-check` interaction.
- [x] A3 (R4): the fixture's other media (images, its uploaded video or 3D model where present) and a Vimeo product video if Gamma-Dev has one render the same markup as on `dev`; if no Vimeo product video exists on Gamma-Dev, the diff shows the Vimeo branch untouched and that is recorded instead. Shown by: diff and rendered HTML compared with `dev`.
- [x] A4 (R5): the diff touches only the YouTube external-video lines of `snippets/video.liquid`, under a `Gamma:` comment. Shown by: `git diff dev...`.
- [x] A5: `npm run check:all` passes with no new Theme Check finding.

## Out of scope
- Videos from a URL setting (they already build their own iframe and use the privacy-enhanced host).
- Consent behaviour of either provider and any CHANGELOG entry (the Unreleased section is written at release time).
- Other Horizon video behaviour.

## Decisions
- D1: Keep Shopify generating the iframe from the value `external_video_url` returns, then swap the host in the generated markup, because that keeps Shopify's attributes and parameters without duplicating its iframe. Building the iframe by hand is the fallback only if the generated markup doesn't contain the expected `https://www.youtube.com/embed/` address (record it in Progress if so).

## Open decisions
None.

## Boundaries
- `AGENTS.md`: Store access, Pre-launch allowance and Branches and commits apply. Rendered checks run on Gamma-Dev's development theme only, after the identity check, on a port other than 9292.
- No store data changes; the fixture product already exists on Gamma-Dev.

## Checks
- `npm run check:all` passes.
- `rendered-check` on Gamma-Dev: A1–A3 at 390 and 1440 px in French (`/products/t38-fixture-variant-specs`) and English (`/en/products/t38-fixture-variant-specs`), with the `dev` render as the baseline.

## Steps
1. Change the YouTube external-video lines in `snippets/video.liquid` per D1 and run the local checks (A4, A5).
2. Render the fixture on Gamma-Dev on `dev` and on the branch; check A1–A3.

## Progress
Implemented in `339710d`; ready for integration once Chris settles F1 below.
- D1 held: Shopify's tag contains `https://www.youtube.com/embed/`, so swapping the host in the generated markup works; no hand-built iframe.
- `npm run check:all` passed on `339710d` (Theme Check 52 warnings, the known Horizon count, no errors; 59 tests).
- Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-11-339710d-youtube-video-tag/`.
- A1: on `dev` the fixture shows the Liquid error three times per page (gallery, its second copy and the zoom dialog); on the branch none, in French and English. A real poster click at 390 and 1440 px in both languages inserts one iframe on `www.youtube-nocookie.com/embed/aqz-KE-bpKQ` with autoplay, controls, enablejsapi, loop, mute, playlist, playsinline, rel, modestbranding and origin, `data-video-type="youtube"`, title and allow (`acceptance/*.png`). No `www.youtube.com` in either page.
- A2: starting the 3D model pauses the player: a `pauseVideo` command was recorded at 1440 px in both languages, and at 390 px (French) the YouTube element's `pauseMedia` ran when the model started. Moving slides doesn't pause it; see F1. Closing the zoom dialog wasn't tried.
- A3: apart from the error lines becoming iframes, the branch's HTML equals `dev`'s except per-request tokens (`fr.diff`, `en.diff`), so images and the 3D model are unchanged. Gamma-Dev has no Vimeo or uploaded product video; the Vimeo, uploaded and URL-setting branches are untouched in the diff.
- A4: the diff outside the plan is the YouTube lines of `snippets/video.liquid` under its `Gamma:` comment; both commits are signed.

## Review
Reviewed at `339710d`: no code defects.
- F1: A2 and R3 say moving to another slide pauses the player, but nothing in the theme pauses gallery media on a slide change, for any video type: `assets/media.js` pauses on another media item starting and on dialog close only, which is what `specs/products.md` requirement 5 relies on. The criterion was written wrong; the proposed correction is "starting another gallery media item pauses the YouTube player", which passed. Waiting for Chris. Pausing on slide change would be a new behaviour for its own plan.
- F2: the plan wasn't updated after implementation; fixed in this commit.

## References
- `266658c`, which introduced the host swap.
- Evidence of the error: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-10-870697d-revamp-product-page/` (`detect/snap/fr-fixture-1440.html`).
- Shopify's `external_video_tag` and `external_video_url` filter references on shopify.dev.
