import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { parse } from 'parse5'
import { healthstratDefaults } from '../src/content/healthstrat-defaults.mjs'
import {
  applyPublishedStableContent,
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

const nestedHtml = '<main><button id="nested-copy" class="keep"><i class="icon"></i><span class="label">Old label</span></button><h2 id="split-copy">Old <span class="accent">accent</span> ending</h2></main>'
const nestedMapped = applyStableContent(
  nestedHtml,
  {
    'nested-copy': { type: 'text', path: 'nested' },
    'split-copy': { type: 'text', path: 'split' },
  },
  { nested: 'New nested label', split: 'New split heading' },
)
assert.match(nestedMapped, /<i class="icon"><\/i>/)
assert.match(nestedMapped, /<span class="label">New nested label<\/span>/)
assert.match(nestedMapped, /New split heading<span class="accent"><\/span>/)
assert.doesNotMatch(nestedMapped, /Old label|Old /)
assert.equal(textContent(findById(parse(nestedMapped), 'split-copy')), 'New split heading')

const nestedWithoutText = '<main><button id="icon-only"><i class="icon"></i><span class="label"><strong>Old nested label</strong></span></button></main>'
const nestedWithoutTextMapped = applyStableContent(
  nestedWithoutText,
  { 'icon-only': { type: 'text', path: 'label' } },
  { label: 'New deeply nested label' },
)
assert.match(nestedWithoutTextMapped, /<i class="icon"><\/i>/)
assert.match(nestedWithoutTextMapped, /<span class="label"><strong>New deeply nested label<\/strong><\/span>/)

const backgroundImageHtml = '<div id="background-image" class="keep" data-src="/old.webp" role="img" aria-label="Old alt"></div>'
const backgroundImageMapped = applyStableContent(
  backgroundImageHtml,
  { 'background-image': { type: 'image', path: 'image' } },
  { image: { url: '/new-background.webp', alt: 'New background alt' } },
)
assert.match(backgroundImageMapped, /class="keep"/)
assert.match(backgroundImageMapped, /data-src="\/new-background.webp"/)
assert.match(backgroundImageMapped, /aria-label="New background alt"/)
assert.doesNotMatch(backgroundImageMapped, /\ssrc="/)

const noOpHtml = '<main><p class="untouched">Original formatting</p></main>'
assert.equal(
  applyStableContent(
    noOpHtml,
    { 'not-in-html': { type: 'text', path: 'copy' } },
    { copy: 'Replacement' },
  ),
  noOpHtml,
)

const routeExpectations = {
  '/': {
    file: 'index.html',
    mappings: {
      'healthstrat-home-hero-main-heading': 'page.hero.mainHeading',
      'healthstrat-home-hero-image': 'page.hero.heroImage',
    },
  },
  '/about': {
    file: 'about.html',
    mappings: {
      'healthstrat-about-hero-heading': 'page.pageHero.pageHeading',
      'healthstrat-about-hero-subheading': 'page.pageHero.pageSubheading',
      'healthstrat-about-hero-image': 'page.pageHero.image',
    },
  },
  '/expertise': {
    file: 'expertise.html',
    mappings: {
      'healthstrat-expertise-hero-heading': 'page.heroIntroduction.heading',
      'healthstrat-expertise-hero-subheading': 'page.heroIntroduction.subheading',
      'healthstrat-expertise-areas-image': 'page.areasOfExpertiseImage',
    },
  },
  '/health-care-strategy-transformation': {
    file: 'health-care-strategy-transformation.html',
    mappings: {
      'healthstrat-service-strategy-header-page-label': 'page.serviceHeader.pageLabel',
      'healthstrat-service-strategy-header-service-title': 'page.serviceHeader.serviceTitle',
      'healthstrat-service-strategy-intro-image': 'page.serviceIntroduction.image',
    },
  },
  '/clinical-governance-quality': {
    file: 'clinical-governance-quality.html',
    mappings: {
      'healthstrat-service-clinical-header-page-label': 'page.serviceHeader.pageLabel',
      'healthstrat-service-clinical-header-service-title': 'page.serviceHeader.serviceTitle',
      'healthstrat-service-clinical-intro-image': 'page.serviceIntroduction.image',
    },
  },
  '/nursing-workforce-development': {
    file: 'nursing-workforce-development.html',
    mappings: {
      'healthstrat-service-nursing-header-page-label': 'page.serviceHeader.pageLabel',
      'healthstrat-service-nursing-header-service-title': 'page.serviceHeader.serviceTitle',
      'healthstrat-service-nursing-intro-image': 'page.serviceIntroduction.image',
    },
  },
  '/innovation-design-thinking': {
    file: 'innovation-design-thinking.html',
    mappings: {
      'healthstrat-service-innovation-header-page-label': 'page.serviceHeader.pageLabel',
      'healthstrat-service-innovation-header-service-title': 'page.serviceHeader.serviceTitle',
      'healthstrat-service-innovation-intro-image': 'page.serviceIntroduction.image',
    },
  },
  '/education-training': {
    file: 'education-training.html',
    mappings: {
      'healthstrat-service-education-header-page-label': 'page.serviceHeader.pageLabel',
      'healthstrat-service-education-header-service-title': 'page.serviceHeader.serviceTitle',
      'healthstrat-service-education-intro-image': 'page.serviceIntroduction.image',
    },
  },
  '/contact': {
    file: 'contact.html',
    mappings: {
      'healthstrat-contact-hero-heading': 'page.pageHero.heading',
      'healthstrat-contact-hero-subheading': 'page.pageHero.subheading',
      'healthstrat-contact-hero-description': 'page.pageHero.description',
      'healthstrat-contact-intro-image': 'page.contactIntroduction.image',
    },
  },
}

for (const [route, expectation] of Object.entries(routeExpectations)) {
  const routeMapping = getHealthstratStableMapping(route)
  assert.ok(routeMapping, `missing fixed mapping for ${route}`)
  assert.ok(
    Object.values(routeMapping).some(({ path }) => path.startsWith('page.')),
    `route mapping for ${route} must contain page-specific content`,
  )
  assert.ok(
    Object.values(routeMapping).some(({ type, path }) => type === 'text' && path.startsWith('page.')),
    `route mapping for ${route} must contain page-specific text`,
  )
  assert.ok(
    Object.values(routeMapping).some(({ type, path }) => type === 'image' && path.startsWith('page.')),
    `route mapping for ${route} must contain a page-specific image`,
  )

  const rootHtml = await readFile(new URL(`../${expectation.file}`, import.meta.url), 'utf8')
  const rootDocument = parse(rootHtml)
  const rootIds = new Set()
  collectIds(rootDocument, rootIds)

  for (const id of Object.keys(routeMapping)) {
    assert.ok(rootIds.has(id), `${expectation.file} is missing configured mapping target ${id}`)
  }

  for (const [id, path] of Object.entries(expectation.mappings)) {
    assert.deepEqual(routeMapping[id], { type: id.endsWith('-image') ? 'image' : 'text', path })
  }

  const [representativeId, representativePath] = Object.entries(expectation.mappings)
    .find(([id]) => !id.endsWith('-image'))
  const publishedValue = `Published content for ${route}`
  const mappedRootHtml = applyStableContent(
    rootHtml,
    { [representativeId]: routeMapping[representativeId] },
    valueAtPath(representativePath, publishedValue),
  )
  assert.ok(
    mappedRootHtml.includes(publishedValue),
    `${expectation.file} did not render published content through ${representativeId}`,
  )

  const [imageId, imagePath] = Object.entries(expectation.mappings)
    .find(([id]) => id.endsWith('-image'))
  const mappedRootImage = applyStableContent(
    rootHtml,
    { [imageId]: routeMapping[imageId] },
    valueAtPath(imagePath, { url: '/published-route-image.webp', alt: 'Published route image' }),
  )
  assert.ok(
    mappedRootImage.includes('/published-route-image.webp'),
    `${expectation.file} did not render a published image through ${imageId}`,
  )
}

for (const { route, file, id, path } of [
  {
    route: '/',
    file: 'index.html',
    id: 'healthstrat-home-hero-main-heading',
    path: 'page.hero.mainHeading',
  },
  {
    route: '/expertise',
    file: 'expertise.html',
    id: 'healthstrat-expertise-hero-subheading',
    path: 'page.heroIntroduction.subheading',
  },
]) {
  const publishedValue = `Exact nested heading for ${route}`
  const rootHtml = await readFile(new URL(`../${file}`, import.meta.url), 'utf8')
  const mappedRootHtml = applyStableContent(
    rootHtml,
    { [id]: getHealthstratStableMapping(route)[id] },
    valueAtPath(path, publishedValue),
  )
  const mappedNode = findById(parse(mappedRootHtml), id)

  assert.ok(mappedNode, `${file} is missing nested heading ${id}`)
  assert.equal(textContent(mappedNode), publishedValue)
  assert.ok(
    mappedNode.childNodes.some((node) => node.tagName),
    `${file} nested heading wrapper was removed`,
  )
}

const originalHomeHtml = await readFile(new URL('../index.html', import.meta.url), 'utf8')
const fallbackMappedHome = applyPublishedStableContent(
  originalHomeHtml,
  getHealthstratStableMapping('/'),
  {
    source: 'defaults',
    siteSettings: healthstratDefaults.siteSettings,
    page: healthstratDefaults.homePage,
  },
)
assert.equal(fallbackMappedHome, originalHomeHtml)
assert.match(
  fallbackMappedHome,
  /<h1 id="healthstrat-home-hero-main-heading"[^>]*>Transforming Healthcare Systems Through <span>Strategy<\/span>, Clinical Leadership &amp; Transformation<\/h1>/,
)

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

const payloadGlobals = await import('../src/lib/payload-globals.mjs')
assert.equal(typeof payloadGlobals.resolveSeoMetadata, 'function')
const fallbackSeo = { title: 'Fallback title', description: 'Fallback description' }
assert.deepEqual(
  payloadGlobals.resolveSeoMetadata(
    {
      source: 'payload',
      page: { seo: { metaTitle: '', metaDescription: '' } },
    },
    fallbackSeo,
  ),
  { title: '', description: '' },
)
assert.deepEqual(
  payloadGlobals.resolveSeoMetadata(
    {
      source: 'payload',
      page: { seo: { metaTitle: null, metaDescription: undefined } },
    },
    fallbackSeo,
  ),
  fallbackSeo,
)

const stableHtmlMapper = await import('../src/lib/stable-html-mapper.mjs')
assert.equal(typeof stableHtmlMapper.applySeoMetadata, 'function')
const cmsTitle = 'CMS </title><script>alert(1)</script> & care'
const cmsDescription = 'Quoted "description" & <unsafe>'
const seoMapped = stableHtmlMapper.applySeoMetadata(
  '<!doctype html><html><head><title>Old</title><meta name="description" content="Old"><link rel="canonical" href="/old"></head><body><main id="content">Keep me</main></body></html>',
  {
    title: cmsTitle,
    description: cmsDescription,
    canonicalUrl: 'https://healthstrat.example/contact/?a=1&b=2',
    socialImageUrl: 'https://healthstrat.example/social.webp?a=1&b=2',
  },
)

const fallbackSeoMappedHome = stableHtmlMapper.applySeoMetadata(fallbackMappedHome, {
  title: fallbackSeo.title,
  description: fallbackSeo.description,
  canonicalUrl: 'https://healthstrat.example/',
  socialImageUrl: 'https://healthstrat.example/social.webp',
})
assert.equal(rawBody(fallbackSeoMappedHome), rawBody(originalHomeHtml))

const seoDocument = parse(seoMapped)
const seoElements = []
function collectSeoElements(node) {
  if (node.tagName) seoElements.push(node)
  for (const child of node.childNodes || []) collectSeoElements(child)
}
function attribute(node, name) {
  return node.attrs?.find((item) => item.name === name)?.value
}

function valueAtPath(path, value) {
  const root = {}
  let current = root
  const keys = path.split('.')
  for (const key of keys.slice(0, -1)) current = current[key] = {}
  current[keys.at(-1)] = value
  return root
}

function collectIds(node, ids) {
  const id = node.attrs?.find((item) => item.name === 'id')?.value
  if (id) ids.add(id)
  for (const child of node.childNodes || []) collectIds(child, ids)
}

function findById(node, id) {
  if (attribute(node, 'id') === id) return node
  for (const child of node.childNodes || []) {
    const match = findById(child, id)
    if (match) return match
  }
  return undefined
}

function textContent(node) {
  if (node.nodeName === '#text') return node.value
  return (node.childNodes || []).map(textContent).join('')
}

function rawBody(html) {
  const bodyStart = html.indexOf('<body')
  const bodyEnd = html.indexOf('</body>', bodyStart)
  assert.notEqual(bodyStart, -1, 'HTML is missing a body start tag')
  assert.notEqual(bodyEnd, -1, 'HTML is missing a body end tag')
  return html.slice(bodyStart, bodyEnd + '</body>'.length)
}
collectSeoElements(seoDocument)

const titleNode = seoElements.find((node) => node.tagName === 'title')
assert.equal(titleNode.childNodes.map((node) => node.value || '').join(''), cmsTitle)
assert.equal(seoElements.filter((node) => node.tagName === 'script').length, 0)
assert.equal(
  attribute(seoElements.find((node) => attribute(node, 'name') === 'description'), 'content'),
  cmsDescription,
)
assert.equal(
  attribute(seoElements.find((node) => attribute(node, 'property') === 'og:title'), 'content'),
  cmsTitle,
)
assert.equal(
  attribute(seoElements.find((node) => attribute(node, 'property') === 'og:description'), 'content'),
  cmsDescription,
)
assert.equal(
  attribute(seoElements.find((node) => attribute(node, 'name') === 'twitter:title'), 'content'),
  cmsTitle,
)
assert.equal(
  attribute(seoElements.find((node) => attribute(node, 'rel') === 'canonical'), 'href'),
  'https://healthstrat.example/contact/?a=1&b=2',
)
assert.match(seoMapped, /<main id="content">Keep me<\/main>/)

assert.match(astroRoute, /loadHealthstratPageData/)
assert.match(astroRoute, /applyPublishedStableContent/)
assert.match(astroRoute, /resolveSeoMetadata/)
assert.match(astroRoute, /applySeoMetadata/)
assert.doesNotMatch(astroRoute, /\/api\/pages/)
assert.doesNotMatch(astroRoute, /editableRegions|applyEditableRegions/)

console.log('payload mapping document coverage ok')
