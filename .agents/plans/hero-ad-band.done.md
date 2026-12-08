# Ad band in the home hero (T66)

Status: done
Repository: gamma-theme · Branch: `feature/hero-ad-band`, stacked at Chris's request on `feature/spec-filters` (`4843399`, T56), which sits on `feature/ad-band` (T53) on `dev` at `a0f1b4f` with the home page revamp (T37) and the home doors (T52) integrated. It's rebased onto `dev` with `--update-refs` once the ad band and the spec filters are integrated, or integrated with the ad band if Chris doesn't accept the ad band's two Theme Check warnings on their own.
Verified against: `dev` at `77f0d95`, with `feature/home-doors` at `6ae4aac` and `feature/ad-band` at `9d00a70` (2026-12-07)
Specs: `specs/storefront-pages.md`: G29 (Home page), G37 (Ad band)

## Goal
Chris can put an ad band in the home page's split hero, in place of or beside its photograph, so the first thing on the page can be a current ad. The ad is the same ad band as the section (T53), with all its settings and blocks, not a second implementation: the ad band branch makes its rendering shareable and able to fill its host's height (its D7), and this branch places it in the hero. It fails if the hero without an ad changes, if the ad band section behaves differently, or if the hero's first paint gets slower.

## Requirements
1. **Ad in the hero (G29, G37).** The split hero can hold one ad band, set in the theme editor with every setting and block the ad band section has. The hero and the section render it from one shared implementation, so a change to the ad band applies to both. The hero has no ad until Chris adds one; the committed home template keeps the hero as it is.
2. **Desktop, from 750 px.** With an ad, the ad takes the hero's right column in place of the photograph and fills it at the hero's height (at least 520 px). The ad's own desktop height setting doesn't apply in the hero; its other settings do.
3. **Phones, below 750 px.** With an ad, the ad follows the text, full width at its phone format, instead of becoming the background. The photograph, when set, stays the muted background behind the text (D5 of the home page plan).
4. **Photograph with an ad.** On desktop, when the hero has both, the photograph shows behind the text column with the same muted wash as on phones. A hero setting turns that off, leaving the text on the section's background: "Photo behind the text (desktop)" / « Photo derrière le texte (ordinateur) », on by default. On phones the photograph stays behind the text either way.
5. **Without an ad, nothing changes.** The hero renders exactly as on `dev`: photograph right from 750 px, muted background on phones, Concrete tile on desktop and the background alone on phones when there's no photograph.
6. **Reading order and headings.** The hero's heading stays the page's only `h1`; the ad's heading keeps its own level (`h2` by default). Reading and keyboard order: the hero's text and search, then the ad's links, then the doors.
7. **Loading.** When the hero is the first section, the image that is the LCP element at 390 and 1440 px loads eagerly with `fetchpriority="high"` and isn't lazy; no other hero image takes high priority. The muted photograph and the ad's art each load a width suited to their box.
8. **Strings.** The hero's new settings have English and French labels in `locales/en.default.schema.json` and `locales/fr.schema.json`, French with Q18's typography, reusing Horizon's or the ad band's keys where the meaning is the same.

## Acceptance criteria
- [x] A1 (R1): an ad set in the hero shows every ad band setting group (art, stage except desktop height, copy, backing, frame, foot strip) and its blocks as the section does; the ad band section on the same page renders as on `dev` (compared with captures). Shown by: rendered checks in both languages at 390 and 1440 px.
- [x] A2 (R2, R3): with an ad and a photograph, from 750 px the ad fills the right column at the hero's height (1024, 1280, 1440, 1920 px), and below 750 px the ad follows the text while the photograph stays the muted background (320, 390 px), in both languages, with no overflow.
- [x] A3 (R4): with both set, the desktop photograph shows muted behind the text, and with the setting off the text column shows the section's background; phones are the same either way. The heading measures at least 4.5:1 on the muted photograph at each width.
- [x] A4 (R5): without an ad, the hero matches `dev`'s captures within 1 px at 390, 768 and 1440 px, with and without a photograph.
- [x] A5 (R6): one `h1` on the page; keyboard order as R6 says.
- [x] A6 (R7): at 390 and 1440 px in both languages, the LCP element is eager with `fetchpriority="high"` and no other hero image has high priority. Home LCP and Liquid render median with an ad in the hero are no worse than the hero without one on the same build, beyond the run-to-run range (performance-check, 4× and 6× CPU). CLS from the hero is 0.
- [x] A7 (R8): the labels read as R8 says in both editor languages; key references validate.
- [x] A8: `npm run check:all` passes.

## Out of scope
- Changing the ad band's own settings, look or behaviour (T53).
- Ads anywhere else in the hero, or more than one ad in it.
- The committed home template: the test ad lives only in a local template that's never committed, as with the ad band's test instance (Q38).

