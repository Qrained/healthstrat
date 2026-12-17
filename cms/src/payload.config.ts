import fs from 'fs'
import { getCloudflareContext, type CloudflareContext } from '@opennextjs/cloudflare'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { r2Storage } from '@payloadcms/storage-r2'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import type { GetPlatformProxyOptions } from 'wrangler'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { AboutUsPage } from './globals/AboutUsPage'
import { ContactUsPage } from './globals/ContactUsPage'
import { HomePage } from './globals/HomePage'
import { OurExpertisePage } from './globals/OurExpertisePage'
import { ClinicalGovernanceAndQualityPage } from './globals/services/ClinicalGovernanceAndQualityPage'
import { EducationAndTrainingPage } from './globals/services/EducationAndTrainingPage'
import { HealthcareStrategyAndTransformationPage } from './globals/services/HealthcareStrategyAndTransformationPage'
import { InnovationAndDesignThinkingPage } from './globals/services/InnovationAndDesignThinkingPage'
import { NursingAndWorkforceDevelopmentPage } from './globals/services/NursingAndWorkforceDevelopmentPage'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const realpath = (value: string) => (fs.existsSync(value) ? fs.realpathSync(value) : undefined)
const isCLI = process.argv.some((value) => realpath(value)?.endsWith(path.join('payload', 'bin.js')))
const useLocalBindings = process.env.PAYLOAD_USE_LOCAL_BINDINGS === 'true'
const useWranglerContext = process.env.PAYLOAD_USE_WRANGLER_CONTEXT === 'true'
const isNextBuild =
  useLocalBindings ||
  process.argv.includes('build') &&
  process.argv.some((value) => realpath(value)?.endsWith(path.join('next', 'dist', 'bin', 'next')))
const isProduction = process.env.NODE_ENV === 'production'
const payloadSecret =
  process.env.PAYLOAD_SECRET ||
  (process.env.NODE_ENV === 'production' ? '' : 'healthstrat-local-dev-secret-change-before-production')
const cloudflare =
  isCLI || useLocalBindings || useWranglerContext || isNextBuild || !isProduction
    ? await getCloudflareContextFromWrangler()
    : await getCloudflareContext({ async: true })

const createLog =
  (level: string, fn: typeof console.log) => (objOrMsg: object | string, msg?: string) => {
    // Drizzle errors include SQL parameters, including authentication material.
    if (level === 'error' || level === 'fatal') {
      const err = typeof objOrMsg === 'object' && objOrMsg && 'err' in objOrMsg ? objOrMsg.err : objOrMsg
      const cause = err instanceof Error ? err.cause : undefined
      const detail = cause instanceof Error ? cause.message : ''
      const category = detail.match(/no such (?:column|table)|has no column named|UNIQUE constraint failed|NOT NULL constraint failed|SQLITE_BUSY/i)?.[0]
      fn(JSON.stringify({ level, msg: category || 'CMS operation failed', type: err instanceof Error ? err.name : 'Error' }))
      return
    }
    if (typeof objOrMsg === 'string') {
      fn(JSON.stringify({ level, msg: objOrMsg }))
    } else {
      fn(JSON.stringify({ level, ...objOrMsg, msg: msg ?? (objOrMsg as { msg?: string }).msg }))
    }
  }

const cloudflareLogger = {
  level: process.env.PAYLOAD_LOG_LEVEL || 'info',
  trace: createLog('trace', console.debug),
  debug: createLog('debug', console.debug),
  info: createLog('info', console.log),
  warn: createLog('warn', console.warn),
  error: createLog('error', console.error),
  fatal: createLog('fatal', console.error),
  silent: () => {},
} as any

export default buildConfig({
  // Match the PBKDF2 limit on Cloudflare Workers, including during local setup.
  auth: { passwordHashIterations: 100000 },
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media],
  globals: [
    SiteSettings,
    HomePage,
    AboutUsPage,
    OurExpertisePage,
    HealthcareStrategyAndTransformationPage,
    ClinicalGovernanceAndQualityPage,
    NursingAndWorkforceDevelopmentPage,
    InnovationAndDesignThinkingPage,
    EducationAndTrainingPage,
    ContactUsPage,
  ].map(global => ({
    ...global,
    admin: {
      ...global.admin,
      components: {
        ...global.admin?.components,
        elements: {
          ...global.admin?.components?.elements,
          beforeDocumentControls: [
            ...(global.admin?.components?.elements?.beforeDocumentControls ?? []),
            '/components/UndoLastChange',
          ],
        },
      },
    },
  })),
  cors: [process.env.FRONTEND_URL || 'http://localhost:4321'],
  editor: lexicalEditor(),
  secret: payloadSecret,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteD1Adapter({ binding: cloudflare.env.D1 }),
  logger: isProduction ? cloudflareLogger : undefined,
  plugins: [
    r2Storage({
      bucket: cloudflare.env.R2,
      collections: { media: true },
    }),
  ],
})

function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  return import(/* webpackIgnore: true */ `${'__wrangler'.replaceAll('_', '')}`).then(
    ({ getPlatformProxy }) =>
      getPlatformProxy({
        ...(process.env.HEALTHSTRAT_DEMO_SEED === '1'
          ? { configPath: path.resolve('.open-next/seed/wrangler.json') }
          : {}),
        // Build workers must not share the local CMS SQLite files.
        // Dev and Payload CLI commands still use Wrangler's persistent state.
        persist: !(isProduction && isNextBuild && !isCLI),
        remoteBindings: isProduction && !isNextBuild,
      } satisfies GetPlatformProxyOptions),
  )
}
