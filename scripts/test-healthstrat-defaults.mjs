import assert from 'node:assert/strict'
import { healthstratDefaults, pageRoutes } from '../src/content/healthstrat-defaults.mjs'

const requiredRoutes = ['/', '/about', '/expertise', '/health-care-strategy-transformation', '/clinical-governance-quality', '/nursing-workforce-development', '/innovation-design-thinking', '/education-training', '/contact']
const serviceCounts = {
  healthcareStrategyAndTransformation: 5,
  clinicalGovernanceAndQuality: 6,
  nursingAndWorkforceDevelopment: 7,
  innovationAndDesignThinking: 5,
  educationAndTraining: 6,
}
const serviceStructureCounts = {
  healthcareStrategyAndTransformation: { principles: 6, outcomes: 6 },
  clinicalGovernanceAndQuality: { principles: 6, outcomes: 7 },
  nursingAndWorkforceDevelopment: { principles: 6, outcomes: 7 },
  innovationAndDesignThinking: { principles: 6, outcomes: 6 },
  educationAndTraining: { principles: 6, outcomes: 6 },
}

const assertText = (value, path) => assert.ok(typeof value === 'string' && value.trim(), `${path} must be non-empty text`)
const assertImage = (value, path) => {
  assert.ok(value && typeof value === 'object', `${path} must be an image object`)
  assertText(value.src, `${path}.src`)
  assertText(value.alt, `${path}.alt`)
}
const assertItems = (value, count, path, fields = ['title']) => {
  assert.ok(Array.isArray(value), `${path} must be an array`)
  assert.equal(value.length, count, `${path} must contain exactly ${count} items`)
  value.forEach((item, index) => fields.forEach((field) => assertText(item?.[field], `${path}[${index}].${field}`)))
}
const assertSeo = (seo, path) => {
  assertText(seo?.metaTitle, `${path}.metaTitle`)
  assertText(seo?.metaDescription, `${path}.metaDescription`)
  assertText(seo?.socialSharingImage, `${path}.socialSharingImage`)
}

assert.deepEqual(Object.keys(pageRoutes), requiredRoutes)
assert.equal(healthstratDefaults.homePage.hero.mainHeading, 'Transforming Healthcare Systems Through Strategy , Clinical Leadership & Transformation')
assert.equal(healthstratDefaults.siteSettings.contactDetails.displayPhoneNumber, '+65 9117 6220')

const { homePage, aboutUsPage, ourExpertisePage, contactUsPage } = healthstratDefaults
assertText(homePage.intro.sectionDescription, 'homePage.intro.sectionDescription')
assertText(homePage.services.sectionHeading, 'homePage.services.sectionHeading')
assertText(homePage.services.sectionDescription, 'homePage.services.sectionDescription')
assertText(homePage.whyChoose.sectionHeading, 'homePage.whyChoose.sectionHeading')
assertText(homePage.strategicOutcomes.sectionHeading, 'homePage.strategicOutcomes.sectionHeading')
assertText(homePage.strategicOutcomes.sectionDescription, 'homePage.strategicOutcomes.sectionDescription')
assertText(homePage.whoWeWorkWith.sectionHeading, 'homePage.whoWeWorkWith.sectionHeading')
assertText(homePage.regionalPresence.sectionHeading, 'homePage.regionalPresence.sectionHeading')
assertText(homePage.finalCTA.heading, 'homePage.finalCTA.heading')
assertText(homePage.finalCTA.description, 'homePage.finalCTA.description')
assertImage(homePage.hero.heroImage, 'homePage.hero.heroImage')
assertItems(homePage.hero.credentials, 6, 'homePage.hero.credentials')
assertItems(homePage.services.serviceCards, 5, 'homePage.services.serviceCards')
assertItems(homePage.whyChoose.reasonItems, 5, 'homePage.whyChoose.reasonItems')
assertItems(homePage.strategicOutcomes.outcomeItems, 6, 'homePage.strategicOutcomes.outcomeItems')
assertItems(homePage.whoWeWorkWith.audienceCards, 6, 'homePage.whoWeWorkWith.audienceCards')
assertImage(homePage.regionalPresence.mainRegionalImage, 'homePage.regionalPresence.mainRegionalImage')
assertItems(homePage.regionalPresence.countryItems, 4, 'homePage.regionalPresence.countryItems', ['title', 'description'])
assertSeo(homePage.seo, 'homePage.seo')

