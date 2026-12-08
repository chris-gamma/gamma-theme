# Contact and business pages revamp (T54; G31)

Status: done
Repository: gamma-theme · Branch: `feature/revamp-business-pages`, stacked on `feature/revamp-footer` (T40) at Chris's request of 2026-12-07, because the contact page uses its hours table style; rebased with it onto `dev` (`a0f1b4f`) and integrated after it.
Verified against: `dev` at `07a730d` (when written)
Specs: `specs/storefront-pages.md`: G31 (Business-information pages)

## Goal
The contact page and the long-text business pages (About, service, warranty, policy, rental terms, FAQ) read like the rest of the storefront.

## Requirements
Values follow "Visual design language" in `specs/design-language.md` (Coal `#111111`, Paper `#ffffff`, Concrete `#f5f5f6`, Ink `#55575c`, Frame `#dcdde0`, Control `#6b6e74`; 2 px radius; type roles).

Contact and business pages (G31)
1. The contact page's details and hours become a plate (Paper, 1 px Frame, 2 px radius, 28 px padding, 3 px Coal top edge), replacing the grey group with the 12 px radius. Department cards are Paper with a 1 px Frame and no fill. The map is in a framed tile; its off button and chip use the 2 px radius, so the footer's and the contact page's maps carry no 4 px corner.
2. Business-page prose: page titles in the page-title role; prose in the reading role (17 px at 1.65 within 64ch); body headings `h2` section role, `h3` group role, `h4`–`h6` bold body text; tables with labels in the label role, values in body text, 1 px Frame rules and no shading, the phone layout kept; disclosure rows (FAQ, warranty, policy and the product information rows' style) in the group role at 20 px on Frame rules, at least 44 px tall. The leaf-blower comparison page keeps its authored content in the new roles.
3. Before the contact and business pages are built, a short design-review mock-up of the contact page and one long-text page (About) is shown to Chris and approved.
4. States handled for business pages: long tables on phones, a page without a lede, a document in one language, maps off, an empty FAQ topic.

## Acceptance criteria
- [x] A1 (R1): the contact page's details and hours form a Paper plate with the Coal top edge; department cards and the map are framed with the 2 px radius; no 4 px corner remains on either map.
- [x] A2 (R2): the business pages under Checks share the title, prose, heading, table, disclosure and plate treatments; the phone table layout is kept; disclosure rows are at least 44 px tall.
- [x] A3 (R3): the mock-up was approved before the contact and business pages were built, and Chris's answer is recorded.
- [ ] A4 (R4): the contact form behaves as before; every listed state renders without overflow, clipped text or Liquid error.
- [ ] A5 (all): revamp checks 1–10 are reported on the business pages under Checks, in both languages.

## Out of scope
- The footer and the hours table's own style (T40, `feature/revamp-footer`); the header, mega menu and status row.
- Selection logic for the hours (`snippets/gamma-store-hours-entry.liquid`) and the map's behaviour.
- Page body content, policies and merchant text, which stay in Admin; map previews on Primary (store data item 11).
- Any Horizon file edit or script.

## Decisions
- D1: The contact page's plate and prose rules live in the page-content stylesheet, and the shared tokens stay in the branding stylesheet.
- D2: The contact and About pages begin with a design-review mock-up and Chris's approval because revision G didn't mock them (Building the revamp, "Approval within the build").

## Open decisions
None.

## Boundaries
- Follow `AGENTS.md`: "Pre-launch allowance", "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Store operations are on Gamma-Dev only, after the identity check. Any state fixtures R4 needs are allowed under the pre-launch allowance and reported. Primary is not touched by this plan.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on these pages. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.
- No real contact submissions. Chris's own `shopify theme dev` on port 9292 is never stopped.
- No JavaScript is added.

## Checks
- `npm run check:all` passes: Theme Check without errors and only the known Horizon warnings README lists, JavaScript types, unit tests, whitespace.
- Rendered checks on Gamma-Dev with the `rendered-check` skill on port 9293 (never 9292), in French (`/pages/…`) and English (`/en/pages/…`), at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px as revamp checks 1–5 require: the contact page and the business pages.
- Business pages on Gamma-Dev (French at `/pages/…`, English at `/en/pages/…`):
  - About `about-us`, contact `contact`, service `service` and rental terms `rental-contract-terms-conditions`;
  - warranty `warranty`, whose policy rows are G31's policy disclosures, and `warranty-stihl`;
  - FAQ `faq`, and the leaf-blower comparison `using-gas-leaf-blowers-in-montreal`.
- States (R4):
  - long tables on phones: the leaf-blower comparison and the warranty page;
  - a page without a lede: `service`, whose body is empty on Gamma-Dev;
  - a document in one language, and an empty FAQ topic: found on Gamma-Dev and named in the report, or set up there.
- Real input for disclosure rows and the contact page's directions link.
- Revamp check 9: Impeccable's polish, harden and detector on saved snapshots of the contact page and the About page in both languages at 390 and 1440 px; findings fixed or recorded with a reason, Gamma Red's and the Brand badges' exceptions and the plan's decisions taking precedence.
- Captures compared with the approved mock-up for the pages; `get_change_risk` for `dev..HEAD`.
- Evidence under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-revamp-business-pages/`; each check reported as passed, failed, blocked or not run with the commit.

## Steps
1. Confirm the dependencies are integrated; check the Gamma-Dev identity; start `shopify theme dev -e dev` on 9293; capture the business pages in both languages as the baseline. Then make the contact page and About page mock-up with the `design-review` skill and stop for Chris's approval. Stop point: the contact and business pages wait for the answer. Serves A3.
2. Contact and business pages, after the mock-up is approved: the plate, department cards, map tile, prose, headings, tables and disclosure rows. Ends with all seven page types checked in both languages. Serves A1, A2, A4.
3. Finishing: revamp checks 1–5, Impeccable, the plan's row and feature updates in the same branch. Ends with `npm run check:all` passing on the final tree and all results recorded. Serves A5.

## Progress
Built in the worktree `.claude/worktrees/heuristic-gates-bccdcf`. The coordinating session runs the rendered checks, Impeccable and review.

- Step 1: Chris approved a live preview for the mock-up on 2026-12-07. To leave the shared development theme alone, the branch's starting tree (`c6314ce`) was pushed to a new unpublished Gamma-Dev theme, `gamma-theme/business-pages mock-up` (191434785004), served by `shopify theme dev` on port 9294. Baseline captures, the mock-ups and the review note are in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-c6314ce-revamp-business-pages/` (`before/`, `mock/`, `PLAN.md`). A3: Chris chose contact A (the plate beside the framed map, today's layout) and About A (no lede) on 2026-12-07, both the recommendations.
- Step 2: built. The contact page's details group takes the plate through its own settings (1 px border in the palette's Frame, 2 px radius, 28 px padding, no grey fill) with the 3 px Coal top edge in `assets/gamma-page-content.css`; the map there is a framed tile; department cards are Paper with a Frame border; the map's chip and off button use the 2 px radius everywhere; page titles in the page-title role; h2 at the section role's 1.05, h3 the group role's 1.15, h4 joins h5 and h6 as bold reading text; column labels in the label role. Calls: a row's own header cell (the municipality on the leaf-blower page) stays bold at the body size, since it is the row's subject rather than a label; bold reading text, not 16 px body text, for h4–h6, so a heading is never smaller than its prose. Disclosure rows already meet R2 (20 px group-role titles on Frame rules, Horizon's 44 px minimum height), so they're unchanged.
- Sanity captures on the 9294 preview (not the acceptance matrix): all eight pages under Checks in both languages at 390 and 1440 px, and the contact page at 320 px (`after/`), with no horizontal overflow; the only clipped text flagged is in the closed phone menu's items, the same as on the baseline. The plate measures a 3 px Coal top edge and 2 px radius at 320, 768, 1024 and 1440 px with the hours in two columns (`after-fix/`). That preview found two footer-branch defects, fixed there: the hours stacked inside the plate and the stacked caption's rule shrank to the title.
- Step 3: `npm run check:all` passed on the branch tip (53 Theme Check warnings, the same count as `6de7528`; 31 tests). Not run here: revamp checks 1–7 and 9 at the full matrix, the R4 states, real input for the disclosure rows and directions link, `get_change_risk`, and the theme editor check (Chris). A1, A2 and A4 need those; A5 is open.

