# Trimming the development plan's decisions and questions

Status: done
Repository: gamma-theme · Branch: `docs/plan-slim-decisions` from `dev` once `docs/plan-slim-features` ([plan-slim-features.done.md](plan-slim-features.done.md)) is integrated

The last of three plans for the development plan, after [plan-agent-setup.done.md](plan-agent-setup.done.md) and [plan-slim-features.done.md](plan-slim-features.done.md).

## Goal
The questions table and the decision log (about 58 KB together) repeat each other and the features: a settled question's long resolution is often restated as a dated decision and again as a feature requirement, and superseded decisions sit beside the ones that replaced them. Each decision should be stated once, briefly, with its reason, and the open questions should be visible at a glance.

## Requirements
1. The questions table splits into "Open questions" (open or partly decided, each naming the row or store task it blocks) and "Settled questions". IDs don't change.
2. A settled question's resolution becomes its answer in one or two sentences; the feature it governs holds the detail.
3. Each decision row becomes one or two sentences with its reason, and keeps its date.
4. A decision row that only restates a settled question is removed, since the question's row holds the answer.
5. A superseded decision row is removed, and the row that replaced it names what it replaced in a few words; this includes the 2026-11-10 and 2026-11-21 rows that made `dev` Primary's published theme.
6. Nothing else changes: open questions keep their substance, every decision's substance survives in a decision row, a settled question or the feature it governs, and links and references to Q IDs elsewhere in the plan still hold.

## Acceptance criteria
- [ ] A1 (R1): both tables exist, every Q ID appears exactly once across them, and each open question names what it blocks.
- [ ] A2 (R2, R3): every settled answer and every decision row is at most two sentences, and every decision row has a date and a reason.
- [ ] A3 (R4, R5): no decision row restates a settled question or survives its replacement; the report lists each removed row and where its rule now lives.
- [ ] A4 (R6): an independent read-only review of the branch against this plan finds no decision lost or changed in meaning.
- [ ] A5: `npm run check:all` passes, `git diff --check dev...HEAD` is clean, every `](#…)` link resolves, and the diff changes only `docs/development-plan.md` and this plan.

## Out of scope
- Settling open questions.
- The features, the branch table and the other sections, which the earlier two plans covered.

## Decisions
- D1: Trim and deduplicate, not only shorten (Chris).
- D2: This comes after the features are reshaped, so a decision row is removed only once the feature it governs states its rule.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Documentation only: no store operation and no other repository.

## Checks
- `npm run check:all` passes, after `npm ci --ignore-scripts` on the Node version in `.nvmrc` where `node_modules` is missing.
- `git diff --check dev...HEAD` is clean.
- A throwaway script outside the repository, removed afterwards: the Q ID count across the two tables (A1) and the anchor check (A5).
- The independent review of A4.

## Steps
1. Split the questions table and shorten the settled answers (R1, R2).
2. Trim the decision log, removing the rows that restate a settled question or were superseded (R3–R5).
3. Run the checks and write the report (A3's list).

## Progress
Steps 1–3 done; both reviews' findings are fixed. Checks pass on the final tree: `npm run check:all`, `git diff --check dev...HEAD`, and the Q ID count and anchor check.

- Review fixes: the 2026-11-21 product-page row is kept for G07's dividers and specification labels, which G07 cites; the 2026-11-12 review row is reduced to the 24 px offer overview titles (G25), and the 2026-11-10 carry-over row names the four items the revamp replaced (G04 items a, b, c and e); Q26's answer keeps the focus ring around a field with a button inside it; the question and feature cells are as they were except Q23's question; the header menu, gate 2 and G07 divider rows give the reasons the plan records (G30's goal, the gate 2 approval, the Gamma Red colour roles). Two rows still state only an effect, because the plan records no reason for them: the 24 px offer overview titles and the Brand badge text (both 2026-11-12). The store data row keeps its original reason.

- The questions split into eight open (Q01, Q06, Q08, Q12, Q13, Q22, Q23, Q34) and 45 settled. Q06 moved to open because its retention and offer-order defaults still await approval; Q18 is settled, since only Shopify's default French was outstanding and T32 applied the overrides. Q23's question now says what the cart does since T33.
- The decision log went from 52 rows to 37. Removed as restating a settled question: the maps row (2026-11-08, Q03 and G17), Q20/Q21 (2026-11-12), Q26 (2026-11-22), the pickup row (2026-11-23, Q19 and G08), the release convention and Q17 rows (2026-11-27, Q17 and Q28–Q30) and the ruleset row (2026-11-30, Q32). Removed as superseded: Horizon 4.3.0 (2026-11-04, by 2026-11-05), MariaDB (2026-11-08, by 2026-11-28), the variant-limited card and campaign presentation row (2026-11-09, by 2026-11-11 and Q15/G19), `dev` as Primary's published theme (2026-11-10 and 2026-11-21, by 2026-11-30), and the original rendering's product page (apart from G07's rows), cards, home, header and footer (2026-11-21, 2026-11-22, 2026-11-23, by the 2026-12-01 gate 2 row and G25–G30). The 2026-12-01 answers row keeps only what Q35–Q41 don't hold.
- `main`'s ruleset note moved from the 2026-11-27 releases row into Q28's answer, the only place left that held it.

## References
- The plan template: `~/.claude/skills/plan-work/plan-template.md`.
