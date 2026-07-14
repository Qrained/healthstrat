import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'

import { healthstratDefaults } from '../src/content/healthstrat-defaults.mjs'

const cmsPackage = JSON.parse(readFileSync('cms/package.json', 'utf8'))
assert.equal(cmsPackage.scripts?.['seed:healthstrat'], undefined)
assert.ok(
  !Object.values(cmsPackage.scripts ?? {}).some((command) =>
    /(?:^|[\\/])seed-healthstrat\.ts(?:\s|$)/.test(command),
  ),
  'CMS package scripts must not expose the retired generic Pages seed',
)
assert.equal(
  cmsPackage.scripts?.['seed:healthstrat-globals'],
  'tsx src/scripts/seed-healthstrat-globals.ts',
)

const retiredSeed = readFileSync('cms/src/scripts/seed-healthstrat.ts', 'utf8')
assert.doesNotMatch(retiredSeed, /collection:\s*['"]pages['"]/)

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

const migrationFiles = readdirSync('cms/src/migrations').filter((file) => file.endsWith('_initial.ts'))
assert.equal(migrationFiles.length, 1, 'CMS must keep one current initial migration')
const migration = readFileSync(`cms/src/migrations/${migrationFiles[0]}`, 'utf8')
for (const retiredPattern of [
  'CREATE TABLE \\`pages',
  'pages_editable',
  'pages_blocks',
  '\\`pages_id\\`',
  'REFERENCES \\`pages\\`',
]) {
  assert.ok(!migration.includes(retiredPattern), `Migration must not include ${retiredPattern}`)
}
assert.ok(migration.includes('\\`internal_image_name\\` text'), 'Migration must include media.internalImageName')
for (const fixedTable of [
  'site_settings',
  'home_page',
  'about_us_page',
  'our_expertise_page',
  'svc_strategy',
  'svc_clinical',
  'svc_nursing',
  'svc_innovation',
  'svc_education',
  'contact_us_page',
]) {
  assert.ok(
    migration.includes('CREATE TABLE IF NOT EXISTS \\`' + fixedTable + '\\`'),
    `Migration must create ${fixedTable}`,
  )
}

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
  assert.match(source, /afterChange:\s*\[triggerPagesDeployAfterChange\]/)
  assert.match(source, /drafts:\s*true/)
  assert.match(source, /max:\s*20/)
}
assert.match(serviceFactory, /publishedOrAuthenticated/)
assert.match(serviceFactory, /afterChange:\s*\[triggerPagesDeployAfterChange\]/)
assert.match(serviceFactory, /drafts:\s*true/)
assert.match(serviceFactory, /max:\s*20/)
assert.match(serviceFactory, /expertiseItemCount:\s*number/)
assert.match(serviceFactory, /includeCounts:\s*readonly number\[\]/)
assert.doesNotMatch(serviceFactory, /name:\s*(?:['"]card[123]['"]|`card\$\{)/)
assert.match(
  serviceFactory,
  /fixedArray\(\s*['"]items['"]\s*,\s*['"]Expertise cards['"]\s*,\s*expertiseItemCount\s*,\s*expertiseItemCount/,
)
assert.match(serviceFactory, /name:\s*['"]includes['"][\s\S]*?type:\s*['"]array['"]/)
assert.match(serviceFactory, /validate:\s*\(value,\s*\{\s*path\s*\}\)\s*=>/)
assert.match(serviceFactory, /rowIndex\s*=\s*path\.at\(-2\)/)
assert.match(serviceFactory, /expectedCount\s*=\s*includeCounts\[rowIndex\]/)
assert.match(serviceFactory, /actualCount\s*===\s*expectedCount/)
assert.doesNotMatch(
  serviceFactory,
  /fixedArray\(\s*['"]includes['"]\s*,\s*['"]Included items['"]\s*,\s*1\s*,\s*12/,
)
assert.doesNotMatch(
  serviceFactory,
  /name:\s*['"]includes['"][\s\S]*?(?:minRows:\s*1[\s\S]*?maxRows:\s*12|maxRows:\s*12[\s\S]*?minRows:\s*1)/,
)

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

const serviceDefaults = [
  healthstratDefaults.services.healthcareStrategyAndTransformation,
  healthstratDefaults.services.clinicalGovernanceAndQuality,
  healthstratDefaults.services.nursingAndWorkforceDevelopment,
  healthstratDefaults.services.innovationAndDesignThinking,
  healthstratDefaults.services.educationAndTraining,
]

for (const [index, defaults] of serviceDefaults.entries()) {
  const source = globalSources[index + 4]
  const expertiseItemCountMatch = source.match(/expertiseItemCount:\s*(\d+)/)
  const includeCountsMatch = source.match(/includeCounts:\s*\[([^\]]+)\]/)
  assert.ok(expertiseItemCountMatch, `${fixedGlobals[index + 4][1]} must configure expertiseItemCount`)
  assert.ok(includeCountsMatch, `${fixedGlobals[index + 4][1]} must configure includeCounts`)

  const actualExpertiseItemCount = Number(expertiseItemCountMatch[1])
  const actualIncludeCounts = includeCountsMatch[1].split(',').map((value) => Number(value.trim()))
  assert.equal(
    actualExpertiseItemCount,
    defaults.expertiseCards.items.length,
    `${fixedGlobals[index + 4][1]} expertiseItemCount must match its expertise card defaults`,
  )
  const expectedIncludeCounts = defaults.expertiseCards.items.map((card) => card.includes.length)
  assert.deepEqual(
    actualIncludeCounts,
    expectedIncludeCounts,
    `${fixedGlobals[index + 4][1]} includeCounts must match its expertise card defaults`,
  )
}

console.log('payload schema ok')
