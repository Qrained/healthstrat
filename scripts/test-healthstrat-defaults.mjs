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
const serviceExpectations = {
  healthcareStrategyAndTransformation: {
    headerImage: '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/4.png',
    introductionHeading: 'Practical transformation strategies for stronger healthcare delivery',
    achievementSubheading: 'Turning healthcare ambition into sustainable system capability',
    firstExpertiseTitle: 'Care Model Redesign',
    firstExpertiseItem: 'Integrated care model development',
    approachSubheading: 'Practical, sustainable, and clinically grounded transformation',
    audienceSubheading: 'Supporting healthcare leaders across the care ecosystem',
    whySubheading: 'Experienced leadership with an integrated healthcare perspective',
    closingStatement: 'Whether you are redesigning care models, implementing transformation initiatives, or strengthening healthcare system capability, HealthStrat partners with you to deliver practical, future-ready solutions, leveraging Singapore’s experience in healthcare transformation and quality excellence.',
    metaTitle: 'Healthcare Strategy & Transformation | HealthStrat',
  },
  clinicalGovernanceAndQuality: {
    headerImage: '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/1.png',
    introductionHeading: 'Governance systems that support safer, more reliable care',
    achievementSubheading: 'Creating the foundations for safer care and stronger accountability',
    firstExpertiseTitle: 'Clinical Governance Frameworks',
    firstExpertiseItem: 'Clinical governance framework and structure development',
    approachSubheading: 'Governance as a foundation for safer care, not a compliance exercise alone',
    audienceSubheading: 'Supporting healthcare organisations across care settings',
    whySubheading: 'Clinical leadership experience with practical governance expertise',
    closingStatement: 'Whether you are strengthening clinical governance, improving patient safety systems, or preparing for accreditation, HealthStrat partners with healthcare organisations to deliver practical, sustainable, and high-impact solutions.',
    metaTitle: 'Clinical Governance & Quality | HealthStrat',
  },
  nursingAndWorkforceDevelopment: {
    headerImage: 'assets/img/for_ain_extracted_images/healthstrat_extracted_images/nursing-workforce-banner-wide-v2.png',
    introductionHeading: 'Building resilient, capable teams for the future of care',
    achievementSubheading: 'Strengthening workforce performance, engagement, and future readiness',
    firstExpertiseTitle: 'Leadership Development',
    firstExpertiseItem: 'Nursing leadership development',
    approachSubheading: 'Workforce transformation that goes beyond staffing solutions',
    audienceSubheading: 'Supporting workforce leaders across the healthcare ecosystem',
    whySubheading: 'Executive nursing leadership with practical workforce expertise',
    closingStatement: 'Whether you are developing healthcare leaders, strengthening workforce capability, or designing education programs for the future of care delivery, HealthStrat partners with organisations to create impactful, practical, and sustainable learning solutions.',
    metaTitle: 'Nursing & Workforce Development | HealthStrat',
  },
  innovationAndDesignThinking: {
    headerImage: '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/2.png',
    introductionHeading: 'Human-centred innovation for practical healthcare improvement',
    achievementSubheading: 'Building the conditions for smarter healthcare transformation',
    firstExpertiseTitle: 'AI Integration in Clinical Workflows',
    firstExpertiseItem: 'AI readiness assessment',
    approachSubheading: 'Innovation that remains practical, clinical, and sustainable',
    audienceSubheading: 'Supporting healthcare innovation across the care ecosystem',
    whySubheading: 'Healthcare Innovation Grounded in Clinical Expertise',
    closingStatement: 'Whether you are exploring digital transformation, redesigning healthcare services, or strengthening innovation capability, HealthStrat partners with healthcare organisations to deliver practical, people-centred, and sustainable transformation solutions.',
    metaTitle: 'Innovation & Design Thinking | HealthStrat',
  },
  educationAndTraining: {
    headerImage: '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/3.png',
    introductionHeading: 'Practical education for capable leaders, confident teams, and quality care',
    achievementSubheading: 'Building capability for workforce transformation and care excellence',
    firstExpertiseTitle: 'Executive Workshops & Leadership Programs',
    firstExpertiseItem: 'Executive leadership workshops',
    approachSubheading: 'Practical, evidence-based learning aligned with workforce needs',
    audienceSubheading: 'Supporting learning across healthcare organisations and education settings',
    whySubheading: 'Deep healthcare leadership and education experience',
    closingStatement: 'Whether you are developing healthcare leaders, strengthening workforce capability, or designing education programs for the future of care delivery, HealthStrat partners with organisations to create impactful, practical, and sustainable learning solutions.',
    metaTitle: 'Education & Training | HealthStrat',
  },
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
assert.equal(healthstratDefaults.siteSettings.footer.copyrightText, 'Copyright © 2026 HealthStrat Singapore. All rights reserved.')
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
assertItems(aboutUsPage.leadershipProfile.items, 4, 'aboutUsPage.leadershipProfile.items', ['title', 'description'])
assertItems(aboutUsPage.additionalCredentials.items, 5, 'aboutUsPage.additionalCredentials.items', ['title', 'description'])
assertItems(aboutUsPage.areasOfExpertise.items, 6, 'aboutUsPage.areasOfExpertise.items')
assertText(aboutUsPage.pageHero.pageHeading, 'aboutUsPage.pageHero.pageHeading')
assertText(aboutUsPage.pageHero.pageSubheading, 'aboutUsPage.pageHero.pageSubheading')
assertText(aboutUsPage.aboutHealthStrat.heading, 'aboutUsPage.aboutHealthStrat.heading')
assert.equal(aboutUsPage.aboutHealthStrat.eyebrowLabel, 'About HealthStrat')
assert.equal(aboutUsPage.founderProfile.heading, 'Meet Dr Prema K.')
assertText(aboutUsPage.founderProfile.name, 'aboutUsPage.founderProfile.name')
assert.equal(aboutUsPage.founderProfile.name, 'Dr Prema K.')
assert.equal(aboutUsPage.founderProfile.position, 'Founder & Executive Director, HealthStrat Singapore')
assert.equal(aboutUsPage.founderProfile.profileCopy, 'Dr Prema K. is a senior healthcare transformation leader with extensive leadership experience across healthcare systems, hospitals, community care, workforce development, and healthcare education.')
assert.equal(aboutUsPage.founderProfile.teachingNote, 'Decades of teaching and curriculum development experience – educated thousands of nurses and healthcare providers in clinical practice, leadership, research and evidence based practice.')
assert.equal(aboutUsPage.founderProfile.image.src, 'assets/img/1.png')
assert.deepEqual(aboutUsPage.leadershipProfile.items.at(-1), {
  title: 'Practical Leadership Approach',
  description: 'Combines strategic thinking with practical execution grounded in healthcare operations.',
})
assert.deepEqual(aboutUsPage.additionalCredentials.items[0], {
  title: 'International Recognition',
  description: 'World Health Organisation Scholar',
})
assertText(aboutUsPage.areasOfExpertise.heading, 'aboutUsPage.areasOfExpertise.heading')
assertText(aboutUsPage.areasOfExpertise.description, 'aboutUsPage.areasOfExpertise.description')
assertText(aboutUsPage.finalCTA.heading, 'aboutUsPage.finalCTA.heading')
assertText(aboutUsPage.finalCTA.description, 'aboutUsPage.finalCTA.description')
assertSeo(aboutUsPage.seo, 'aboutUsPage.seo')

assertImage(ourExpertisePage.heroIntroduction.image, 'ourExpertisePage.heroIntroduction.image')
assert.ok(Array.isArray(ourExpertisePage.heroIntroduction.paragraphs), 'ourExpertisePage.heroIntroduction.paragraphs must be an array')
assert.equal(ourExpertisePage.heroIntroduction.paragraphs.length, 2, 'ourExpertisePage.heroIntroduction.paragraphs must contain exactly 2 items')
ourExpertisePage.heroIntroduction.paragraphs.forEach((paragraph, index) => assertText(paragraph, `ourExpertisePage.heroIntroduction.paragraphs[${index}]`))
assertItems(ourExpertisePage.regionalEngagements.regions, 4, 'ourExpertisePage.regionalEngagements.regions')
assertItems(ourExpertisePage.regionalWork.items, 6, 'ourExpertisePage.regionalWork.items')
assertItems(ourExpertisePage.whyHealthStrat.items, 5, 'ourExpertisePage.whyHealthStrat.items', ['title', 'description'])
assertText(ourExpertisePage.heroIntroduction.heading, 'ourExpertisePage.heroIntroduction.heading')
assertText(ourExpertisePage.heroIntroduction.subheading, 'ourExpertisePage.heroIntroduction.subheading')
assertText(ourExpertisePage.regionalEngagements.heading, 'ourExpertisePage.regionalEngagements.heading')
assertText(ourExpertisePage.regionalEngagements.description, 'ourExpertisePage.regionalEngagements.description')
assertText(ourExpertisePage.regionalWork.subheading, 'ourExpertisePage.regionalWork.subheading')
assertText(ourExpertisePage.whyHealthStrat.heading, 'ourExpertisePage.whyHealthStrat.heading')
assertText(ourExpertisePage.finalCTA.heading, 'ourExpertisePage.finalCTA.heading')
assert.equal(ourExpertisePage.heroIntroduction.subheading, 'Practical healthcare expertise for safer, future-ready systems')
assert.deepEqual(ourExpertisePage.heroIntroduction.paragraphs, [
  'HealthStrat was established to support healthcare leaders navigating increasingly complex healthcare environments shaped by ageing populations, workforce challenges, rising expectations for patient safety, and rapid technological change.',
  'Today, HealthStrat supports healthcare organisations across Asia through consulting, leadership advisory, workforce transformation, and education initiatives.',
])
assert.equal(ourExpertisePage.heroIntroduction.image.src, 'assets/img/for_ain_extracted_images/healthstrat_extracted_images/expertise-strategic-planning-banner.png')
assert.equal(ourExpertisePage.areasOfExpertiseImage.src, '/assets/img/for_ain_extracted_images/gregleadership-lessons.png')
assert.equal(ourExpertisePage.regionalEngagements.description, 'Healthcare support across Singapore and Asia')
assert.deepEqual(ourExpertisePage.regionalEngagements.regions.map(({ title }) => title), ['Singapore', 'India', 'Indonesia', 'China'])
assert.deepEqual(ourExpertisePage.regionalWork.items.map(({ title }) => title), ['Patient safety and quality improvement', 'Clinical governance implementation', 'Workforce optimisation', 'Hospital development', 'Healthcare leadership training', 'Community care transformation'])
assert.deepEqual(ourExpertisePage.whyHealthStrat.items[0], {
  title: 'Executive Healthcare Leadership Experience',
  description: 'Led by a former CEO and Chief Nurse with deep operational expertise.',
})
assert.equal(ourExpertisePage.finalCTA.eyebrowLabel, 'Partner With HealthStrat')
assert.equal(ourExpertisePage.finalCTA.heading, 'Whether you are strengthening clinical governance, redesigning workforce capability, or leading healthcare transformation, HealthStrat brings strategic leadership and practical expertise to help you move forward with confidence.')
assert.equal(ourExpertisePage.finalCTA.primaryButtonLabel, 'Schedule a Consultation')
assert.equal(ourExpertisePage.finalCTA.whatsAppButtonLabel, 'Contact Us')
assertSeo(ourExpertisePage.seo, 'ourExpertisePage.seo')

for (const [serviceKey, expertiseCount] of Object.entries(serviceCounts)) {
  const service = healthstratDefaults.services[serviceKey]
  const expected = serviceExpectations[serviceKey]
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
  assert.equal(service.serviceHeader.image.src, expected.headerImage)
  assert.equal(service.serviceIntroduction.heading, expected.introductionHeading)
  assert.equal(service.achievements.subheading, expected.achievementSubheading)
  assert.equal(service.expertiseCards.heading, 'Our Areas of Expertise')
  assert.equal(service.expertiseCards.items[0].title, expected.firstExpertiseTitle)
  assert.equal(service.expertiseCards.items[0].description, 'Includes:')
  assert.equal(service.expertiseCards.items[0].includes[0].title, expected.firstExpertiseItem)
  assert.equal(service.approach.subheading, expected.approachSubheading)
  assert.equal(service.whoWeWorkWith.subheading, expected.audienceSubheading)
  assert.equal(service.whyHealthStrat.subheading, expected.whySubheading)
  assert.equal(service.strategicOutcomes.subheading, 'HealthStrat helps organisations')
  assert.equal(service.strategicOutcomes.closingStatement, expected.closingStatement)
  assert.equal(service.finalCTA.heading, expected.closingStatement)
  assert.equal(service.seo.metaTitle, expected.metaTitle)
}

assert.ok(new Set(Object.values(healthstratDefaults.services).map((service) => service.strategicOutcomes.closingStatement)).size > 1, 'service strategic outcome closing statements must not all use one generic value')

assertImage(contactUsPage.contactIntroduction.image, 'contactUsPage.contactIntroduction.image')
assertText(contactUsPage.pageHero.heading, 'contactUsPage.pageHero.heading')
assertText(contactUsPage.pageHero.subheading, 'contactUsPage.pageHero.subheading')
assertText(contactUsPage.pageHero.description, 'contactUsPage.pageHero.description')
assertText(contactUsPage.contactIntroduction.heading, 'contactUsPage.contactIntroduction.heading')
assertText(contactUsPage.contactIntroduction.description, 'contactUsPage.contactIntroduction.description')
assertText(contactUsPage.contactForm.heading, 'contactUsPage.contactForm.heading')
assertText(contactUsPage.contactForm.description, 'contactUsPage.contactForm.description')
assert.equal(contactUsPage.contactIntroduction.image.src, '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/dr-prema-contact-landscape.png')
assert.equal(contactUsPage.contactIntroduction.heading, 'Let’s shape the future of healthcare—together.')
assert.deepEqual(contactUsPage.contactMethods, { emailLabel: 'Gmail', whatsAppLabel: 'Whatsapp', linkedInLabel: 'LinkedIn' })
assert.deepEqual(contactUsPage.contactForm, {
  heading: "Please don't hesitate to complete the contact form below",
  description: 'Send us a note and we will get back to you with thoughtful, practical support for your healthcare goals.',
  nameLabel: 'Your full name *',
  emailLabel: 'Gmail *',
  subjectLabel: 'Whatsapp *',
  messageLabel: 'Contact Us *',
  submitButtonLabel: 'Contact Us',
})
assertSeo(contactUsPage.seo, 'contactUsPage.seo')
console.log('healthstrat defaults coverage ok')
