# HealthStrat Section Payload CMS Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fixed section-based Payload CMS architecture for HealthStrat and connect it to the existing Astro static frontend without intentional visual changes.

**Architecture:** Keep Astro as a static Cloudflare Pages frontend. Replace the generic Payload `Pages` collection with fixed page Globals, fetch published Global data at build time, apply fields to stable server-side identifiers, and use bundled defaults if Payload is unavailable.

**Tech Stack:** Astro 5, Payload 3, Next 15/OpenNext Cloudflare, Cloudflare Pages, Cloudflare Workers, D1, R2, Node scripts, `parse5` or an equivalent server-side HTML parser.

## Global Constraints

- Do not begin implementation until the plan is reviewed.
- Do not redesign the website.
- Do not silently rewrite current wording during initial integration.
- Do not expose internal routes as editable Payload fields.
- Do not create a generic `Pages` collection, generic slots, DOM-indexed fields, unrestricted blocks, or a flexible page builder.
- Use fixed Globals with tabs matching visible sections and exact array row limits.
- Public reads must use published content only; draft preview requires authentication.
- Normal deployments must never overwrite existing admin content.
- GitHub must remain unchanged when Payload content is edited.
- Admin edits must update Cloudflare Pages through a deploy hook because the frontend is statically exported.

---

## File Structure

- Modify `cms/src/payload.config.ts`: remove `Pages`, register fixed Globals, keep D1/R2.
- Modify `cms/src/collections/Media.ts`: add optional internal image name and authenticated write access.
- Create `cms/src/access/publishedOnly.ts`: shared access helpers for published public reads and authenticated draft access.
- Create `cms/src/fields/common.ts`: reusable text, media, SEO, CTA, card, and fixed-array field helpers.
- Create `cms/src/globals/SiteSettings.ts`: full shared header, panel, footer, contact details, and form message schema.
- Create `cms/src/globals/HomePage.ts`, `AboutUsPage.ts`, `OurExpertisePage.ts`, `ContactUsPage.ts`: fixed page Globals.
- Create `cms/src/globals/createServicePageGlobal.ts`: shared service Global factory.
- Create five service Global files in `cms/src/globals/services/`.
- Create `cms/src/hooks/triggerPagesDeploy.ts`: safe Cloudflare Pages Deploy Hook trigger.
- Create `src/content/healthstrat-defaults.mjs`: canonical default content for frontend fallback and CMS seed.
- Create `src/lib/payload-globals.mjs`: published Global fetcher with nullish fallback.
- Create `src/lib/stable-html-mapper.mjs`: server-side stable identifier replacement using parser APIs.
- Modify `src/pages/[...slug].astro`: replace generic Pages/editable-region flow with fixed route-to-Global rendering.
- Create `cms/src/scripts/seed-healthstrat-globals.ts`: idempotent seed command.
- Create `scripts/test-payload-schema.mjs`, `scripts/test-payload-mapping.mjs`, `scripts/test-payload-fetch-fallback.mjs`, `scripts/test-deploy-hook.mjs`: focused verification.
- Modify root `package.json` and `cms/package.json`: add explicit test commands used by verification.
- Update `docs/payload-frontend-mapping.md`, `docs/payload-deployment.md`, and `docs/healthstrat-content-review.md` during implementation if facts change.

### Task 1: Add Mapping And Default Content Tests

**Files:**
- Create: `scripts/test-payload-mapping.mjs`
- Create: `scripts/test-healthstrat-defaults.mjs`
- Create: `src/content/healthstrat-defaults.mjs`
- Modify: `package.json`

**Interfaces:**
- Produces: `healthstratDefaults` export with keys `siteSettings`, `homePage`, `aboutUsPage`, `ourExpertisePage`, `services`, `contactUsPage`.
- Produces: `pageRoutes` export mapping fixed route paths to page keys.

- [ ] **Step 1: Write failing defaults coverage test**

