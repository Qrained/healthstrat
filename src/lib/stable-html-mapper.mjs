import { parse, serialize } from 'parse5'

const sharedMapping = {
  'healthstrat-shared-header-logo': { type: 'image', path: 'siteSettings.header.websiteLogo' },
  'healthstrat-shared-nav-home': { type: 'text', path: 'siteSettings.header.homeMenuLabel' },
  'healthstrat-shared-nav-about': { type: 'text', path: 'siteSettings.header.aboutUsMenuLabel' },
  'healthstrat-shared-nav-expertise': { type: 'text', path: 'siteSettings.header.ourExpertiseMenuLabel' },
  'healthstrat-shared-nav-services': { type: 'text', path: 'siteSettings.header.ourServicesMenuLabel' },
  'healthstrat-shared-nav-service-strategy': { type: 'text', path: 'siteSettings.header.healthcareStrategyAndTransformationMenuLabel' },
  'healthstrat-shared-nav-service-clinical': { type: 'text', path: 'siteSettings.header.clinicalGovernanceAndQualityMenuLabel' },
  'healthstrat-shared-nav-service-nursing': { type: 'text', path: 'siteSettings.header.nursingAndWorkforceDevelopmentMenuLabel' },
  'healthstrat-shared-nav-service-innovation': { type: 'text', path: 'siteSettings.header.innovationAndDesignThinkingMenuLabel' },
  'healthstrat-shared-nav-service-education': { type: 'text', path: 'siteSettings.header.educationAndTrainingMenuLabel' },
  'healthstrat-shared-nav-contact': { type: 'text', path: 'siteSettings.header.contactUsMenuLabel' },
  'healthstrat-shared-header-primary-cta': { type: 'text', path: 'siteSettings.header.primaryContactButtonLabel' },
  'healthstrat-shared-panel-heading': { type: 'text', path: 'siteSettings.mobilePanel.panelHeading' },
  'healthstrat-shared-panel-contact-heading': { type: 'text', path: 'siteSettings.mobilePanel.contactHeading' },
  'healthstrat-shared-panel-phone': { type: 'text', path: 'siteSettings.mobilePanel.phoneDisplayText' },
  'healthstrat-shared-panel-email': { type: 'text', path: 'siteSettings.mobilePanel.emailAddress' },
  'healthstrat-shared-panel-location': { type: 'text', path: 'siteSettings.mobilePanel.locationDescription' },
  'healthstrat-shared-panel-quick-links-heading': { type: 'text', path: 'siteSettings.mobilePanel.quickLinksHeading' },
  'healthstrat-shared-panel-follow-heading': { type: 'text', path: 'siteSettings.mobilePanel.followUsHeading' },
  'healthstrat-shared-footer-logo': { type: 'image', path: 'siteSettings.footer.footerLogo' },
  'healthstrat-shared-footer-tagline-1': { type: 'text', path: 'siteSettings.footer.footerTaglineLine1' },
  'healthstrat-shared-footer-tagline-2': { type: 'text', path: 'siteSettings.footer.footerTaglineLine2' },
  'healthstrat-shared-footer-useful-links-heading': { type: 'text', path: 'siteSettings.footer.usefulLinksHeading' },
  'healthstrat-shared-footer-services-heading': { type: 'text', path: 'siteSettings.footer.servicesHeading' },
  'healthstrat-shared-footer-contact-heading': { type: 'text', path: 'siteSettings.footer.contactHeading' },
  'healthstrat-shared-footer-book-label': { type: 'text', path: 'siteSettings.footer.bookStrategyDiscussionLabel' },
  'healthstrat-shared-footer-copyright': { type: 'text', path: 'siteSettings.footer.copyrightText' },
  'healthstrat-shared-phone-display': { type: 'text', path: 'siteSettings.contactDetails.displayPhoneNumber' },
  'healthstrat-shared-contact-email': { type: 'text', path: 'siteSettings.contactDetails.contactEmail' },
  'healthstrat-shared-linkedin-label': { type: 'text', path: 'siteSettings.contactDetails.linkedInLabel' },
  'healthstrat-shared-consultancy-location': { type: 'text', path: 'siteSettings.contactDetails.consultancyLocationDescription' },
  'healthstrat-contact-form-success-message': { type: 'text', path: 'siteSettings.formMessages.successfulSubmissionMessage' },
  'healthstrat-contact-form-failure-message': { type: 'text', path: 'siteSettings.formMessages.failedSubmissionMessage' },
  'healthstrat-contact-form-sending-message': { type: 'text', path: 'siteSettings.formMessages.sendingMessage' },
  'healthstrat-contact-form-validation-message': { type: 'text', path: 'siteSettings.formMessages.validationSummaryMessage' },
}

