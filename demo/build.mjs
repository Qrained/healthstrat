import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,readdirSync,rmSync,cpSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const cms='https://healthstrat-demo-cms.nurarinaqistinah.workers.dev'
const enabled=process.env.HEALTHSTRAT_CMS==='1'
const env={...process.env,PAYLOAD_URL:enabled?cms:'',HEALTHSTRAT_REQUIRE_CMS:enabled?'1':'0'}
console.log(enabled?'Using published HealthStrat demo CMS content':'Using demo defaults')
for(const args of [['ci'],['run','build']]) execFileSync('npm',args,{env,stdio:'inherit'})
const files=readdirSync('dist',{recursive:true})
if(!files.includes('index.html')||!files.includes('contact.html')) throw Error('Missing HealthStrat pages')
for(const file of files){
  if(!/\.(html|xml|txt)$/i.test(file)) continue
  const path='dist/'+file
  let out=readFileSync(path,'utf8').replaceAll('https://healthstrat.pages.dev','https://healthstrat.nurarinaqistinah.workers.dev')
  if(file.endsWith('.html')){
    out=out.replace(/<!-- Google Tag Manager(?: \(noscript\))? -->[\s\S]*?<!-- End Google Tag Manager(?: \(noscript\))? -->/gi,'')
      .replace(/<a\b([^>]*?)href=["'](?:mailto:|tel:|https?:\/\/wa\.me\/)[^"']*["']/gi,'<a$1aria-disabled="true"')
      .replace(/<form\b[^>]*>/gi,tag=>tag+'<fieldset disabled style="border:0;padding:0;margin:0;min-width:0">')
      .replace(/<\/form>/gi,'</fieldset></form>')
      .replace(/<body\b[^>]*>/i,tag=>tag+'<script>document.addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation()},true)</script>')
    if(out.includes('GTM-5KQ6BZ6D')) throw Error('Tracking still present in '+file)
  }
  writeFileSync(path,out)
}
for(const file of ['_redirects','_worker.js','_routes.json']) rmSync('dist/'+file,{force:true,recursive:true})
writeFileSync('dist/_headers',"/*\n  X-Robots-Tag: noindex, nofollow\n  Content-Security-Policy: connect-src 'self'; form-action 'none'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com https://code.jquery.com; frame-src 'none'; img-src 'self' data: blob: "+(enabled?cms:'')+"; media-src 'self' blob:\n")
rmSync('demo/site',{recursive:true,force:true})
cpSync('dist','demo/site',{recursive:true})
console.log('HealthStrat demo staged in demo/site')
