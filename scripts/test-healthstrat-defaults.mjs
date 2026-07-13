import assert from 'node:assert/strict'
import { healthstratDefaults, pageRoutes } from '../src/content/healthstrat-defaults.mjs'

const requiredRoutes = ['/', '/about', '/expertise', '/health-care-strategy-transformation', '/clinical-governance-quality', '/nursing-workforce-development', '/innovation-design-thinking', '/education-training', '/contact']
assert.deepEqual(Object.keys(pageRoutes), requiredRoutes)
assert.equal(healthstratDefaults.homePage.hero.mainHeading, 'Transforming Healthcare Systems Through Strategy , Clinical Leadership & Transformation')
assert.equal(healthstratDefaults.siteSettings.contactDetails.displayPhoneNumber, '+65 9117 6220')
assert.equal(healthstratDefaults.homePage.services.serviceCards.length, 5)
assert.equal(healthstratDefaults.homePage.whoWeWorkWith.audienceCards.length, 6)
assert.equal(healthstratDefaults.homePage.regionalPresence.countryItems.length, 4)
assert.equal(healthstratDefaults.services.healthcareStrategyAndTransformation.expertiseCards.items.length, 5)
assert.equal(healthstratDefaults.services.clinicalGovernanceAndQuality.expertiseCards.items.length, 6)
assert.equal(healthstratDefaults.services.nursingAndWorkforceDevelopment.expertiseCards.items.length, 7)
assert.equal(healthstratDefaults.services.innovationAndDesignThinking.expertiseCards.items.length, 5)
assert.equal(healthstratDefaults.services.educationAndTraining.expertiseCards.items.length, 6)
console.log('healthstrat defaults coverage ok')