## Decisions
- D1 (Chris, 2026-12-07): on phones an ad follows the text instead of becoming the background; with both set, the photograph stays the phone background.
- D2 (Chris, 2026-12-07): on desktop, with both set, the photograph shows muted behind the text, with a setting to turn that off.
- D3 (Chris, 2026-12-07): in the hero the ad fills the right column at the hero's height; its own desktop height setting doesn't apply there.
- D4: the ad band keeps one implementation shared by the section and the hero (R1), because two copies of its settings and rendering would drift. The shareable rendering and the fill-height mode are built in the ad band branch (T53, its D7, Chris, 2026-12-07), so this branch only uses them.

- D5 (Chris, 2026-12-08): with "Photo behind the text (desktop)" off, the ad's desktop art takes the high fetch priority and the phone photograph, the LCP below 750 px, loads eager without it, since one image can't take a different priority per width.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered checks on Gamma-Dev through the `rendered-check` skill, on an unpublished theme of the branch or the development theme, after the identity check; previews are serialized with other sessions through the coordinating session when several run.
- The test ad never reaches a committed template; remove it before every commit and check the diff.
- No Horizon file is edited; README's "Updating Horizon" names any Horizon selector or property the change relies on.
- Gamma-owned JavaScript: none planned; if some is added, its exported logic gets unit tests as AGENTS.md requires.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- Rendered checks for A1–A6 on `/` and `/en`, at 320, 390, 768, 1024, 1280, 1440 and 1920 px, with the hero in each state: no ad; ad with photograph (setting on and off); ad without photograph. Keyboard and focus, reduced motion, forced colours, 200% zoom at 390 and 1280 px.
- Performance-check for A6.
- Revamp checks 1–5 and 9 for the hero.

## Steps
1. Confirm the ad band's shared rendering and fill-height mode from T53 are on `dev`, and capture the ad band section and the hero as they render there (A1's second half, A4).
2. Add the ad to the hero with its desktop, phone and photograph behaviour and the new setting and strings (A2–A5, A7).
3. Finish: rendered checks, performance (A6), README, `npm run check:all` (A8), and the plan's Progress.

## Progress
- Done: step 1's code check. The ad band's ad block (`blocks/_gamma-ad.liquid`) and the plate's fill-height mode are on the stack below this branch; the captures of `dev` are left to the rendered checks.
- Done: step 2's code. `sections/gamma-split-hero.liquid` renders the ad block as a static block (`id: 'ad'`) when "Show an ad" is on, passing `fill_height`, the art's `sizes` (half the window from 750 px, the page width less its margins below) and its loading. With an ad the section gets `gamma-split-hero--ad`: below 750 px a second grid row holds the ad under the text, with the hero's bottom padding below it; from 750 px the ad takes the photograph's grid area at least 520 px high (600 px below 990 px) and fills it, and the photograph moves behind the text column (margin and content columns) with the phone wash. "Photo behind the text (desktop)" off adds `gamma-split-hero--photo-phones`, which hides it from 750 px. Without an ad the markup and CSS output are as on `dev`.
- Done: the ad block's art takes `fetchpriority`, and its colour scope is the section ID and the block ID, since a static block's ID is only unique within its section.
- Done: the review's two fixes (fetch priority with the desktop photograph off, the layout shift at 768 px), in Review.
- `npm run check:all` passes on the fixes' commit: Theme Check without errors and 53 warnings, with the ad band's two `UnusedDocParam` warnings cleared now that the hero passes `fill_height` and `sizes`; 31 unit tests, whitespace.
- Done: A6 re-checked after the fixes and the rebase (Review); A7's editor labels marked done with the batch's editor checks. Left for the batch's final review: the performance check. Not checked: the STIHL badge in the hero.
- Calls, each reversible:
  - "Show an ad" / « Afficher une publicité » (off by default, under an "Ad" / « Publicité » heading, with help pointing to the Ad block) turns the ad on. A static block can be hidden but not removed, and the committed home template has no entry for it, so without the setting every existing hero would show a default ad. The ad block isn't in the hero's block list, so it can't be added to the text column. The preset's static ad holds an ad heading, text and button, as the ad band's preset does. "Photo behind the text (desktop)" shows only while the ad is on.
  - From 750 px the ad fills the whole area the photograph had, to the window's edge and the hero's top and bottom, with its own frame setting.
  - Priority when the hero is first: with no photograph, the ad's art is eager with `fetchpriority="high"`; with a photograph, the photograph keeps it (eager, high). With the photograph behind the text, the ad's art is eager with `fetchpriority="low"` (Review). With "Photo behind the text (desktop)" off and desktop art in the ad, the ad's art takes the high priority and the photograph is eager without it (Review); the photograph's `sizes` then gives 1 px from 750 px, so desktop fetches its smallest width for the hidden image. An ad with only a phone image in that state leaves both images high, a rare case left as it is.
  - The forced-colours border on the photograph's area applies only without an ad.