```js
// scripts/test-healthstrat-defaults.mjs
import assert from 'node:assert/strict'
import { healthstratDefaults, pageRoutes } from '../src/content/healthstrat-defaults.mjs'

const requiredRoutes = ['/', '/about', '/expertise', '/health-care-strategy-transformation', '/clinical-governance-quality', '/nursing-workforce-development', '/innovation-design-thinking', '/education-training', '/contact']
assert.deepEqual(Object.keys(pageRoutes), requiredRoutes)
assert.equal(healthstratDefaults.homePage.hero.mainHeading, 'Transforming Healthcare Systems Through Strategy , Clinical Leadership & Transformation')
assert.equal(healthstratDefaults.siteSettings.contactDetails.displayPhoneNumber, '+65 9117 6220')
assert.equal(healthstratDefaults.homePage.services.serviceCards.length, 5)
assert.equal(healthstratDefaults.homePage.whoWeWorkWith.audienceCards.length, 6)
assert.equal(healthstratDefaults.homePage.regionalPresence.countryItems.length, 4)
assert.equal(healthstratDefaults.services.healthcareStrategyAndTransformation.expertiseCards.items.length, 5)
assert.equal(healthstratDefaults.services.clinicalGovernanceAndQuality.expertiseCards.items.length, 6)
assert.equal(healthstratDefaults.services.nursingAndWorkforceDevelopment.expertiseCards.items.length, 7)
assert.equal(healthstratDefaults.services.innovationAndDesignThinking.expertiseCards.items.length, 5)
assert.equal(healthstratDefaults.services.educationAndTraining.expertiseCards.items.length, 6)
console.log('healthstrat defaults coverage ok')
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node scripts/test-healthstrat-defaults.mjs`

Expected: FAIL with module not found or missing export because `src/content/healthstrat-defaults.mjs` has not been implemented.

- [ ] **Step 3: Implement canonical defaults source**

Create `src/content/healthstrat-defaults.mjs` with current repository/live-site content. Include all fields listed in `docs/payload-frontend-mapping.md`, all fixed row counts, and all SEO metadata. Use these exact top-level exports:

```js
export const pageRoutes = {
  '/': 'homePage',
  '/about': 'aboutUsPage',
  '/expertise': 'ourExpertisePage',
  '/health-care-strategy-transformation': 'healthcareStrategyAndTransformation',
  '/clinical-governance-quality': 'clinicalGovernanceAndQuality',
  '/nursing-workforce-development': 'nursingAndWorkforceDevelopment',
  '/innovation-design-thinking': 'innovationAndDesignThinking',
  '/education-training': 'educationAndTraining',
  '/contact': 'contactUsPage',
}

export const healthstratDefaults = {
  siteSettings: {
    contactDetails: {
      displayPhoneNumber: '+65 9117 6220',
      telephoneLinkNumber: '+6591176220',
      whatsAppNumber: '6591176220',
      defaultWhatsAppMessage: '',
      contactEmail: 'healthstrat.consult@gmail.com',
      linkedInLabel: 'LinkedIn',
      linkedInURL: '',
      consultancyLocationDescription: 'Singapore-based consultancy serving regional healthcare teams',
    },
  },
  homePage: {
    hero: {
      mainHeading: 'Transforming Healthcare Systems Through Strategy , Clinical Leadership & Transformation',
    },
  },
  aboutUsPage: {},
  ourExpertisePage: {},
  services: {
    healthcareStrategyAndTransformation: {},
    clinicalGovernanceAndQuality: {},
    nursingAndWorkforceDevelopment: {},
    innovationAndDesignThinking: {},
    educationAndTraining: {},
  },
  contactUsPage: {},
}
```

Expand the skeleton immediately with the full current site values before running the test.

- [ ] **Step 4: Run test to verify it passes**

Run: `node scripts/test-healthstrat-defaults.mjs`

Expected: PASS and prints `healthstrat defaults coverage ok`.

- [ ] **Step 5: Add npm test script**

Modify root `package.json`:

