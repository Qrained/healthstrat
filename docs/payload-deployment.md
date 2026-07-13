# HealthStrat Payload Deployment Notes

## Architecture Found

| Area | Current state |
| --- | --- |
| Frontend framework | Astro 5 static site |
| Frontend rendering | Static export from `src/pages/[...slug].astro`, rendering root `.html` files with server-side stable-ID mapping from published Payload Globals |
| Frontend hosting | Cloudflare Pages project `healthstrat` |
| Frontend build output | `dist` |
| Frontend build command | `npm run build` |
| Frontend deploy command | `npm run cf:deploy` |
| Payload hosting | Cloudflare Worker/OpenNext worker `healthstrat-payload-cms` |
| Payload URL | `https://healthstrat-payload-cms.easondev.workers.dev` |
| Payload database | Cloudflare D1 database `healthstrat-payload`, id `7db9d4c6-045a-41c7-9d95-1ea58cdbde24` |
| Media storage | Cloudflare R2 bucket `healthstrat-payload-media` |
| Root Cloudflare config | `wrangler.jsonc`, Pages output `dist` |
| CMS Cloudflare config | `cms/wrangler.jsonc`, OpenNext worker `.open-next/worker.js` |
| Current CMS schema | `Users`, `Media`, and fixed page Globals only |
| Retired CMS schema | Generic `Pages` collection is not registered in active Payload config |

## Relevant Commands

Frontend:

```bash
npm run build
npm run cf:preview
npm run cf:deploy
```

CMS:

```bash
npm run cms:dev
npm run cms:build
npm run cms:types
npm --prefix cms run deploy
```

Focused verification scripts now available:

```bash
npm run test:payload-content
npm run test:deploy-hook
node scripts/test-payload-schema.mjs
node scripts/test-payload-fetch-fallback.mjs
```

## Environment Variables

Frontend build:

| Variable | Purpose |
| --- | --- |
| `PAYLOAD_URL` | Base URL used by Astro build to fetch published Payload Globals |

Payload Worker:

| Variable | Purpose |
| --- | --- |
| `PAYLOAD_SECRET` | Payload auth/session secret, must remain secret |
| `FRONTEND_URL` | Allowed CORS origin, currently `https://healthstratconsulting.com` |
| `PAYLOAD_LOG_LEVEL` | Structured Cloudflare logging level |
| `CLOUDFLARE_PAGES_DEPLOY_HOOK_URL` | Cloudflare Pages deploy hook for static rebuilds after publish |

Do not commit `PAYLOAD_SECRET` or `CLOUDFLARE_PAGES_DEPLOY_HOOK_URL`.

## Publishing Flow Needed

The public frontend is statically exported, so published CMS edits cannot appear until Cloudflare Pages rebuilds the site.

Required flow:

```text
Editor publishes a Payload Global
-> Payload writes the published version to D1
-> Payload afterChange hook calls CLOUDFLARE_PAGES_DEPLOY_HOOK_URL
-> Cloudflare Pages rebuilds Astro
-> Astro fetches published Payload content from PAYLOAD_URL
-> Live website shows the published content
-> GitHub remains unchanged
```

Draft saves must not trigger the deploy hook. If the deploy hook fails, the CMS save must remain successful and the failure must be logged safely.

Implemented behaviour:

- All fixed Globals attach the shared publish hook.
- Draft saves and missing hook URLs are no-ops.
- Published saves issue one POST to `CLOUDFLARE_PAGES_DEPLOY_HOOK_URL`.
- Hook failures are logged and do not roll back CMS saves.
- The deploy-hook unit test uses mocked requests through `npm run test:deploy-hook`.

## Seed Flow

CMS content is seeded manually:

```bash
npm --prefix cms run seed:healthstrat-globals
```

The seed reads the canonical frontend defaults from `src/content/healthstrat-defaults.mjs`, creates missing Globals or missing fields only, preserves populated admin content, imports available local media into the Media collection, and does not run during normal startup or deployment.

One canonical Home intro image path currently points to a missing local file. The seed warns and keeps the affected Global as a draft rather than inventing a replacement or publishing incomplete content.

## Domain Note

The CMS currently works on the Workers.dev URL. Earlier custom-domain setup for an `admin.healthstratconsulting.com` style URL was blocked because the active Cloudflare account could not find the `healthstratconsulting.com` zone for Worker custom domains. The frontend public domain still resolves separately through Cloudflare Pages.
