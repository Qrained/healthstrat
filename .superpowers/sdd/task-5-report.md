# Task 5 Report: Safe Seed And Deploy Hook

## Status

DONE_WITH_CONCERNS

## Summary

Implemented a publish-only Cloudflare Pages deploy hook for every fixed Payload Global and added an explicit, non-destructive seed command for the HealthStrat Globals. The seed consumes the canonical `healthstratDefaults`, preserves populated admin content, normalizes canonical arrays to the fixed Global schemas, and imports local images into Media when the source asset is available.

No generic `Pages` collection or generic seed was restored. The seed is an explicit operator command and is not part of the normal CMS deploy scripts, so normal deployments do not overwrite admin content. No secret or hook URL is committed.

## Deploy Hook

- Created `cms/src/hooks/triggerPagesDeploy.ts`.
- `triggerPagesDeploy(args)` returns `{ triggered, reason }`.
- Draft or missing-status changes return without calling `fetch`.
- Missing `CLOUDFLARE_PAGES_DEPLOY_HOOK_URL` returns without calling `fetch`.
- Published changes issue exactly one `POST` to the configured environment URL.
- Network and non-2xx failures are logged and returned as `request-failed`; guarded logging ensures even a logger failure never throws into Payload.
- Added one shared `GlobalAfterChangeHook` adapter that reads the saved document `_status` and returns the document unchanged.
- Attached the adapter to Site Settings, Home, About Us, Our Expertise, Contact Us, and the service Global factory used by all five fixed service pages.

## Seed Safety

- Created `cms/src/scripts/seed-healthstrat-globals.ts` and `npm --prefix cms run seed:healthstrat-globals`.
- Uses `healthstratDefaults` from `src/content/healthstrat-defaults.mjs` as the sole content source.
- Reads the latest Global with `draft: true`; an existing draft remains a draft and is never implicitly published.
- Treats only `null`, `undefined`, blank strings, empty arrays, and empty objects as missing.
- Preserves every non-empty scalar, object field, array, and existing Media relationship.
- Updates a Global only when at least one schema field is missing, making repeated runs idempotent.
- Converts primitive canonical array rows into the schema's fixed `{ title }` or `{ text }` row shape.
- Resolves only schema-declared upload fields and never exposes R2 bucket keys or internals.
- Deduplicates imported Media using `internalImageName`, enforces that file paths remain under `public/`, and retains canonical alt text.
- If required media is unavailable, seeds all available content as a draft instead of publishing an invalid document or inventing a replacement asset.

## TDD Evidence

The deploy test was created before production code. The first valid source-level run was:

```text
npm --prefix cms exec -- tsx scripts/test-deploy-hook.mjs
```

It failed with `ERR_MODULE_NOT_FOUND` for `cms/src/hooks/triggerPagesDeploy.ts`, which was the expected red state. After implementing the hook, the test passed. The test imports the TypeScript hook source, so it must run through the CMS's declared `tsx` development dependency instead of relying on Node 24 TypeScript stripping. The final documented root command is:

```text
npm run test:deploy-hook
```

The root `test:deploy-hook` script delegates to `npm --prefix cms run test:deploy-hook`, which runs `tsx ../scripts/test-deploy-hook.mjs`. The test uses mocked fetch implementations and covers draft no-op, missing-URL no-op, one published POST, swallowed/logged request failure, and a logger that throws.

## Tests And Verification

All of the following exited 0:

```text
npm run test:deploy-hook
node scripts/test-payload-schema.mjs
npm run test:payload-content
node scripts/test-editable-regions.mjs
npx tsc --project cms/tsconfig.json --pretty false
npm run cms:build
git diff --check
```

CMS build result: Next.js production compilation, type checking, page-data collection, and static generation completed successfully.

## Files

Created:

- `cms/src/hooks/triggerPagesDeploy.ts`
- `cms/src/scripts/seed-healthstrat-globals.ts`
- `scripts/test-deploy-hook.mjs`
- `.superpowers/sdd/task-5-report.md`

Modified:

- `cms/src/globals/AboutUsPage.ts`
- `cms/src/globals/ContactUsPage.ts`
- `cms/src/globals/HomePage.ts`
- `cms/src/globals/OurExpertisePage.ts`
- `cms/src/globals/SiteSettings.ts`
- `cms/src/globals/createServicePageGlobal.ts`
- `cms/package.json`
- `package.json`
- `scripts/test-payload-schema.mjs`

## Concerns

1. The canonical Home intro image references `public/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_03_image_01_xref_25.jpeg`, but that file is absent from both the worktree and `HEAD`. The seed warns, leaves that Media relationship unfilled, and saves the affected Global as a draft. It does not substitute another image or alter the canonical default.
2. `npm run cms:build` reports Next.js's existing multiple-lockfile warning because both the repository root and `cms/` contain lockfiles. The build still exits 0.

## Review Follow-up: Portable Deploy-Hook Test

The root verification command is now `npm run test:deploy-hook`. It delegates to the CMS `test:deploy-hook` script, which invokes the already-declared `tsx` dependency to execute the source-level TypeScript import without Node 24 TypeScript stripping.

Fresh verification on 2026-07-14:

```text
npm run test:deploy-hook                                  exited 0
npx tsc --project cms/tsconfig.json --pretty false        exited 0
npm run cms:build                                         exited 0
```

## Git Scope

The worktree contained unrelated tracked and untracked changes before Task 5. The Task 5 commit stages only the files listed above and does not include the pre-existing root `package.json` changes, generated CMS output, Metro Pinjaman Berlesen, or unrelated files.
