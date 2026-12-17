import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const target = 'healthstrat-demo-db'
const cfg = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'))
const db = cfg.d1_databases.find(d => d.binding === 'D1')
if (cfg.name !== 'healthstrat-demo-cms' || db?.database_name !== target ||
    db.database_id !== '4cb88ea3-a081-4cc5-9e57-2d846cf22702') throw Error('Unexpected D1 target')

function query(sql) {
  const output = execFileSync(process.execPath, ['node_modules/wrangler/bin/wrangler.js',
    'd1', 'execute', target, '--remote', '--command', sql, '--json'], { encoding: 'utf8' })
  const [result] = JSON.parse(output)
  if (!result?.success) throw Error('D1 query failed')
  return result.results
}
const columns = () => query('PRAGMA table_info(users);').map(row => row.name)
const before = columns()
if (!['hash','salt','reset_password_expiration','login_attempts'].every(k => before.includes(k))) {
  throw Error('Unexpected users schema')
}
const field = 'reset_password_requested_at'
if (!before.includes(field)) {
  query('ALTER TABLE users ADD COLUMN reset_password_requested_at TEXT;')
  if (!columns().includes(field)) throw Error('Column verification failed')
  console.log('Added and verified', field)
} else console.log('Column already exists. No changes.')
console.log('Total users:', query('SELECT COUNT(*) AS n FROM users;')[0].n)
