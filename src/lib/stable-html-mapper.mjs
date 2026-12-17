import { defaultTreeAdapter, parse, serialize } from 'parse5'

const htmlNamespace = 'http://www.w3.org/1999/xhtml'

const sharedMapping = {
  'healthstrat-shared-header-logo': { type: 'image', path: 'siteSettings.header.websiteLogo' },
  'healthstrat-shared-nav-home': { type: 'text', path: 'siteSettings.header.homeMenuLabel' },
  'healthstrat-shared-footer-logo': { type: 'image', path: 'siteSettings.footer.footerLogo' },
  'healthstrat-shared-footer-useful-links-heading': { type: 'text', path: 'siteSettings.footer.usefulLinksHeading' },
  'healthstrat-shared-phone-display': { type: 'text', path: 'siteSettings.contactDetails.displayPhoneNumber' },
  'healthstrat-shared-contact-email': { type: 'text', path: 'siteSettings.contactDetails.contactEmail' },
}

const pageMappings = {
  '/': {
    'healthstrat-home-services-label': { type: 'text', path: 'page.services.eyebrowLabel' },
    'healthstrat-home-hero-main-heading': { type: 'text', path: 'page.hero.mainHeading' },
    'healthstrat-home-hero-image': { type: 'image', path: 'page.hero.heroImage' },
  },
  '/about': {
    'healthstrat-about-hero-heading': { type: 'text', path: 'page.pageHero.pageHeading' },
    'healthstrat-about-hero-subheading': { type: 'text', path: 'page.pageHero.pageSubheading' },
    'healthstrat-about-hero-image': { type: 'image', path: 'page.pageHero.image' },
  },
  '/expertise': {
    'healthstrat-expertise-hero-heading': { type: 'text', path: 'page.heroIntroduction.heading' },
    'healthstrat-expertise-hero-subheading': { type: 'text', path: 'page.heroIntroduction.subheading' },
    'healthstrat-expertise-areas-image': { type: 'image', path: 'page.areasOfExpertiseImage' },
  },
  '/health-care-strategy-transformation': {
    'healthstrat-service-strategy-header-page-label': { type: 'text', path: 'page.serviceHeader.pageLabel' },
    'healthstrat-service-strategy-header-service-title': { type: 'text', path: 'page.serviceHeader.serviceTitle' },
    'healthstrat-service-strategy-intro-image': { type: 'image', path: 'page.serviceIntroduction.image' },
  },
  '/clinical-governance-quality': {
    'healthstrat-service-clinical-header-page-label': { type: 'text', path: 'page.serviceHeader.pageLabel' },
    'healthstrat-service-clinical-header-service-title': { type: 'text', path: 'page.serviceHeader.serviceTitle' },
    'healthstrat-service-clinical-intro-image': { type: 'image', path: 'page.serviceIntroduction.image' },
  },
  '/nursing-workforce-development': {
    'healthstrat-service-nursing-header-page-label': { type: 'text', path: 'page.serviceHeader.pageLabel' },
    'healthstrat-service-nursing-header-service-title': { type: 'text', path: 'page.serviceHeader.serviceTitle' },
    'healthstrat-service-nursing-intro-image': { type: 'image', path: 'page.serviceIntroduction.image' },
  },
  '/innovation-design-thinking': {
    'healthstrat-service-innovation-header-page-label': { type: 'text', path: 'page.serviceHeader.pageLabel' },
    'healthstrat-service-innovation-header-service-title': { type: 'text', path: 'page.serviceHeader.serviceTitle' },
    'healthstrat-service-innovation-intro-image': { type: 'image', path: 'page.serviceIntroduction.image' },
  },
  '/education-training': {
    'healthstrat-service-education-header-page-label': { type: 'text', path: 'page.serviceHeader.pageLabel' },
    'healthstrat-service-education-header-service-title': { type: 'text', path: 'page.serviceHeader.serviceTitle' },
    'healthstrat-service-education-intro-image': { type: 'image', path: 'page.serviceIntroduction.image' },
  },
  '/contact': {
    'healthstrat-contact-hero-heading': { type: 'text', path: 'page.pageHero.heading' },
    'healthstrat-contact-hero-subheading': { type: 'text', path: 'page.pageHero.subheading' },
    'healthstrat-contact-hero-description': { type: 'text', path: 'page.pageHero.description' },
    'healthstrat-contact-intro-image': { type: 'image', path: 'page.contactIntroduction.image' },
  },
}

function normalizeRoutePath(routePath) {
  if (routePath === '/') return routePath
  return `/${String(routePath).replace(/^\/+|\/+$/g, '')}`
}

export function getHealthstratStableMapping(routePath) {
  const pageMapping = pageMappings[normalizeRoutePath(routePath)]
  if (!pageMapping) return undefined
  return { ...sharedMapping, ...pageMapping }
}

function getPath(value, path) {
  return path.split('.').reduce((current, key) => current?.[key], value)
}

function getAttribute(node, name) {
  return node.attrs?.find((attribute) => attribute.name === name)
}

function setAttribute(node, name, value) {
  const attribute = getAttribute(node, name)
  if (attribute) attribute.value = String(value)
  else node.attrs = [...(node.attrs || []), { name, value: String(value) }]
}

