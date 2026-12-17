import { healthstratDefaults } from '../content/healthstrat-defaults.mjs'

export const payloadPageRoutes = {
  '/': { globalSlug: 'home-page', defaultPath: ['homePage'] },
  '/about': { globalSlug: 'about-us-page', defaultPath: ['aboutUsPage'] },
  '/expertise': { globalSlug: 'our-expertise-page', defaultPath: ['ourExpertisePage'] },
  '/health-care-strategy-transformation': {
    globalSlug: 'healthcare-strategy-and-transformation-page',
    defaultPath: ['services', 'healthcareStrategyAndTransformation'],
  },
  '/clinical-governance-quality': {
    globalSlug: 'clinical-governance-and-quality-page',
    defaultPath: ['services', 'clinicalGovernanceAndQuality'],
  },
  '/nursing-workforce-development': {
    globalSlug: 'nursing-and-workforce-development-page',
    defaultPath: ['services', 'nursingAndWorkforceDevelopment'],
  },
  '/innovation-design-thinking': {
    globalSlug: 'innovation-and-design-thinking-page',
    defaultPath: ['services', 'innovationAndDesignThinking'],
  },
  '/education-training': {
    globalSlug: 'education-and-training-page',
    defaultPath: ['services', 'educationAndTraining'],
  },
  '/contact': { globalSlug: 'contact-us-page', defaultPath: ['contactUsPage'] },
}

function normalizeRoutePath(routePath) {
  if (routePath === '/') return routePath
  return `/${String(routePath).replace(/^\/+|\/+$/g, '')}`
}

function getPath(value, path) {
  return path.reduce((current, key) => current?.[key], value)
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function mergeNullish(fallback, value) {
  if (value === null || value === undefined) return fallback

  if (Array.isArray(value)) {
    return value.map((item, index) => mergeNullish(fallback?.[index], item))
  }

  if (isPlainObject(value)) {
    const fallbackObject = isPlainObject(fallback) ? fallback : {}
    const keys = new Set([...Object.keys(fallbackObject), ...Object.keys(value)])
    return Object.fromEntries(
      [...keys].map((key) => [key, mergeNullish(fallbackObject[key], value[key])]),
    )
  }

  return value
}

async function fetchPublishedGlobal(payloadUrl, globalSlug, fetchImpl) {
  const url = new URL(`/api/globals/${globalSlug}`, `${payloadUrl}/`)
  url.searchParams.set('draft', 'false')
  url.searchParams.set('depth', '2')

  const response = await fetchImpl(url)
  if (!response.ok) throw new Error(`Payload request failed with status ${response.status}`)
  return response.json()
}

export function resolveSeoMetadata(pageData, fallbackMeta) {
  const publishedSeo = pageData?.source === 'payload' ? pageData.page.seo : undefined
  return {
    title: publishedSeo?.metaTitle ?? fallbackMeta.title,
    description: publishedSeo?.metaDescription ?? fallbackMeta.description,
  }
}

export async function loadHealthstratPageData(routePath, fetchImpl = fetch) {
  const route = payloadPageRoutes[normalizeRoutePath(routePath)]
  if (!route) throw new Error(`No fixed Payload Global is configured for route "${routePath}"`)

  const defaultPage = getPath(healthstratDefaults, route.defaultPath)
  const payloadUrl = String(
    import.meta.env?.PAYLOAD_URL || process.env.PAYLOAD_URL || '',
  ).replace(/\/$/, '')

  if (!payloadUrl) {
    return {
      source: 'defaults',
      siteSettings: healthstratDefaults.siteSettings,
      page: defaultPage,
    }
  }

  try {
    const siteSettings = await fetchPublishedGlobal(payloadUrl, 'site-settings', fetchImpl)
    const page = await fetchPublishedGlobal(payloadUrl, route.globalSlug, fetchImpl)

    return {
      source: 'payload',
      siteSettings: mergeNullish(healthstratDefaults.siteSettings, siteSettings),
      page: mergeNullish(defaultPage, page),
    }
  } catch (error) {
    if (process.env.HEALTHSTRAT_REQUIRE_CMS === '1') throw error
    return {
      source: 'defaults',
      siteSettings: healthstratDefaults.siteSettings,
      page: defaultPage,
    }
  }
}