```json
"test:payload-content": "node scripts/test-healthstrat-defaults.mjs && node scripts/test-payload-mapping.mjs"
```

- [ ] **Step 6: Commit**

```bash
git add package.json scripts/test-healthstrat-defaults.mjs src/content/healthstrat-defaults.mjs
git commit -m "test: add healthstrat cms defaults coverage"
```

### Task 2: Define Payload Access, Media, And Common Fields

**Files:**
- Create: `cms/src/access/publishedOnly.ts`
- Create: `cms/src/fields/common.ts`
- Modify: `cms/src/collections/Media.ts`
- Test: `scripts/test-payload-schema.mjs`

**Interfaces:**
- Produces: `authenticated`, `publishedOrAuthenticated`, `mediaField`, `seoFields`, `fixedArray`, and `textField`.

- [ ] **Step 1: Write failing schema test**

```js
// scripts/test-payload-schema.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const media = readFileSync('cms/src/collections/Media.ts', 'utf8')
assert.match(media, /name:\s*'alt'[\s\S]*required:\s*true/)
assert.match(media, /name:\s*'internalImageName'/)
assert.doesNotMatch(media, /read:\s*\(\)\s*=>\s*true[\s\S]*upload/)

const common = readFileSync('cms/src/fields/common.ts', 'utf8')
assert.match(common, /export const seoFields/)
assert.match(common, /export function fixedArray/)
assert.match(common, /minRows/)
assert.match(common, /maxRows/)
console.log('payload schema helpers ok')
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node scripts/test-payload-schema.mjs`

Expected: FAIL because helpers and `internalImageName` do not exist.

- [ ] **Step 3: Implement access helpers**

```ts
// cms/src/access/publishedOnly.ts
import type { Access } from 'payload'

export const authenticated: Access = ({ req }) => Boolean(req.user)

export const publishedOrAuthenticated: Access = ({ req }) => {
  if (req.user) return true
  return {
    _status: {
      equals: 'published',
    },
  }
}
```

- [ ] **Step 4: Implement common field helpers**

Create helpers in `cms/src/fields/common.ts` for text, textarea, upload relationship, SEO tabs, and fixed arrays. `fixedArray(name, label, minRows, maxRows, fields)` must return a Payload array field with both `minRows` and `maxRows`.

- [ ] **Step 5: Update Media collection**

Modify `cms/src/collections/Media.ts` so `alt` remains required, `internalImageName` is optional, public reads remain allowed for published frontend assets, and create/update/delete require authentication.

- [ ] **Step 6: Run schema test**

Run: `node scripts/test-payload-schema.mjs`

Expected: PASS and prints `payload schema helpers ok`.

- [ ] **Step 7: Commit**

```bash
git add cms/src/access/publishedOnly.ts cms/src/fields/common.ts cms/src/collections/Media.ts scripts/test-payload-schema.mjs
git commit -m "feat: add payload cms schema helpers"
```

### Task 3: Replace Generic Pages With Fixed Globals

**Files:**
- Modify: `cms/src/payload.config.ts`
- Modify: `cms/src/globals/SiteSettings.ts`
- Create: `cms/src/globals/HomePage.ts`
- Create: `cms/src/globals/AboutUsPage.ts`
- Create: `cms/src/globals/OurExpertisePage.ts`
- Create: `cms/src/globals/ContactUsPage.ts`
- Create: `cms/src/globals/createServicePageGlobal.ts`
- Create: `cms/src/globals/services/*.ts`
- Test: `scripts/test-payload-schema.mjs`

**Interfaces:**
- Produces: Global slugs `site-settings`, `home-page`, `about-us-page`, `our-expertise-page`, `healthcare-strategy-and-transformation-page`, `clinical-governance-and-quality-page`, `nursing-and-workforce-development-page`, `innovation-and-design-thinking-page`, `education-and-training-page`, `contact-us-page`.

- [ ] **Step 1: Extend failing schema test**

