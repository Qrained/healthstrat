import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const mapping = await readFile(new URL('../docs/payload-frontend-mapping.md', import.meta.url), 'utf8')
const requiredIdentifiers = [
  'healthstrat-shared-header-logo',
  'healthstrat-home-hero-main-heading',
  'healthstrat-about-hero-heading',
  'healthstrat-expertise-hero-',
  'healthstrat-service-strategy-header-',
  'healthstrat-service-clinical-header-',
  'healthstrat-service-nursing-header-',
  'healthstrat-service-innovation-header-',
  'healthstrat-service-education-header-',
  'healthstrat-contact-hero-',
]

for (const identifier of requiredIdentifiers) assert.ok(mapping.includes(identifier), `missing stable mapping identifier: ${identifier}`)
console.log('payload mapping document coverage ok')