assert.ok(Array.isArray(aboutUsPage.aboutHealthStrat.paragraphs), 'aboutUsPage.aboutHealthStrat.paragraphs must be an array')
assert.equal(aboutUsPage.aboutHealthStrat.paragraphs.length, 4, 'aboutUsPage.aboutHealthStrat.paragraphs must contain exactly 4 items')
aboutUsPage.aboutHealthStrat.paragraphs.forEach((paragraph, index) => assertText(paragraph, `aboutUsPage.aboutHealthStrat.paragraphs[${index}]`))
assertImage(aboutUsPage.founderProfile.image, 'aboutUsPage.founderProfile.image')
assertItems(aboutUsPage.leadershipProfile.items, 3, 'aboutUsPage.leadershipProfile.items', ['title', 'description'])
assertItems(aboutUsPage.additionalCredentials.items, 6, 'aboutUsPage.additionalCredentials.items')
assertItems(aboutUsPage.areasOfExpertise.items, 6, 'aboutUsPage.areasOfExpertise.items')
assertText(aboutUsPage.pageHero.pageHeading, 'aboutUsPage.pageHero.pageHeading')
assertText(aboutUsPage.pageHero.pageSubheading, 'aboutUsPage.pageHero.pageSubheading')
assertText(aboutUsPage.aboutHealthStrat.heading, 'aboutUsPage.aboutHealthStrat.heading')
assertText(aboutUsPage.founderProfile.name, 'aboutUsPage.founderProfile.name')
assertText(aboutUsPage.founderProfile.position, 'aboutUsPage.founderProfile.position')
assertText(aboutUsPage.founderProfile.profileCopy, 'aboutUsPage.founderProfile.profileCopy')
assertText(aboutUsPage.areasOfExpertise.heading, 'aboutUsPage.areasOfExpertise.heading')
assertText(aboutUsPage.areasOfExpertise.description, 'aboutUsPage.areasOfExpertise.description')
assertText(aboutUsPage.finalCTA.heading, 'aboutUsPage.finalCTA.heading')
assertText(aboutUsPage.finalCTA.description, 'aboutUsPage.finalCTA.description')
assertSeo(aboutUsPage.seo, 'aboutUsPage.seo')

assertImage(ourExpertisePage.heroIntroduction.image, 'ourExpertisePage.heroIntroduction.image')
assert.ok(Array.isArray(ourExpertisePage.heroIntroduction.paragraphs), 'ourExpertisePage.heroIntroduction.paragraphs must be an array')
assert.equal(ourExpertisePage.heroIntroduction.paragraphs.length, 2, 'ourExpertisePage.heroIntroduction.paragraphs must contain exactly 2 items')
ourExpertisePage.heroIntroduction.paragraphs.forEach((paragraph, index) => assertText(paragraph, `ourExpertisePage.heroIntroduction.paragraphs[${index}]`))
assertItems(ourExpertisePage.regionalEngagements.regions, 4, 'ourExpertisePage.regionalEngagements.regions', ['title', 'description'])
assertItems(ourExpertisePage.regionalWork.items, 6, 'ourExpertisePage.regionalWork.items')
assertItems(ourExpertisePage.whyHealthStrat.items, 5, 'ourExpertisePage.whyHealthStrat.items', ['title', 'description'])
assertText(ourExpertisePage.heroIntroduction.heading, 'ourExpertisePage.heroIntroduction.heading')
assertText(ourExpertisePage.heroIntroduction.subheading, 'ourExpertisePage.heroIntroduction.subheading')
assertText(ourExpertisePage.regionalEngagements.heading, 'ourExpertisePage.regionalEngagements.heading')
assertText(ourExpertisePage.regionalEngagements.description, 'ourExpertisePage.regionalEngagements.description')
assertText(ourExpertisePage.regionalWork.subheading, 'ourExpertisePage.regionalWork.subheading')
assertText(ourExpertisePage.whyHealthStrat.heading, 'ourExpertisePage.whyHealthStrat.heading')
assertText(ourExpertisePage.finalCTA.heading, 'ourExpertisePage.finalCTA.heading')
assertSeo(ourExpertisePage.seo, 'ourExpertisePage.seo')

