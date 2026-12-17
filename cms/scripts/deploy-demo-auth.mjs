import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'

const cfg = JSON.parse(readFileSync('wrangler.jsonc','utf8'))
const db = cfg.d1_databases.find(d => d.binding === 'D1')
if (cfg.name !== 'healthstrat-demo-cms' || db?.database_name !== 'healthstrat-demo-db' ||
    db.database_id !== '4cb88ea3-a081-4cc5-9e57-2d846cf22702') throw Error('Wrong demo target')
const cli = 'node_modules/wrangler/bin/wrangler.js'
const sql = "SELECT COUNT(*) AS total, SUM(CASE WHEN hash GLOB 'pbkdf2-sha256-100k-v1:*' THEN 1 ELSE 0 END) AS ready FROM users"
const [reply] = JSON.parse(execFileSync(process.execPath,[cli,'d1','execute',db.database_name,'--remote','--command',sql,'--json'],{encoding:'utf8'}))
const row = reply.results?.[0]
if (!reply.success || row?.total !== 1 || row.ready !== 1) {
  console.error('Account not yet migrated. Sign in to the rebuilt local admin first. No deployment.')
  process.exit(1)
}
console.log('Admin hash verified. Deploying CMS only.')
execFileSync(process.execPath,[cli,'deploy','--config','wrangler.jsonc'],{stdio:'inherit'})
try {
const names=JSON.parse(execFileSync(process.execPath,[cli,'secret','list'],{encoding:'utf8'}))
console.log(names.some(s=>s.name==='CLOUDFLARE_PAGES_DEPLOY_HOOK_URL')?'Deploy hook secret present':'Deploy hook secret missing')

} catch { console.warn('Could not verify deploy hook secret.') }
