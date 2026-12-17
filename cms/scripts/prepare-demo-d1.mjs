// Only for an empty personal D1. No legacy ALTER branches or seed data.
import { readFileSync, writeFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
const migration = '20260713_181319_initial'
const source = readFileSync('src/migrations/' + migration + '.ts', 'utf8').split('export async function down')[0]
const statements = source.split('await db.run(sql`').slice(1)
  .map(part => part.replaceAll('\\`', '"').split('`)')[0].trim())
  .filter(sql => /^CREATE (TABLE|(?:UNIQUE )?INDEX) IF NOT EXISTS /.test(sql))
if (statements.length !== 569 || statements.some(s => !s.endsWith(';') || s.slice(0,-1).includes(';') || s.includes('${'))) throw Error('Review migration before exporting')
const db = new DatabaseSync(':memory:')
const sql = statements.join('\n') + "\nINSERT INTO payload_migrations (name,batch) SELECT '" + migration + "',1 WHERE NOT EXISTS (SELECT 1 FROM payload_migrations WHERE name='" + migration + "');\n"
db.exec(sql)
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all()
console.log('CMS tables:', tables.length)
if (tables.length !== 157 || db.prepare('PRAGMA foreign_key_check').all().length) throw Error('Unexpected schema')
db.close()
writeFileSync(process.argv[2], sql)
console.log('Verified schema saved locally. No remote changes.')
