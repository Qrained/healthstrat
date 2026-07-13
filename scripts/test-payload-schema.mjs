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

const config = readFileSync('cms/src/payload.config.ts', 'utf8')
assert.doesNotMatch(config, /\bPages\b/)
assert.match(config, /collections:\s*\[\s*Users\s*,\s*Media\s*\]/)

const fixedGlobals = [
  ['cms/src/globals/SiteSettings.ts', 'SiteSettings', 'site-settings'],
  ['cms/src/globals/HomePage.ts', 'HomePage', 'home-page'],
  ['cms/src/globals/AboutUsPage.ts', 'AboutUsPage', 'about-us-page'],
  ['cms/src/globals/OurExpertisePage.ts', 'OurExpertisePage', 'our-expertise-page'],
  [
    'cms/src/globals/services/HealthcareStrategyAndTransformationPage.ts',
    'HealthcareStrategyAndTransformationPage',
    'healthcare-strategy-and-transformation-page',
  ],
  [
    'cms/src/globals/services/ClinicalGovernanceAndQualityPage.ts',
    'ClinicalGovernanceAndQualityPage',
    'clinical-governance-and-quality-page',
  ],
  [
    'cms/src/globals/services/NursingAndWorkforceDevelopmentPage.ts',
    'NursingAndWorkforceDevelopmentPage',
    'nursing-and-workforce-development-page',
  ],
  [
    'cms/src/globals/services/InnovationAndDesignThinkingPage.ts',
    'InnovationAndDesignThinkingPage',
    'innovation-and-design-thinking-page',
  ],
  [
    'cms/src/globals/services/EducationAndTrainingPage.ts',
    'EducationAndTrainingPage',
    'education-and-training-page',
  ],
  ['cms/src/globals/ContactUsPage.ts', 'ContactUsPage', 'contact-us-page'],
]

const globalsBlock = config.match(/globals:\s*\[([\s\S]*?)\],\s*cors:/)?.[1]
assert.ok(globalsBlock, 'payload config must register a globals array')
assert.deepEqual(
  globalsBlock.match(/\b[A-Z][A-Za-z]+Page\b|\bSiteSettings\b/g),
  fixedGlobals.map(([, exportName]) => exportName),
)

const globalSources = fixedGlobals.map(([file, exportName, slug]) => {
  const source = readFileSync(file, 'utf8')
  assert.match(source, new RegExp(`export const ${exportName}`), `${file} must export ${exportName}`)
  assert.match(source, new RegExp(`['\"]${slug}['\"]`), `${file} must use slug ${slug}`)
  assert.match(globalsBlock, new RegExp(`\\b${exportName}\\b`), `${exportName} must be registered`)
  return source
})

const serviceFactory = readFileSync('cms/src/globals/createServicePageGlobal.ts', 'utf8')
const allGlobals = `${globalSources.join('\n')}\n${serviceFactory}`
assert.doesNotMatch(allGlobals, /type:\s*['\"]blocks['\"]/)

for (const source of [...globalSources.slice(0, 4), globalSources.at(-1)]) {
  assert.match(source, /publishedOrAuthenticated/)
  assert.match(source, /drafts:\s*true/)
  assert.match(source, /max:\s*20/)
}
assert.match(serviceFactory, /publishedOrAuthenticated/)
assert.match(serviceFactory, /drafts:\s*true/)
assert.match(serviceFactory, /max:\s*20/)

const siteSettings = globalSources[0]
for (const tab of [
  'Header',
  'Mobile Navigation Or Contact Panel',
  'Footer',
  'Contact Details',
  'Form Messages',
]) {
  assert.match(siteSettings, new RegExp(`label:\\s*['\"]${tab}['\"]`))
}

const homePage = globalSources[1]
for (const [field, rows] of [
  ['serviceCards', 5],
  ['audienceCards', 6],
  ['countryItems', 4],
]) {
  assert.match(homePage, new RegExp(`fixedArray\\(\\s*['\"]${field}['\"][\\s\\S]*?${rows}\\s*,\\s*${rows}`))
}

const aboutUsPage = globalSources[2]
assert.match(aboutUsPage, /fixedArray\(\s*['\"]items['\"]\s*,\s*['\"]Leadership profiles['\"]\s*,\s*4\s*,\s*4/)

for (const [field, label, rows] of [
  ['items', 'Key strengths', 2],
  ['items', 'Achievements', 7],
  ['audienceItems', 'Audience items', 6],
  ['reasonItems', 'Reasons', 4],
]) {
  assert.match(
    serviceFactory,
    new RegExp(`fixedArray\\(\\s*['\"]${field}['\"]\\s*,\\s*['\"]${label}['\"]\\s*,\\s*${rows}\\s*,\\s*${rows}`),
  )
}

for (const [index, rows] of [5, 6, 7, 5, 6].entries()) {
  assert.match(
    globalSources[index + 4],
    new RegExp(`expertiseCardCount:\\s*${rows}`),
    `${fixedGlobals[index + 4][1]} must use expertiseCardCount ${rows}`,
  )
}

console.log('payload schema ok')
