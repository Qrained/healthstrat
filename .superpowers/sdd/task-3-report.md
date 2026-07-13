# Task 3 Report: Replace Generic Pages With Fixed Globals

## Status

Implementation complete with the expertise-array review fix verified below.

## Scope Completed

- Removed the `Pages` import and active collection registration from `cms/src/payload.config.ts`.
- Kept active collections limited to `Users` and `Media`.
- Registered these ten fixed Globals:
  - `site-settings`
  - `home-page`
  - `about-us-page`
  - `our-expertise-page`
  - `healthcare-strategy-and-transformation-page`
  - `clinical-governance-and-quality-page`
  - `nursing-and-workforce-development-page`
  - `innovation-and-design-thinking-page`
  - `education-and-training-page`
  - `contact-us-page`
- Expanded Site Settings into the required Header, Mobile Navigation Or Contact Panel, Footer, Contact Details, and Form Messages tabs.
- Added fixed section tabs for Home, About Us, Our Expertise, five service pages, and Contact Us.
- Added the shared service Global factory and five separately labelled service Global registrations.
- Used fixed current row counts for all uniform visible lists, including the required Home, About leadership, service strength, achievement, audience, reason, and expertise-card counts.
- Kept service expertise cards as fixed `items` arrays and enforced each nested `includes` count through row-aware validation against the service-specific `includeCounts`.
- Added published-or-authenticated read access, authenticated writes/version reads, drafts, and a 20-version limit to every fixed Global.
- Added no editable route fields, blocks, generic slots, legacy HTML, DOM-indexed fields, or page-builder fields.
- Regenerated `cms/src/payload-types.ts` and the Payload admin import map.

## TDD Evidence

1. Extended `scripts/test-payload-schema.mjs` before production edits.
2. Ran `node scripts/test-payload-schema.mjs` and observed the expected failure because `Pages` was still imported and registered.
3. Implemented the fixed Globals and registration; the schema test passed.
4. TypeScript rejected the brief's `maxPerDoc` property for Global versions.
5. Updated the test first to require Payload 3.85.2's supported Global equivalent, `max: 20`, and observed the expected failure.
6. Updated the Global definitions; the schema test passed again.

## Verification

- `node scripts/test-payload-schema.mjs`: pass (`payload schema ok`).
- `npm run cms:types`: pass; Cloudflare and Payload types generated.
- `npm exec payload generate:importmap` from `cms`: pass; import map written.
- Isolated TypeScript compile of every file under `cms/src/globals`: pass.
- `git diff --check` for owned source files: pass.
- Generated Payload types contain interfaces and registry entries for all ten required Globals.
- Source scan confirms no editable route, generic block, editable-region, or legacy HTML fields in active Global config.

## Concerns

- The task brief specifies `versions: { drafts: true, maxPerDoc: 20 }`, but installed Payload 3.85.2 defines Global retention as `max`, not `maxPerDoc`. The implementation uses the supported semantic equivalent `versions: { drafts: true, max: 20 }`; using `maxPerDoc` fails TypeScript.
- The exact command `npm --prefix cms exec payload generate:importmap` failed because Payload searched for a TypeScript config from the repository root. Running the same generator from the `cms` package directory succeeded.
- Deploy-hook behavior and idempotent fixed-Global seeding are not introduced here; they belong to later tasks in the approved implementation plan.

## Review Fixes

- Removed the obsolete `seed:healthstrat` package command.
- Quarantined `cms/src/scripts/seed-healthstrat.ts` as an inert module with no `pages` collection operations; the fixed-Global seed remains owned by Task 5.
- Replaced the shared `1-12` expertise include limits with per-service `includeCounts` derived from the canonical defaults.
- Kept service expertise `items` as fixed arrays and added service-specific `includeCounts` for exact nested validation.
- Extended `scripts/test-payload-schema.mjs` to reject an active generic Pages seed, reject broad include limits, require exact count mapping in the factory, and compare every service's configured counts with its defaults.
- Regenerated `cms/src/payload-types.ts`; the Payload import map required no changes.

## Review Verification

- `node scripts/test-payload-schema.mjs`: pass (`payload schema ok`).
- `npm run cms:types`: pass; Cloudflare and Payload types regenerated.
- `npm exec payload generate:importmap` from `cms`: pass (`No new imports found, skipping writing import map`).
- `npx tsc --project cms/tsconfig.json --pretty false`: pass with no diagnostics.

## Fixed Expertise Array Review (2026-07-14)

- Restored `expertiseCards.items` as a Payload array with service-level `minRows` and `maxRows` both set from `expertiseItemCount`.
- Removed generated `card1`, `card2`, and other position-indexed schema fields.
- Kept one `includes` array field in the expertise-card row schema and validated its exact length from `includeCounts` using the numeric parent row index in Payload's validation path.
- Added schema regression assertions for the fixed parent array, absence of numbered card fields, row-indexed exact include validation, and each service's canonical expertise-card count.
- Regenerated `cms/src/payload-types.ts`; generated service types now expose `expertiseCards.items` arrays with no numbered card properties.

### Fix Commands And Results

- `node scripts/test-payload-schema.mjs`: pass (`payload schema ok`).
- `npm run cms:types`: pass; Cloudflare and Payload types regenerated.
- `npm exec payload generate:importmap` from `cms`: pass (`No new imports found, skipping writing import map`).
- `npx tsc --project cms/tsconfig.json --pretty false`: pass with no diagnostics.

## Files

- Modified `cms/src/payload.config.ts`
- Modified `cms/src/globals/SiteSettings.ts`
- Created `cms/src/globals/HomePage.ts`
- Created `cms/src/globals/AboutUsPage.ts`
- Created `cms/src/globals/OurExpertisePage.ts`
- Created `cms/src/globals/ContactUsPage.ts`
- Created `cms/src/globals/createServicePageGlobal.ts`
- Created five files under `cms/src/globals/services/`
- Modified `scripts/test-payload-schema.mjs`
- Regenerated `cms/src/payload-types.ts`
- Regenerated `cms/src/app/(payload)/admin/importMap.js`
