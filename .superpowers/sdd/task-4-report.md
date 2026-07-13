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
