import type { GlobalAfterChangeHook } from 'payload'

type DeployLogger = {
  error: (error: unknown, message?: string) => void
}

type DeployResponse = {
  ok: boolean
  status: number
  text: () => Promise<string>
}

type TriggerPagesDeployArgs = {
  fetchImpl?: (url: string, init: RequestInit) => Promise<DeployResponse>
  hookURL?: string
  logger?: DeployLogger
  status?: string | null
}

export type TriggerPagesDeployResult = {
  reason: string
  triggered: boolean
}

function logDeployError(logger: DeployLogger, error: unknown, message: string): void {
  try {
    logger.error(error, message)
  } catch {
    // Deploy notification failures must never interrupt the Payload save.
  }
}

export async function triggerPagesDeploy({
  fetchImpl = fetch,
  hookURL = process.env.CLOUDFLARE_PAGES_DEPLOY_HOOK_URL,
  logger = console,
  status,
}: TriggerPagesDeployArgs): Promise<TriggerPagesDeployResult> {
  if (status !== 'published') {
    return { triggered: false, reason: 'not-published' }
  }

  if (!hookURL) {
    return { triggered: false, reason: 'missing-hook-url' }
  }

  try {
    const response = await fetchImpl(hookURL, { method: 'POST' })

    if (!response.ok) {
      const responseBody = await response.text().catch(() => '')
      logDeployError(
        logger,
        { responseBody, status: response.status },
        'Cloudflare Pages deploy hook returned an unsuccessful response',
      )
      return { triggered: false, reason: 'request-failed' }
    }

    return { triggered: true, reason: 'published-change' }
  } catch (error) {
    logDeployError(logger, { err: error }, 'Cloudflare Pages deploy hook request failed')
    return { triggered: false, reason: 'request-failed' }
  }
}

export const triggerPagesDeployAfterChange: GlobalAfterChangeHook = async ({ doc, req }) => {
  await triggerPagesDeploy({
    status: typeof doc?._status === 'string' ? doc._status : undefined,
    logger: req.payload.logger,
  })

  return doc
}
