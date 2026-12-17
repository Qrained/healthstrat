import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { getPayload, type Field, type GlobalConfig, type Payload } from 'payload'

import { healthstratDefaults } from '../../../src/content/healthstrat-defaults.mjs'
import { AboutUsPage } from '../globals/AboutUsPage'
import { ContactUsPage } from '../globals/ContactUsPage'
import { HomePage } from '../globals/HomePage'
import { OurExpertisePage } from '../globals/OurExpertisePage'
import { ClinicalGovernanceAndQualityPage } from '../globals/services/ClinicalGovernanceAndQualityPage'
import { EducationAndTrainingPage } from '../globals/services/EducationAndTrainingPage'
import { HealthcareStrategyAndTransformationPage } from '../globals/services/HealthcareStrategyAndTransformationPage'
import { InnovationAndDesignThinkingPage } from '../globals/services/InnovationAndDesignThinkingPage'
import { NursingAndWorkforceDevelopmentPage } from '../globals/services/NursingAndWorkforceDevelopmentPage'
import { SiteSettings } from '../globals/SiteSettings'
import config from '../payload.config'
import type { Config } from '../payload-types'

type DataRecord = Record<string, unknown>
type GlobalSlug = keyof Config['globals']
type ImageDefault = { alt?: string; src: string }
type SeedDefinition = {
  config: GlobalConfig
  defaults: DataRecord
  slug: GlobalSlug
}
type FillResult = {
  changed: boolean
  data: DataRecord
  incomplete: boolean
}

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const publicRoot = path.join(projectRoot, 'public')
const mediaCache = new Map<string, number | string>()

const seedDefinitions: SeedDefinition[] = [
  { slug: 'site-settings', config: SiteSettings, defaults: healthstratDefaults.siteSettings },
  { slug: 'home-page', config: HomePage, defaults: healthstratDefaults.homePage },
  { slug: 'about-us-page', config: AboutUsPage, defaults: healthstratDefaults.aboutUsPage },
  {
    slug: 'our-expertise-page',
    config: OurExpertisePage,
    defaults: healthstratDefaults.ourExpertisePage,
  },
  {
    slug: 'healthcare-strategy-and-transformation-page',
    config: HealthcareStrategyAndTransformationPage,
    defaults: healthstratDefaults.services.healthcareStrategyAndTransformation,
  },
  {
    slug: 'clinical-governance-and-quality-page',
    config: ClinicalGovernanceAndQualityPage,
    defaults: healthstratDefaults.services.clinicalGovernanceAndQuality,
  },
  {
    slug: 'nursing-and-workforce-development-page',
    config: NursingAndWorkforceDevelopmentPage,
    defaults: healthstratDefaults.services.nursingAndWorkforceDevelopment,
  },
  {
    slug: 'innovation-and-design-thinking-page',
    config: InnovationAndDesignThinkingPage,
    defaults: healthstratDefaults.services.innovationAndDesignThinking,
  },
  {
    slug: 'education-and-training-page',
    config: EducationAndTrainingPage,
    defaults: healthstratDefaults.services.educationAndTraining,
  },
  { slug: 'contact-us-page', config: ContactUsPage, defaults: healthstratDefaults.contactUsPage },
]

function isRecord(value: unknown): value is DataRecord {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function isMissing(value: unknown): boolean {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (isRecord(value)) return Object.keys(value).length === 0
  return false
}

function getFieldName(field: Field): string | undefined {
  return 'name' in field && typeof field.name === 'string' ? field.name : undefined
}

function normalizeImageDefault(value: unknown): ImageDefault | undefined {
  if (typeof value === 'string') return { src: value }
  if (isRecord(value) && typeof value.src === 'string') {
    return { src: value.src, alt: typeof value.alt === 'string' ? value.alt : undefined }
  }
  return undefined
}

function defaultAlt(src: string): string {
  return path
    .basename(src, path.extname(src))
    .replaceAll(/[-_]+/g, ' ')
    .replaceAll(/\s+/g, ' ')
    .trim()
}

async function resolveMedia(payload: Payload, value: unknown): Promise<number | string | undefined> {
  const image = normalizeImageDefault(value)
  if (!image) return undefined

  const sourceName = image.src.replaceAll('\\', '/').replace(/^\/+/, '')
  const cachedID = mediaCache.get(sourceName)
  if (cachedID !== undefined) return cachedID

  const existing = await payload.find({
    collection: 'media',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { internalImageName: { equals: sourceName } },
  })
  const existingID = existing.docs[0]?.id
  if (existingID !== undefined) {
    mediaCache.set(sourceName, existingID)
    return existingID
  }

  const filePath = path.resolve(publicRoot, sourceName)
  const relativePath = path.relative(publicRoot, filePath)
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath) || !fs.existsSync(filePath)) {
    console.warn(`Skipping unavailable seed image: ${sourceName}`)
    return undefined
  }

  const media = await payload.create({
    collection: 'media',
    data: {
      alt: image.alt?.trim() || defaultAlt(sourceName),
      internalImageName: sourceName,
    },
    filePath,
    overrideAccess: true,
  })
  mediaCache.set(sourceName, media.id)
  return media.id
}

async function normalizeArrayRows(
  payload: Payload,
  fields: Field[],
  defaults: unknown[],
): Promise<{ incomplete: boolean; rows: DataRecord[] }> {
  const onlyFieldName = fields.length === 1 ? getFieldName(fields[0]) : undefined
  const results = await Promise.all(
    defaults.map(async (row) => {
      const rowDefaults = getArrayRowDefaults(row, onlyFieldName)
      const result = await fillMissingFields(payload, fields, {}, rowDefaults)
      return result
    }),
  )
  return {
    incomplete: results.some((result) => result.incomplete),
    rows: results.map((result) => result.data),
  }
}