const pageMappings = {
  '/': {
    'healthstrat-home-hero-main-heading': { type: 'text', path: 'page.hero.mainHeading' },
    'healthstrat-home-hero-primary-button': { type: 'text', path: 'page.hero.primaryButtonLabel' },
    'healthstrat-home-hero-secondary-button': { type: 'text', path: 'page.hero.secondaryButtonLabel' },
    'healthstrat-home-hero-image': { type: 'image', path: 'page.hero.heroImage' },
    'healthstrat-home-intro-image': { type: 'image', path: 'page.intro.sectionImage' },
    'healthstrat-home-intro-description': { type: 'text', path: 'page.intro.sectionDescription' },
    'healthstrat-home-services-eyebrow': { type: 'text', path: 'page.services.eyebrowLabel' },
    'healthstrat-home-services-heading': { type: 'text', path: 'page.services.sectionHeading' },
    'healthstrat-home-services-description': { type: 'text', path: 'page.services.sectionDescription' },
    'healthstrat-home-why-eyebrow': { type: 'text', path: 'page.whyChoose.eyebrowLabel' },
    'healthstrat-home-why-heading': { type: 'text', path: 'page.whyChoose.sectionHeading' },
    'healthstrat-home-outcomes-eyebrow': { type: 'text', path: 'page.strategicOutcomes.eyebrowLabel' },
    'healthstrat-home-outcomes-heading': { type: 'text', path: 'page.strategicOutcomes.sectionHeading' },
    'healthstrat-home-outcomes-description': { type: 'text', path: 'page.strategicOutcomes.sectionDescription' },
    'healthstrat-home-audience-eyebrow': { type: 'text', path: 'page.whoWeWorkWith.eyebrowLabel' },
    'healthstrat-home-audience-heading': { type: 'text', path: 'page.whoWeWorkWith.sectionHeading' },
    'healthstrat-home-regional-eyebrow': { type: 'text', path: 'page.regionalPresence.eyebrowLabel' },
    'healthstrat-home-regional-heading': { type: 'text', path: 'page.regionalPresence.sectionHeading' },
    'healthstrat-home-regional-main-image': { type: 'image', path: 'page.regionalPresence.mainRegionalImage' },
    'healthstrat-home-final-cta-heading': { type: 'text', path: 'page.finalCTA.heading' },
    'healthstrat-home-final-cta-description': { type: 'text', path: 'page.finalCTA.description' },
    'healthstrat-home-final-cta-primary': { type: 'text', path: 'page.finalCTA.primaryButtonLabel' },
    'healthstrat-home-final-cta-whatsapp': { type: 'text', path: 'page.finalCTA.whatsAppButtonLabel' },
  },
  '/about': {
    'healthstrat-about-hero-heading': { type: 'text', path: 'page.pageHero.pageHeading' },
    'healthstrat-about-hero-subheading': { type: 'text', path: 'page.pageHero.pageSubheading' },
  },
  '/expertise': {},
  '/health-care-strategy-transformation': {},
  '/clinical-governance-quality': {},
  '/nursing-workforce-development': {},
  '/innovation-design-thinking': {},
  '/education-training': {},
  '/contact': {},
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

  for (const child of node.childNodes || []) collectElementsById(child, elementsById)
}

function applyText(node, value) {
  node.childNodes = [{
    nodeName: '#text',
    value: String(value),
    parentNode: node,
  }]
}

function applyImage(node, value) {
  const src = value?.url ?? value?.src
  let changed = false
  if (src !== null && src !== undefined) {
    setAttribute(node, 'src', src)
    changed = true
  }
  if (value?.alt !== null && value?.alt !== undefined) {
    setAttribute(node, 'alt', value.alt)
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
      applyText(node, value)
      changed = true
    }
    if (config.type === 'image') changed = applyImage(node, value) || changed
  }

  return changed ? serialize(document) : html
}