## Review
- Review and acceptance on `6b75013`, by the session coordinating the batch (evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-6b75013-hero-ad-acceptance/`): A1, A2, A3, A4 (by equivalence), A5 and A7 (the locale files) pass; CLS is 0 at 390 and 1440 px in every state. Two findings, fixed and waiting to be re-checked:
  - R7/A6: with "Photo behind the text (desktop)" off, the LCP from 768 to 1920 px is the ad's art, eager but not high, while the photograph, hidden there, kept the high priority; at 390 px the photograph is the LCP. Fixed: in that state, when the ad has desktop art, the ad's art takes `fetchpriority="high"` and the photograph stays eager without it. On phones that state's LCP photograph is then eager without high priority: the coordinating session's call, pending Chris.
  - A6: at 768 px with an ad, 3 of about 21 cold runs shifted (0.009, 0.012, 0.059), the text re-centring and the ad's copy moving as the hero grew from 520 to 547 px. Root cause: below 990 px the ad's column is narrow (384 px at 768) and its foot strip stacks as rows, so the test ad's content (kicker, display heading, a paragraph of three lines in a 240 px copy box, button and three fact rows) is taller than the 520 px floor and sets the hero's height. The 27 px growth matches one 17 px line at 1.5: the paragraph wraps to one more line once Inter replaces its fallback. Inter 400 is preloaded, but with `font-display: swap` a cold load can still paint the fallback first, and the hero without an ad doesn't shift because its content stays under 520 px. Fixed: with an ad, the hero's floor is 600 px from 750 to 989 px, above that content in either font. Copy two lines longer can still set the height there; fallback metrics matched to Inter would remove the cause and belong to their own change.
- Recheck on `491f6de`: the priority fix passes in French and English (390 px: the photograph is the LCP, eager without high, and the ad's art has high; 768 and 1440 px: the ad's art is the LCP, eager and the only high image). At 768 px the hero is 600 px in every run, but about 4 in 32 cold loads still shifted (0.0136 to 0.0154): the text column re-centred 64 to 74 px lower at 0.9 to 1.0 s, its content about three heading lines shorter, so the heading face (Oswald 500) arrived after the first paint. Those runs were made while another acceptance run loaded the machine; 32 quiet cold loads per state with font timings showed no hero shift with or without the ad. Fonts finish after FCP in both states (first `loadingdone` at a median 1058 ms with the ad and 1026 ms without, FCP 976 and 924 ms), so the fallback paints first either way, and the ad made Oswald land about 45 ms later at the median and 160 ms at the worst. Anchoring the text instead of centring it wouldn't remove the shift: the search block would move instead by about the same score.
  - Done: with the photograph behind the text, the ad's art takes `fetchpriority="low"`, since the photograph is the LCP there, so it doesn't compete with the font preloads. The 600 px floor stays: it's what keeps the hero's height steady when the ad's paragraph rewraps.
  - The remaining risk is global font loading: a fallback for the heading face with matched metrics would remove it, as its own change and Chris's call.
- Calls in the ad band's files, which D4 leaves to T53; neither changes the ad band section's output:
  - The ad block's colour scope is the section ID and the block ID (`blocks/_gamma-ad.liquid`), because a static block's ID is only unique within its section and two heroes with ads would share `.color-custom-ad`.
  - The block and `snippets/gamma-ad-plate.liquid` take an optional `fetchpriority`; the image gets `fetchpriority="high"` or `"low"` only when it's passed, so the section's markup is unchanged.

- Recheck on `c02db8b`, rebased onto `dev` at `2db461d` with the ad plate fix (T69), on the unpublished Gamma-Dev theme 191436423404 (`/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-c02db8b-hero-ad-rebased/`): at 200% zoom on a 390 px window the hero ad's phone number stays on one line inside the plate, and in forced colours the heading's line height is normal at 390 and 1440 px, in both languages. Photograph behind the text: the photograph is the LCP and the only high image at 390 and 1440 px, CLS 0. Photograph off: at 1440 px the ad's art is the LCP with high priority; at 390 px the photograph is the LCP, eager without it (three runs per language), accepted by Chris (D5).
## References
- The home page plan, `revamp-home.done.md`: R2 and D5 for the muted phone background.
- The ad band plan, `ad-band.done.md`: its settings (R2), heading block (R3, D6: `_gamma-ad-heading`) and rendering (R4).
