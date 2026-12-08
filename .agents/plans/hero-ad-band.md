# Ad band in the home hero (T66)

Status: ready
Repository: gamma-theme · Branch: `feature/hero-ad-band` from current `dev`, once the home page revamp (T37), the home doors (T52) and the ad band (T53) are integrated.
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
- [ ] A1 (R1): an ad set in the hero shows every ad band setting group (art, stage except desktop height, copy, backing, frame, foot strip) and its blocks as the section does; the ad band section on the same page renders as on `dev` (compared with captures). Shown by: rendered checks in both languages at 390 and 1440 px.
- [ ] A2 (R2, R3): with an ad and a photograph, from 750 px the ad fills the right column at the hero's height (1024, 1280, 1440, 1920 px), and below 750 px the ad follows the text while the photograph stays the muted background (320, 390 px), in both languages, with no overflow.
- [ ] A3 (R4): with both set, the desktop photograph shows muted behind the text, and with the setting off the text column shows the section's background; phones are the same either way. The heading measures at least 4.5:1 on the muted photograph at each width.
- [ ] A4 (R5): without an ad, the hero matches `dev`'s captures within 1 px at 390, 768 and 1440 px, with and without a photograph.
- [ ] A5 (R6): one `h1` on the page; keyboard order as R6 says.
- [ ] A6 (R7): at 390 and 1440 px in both languages, the LCP element is eager with `fetchpriority="high"` and no other hero image has high priority. Home LCP and Liquid render median with an ad in the hero are no worse than the hero without one on the same build, beyond the run-to-run range (performance-check, 4× and 6× CPU). CLS from the hero is 0.
- [ ] A7 (R8): the labels read as R8 says in both editor languages; key references validate.
- [ ] A8: `npm run check:all` passes.

## Out of scope
- Changing the ad band's own settings, look or behaviour (T53).
- Ads anywhere else in the hero, or more than one ad in it.
- The committed home template: the test ad lives only in a local template that's never committed, as with the ad band's test instance (Q38).

## Decisions
- D1 (Chris, 2026-12-07): on phones an ad follows the text instead of becoming the background; with both set, the photograph stays the phone background.
- D2 (Chris, 2026-12-07): on desktop, with both set, the photograph shows muted behind the text, with a setting to turn that off.
- D3 (Chris, 2026-12-07): in the hero the ad fills the right column at the hero's height; its own desktop height setting doesn't apply there.
- D4: the ad band keeps one implementation shared by the section and the hero (R1), because two copies of its settings and rendering would drift. The shareable rendering and the fill-height mode are built in the ad band branch (T53, its D7, Chris, 2026-12-07), so this branch only uses them.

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
Not started.

## Review
No review yet.

## References
- The home page plan, `revamp-home.done.md`: R2 and D5 for the muted phone background.
- The ad band plan, `ad-band.done.md`: its settings (R2), heading block (R3, D6: `_gamma-ad-heading`) and rendering (R4).
