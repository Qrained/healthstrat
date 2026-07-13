import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import {
  applyStableContent,
  getHealthstratStableMapping,
} from '../src/lib/stable-html-mapper.mjs'

const mapping = await readFile(new URL('../docs/payload-frontend-mapping.md', import.meta.url), 'utf8')
const astroRoute = await readFile(new URL('../src/pages/[...slug].astro', import.meta.url), 'utf8')
const requiredIdentifierFamilies = [
  'healthstrat-shared-header-',
  'healthstrat-shared-nav-',
  'healthstrat-shared-panel-',
  'healthstrat-shared-footer-',
  'healthstrat-shared-phone-',
  'healthstrat-shared-whatsapp-',
  'healthstrat-shared-contact-',
  'healthstrat-contact-form-success-message',
  'healthstrat-contact-form-failure-message',
  'healthstrat-contact-form-sending-message',
  'healthstrat-contact-form-validation-message',
  'healthstrat-home-hero-',
  'healthstrat-home-intro-',
  'healthstrat-home-services-',
  'healthstrat-home-why-',
  'healthstrat-home-outcomes-',
  'healthstrat-home-audience-',
  'healthstrat-home-regional-',
  'healthstrat-home-final-cta-',
  'healthstrat-home-seo-',
  'healthstrat-about-hero-',
  'healthstrat-about-overview-',
  'healthstrat-about-founder-',
  'healthstrat-about-leadership-',
  'healthstrat-about-credential-',
  'healthstrat-about-expertise-',
  'healthstrat-about-final-cta-',
  'healthstrat-about-seo-',
  'healthstrat-expertise-hero-',
  'healthstrat-expertise-regional-',
  'healthstrat-expertise-regional-work-',
  'healthstrat-expertise-why-',
  'healthstrat-expertise-final-cta-',
  'healthstrat-expertise-seo-',
  'healthstrat-contact-hero-',
  'healthstrat-contact-intro-',
  'healthstrat-contact-method-',
  'healthstrat-contact-form-',
  'healthstrat-contact-seo-',
]

for (const identifier of requiredIdentifierFamilies) assert.ok(mapping.includes(identifier), `missing stable mapping identifier: ${identifier}`)

assert.ok(!mapping.includes('healthstrat-service-{key}'), 'service mappings must use concrete service keys, not {key}')

const serviceKeys = ['strategy', 'clinical', 'nursing', 'innovation', 'education']
const serviceSections = [
  'header-',
  'intro-',
  'strength-',
  'achievement-',
  'expertise-card-',
  'approach-',
  'audience-',
  'why-',
  'outcomes-',
  'final-cta-',
  'seo-',
]

for (const serviceKey of serviceKeys) {
  for (const section of serviceSections) {
    const identifier = `healthstrat-service-${serviceKey}-${section}`
    assert.ok(mapping.includes(identifier), `missing concrete service mapping identifier: ${identifier}`)
  }
}

const mappingRows = mapping
  .split('\n')
  .filter((line) => line.startsWith('|') && !line.startsWith('| ---') && !line.includes('| Payload Global |'))

for (const row of mappingRows) {
  const cells = row.split('|').slice(1, -1).map((cell) => cell.trim())
  assert.equal(cells.length, 8, `invalid mapping row: ${row}`)
  assert.notEqual(cells[6], '', `mapping row has an empty Stable identifier column: ${row}`)
}

const leadershipRow = mappingRows.find((row) => row.includes('| leadershipProfile.items |'))
assert.ok(leadershipRow, 'missing About leadership mapping row')
assert.match(leadershipRow, /Four profile cards/, 'About leadership mapping must describe four profile cards')

for (const title of [
  'Senior Healthcare Transformation Leader',
  'Executive Healthcare Roles',
  'Regional Systems Experience',
  'Practical Leadership Approach',
]) assert.ok(leadershipRow.includes(title), `About leadership mapping missing visible title: ${title}`)

const html = '<main><h1 id="healthstrat-home-hero-main-heading" class="keep">Old</h1><img id="healthstrat-home-hero-image" class="keep-image" data-role="hero" src="/old.webp" alt="Old alt"><p id="unchanged">Original</p></main>'
const stableMapping = {
  'healthstrat-home-hero-main-heading': { type: 'text', path: 'hero.mainHeading' },
  'healthstrat-home-hero-image': { type: 'image', path: 'hero.heroImage' },
  'missing-id': { type: 'text', path: 'hero.missingValue' },
  unchanged: { type: 'text', path: 'hero.optionalCopy' },
}
const mapped = applyStableContent(html, stableMapping, {
  hero: {
    mainHeading: 'New <safe> heading',
    heroImage: { url: '/new.webp', alt: 'New alt' },
  },
})

assert.match(mapped, /class="keep"/)
assert.match(mapped, />New &lt;safe&gt; heading</)
assert.match(mapped, /class="keep-image"/)
assert.match(mapped, /data-role="hero"/)
assert.match(mapped, /src="\/new.webp"/)
assert.match(mapped, /alt="New alt"/)
assert.match(mapped, /id="unchanged">Original</)

const mappedDefaultImage = applyStableContent(html, stableMapping, {
  hero: {
    mainHeading: 'Default image shape',
    heroImage: { src: '/default.webp', alt: 'Default alt' },
  },
})
assert.match(mappedDefaultImage, /src="\/default.webp"/)
assert.match(mappedDefaultImage, /alt="Default alt"/)

const noOpHtml = '<main><p class="untouched">Original formatting</p></main>'
assert.equal(
  applyStableContent(
    noOpHtml,
    { 'not-in-html': { type: 'text', path: 'copy' } },
    { copy: 'Replacement' },
  ),
  noOpHtml,
)

const fixedRoutes = [
  '/',
  '/about',
  '/expertise',
  '/health-care-strategy-transformation',
  '/clinical-governance-quality',
  '/nursing-workforce-development',
  '/innovation-design-thinking',
  '/education-training',
  '/contact',
]
for (const route of fixedRoutes) {
  assert.ok(getHealthstratStableMapping(route), `missing fixed mapping for ${route}`)
}

const homeMapping = getHealthstratStableMapping('/')
assert.deepEqual(homeMapping['healthstrat-home-hero-main-heading'], {
  type: 'text',
  path: 'page.hero.mainHeading',
})
assert.deepEqual(homeMapping['healthstrat-home-hero-image'], {
  type: 'image',
  path: 'page.hero.heroImage',
})
assert.deepEqual(homeMapping['healthstrat-shared-nav-home'], {
  type: 'text',
  path: 'siteSettings.header.homeMenuLabel',
})

assert.match(astroRoute, /loadHealthstratPageData/)
assert.match(astroRoute, /applyStableContent/)
assert.doesNotMatch(astroRoute, /\/api\/pages/)
assert.doesNotMatch(astroRoute, /editableRegions|applyEditableRegions/)

console.log('payload mapping document coverage ok')
