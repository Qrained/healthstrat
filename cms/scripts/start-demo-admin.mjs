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
run(cli('@opennextjs/cloudflare','opennextjs-cloudflare'), 'build')
run('scripts/fix-windows-wasm.mjs')
const chunks = '.open-next/assets/_next/static/chunks'
const found = fs.readdirSync(chunks,{recursive:true}).some(name =>
  name.endsWith('.js') && fs.readFileSync(chunks+'/'+name,'utf8').includes('data-hs-password'))
if (!found) throw Error('Password controls missing in build. Check the admin layout.')
console.log('Password controls found in client bundle')
db.remote = true
config.main = '../worker.js'
config.assets.directory = '../assets'
config.vars.FRONTEND_URL = 'http://127.0.0.1:8787'
fs.mkdirSync('.open-next/setup',{recursive:true})
fs.writeFileSync('.open-next/setup/wrangler.json', JSON.stringify(config,null,2))
fs.writeFileSync('.open-next/setup/.dev.vars','PAYLOAD_SECRET='+randomBytes(32).toString('hex'),{mode:0o600})
run(cli('wrangler','wrangler'),'dev','--config','.open-next/setup/wrangler.json','--ip','127.0.0.1','--port','8787')
