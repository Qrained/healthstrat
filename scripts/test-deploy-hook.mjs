import assert from 'node:assert/strict'

import { triggerPagesDeploy } from '../cms/src/hooks/triggerPagesDeploy.ts'

let calls = 0
let requestInit
const fetchImpl = async (_url, init) => {
  calls += 1
  requestInit = init
  return { ok: true, status: 200, text: async () => 'ok' }
}

const draftResult = await triggerPagesDeploy({
  status: 'draft',
  hookURL: 'https://example.test/hook',
  fetchImpl,
  logger: console,
})
assert.equal(draftResult.triggered, false)
assert.equal(calls, 0)

const missingURLResult = await triggerPagesDeploy({
  status: 'published',
  hookURL: '',
  fetchImpl,
  logger: console,
})
assert.equal(missingURLResult.triggered, false)
assert.equal(calls, 0)

const publishedResult = await triggerPagesDeploy({
  status: 'published',
  hookURL: 'https://example.test/hook',
  fetchImpl,
  logger: console,
})
assert.equal(publishedResult.triggered, true)
assert.equal(calls, 1)
assert.equal(requestInit.method, 'POST')

const loggedErrors = []
const failureResult = await triggerPagesDeploy({
  status: 'published',
  hookURL: 'https://example.test/hook',
  fetchImpl: async () => {
    throw new Error('network unavailable')
  },
  logger: {
    error: (...args) => loggedErrors.push(args),
  },
})
assert.equal(failureResult.triggered, false)
assert.equal(loggedErrors.length, 1)

const loggerFailureResult = await triggerPagesDeploy({
  status: 'published',
  hookURL: 'https://example.test/hook',
  fetchImpl: async () => {
    throw new Error('network unavailable')
  },
  logger: {
    error: () => {
      throw new Error('logger unavailable')
    },
  },
})
assert.equal(loggerFailureResult.triggered, false)

console.log('deploy hook behavior ok')