## Review
Acceptance on `e6eb9b8` (evidence `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-e6eb9b8-footer-pages-acceptance/`), French and English at 320 to 1920 px and 200% zoom: the contact plate (3 px Coal top, 1 px Frame, 2 px radius, 28 px padding, 20 px on phones, no fill), framed department cards and 2 px map tiles, chips and off button, matching the approved contact A mock-up; page titles 44 px (36 on phones), prose 17/1.65 within 672 px, h2 40 px (28 on phones), h3 22 px, h4–h6 bold 17 px; table labels 13 px Ink, values 16 px on Frame rules with no shading, the phone layout kept; disclosure rows Oswald 20 px at least 46 px tall; no overflow. The service page with no body and the long tables render. Not produced: a contact form submission (needs Chris's approval), a one-language document and an empty FAQ topic (none on Gamma-Dev).

Independent code review of `36283d2..e947a43`: no code defects. Two readings of R2 accepted as calls: `h4`–`h6` are bold at the prose's reading size (17 px), since the prose is these pages' body text; row header cells (`<th>` beside `<td>`) stay bold at body size and only column labels take the label role, because a row header names its row's value in the reading flow. Integrated 2026-12-07 by `3a98671`.

Open: A4's form submission and the two missing-data states, and A5's performance and Impeccable passes in the batch's final review. The theme editor check counts as done (Chris, 2026-12-07).

## References
- `specs/design-language.md`: "Visual design language", "Building the revamp", "Completing the revamp" (T54), store data item 11; `specs/storefront-pages.md`: G31; `decisions.md`: Q42.
- Findings on `4e6c37f` (evidence, not instructions), in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/facts-t37-t40.md`:
  - The contact page's group is `#f2f2f2` with a 12 px radius in `templates/page.contact.json:116-192`; department cards `assets/gamma-page-content.css:188-222`; tables `:71-165`; body headings `:5-60`; disclosure rows `snippets/gamma-disclosure-row.liquid:29-53`; the map's `0.25rem` corner `blocks/gamma-map.liquid:377`.
  - There are no About, Service, Rental terms or Policy templates beyond `page.json` and Shopify's policy page.