Add assertions to `scripts/test-payload-schema.mjs`:

```js
const config = readFileSync('cms/src/payload.config.ts', 'utf8')
assert.doesNotMatch(config, /Pages/)
for (const slug of ['home-page', 'about-us-page', 'our-expertise-page', 'healthcare-strategy-and-transformation-page', 'clinical-governance-and-quality-page', 'nursing-and-workforce-development-page', 'innovation-and-design-thinking-page', 'education-and-training-page', 'contact-us-page']) {
  assert.match(config + readFileSync('cms/src/globals/HomePage.ts', 'utf8') + readFileSync('cms/src/globals/createServicePageGlobal.ts', 'utf8'), new RegExp(slug))
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node scripts/test-payload-schema.mjs`

Expected: FAIL because `Pages` is still registered and fixed Globals do not exist.

- [ ] **Step 3: Implement Site Settings Global**

Update `cms/src/globals/SiteSettings.ts` with tabs `Header`, `Mobile Navigation Or Contact Panel`, `Footer`, `Contact Details`, and `Form Messages`. Use shared fields from the brief and `versions: { drafts: true, maxPerDoc: 20 }`.

- [ ] **Step 4: Implement page Globals**

Create the Home, About, Expertise, service, and Contact Globals with tab labels exactly matching the brief. Use fixed arrays with exact row counts: home service cards 5, home audience cards 6, home regional country items 4, service key strengths 2, service achievements 7, service audiences 6, service why reasons 4, service expertise cards per page as specified.

- [ ] **Step 5: Register Globals and remove Pages**

Modify `cms/src/payload.config.ts` so `collections: [Users, Media]` and `globals` contains all ten Globals. Remove the `Pages` import.

- [ ] **Step 6: Generate Payload types and import map**

Run:

```bash
npm run cms:types
npm --prefix cms exec payload generate:importmap
```

Expected: exit 0 for both commands.

- [ ] **Step 7: Run schema test**

Run: `node scripts/test-payload-schema.mjs`

Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add cms/src/payload.config.ts cms/src/globals cms/src/payload-types.ts cms/src/app/'(payload)'/admin/importMap.js scripts/test-payload-schema.mjs
git commit -m "feat: add fixed healthstrat payload globals"
```

### Task 4: Add Published Fetching And Parser-Based Frontend Mapping

**Files:**
- Create: `src/lib/payload-globals.mjs`
- Create: `src/lib/stable-html-mapper.mjs`
- Modify: `src/pages/[...slug].astro`
- Modify: `package.json`
- Test: `scripts/test-payload-fetch-fallback.mjs`
- Test: `scripts/test-payload-mapping.mjs`

**Interfaces:**
- Produces: `loadHealthstratPageData(routePath, fetchImpl = fetch)`
- Produces: `applyStableContent(html, mapping, values)`

- [ ] **Step 1: Write failing fetch fallback test**

```js
// scripts/test-payload-fetch-fallback.mjs
import assert from 'node:assert/strict'
import { loadHealthstratPageData } from '../src/lib/payload-globals.mjs'

const failingFetch = async () => {
  throw new Error('network unavailable')
}

const result = await loadHealthstratPageData('/', failingFetch)
assert.equal(result.page.hero.mainHeading, 'Transforming Healthcare Systems Through Strategy , Clinical Leadership & Transformation')
assert.equal(result.source, 'defaults')
console.log('payload fetch fallback ok')
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node scripts/test-payload-fetch-fallback.mjs`

Expected: FAIL because `payload-globals.mjs` does not exist.

- [ ] **Step 3: Implement fetcher**

Implement `loadHealthstratPageData(routePath, fetchImpl)` to fetch `site-settings` and the matching page Global from `${PAYLOAD_URL}/api/globals/<slug>?draft=false&depth=2`, merge nullish values with `healthstratDefaults`, and return `{ source: 'payload' | 'defaults', siteSettings, page }`.

- [ ] **Step 4: Write failing parser mapping test**

```js
// scripts/test-payload-mapping.mjs
import assert from 'node:assert/strict'
import { applyStableContent } from '../src/lib/stable-html-mapper.mjs'

