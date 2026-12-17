import fs from 'node:fs'
import { randomBytes } from 'node:crypto'
import { execFileSync } from 'node:child_process'

const config = JSON.parse(fs.readFileSync('wrangler.jsonc','utf8'))
const db = config.d1_databases[0]
if (config.name !== 'healthstrat-demo-cms' || db.database_name !== 'healthstrat-demo-db' ||
    db.database_id !== '4cb88ea3-a081-4cc5-9e57-2d846cf22702') throw Error('Unexpected demo configuration')
function run(file, ...args) {
  execFileSync(process.execPath, [file, ...args], {stdio:'inherit'})
}
function cli(pkg, name) {
  const dir = 'node_modules/' + pkg + '/'
  const {bin} = JSON.parse(fs.readFileSync(dir+'package.json','utf8'))
  return dir + (typeof bin === 'string' ? bin : bin[name])
}
const wrangler = cli('wrangler','wrangler')
if (config.r2_buckets[0].bucket_name !== 'healthstrat-demo-media' || config.r2_buckets.length !== 1 || config.d1_databases.length !== 1) throw Error('Check demo bindings')
const [result] = JSON.parse(execFileSync(process.execPath,[wrangler,'d1','execute',db.database_name,'--remote','--command','SELECT COUNT(*) AS n FROM users','--json'],{encoding:'utf8'}))
if (!result.success || result.results[0].n !== 1) throw Error('Expected exactly one demo admin')
delete process.env.PAYLOAD_USE_LOCAL_BINDINGS
delete process.env.PAYLOAD_USE_WRANGLER_CONTEXT
delete process.env.HEALTHSTRAT_DEMO_SEED
function remoteRows(sql) {
  const [reply] = JSON.parse(execFileSync(process.execPath,
    [wrangler,'d1','execute',db.database_name,'--remote','--command',sql,'--json'],{encoding:'utf8'}))
  if (!reply?.success) throw Error('Demo D1 schema check failed')
  return reply.results
}
function ensureMediaSchema(query) {
  const columns = () => query('PRAGMA table_info(media);').map(row => row.name.toLowerCase())
  const before = columns()
  if (!['id','filename','internal_image_name'].every(name => before.includes(name))) {
    throw Error('Unexpected media schema. No changes made.')
  }
  if (!before.includes('_objectkey')) {
    query('ALTER TABLE media ADD COLUMN "_objectkey" TEXT;')
    if (!columns().includes('_objectkey')) throw Error('Media column verification failed')
    console.log('Added and verified media._objectkey')
  } else console.log('Media schema already ready')
}
if (process.argv.includes('--resume') && fs.existsSync('.open-next/worker.js') &&
    fs.existsSync('.open-next/assets/_next/static/chunks')) {
  console.log('Reusing the previous OpenNext build')
} else {
  run(cli('@opennextjs/cloudflare','opennextjs-cloudflare'), 'build')
  run('scripts/fix-windows-wasm.mjs')
}
const chunks = '.open-next/assets/_next/static/chunks'
const found = fs.readdirSync(chunks,{recursive:true}).some(name =>
  name.endsWith('.js') && fs.readFileSync(chunks+'/'+name,'utf8').includes('data-hs-password'))
if (!found) throw Error('Password controls missing in build. Check the admin layout.')
console.log('Password controls found in client bundle')

// Seed only through the isolated proxy. Do not fire hooks during import.
const folder = '.open-next/seed'
fs.mkdirSync(folder,{recursive:true})
ensureMediaSchema(remoteRows)
db.remote = true
config.r2_buckets[0].remote = true
config.main = '../worker.js'
delete config.assets
fs.writeFileSync(folder+'/wrangler.json', JSON.stringify(config))
execFileSync(process.execPath,[cli('tsx','tsx'),'src/scripts/seed-healthstrat-globals.ts'],{
  stdio:'inherit',
  env:{...process.env, NODE_ENV:'production', PAYLOAD_USE_LOCAL_BINDINGS:'false',
    PAYLOAD_USE_WRANGLER_CONTEXT:'true', HEALTHSTRAT_DEMO_SEED:'1',
    PAYLOAD_SECRET:randomBytes(32).toString('hex'), CLOUDFLARE_PAGES_DEPLOY_HOOK_URL:''}
})
const {tmpdir,homedir} = await import('node:os')
const {join} = await import('node:path')
const keyFile = join(homedir(),'.healthstrat-demo-cms.key')
if (!fs.existsSync(keyFile)) fs.writeFileSync(keyFile,randomBytes(32).toString('hex'),{flag:'wx',mode:0o600})
const key = fs.readFileSync(keyFile,'utf8').trim()
if (!/^[a-f0-9]{64}$/.test(key)) throw Error('Invalid local demo key')
const temp = fs.mkdtempSync(join(tmpdir(),'hs-secrets-'))
try {
  const file = join(temp,'secrets.json')
  fs.writeFileSync(file,JSON.stringify({PAYLOAD_SECRET:key}),{mode:0o600})
  run(wrangler,'deploy','--config','wrangler.jsonc','--secrets-file',file)
} finally {
  fs.rmSync(temp,{force:true,recursive:true})
}
const origin='https://healthstrat-demo-cms.nurarinaqistinah.workers.dev'
for (const slug of ['site-settings','home-page']) {
  const response=await fetch(origin+'/api/globals/'+slug+'?draft=false&depth=0')
  if (!response.ok || (await response.json())._status !== 'published') throw Error('Check published '+slug+' HTTP '+response.status)
}
console.log('Demo CMS online. Paste the frontend Deploy Hook URL into Wrangler when prompted.')
run(wrangler,'secret','put','CLOUDFLARE_PAGES_DEPLOY_HOOK_URL','--config','wrangler.jsonc')
