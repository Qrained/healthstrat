// Run from cms after OpenNext build. Only edit generated OG WASM imports.
import { readFileSync, writeFileSync, statSync, mkdirSync, copyFileSync, constants } from 'node:fs'
import { resolve, join, dirname, relative, isAbsolute, win32 } from 'node:path'

const dir = resolve('.open-next/server-functions/default')
const handler = join(dir, 'handler.mjs')
const source = readFileSync(handler, 'utf8')
let count = 0
let ready = 0
const issues = []
const output = source.replace(/\bfrom\s*(["'])([^"'\r\n]*?\.wasm(?:[?#][^"'\r\n]*)?)\1/gi, (match, quote, raw) => {
  const path = raw.replace(/\\+/g, '/').replace(/^file:\/\/\//i, '')
  const clean = path.split(/[?#]/)[0]
  const name = win32.basename(clean)
  if (!/^[\w.-]+\.wasm$/i.test(name)) return match
  const og = 'node_modules/next/dist/compiled/@vercel/og/' + name
  if (!clean.toLowerCase().endsWith('/' + og.toLowerCase()) && name !== 'yoga.wasm') return match
  const target = join(dir, og)
  const local = relative(dir, target).replaceAll('\\', '/')
  const installed = resolve(og)
  if (name === 'yoga.wasm' && !statSync(target, {throwIfNoEntry:false}) &&
      statSync(installed, {throwIfNoEntry:false})?.isFile()) {
    mkdirSync(dirname(target), {recursive:true})
    copyFileSync(installed, target, constants.COPYFILE_EXCL)
    console.log('Copied yoga.wasm from installed Next.js into build output')
  }
  if (isAbsolute(local) || local.startsWith('..') || !statSync(target, {throwIfNoEntry:false})?.isFile()) {
    issues.push('Missing generated file: ' + local)
    return match
  }
  if (raw === './' + local) { ready++; return match }
  if (!win32.isAbsolute(clean) || !clean.includes('/.open-next/')) {
    issues.push('Unexpected WASM path ending: ' + clean.slice(-110))
    return match
  }
  count++
  return 'from ' + quote + './' + local + quote
})
if (issues.length || (!count && !ready) || /from\s*["'][A-Za-z]:[^"'\r\n]*yoga\.wasm/i.test(output)) {
  console.error('Handler unchanged. ' + issues.join('\n'))
  const i = source.indexOf('yoga.wasm')
  console.error(i < 0 ? 'No yoga.wasm reference in handler' : 'Import ending: ' + JSON.stringify(source.slice(Math.max(0,i-125),i+9)))
  process.exitCode = 1
} else {
  if (count) writeFileSync(handler, output)
  console.log('WASM imports corrected:', count, '| Already relative:', ready)
}