function getArrayRowDefaults(row: unknown, onlyFieldName?: string): DataRecord {
  return isRecord(row) ? row : onlyFieldName ? { [onlyFieldName]: row } : {}
}

function getSingleEditableFieldName(fields: Field[]): string | undefined {
  const editableNames = fields
    .map((field) => getFieldName(field))
    .filter(
      (name): name is string =>
        typeof name === 'string' && name.length > 0 && name !== 'id' && !name.startsWith('_'),
    )

  return editableNames.length === 1 ? editableNames[0] : undefined
}

async function fillMissingFields(
  payload: Payload,
  fields: Field[],
  current: DataRecord,
  defaults: DataRecord,
): Promise<FillResult> {
  const data: DataRecord = {}
  let changed = false
  let incomplete = false

  for (const field of fields) {
    if (field.type === 'tabs') {
      for (const tab of field.tabs) {
        const tabName = 'name' in tab && typeof tab.name === 'string' ? tab.name : undefined
        const tabCurrent = tabName && isRecord(current[tabName]) ? current[tabName] : current
        const tabDefaults = tabName && isRecord(defaults[tabName]) ? defaults[tabName] : defaults
        const result = await fillMissingFields(payload, tab.fields, tabCurrent, tabDefaults)
        incomplete ||= result.incomplete

        if (result.changed) {
          changed = true
          if (tabName) {
            data[tabName] = { ...tabCurrent, ...result.data }
          } else {
            Object.assign(data, result.data)
          }
        }
      }
      continue
    }

    const name = getFieldName(field)
    if (!name) continue

    const currentValue = current[name]
    const defaultValue = defaults[name]

    if (field.type === 'array' && Array.isArray(defaultValue)) {
      const onlyFieldName = getSingleEditableFieldName(field.fields)
      const currentRows = Array.isArray(currentValue) ? currentValue : []
      let arrayChanged = !Array.isArray(currentValue) || currentRows.length !== defaultValue.length
      const rows: DataRecord[] = []

      for (const [index, rowDefault] of defaultValue.entries()) {
        const currentRow = isRecord(currentRows[index]) ? currentRows[index] : {}
        const result = await fillMissingFields(
          payload,
          field.fields,
          currentRow,
          getArrayRowDefaults(rowDefault, onlyFieldName),
        )
        incomplete ||= result.incomplete
        if (result.changed) arrayChanged = true
        rows.push(result.changed ? { ...currentRow, ...result.data } : currentRow)
      }

      if (arrayChanged) {
        data[name] = rows
        changed = true
      }
      continue
    }

    if (field.type === 'group') {
      const groupCurrent = isRecord(currentValue) ? currentValue : {}
      const groupDefaults = isRecord(defaultValue) ? defaultValue : {}
      const result = await fillMissingFields(payload, field.fields, groupCurrent, groupDefaults)
      incomplete ||= result.incomplete
      if (result.changed) {
        data[name] = { ...groupCurrent, ...result.data }
        changed = true
      }
      continue
    }

    if (!isMissing(currentValue) || isMissing(defaultValue)) continue

    if (field.type === 'upload') {
      const mediaID = await resolveMedia(payload, defaultValue)
      if (mediaID !== undefined) {
        data[name] = mediaID
        changed = true
      } else if (field.required) {
        incomplete = true
      }
      continue
    }

    data[name] = defaultValue
    changed = true
  }

  return { changed, data, incomplete }
}

async function seedGlobal(payload: Payload, definition: SeedDefinition): Promise<boolean> {
  console.log(`Checking: ${definition.slug}`)
  const current = (await payload.findGlobal({
    slug: definition.slug,
    depth: 0,
    draft: true,
    overrideAccess: true,
  })) as unknown as DataRecord
  if (process.env.HEALTHSTRAT_DEMO_SEED === '1' && (current.createdAt || current.updatedAt)) {
    console.log('Preserving existing content:', definition.slug)
    return false
  }
  const published = (await payload.findGlobal({
    slug: definition.slug,
    depth: 0,
    draft: false,
    overrideAccess: true,
  })) as unknown as DataRecord
  const hasPublishedContent = published._status === 'published'
  const result = await fillMissingFields(payload, definition.config.fields, current, definition.defaults)

  if (!result.changed) {
    if (!hasPublishedContent && !result.incomplete && (!isMissing(current.createdAt) || !isMissing(current.updatedAt))) {
      await payload.updateGlobal({
        slug: definition.slug,
        data: { ...current, _status: 'published' },
        depth: 0,
        draft: false,
        overrideAccess: true,
      })
      console.log(`Published existing seed draft: ${definition.slug}`)
      return true
    }

    console.log(`Unchanged: ${definition.slug}`)
    return false
  }

  const saveAsDraft = (hasPublishedContent && current._status === 'draft') || result.incomplete

  await payload.updateGlobal({
    slug: definition.slug,
    data: { ...current, ...result.data, _status: saveAsDraft ? 'draft' : 'published' },
    depth: 0,
    draft: saveAsDraft,
    overrideAccess: true,
  })
  const suffix = result.incomplete ? ' as draft (required media unavailable)' : ''
  console.log(`Seeded missing fields${suffix}: ${definition.slug}`)
  return true
}

async function main(): Promise<void> {
  const payload = await getPayload({ config })
  let updated = 0

  for (const definition of seedDefinitions) {
    if (await seedGlobal(payload, definition)) updated += 1
  }

  console.log(`HealthStrat Global seed complete (${updated} updated).`)
}

await main()
process.exit(0)
