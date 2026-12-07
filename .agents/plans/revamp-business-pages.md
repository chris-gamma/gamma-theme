# Contact and business pages revamp (T54; G31)

Status: draft
Repository: gamma-theme · Branch: `feature/revamp-business-pages` from current `dev`. It starts after the footer revamp (T40, `feature/revamp-footer`) is integrated, because the contact page uses its hours table style.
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
- [ ] A1 (R1): the contact page's details and hours form a Paper plate with the Coal top edge; department cards and the map are framed with the 2 px radius; no 4 px corner remains on either map.
- [ ] A2 (R2): the business pages under Checks share the title, prose, heading, table, disclosure and plate treatments; the phone table layout is kept; disclosure rows are at least 44 px tall.
- [ ] A3 (R3): the mock-up was approved before the contact and business pages were built, and Chris's answer is recorded.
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
Not started.

## Review
No review yet.

## References
- `specs/design-language.md`: "Visual design language", "Building the revamp", "Completing the revamp" (T54), store data item 11; `specs/storefront-pages.md`: G31; `decisions.md`: Q42.
- Findings on `4e6c37f` (evidence, not instructions), in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/facts-t37-t40.md`:
  - The contact page's group is `#f2f2f2` with a 12 px radius in `templates/page.contact.json:116-192`; department cards `assets/gamma-page-content.css:188-222`; tables `:71-165`; body headings `:5-60`; disclosure rows `snippets/gamma-disclosure-row.liquid:29-53`; the map's `0.25rem` corner `blocks/gamma-map.liquid:377`.
  - There are no About, Service, Rental terms or Policy templates beyond `page.json` and Shopify's policy page.