const html = '<main><h1 id="healthstrat-home-hero-main-heading" class="keep">Old</h1><img id="healthstrat-home-hero-image" src="/old.webp" alt="Old alt"></main>'
const out = applyStableContent(html, {
  'healthstrat-home-hero-main-heading': { type: 'text', path: 'hero.mainHeading' },
  'healthstrat-home-hero-image': { type: 'image', path: 'hero.heroImage' },
}, {
  hero: {
    mainHeading: 'New heading',
    heroImage: { url: '/new.webp', alt: 'New alt' },
  },
})
assert.match(out, /class="keep"/)
assert.match(out, />New heading</)
assert.match(out, /src="\/new.webp"/)
assert.match(out, /alt="New alt"/)
console.log('stable html mapping ok')
```

- [ ] **Step 5: Run parser test to verify it fails**

Run: `node scripts/test-payload-mapping.mjs`

Expected: FAIL because mapper does not exist.

- [ ] **Step 6: Implement parser-based mapper**

Add `parse5` or a comparable server-side HTML parser to root dependencies. Implement `applyStableContent` so it finds elements by exact `id`, replaces text node content for text mappings, updates `src`/`alt` for image mappings, preserves existing classes/wrappers, and leaves missing optional values unchanged.

- [ ] **Step 7: Update Astro route renderer**

Modify `src/pages/[...slug].astro` to stop fetching generic `/api/pages`, stop applying `editableRegions`, load fixed Global data with `loadHealthstratPageData`, apply route-specific stable mappings, and preserve GTM, metadata, canonical, image optimization, and existing build behaviour.

- [ ] **Step 8: Run tests**

Run:

```bash
node scripts/test-payload-fetch-fallback.mjs
node scripts/test-payload-mapping.mjs
npm run build
```

Expected: all exit 0.

- [ ] **Step 9: Commit**

```bash
git add package.json package-lock.json src/lib src/pages/'[...slug].astro' scripts/test-payload-fetch-fallback.mjs scripts/test-payload-mapping.mjs
git commit -m "feat: connect astro pages to fixed payload globals"
```

### Task 5: Add Safe Seed And Deploy Hook

**Files:**
- Create: `cms/src/scripts/seed-healthstrat-globals.ts`
- Create: `cms/src/hooks/triggerPagesDeploy.ts`
- Modify: all page Global files to attach publish hook
- Modify: `cms/package.json`
- Test: `scripts/test-deploy-hook.mjs`

**Interfaces:**
- Produces: `triggerPagesDeploy(args)` that returns `{ triggered: boolean, reason: string }`.
- Produces: `npm --prefix cms run seed:healthstrat-globals`.

- [ ] **Step 1: Write failing deploy hook test**

```js
// scripts/test-deploy-hook.mjs
import assert from 'node:assert/strict'
import { triggerPagesDeploy } from '../cms/dist/hooks/triggerPagesDeploy.js'

let calls = 0
const fetchImpl = async () => {
  calls += 1
  return { ok: true, status: 200, text: async () => 'ok' }
}

const draftResult = await triggerPagesDeploy({ status: 'draft', hookURL: 'https://example.test/hook', fetchImpl, logger: console })
assert.equal(draftResult.triggered, false)
assert.equal(calls, 0)

