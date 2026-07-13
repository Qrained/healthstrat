# Task 4 Report: Published Fetching And Parser-Based Frontend Mapping

## Status

DONE

## Implementation

- Added `loadHealthstratPageData(routePath, fetchImpl = fetch)` with fixed route-to-Global configuration for the nine HealthStrat pages.
- Fetches `site-settings` and the matching page Global with `draft=false&depth=2` only.
- Falls back to `healthstratDefaults` when `PAYLOAD_URL` is absent, either request fails, a response is unsuccessful, or JSON parsing fails.
- Recursively fills nullish Payload values from canonical defaults without replacing valid empty strings, false values, or arrays.
- Added a parse5-based stable HTML mapper for exact IDs, text content, and image `src`/`alt` updates.
- Added shared mappings plus concrete home and About hero mappings currently defined by stable IDs. Missing IDs and missing optional values are harmless no-ops; when no node changes, the original HTML string is returned unchanged.
- Replaced the generic `/api/pages` and editable-region route integration with fixed Global loading while retaining local root HTML as the route source and fallback.
- Preserved existing GTM injection, canonical URLs, local fallback metadata, image optimization, CTA handling, optional asset pruning, and script deferral.
- Published page SEO title and description are used only after successful published Payload reads; local metadata remains unchanged on fallback.
- Added `parse5@^7.3.0` as a direct dependency and included the fetch fallback script in `npm run test:payload-content`.

## TDD Evidence

- Fetch tests first failed with `ERR_MODULE_NOT_FOUND` for `payload-globals.mjs`, then passed after implementation.
- Mapper tests first failed with `ERR_MODULE_NOT_FOUND` for `stable-html-mapper.mjs`, then passed after implementation.
- Route integration tests first failed because the Astro route still used `/api/pages` and editable regions, then passed after fixed Global integration.
- Exact no-op testing first failed because parse5 serialized an unchanged fragment, then passed after serialization was limited to actual mapped changes.

## Verification

- `node scripts/test-payload-fetch-fallback.mjs` - pass
- `node scripts/test-payload-mapping.mjs` - pass
- `npm run test:payload-content` - pass
- `npm run build` - pass; 13 static pages generated

## Notes

- Root HTML does not yet contain all stable IDs documented for later integration. Task 4 intentionally leaves absent IDs unchanged and does not redesign or broadly rewrite source HTML.
- `npm install` continues to report 9 existing audit findings (1 low, 1 moderate, 7 high); dependency audit remediation was outside this task.

## Review Fix

- Added stable `healthstrat-*` IDs to representative existing hero/header elements on all nine required root HTML pages. The HTML changes add attributes only and do not change visible copy, classes, layout, section order, styling, or scripts.
- Added page-specific mappings for Expertise, all five service routes, and Contact. Every required route now has tested visible page content mapping; Home and About hero mappings are backed by real root-page IDs.
- Updated text mapping to retain nested elements and icons, write replacement copy into the first direct text node when available (or the first descendant text node), and clear remaining text nodes without removing their wrappers.
- Added `resolveSeoMetadata()` with nullish fallback so published empty SEO strings are preserved.
- Replaced raw SEO string interpolation with parse5-based title, meta, canonical, Open Graph, and Twitter metadata updates.
- Strengthened tests to inspect all nine root pages, require page-specific route mappings, render representative published content through every route, preserve nested markup, safely retain hostile SEO text as data, and preserve fetched empty strings, `false`, and empty arrays.

### Review Fix Verification

- `node scripts/test-payload-fetch-fallback.mjs` - pass (`payload fetch fallback ok`)
- `node scripts/test-payload-mapping.mjs` - pass (`payload mapping document coverage ok`)
- `npm run test:payload-content` - pass (defaults, fetch fallback, and mapping suites)
- `npm run build` - pass (13 static pages generated)
- `git diff --check` - pass (no whitespace errors)

## Review Fix 2: Core Frontend Integration

- Added a published-only content integration boundary. When page loading returns `source: 'defaults'`, the mapper returns the original root HTML byte-for-byte and does not rewrite fallback content.
- Updated text mapping to replace only the first direct text node, or one suitable descendant text node when no direct text node exists. Nested spans, strong elements, icons, and their remaining text are preserved.
- Reduced active shared and page mappings to targets backed by actual root HTML IDs. Every configured mapping target is now present in every route file that receives it.
- Added stable IDs to existing header, footer, contact, hero, and page-image elements across all nine required root HTML files. These HTML changes add `id` attributes only.
- Added active page text and image mappings for Home, About, Expertise, all five service pages, and Contact. Background images using `data-src` are supported without introducing invalid `src` attributes on non-image elements.
- Expanded tests to parse all nine root HTML documents, require every configured mapping ID, exercise published text and image values on every route, preserve nested markup, and prove the default Home hero retains its original `Strategy` span and heading markup.
- Retained the existing parse5 SEO metadata path and regression coverage for nullish fallback, valid empty published strings, and escaped hostile title/description values.

### Review Fix 2 Verification (2026-07-14)

- `node scripts/test-payload-fetch-fallback.mjs` - exit 0; `payload fetch fallback ok`.
- `node scripts/test-payload-mapping.mjs` - exit 0; `payload mapping document coverage ok`.
- `npm run test:payload-content` - exit 0; defaults coverage, fetch fallback, and mapping suites all passed.
- `npm run build` - exit 0; optimized 53 image assets and generated 13 static pages.
- `git diff --check` - exit 0; no whitespace errors. Git emitted LF-to-CRLF working-copy warnings only.

## Review Fix 3: Exact Nested Text And Head-Only SEO

- Updated text mapping to keep nested element nodes while clearing every non-replacement text node, so each mapped element's complete visible `textContent` is exactly the published value.
- Added exact parsed `textContent` coverage for the real Home hero heading and Expertise hero subheading, including assertions that their nested wrappers remain present.
- Updated SEO metadata handling to use parse5 source locations and serialize only the contents between the existing `<head>` tags. The original document body is never serialized by the SEO stage.
- Added fallback pipeline coverage proving the real default Home body remains byte-identical after published-only mapping and SEO metadata application.
- Red evidence: the nested heading test first reported `New split headingaccent ending`; the fallback SEO check showed the body changing from 43,846 to 43,907 bytes before the fixes.

### Review Fix 3 Verification (2026-07-14)

- `node scripts/test-payload-fetch-fallback.mjs` - exit 0; `payload fetch fallback ok`.
- `node scripts/test-payload-mapping.mjs` - exit 0; `payload mapping document coverage ok`.
- `npm run test:payload-content` - exit 0; defaults coverage, fetch fallback, and mapping suites all passed.
- `npm run build` - exit 0; optimized 53 image assets and generated 13 static pages.
- `git diff --check` - exit 0; no whitespace errors. Git emitted LF-to-CRLF working-copy warnings only.
