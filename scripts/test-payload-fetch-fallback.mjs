import assert from 'node:assert/strict'
import { healthstratDefaults } from '../src/content/healthstrat-defaults.mjs'
import { loadHealthstratPageData } from '../src/lib/payload-globals.mjs'

const originalPayloadUrl = process.env.PAYLOAD_URL
process.env.PAYLOAD_URL = 'https://cms.example.com/'

try {
  const failingFetch = async () => {
    throw new Error('network unavailable')
  }

  const fallbackResult = await loadHealthstratPageData('/', failingFetch)
  assert.equal(
    fallbackResult.page.hero.mainHeading,
    'Transforming Healthcare Systems Through Strategy , Clinical Leadership & Transformation',
  )
  assert.deepEqual(fallbackResult.siteSettings, healthstratDefaults.siteSettings)
  assert.equal(fallbackResult.source, 'defaults')

  const requestedUrls = []
  const publishedFetch = async (url) => {
    requestedUrls.push(String(url))

    if (String(url).includes('/site-settings?')) {
      return {
        ok: true,
        json: async () => ({
          header: { homeMenuLabel: '', aboutUsMenuLabel: null },
          footer: null,
          testBoolean: false,
        }),
      }
    }

    return {
      ok: true,
      json: async () => ({
        hero: {
          mainHeading: 'Published heading',
          primaryButtonLabel: null,
          credentials: [],
        },
        intro: null,
      }),
    }
  }

  const publishedResult = await loadHealthstratPageData('/', publishedFetch)
  assert.deepEqual(requestedUrls, [
    'https://cms.example.com/api/globals/site-settings?draft=false&depth=2',
    'https://cms.example.com/api/globals/home-page?draft=false&depth=2',
  ])
  assert.equal(publishedResult.source, 'payload')
  assert.equal(publishedResult.siteSettings.header.homeMenuLabel, '')
  assert.equal(publishedResult.siteSettings.testBoolean, false)
  assert.equal(
    publishedResult.siteSettings.header.aboutUsMenuLabel,
    healthstratDefaults.siteSettings.header.aboutUsMenuLabel,
  )
  assert.deepEqual(publishedResult.siteSettings.footer, healthstratDefaults.siteSettings.footer)
  assert.equal(publishedResult.page.hero.mainHeading, 'Published heading')
  assert.equal(
    publishedResult.page.hero.primaryButtonLabel,
    healthstratDefaults.homePage.hero.primaryButtonLabel,
  )
  assert.deepEqual(publishedResult.page.hero.credentials, [])
  assert.deepEqual(publishedResult.page.intro, healthstratDefaults.homePage.intro)

  console.log('payload fetch fallback ok')
} finally {
  if (originalPayloadUrl === undefined) delete process.env.PAYLOAD_URL
  else process.env.PAYLOAD_URL = originalPayloadUrl
}
