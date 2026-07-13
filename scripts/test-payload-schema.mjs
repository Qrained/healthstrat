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
console.log('payload schema helpers ok')