for (const [serviceKey, expertiseCount] of Object.entries(serviceCounts)) {
  const service = healthstratDefaults.services[serviceKey]
  assertText(service?.serviceHeader?.pageLabel, `services.${serviceKey}.serviceHeader.pageLabel`)
  assertText(service?.serviceHeader?.serviceTitle, `services.${serviceKey}.serviceHeader.serviceTitle`)
  assertImage(service?.serviceHeader?.image, `services.${serviceKey}.serviceHeader.image`)
  assertText(service?.serviceIntroduction?.label, `services.${serviceKey}.serviceIntroduction.label`)
  assertText(service?.serviceIntroduction?.heading, `services.${serviceKey}.serviceIntroduction.heading`)
  assert.ok(Array.isArray(service?.serviceIntroduction?.paragraphs) && service.serviceIntroduction.paragraphs.length >= 1, `services.${serviceKey}.serviceIntroduction.paragraphs must be a non-empty array`)
  service.serviceIntroduction.paragraphs.forEach((paragraph, index) => assertText(paragraph, `services.${serviceKey}.serviceIntroduction.paragraphs[${index}]`))
  assertItems(service?.keyStrengths?.items, 2, `services.${serviceKey}.keyStrengths.items`, ['title', 'description'])
  assertText(service?.achievements?.heading, `services.${serviceKey}.achievements.heading`)
  assertItems(service?.achievements?.items, 7, `services.${serviceKey}.achievements.items`)
  assertItems(service?.expertiseCards?.items, expertiseCount, `services.${serviceKey}.expertiseCards.items`, ['title', 'description'])
  assertText(service?.approach?.heading, `services.${serviceKey}.approach.heading`)
  assertText(service?.approach?.subheading, `services.${serviceKey}.approach.subheading`)
  assert.ok(Array.isArray(service?.approach?.paragraphs) && service.approach.paragraphs.length >= 1, `services.${serviceKey}.approach.paragraphs must be a non-empty array`)
  assertItems(service?.approach?.principles, serviceStructureCounts[serviceKey].principles, `services.${serviceKey}.approach.principles`)
  assertText(service?.approach?.closingParagraph, `services.${serviceKey}.approach.closingParagraph`)
  assertText(service?.whoWeWorkWith?.heading, `services.${serviceKey}.whoWeWorkWith.heading`)
  assertText(service?.whoWeWorkWith?.description, `services.${serviceKey}.whoWeWorkWith.description`)
  assertItems(service?.whoWeWorkWith?.audienceItems, 6, `services.${serviceKey}.whoWeWorkWith.audienceItems`)
  assertText(service?.whyHealthStrat?.heading, `services.${serviceKey}.whyHealthStrat.heading`)
  assertText(service?.whyHealthStrat?.subheading, `services.${serviceKey}.whyHealthStrat.subheading`)
  assertItems(service?.whyHealthStrat?.reasonItems, 4, `services.${serviceKey}.whyHealthStrat.reasonItems`, ['title', 'description'])
  assertText(service?.strategicOutcomes?.heading, `services.${serviceKey}.strategicOutcomes.heading`)
  assertItems(service?.strategicOutcomes?.outcomes, serviceStructureCounts[serviceKey].outcomes, `services.${serviceKey}.strategicOutcomes.outcomes`)
  assertText(service?.strategicOutcomes?.closingStatement, `services.${serviceKey}.strategicOutcomes.closingStatement`)
  assertText(service?.finalCTA?.heading, `services.${serviceKey}.finalCTA.heading`)
  assertText(service?.finalCTA?.primaryButtonLabel, `services.${serviceKey}.finalCTA.primaryButtonLabel`)
  assertText(service?.finalCTA?.whatsAppButtonLabel, `services.${serviceKey}.finalCTA.whatsAppButtonLabel`)
  assertSeo(service?.seo, `services.${serviceKey}.seo`)
}

assertImage(contactUsPage.contactIntroduction.image, 'contactUsPage.contactIntroduction.image')
assertText(contactUsPage.pageHero.heading, 'contactUsPage.pageHero.heading')
assertText(contactUsPage.pageHero.subheading, 'contactUsPage.pageHero.subheading')
assertText(contactUsPage.pageHero.description, 'contactUsPage.pageHero.description')
assertText(contactUsPage.contactIntroduction.heading, 'contactUsPage.contactIntroduction.heading')
assertText(contactUsPage.contactIntroduction.description, 'contactUsPage.contactIntroduction.description')
assertText(contactUsPage.contactForm.heading, 'contactUsPage.contactForm.heading')
assertText(contactUsPage.contactForm.description, 'contactUsPage.contactForm.description')
assertSeo(contactUsPage.seo, 'contactUsPage.seo')
console.log('healthstrat defaults coverage ok')
