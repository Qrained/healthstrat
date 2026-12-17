// Run from cms after OpenNext build, before Wrangler bundles the Worker.
import { readFileSync, writeFileSync, statSync } from 'node:fs'
import { resolve, join } from 'node:path'

const dir = resolve('.open-next/server-functions/default')
const handler = join(dir, 'handler.mjs')
const source = readFileSync(handler, 'utf8')
const prefix = dir.replaceAll('\\', '/') + '/'
let count = 0
const output = source.replace(/\bfrom\s*(["'])([A-Za-z]:\/[^"'\r\n]+\.wasm)\1/g, (match, quote, path) => {
  if (!path.toLowerCase().startsWith(prefix.toLowerCase())) return match
  const local = path.slice(prefix.length)
  if (!/^node_modules\/next\/dist\/compiled\/@vercel\/og\/[\w.-]+\.wasm$/.test(local)) return match
  if (!statSync(join(dir, local)).isFile()) throw Error('Missing WASM file: ' + local)
  count++
  return 'from ' + quote + './' + local + quote
})
if (count) writeFileSync(handler, output)
console.log('OpenNext Windows WASM imports corrected:', count)