const publishedResult = await triggerPagesDeploy({ status: 'published', hookURL: 'https://example.test/hook', fetchImpl, logger: console })
assert.equal(publishedResult.triggered, true)
assert.equal(calls, 1)
console.log('deploy hook behavior ok')
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node scripts/test-deploy-hook.mjs`

Expected: FAIL because compiled hook does not exist.

- [ ] **Step 3: Implement deploy hook**

Create `cms/src/hooks/triggerPagesDeploy.ts`. It must no-op for draft saves, no-op when `CLOUDFLARE_PAGES_DEPLOY_HOOK_URL` is missing, POST once for published changes, catch/log failures, and never throw to Payload.

- [ ] **Step 4: Attach hook to Globals**

Add `afterChange` hooks to all fixed page Globals and Site Settings. The hook must inspect the saved document status and call `triggerPagesDeploy` only for published changes.

- [ ] **Step 5: Implement idempotent seed**

Create `cms/src/scripts/seed-healthstrat-globals.ts` that loads `healthstratDefaults`, creates missing Globals, fills missing fields, imports local images into Media where possible, preserves alt text, and never overwrites non-empty admin values.

- [ ] **Step 6: Add CMS seed script**

Modify `cms/package.json`:

```json
"seed:healthstrat-globals": "tsx src/scripts/seed-healthstrat-globals.ts"
```

- [ ] **Step 7: Build CMS and run hook test**

Run:

```bash
npm run cms:build
node scripts/test-deploy-hook.mjs
```

Expected: both exit 0.

- [ ] **Step 8: Commit**

```bash
git add cms/src/hooks/triggerPagesDeploy.ts cms/src/scripts/seed-healthstrat-globals.ts cms/src/globals cms/package.json scripts/test-deploy-hook.mjs
git commit -m "feat: add healthstrat cms seed and publish deploy hook"
```

### Task 6: Verify Admin, Content, And Visual Parity

**Files:**
- Modify: `docs/payload-frontend-mapping.md`
- Modify: `docs/payload-deployment.md`
- Modify: `docs/healthstrat-content-review.md`

**Interfaces:**
- Consumes: all previous tasks.
- Produces: verified implementation report.

- [ ] **Step 1: Run full local verification**

Run:

```bash
npm run test:payload-content
node scripts/test-payload-schema.mjs
node scripts/test-payload-fetch-fallback.mjs
node scripts/test-deploy-hook.mjs
npm run build
npm run cms:build
```

Expected: every command exits 0.

- [ ] **Step 2: Run Payload locally**

Run: `npm run cms:dev`

Expected: admin loads and shows ten Globals clearly under Website grouping.

- [ ] **Step 3: Seed missing content**

Run: `npm --prefix cms run seed:healthstrat-globals`

Expected: missing Globals are created or missing fields are filled; existing populated fields are not overwritten.

- [ ] **Step 4: Verify draft/publish behaviour**

Perform the required E2E test:

```text
Open Home Page in Payload
-> Change Hero main heading
-> Save as draft
-> Public website remains unchanged
-> Publish the change
-> Deploy hook triggers Cloudflare Pages
-> Live Home page displays the new heading
-> No GitHub content commit is created
-> Restore the original heading
```

- [ ] **Step 5: Capture visual parity screenshots**

Compare before/after desktop and mobile screenshots for `/`, `/about`, `/expertise`, all five service routes, and `/contact`. There must be no intentional visual difference from CMS integration alone.

- [ ] **Step 6: Update docs**

Update the three required docs with any implementation facts discovered after coding. Keep content inconsistencies in `docs/healthstrat-content-review.md` rather than silently normalizing copy.

- [ ] **Step 7: Commit verification docs**

```bash
git add docs/payload-frontend-mapping.md docs/payload-deployment.md docs/healthstrat-content-review.md
git commit -m "docs: document healthstrat payload integration verification"
```

## Self-Review Checklist

- Every required public route maps to one fixed page Global.
- `Pages` collection is removed from active Payload config.
- Media alt text remains required and editable images use uploads.
- Shared phone, email, WhatsApp, LinkedIn, footer, and header values come from Site Settings.
- Service page expertise card counts match the brief: 5, 6, 7, 5, 6.
- Draft saves do not update the public static site.
- Published changes trigger Cloudflare Pages deploy hook.
- Frontend fallback uses bundled defaults when Payload is unavailable.
- Tests and build commands are run fresh before claiming completion.