function collectElementsById(node, elementsById) {
  const id = getAttribute(node, 'id')?.value
  if (id) elementsById.set(id, node)
  if (node.tagName === 'h1' && getAttribute(node, 'class')?.value.split(/\s+/).includes('cs_healthstrat_services_label')) {
    elementsById.set('healthstrat-home-services-label', node)
  }

  for (const child of node.childNodes || []) collectElementsById(child, elementsById)
}

function findElement(node, predicate) {
  if (node.tagName && predicate(node)) return node

  for (const child of node.childNodes || []) {
    const match = findElement(child, predicate)
    if (match) return match
  }

  return undefined
}

function appendElement(parent, tagName) {
  const element = defaultTreeAdapter.createElement(tagName, htmlNamespace, [])
  defaultTreeAdapter.appendChild(parent, element)
  return element
}

function applyText(node, value) {
  const textNodes = []

  function collectTextNodes(current) {
    if (current.nodeName === '#text') {
      textNodes.push(current)
      return
    }

    for (const child of current.childNodes || []) collectTextNodes(child)
  }

  collectTextNodes(node)
  if (textNodes.length === 0) return false

  const directTextNode = node.childNodes?.find((child) => child.nodeName === '#text')
  const replacementNode = directTextNode
    || textNodes.find((textNode) => textNode.value.trim())
    || textNodes[0]
  replacementNode.value = String(value)

  for (const textNode of textNodes) {
    if (textNode !== replacementNode) textNode.value = ''
  }

  return true
}

function applyImage(node, value) {
  let src = value?.url ?? value?.src
  const cms = import.meta.env?.PAYLOAD_URL || process.env.PAYLOAD_URL
  if (cms && typeof src === 'string' && src.startsWith('/api/media/')) {
    src = new URL(src, cms).href
  }
  let changed = false
  if (src !== null && src !== undefined) {
    const sourceAttribute = getAttribute(node, 'data-src') ? 'data-src' : 'src'
    setAttribute(node, sourceAttribute, src)
    changed = true
  }
  if (value?.alt !== null && value?.alt !== undefined) {
    const altAttribute = node.tagName === 'img' || getAttribute(node, 'alt') ? 'alt' : 'aria-label'
    setAttribute(node, altAttribute, value.alt)
    changed = true
  }
  return changed
}

export function applyStableContent(html, mapping, values) {
  const document = parse(html)
  const elementsById = new Map()
  let changed = false
  collectElementsById(document, elementsById)

  for (const [id, config] of Object.entries(mapping || {})) {
    const node = elementsById.get(id)
    const value = getPath(values, config.path)
    if (!node || value === null || value === undefined) continue

    if (config.type === 'text') {
      changed = applyText(node, value) || changed
    }
    if (config.type === 'image') changed = applyImage(node, value) || changed
  }

  return changed ? serialize(document) : html
}

export function applyPublishedStableContent(html, mapping, pageData) {
  if (pageData?.source !== 'payload') return html
  return applyStableContent(html, mapping, pageData)
}

export function applySeoMetadata(html, {
  title,
  description,
  canonicalUrl,
  socialImageUrl,
}) {
  const document = parse(html, { sourceCodeLocationInfo: true })
  const head = findElement(document, (node) => node.tagName === 'head')
  const headLocation = head?.sourceCodeLocation
  if (!headLocation?.startTag || !headLocation?.endTag) return html

  const titleNode = findElement(head, (node) => node.tagName === 'title') || appendElement(head, 'title')
  titleNode.childNodes = []
  defaultTreeAdapter.appendChild(titleNode, defaultTreeAdapter.createTextNode(String(title)))

  const metadata = [
    { tagName: 'meta', match: ['name', 'description'], attrs: { name: 'description', content: description } },
    { tagName: 'link', match: ['rel', 'canonical'], attrs: { rel: 'canonical', href: canonicalUrl } },
    { tagName: 'meta', match: ['property', 'og:type'], attrs: { property: 'og:type', content: 'website' } },
    { tagName: 'meta', match: ['property', 'og:title'], attrs: { property: 'og:title', content: title } },
    { tagName: 'meta', match: ['property', 'og:description'], attrs: { property: 'og:description', content: description } },
    { tagName: 'meta', match: ['property', 'og:url'], attrs: { property: 'og:url', content: canonicalUrl } },
    { tagName: 'meta', match: ['property', 'og:image'], attrs: { property: 'og:image', content: socialImageUrl } },
    { tagName: 'meta', match: ['name', 'twitter:card'], attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tagName: 'meta', match: ['name', 'twitter:title'], attrs: { name: 'twitter:title', content: title } },
    { tagName: 'meta', match: ['name', 'twitter:description'], attrs: { name: 'twitter:description', content: description } },
  ]

  for (const { tagName, match, attrs } of metadata) {
    const node = findElement(
      head,
      (candidate) => candidate.tagName === tagName && getAttribute(candidate, match[0])?.value === match[1],
    ) || appendElement(head, tagName)

    for (const [name, value] of Object.entries(attrs)) setAttribute(node, name, value)
  }

  return `${html.slice(0, headLocation.startTag.endOffset)}${serialize(head)}${html.slice(headLocation.endTag.startOffset)}`
}
