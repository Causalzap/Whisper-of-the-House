import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync, symlinkSync, truncateSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { inspect, decide } from './check-pages-capacity.mjs'

const summary = { count: 19069, commit: 'a'.repeat(40), invalid: [], digest: 'a'.repeat(64) }
const now = 1800000000000
const approval = { mode: 'rollback', target: 'a'.repeat(40), ticket: 'INC-01',
  sha256: summary.digest, expires: new Date(now + 10000).toISOString() }
for (const [count, level] of [[0,'BLOCK'], [15999,'OK'],[16000,'WARN'],[17999,'WARN'],
  [18000,'HIGH'],[18999,'HIGH'],[19000,'OWNER_REQUIRED'],[20000,'OWNER_REQUIRED'],[20001,'BLOCK']]) {
  test(String(count), () => assert.equal(decide({...summary,count}).level,level))
}
test('owner and rollback exceptions cannot bypass hard stops', () => {
  for (const mode of ['owner','rollback']) {
    const grant = {...approval,mode}
    assert.equal(decide(summary,grant,now).exit,0)
    assert.equal(decide({...summary,count:20001},grant,now).exit,1)
    assert.equal(decide({...summary,invalid:['too big']},grant,now).exit,1)
  }
  for (const diff of [{mode:'skip'},{ticket:''},{sha256:'b'},{target:'main'},{target:'b'.repeat(40)},{expires:'expired'},
    {expires:new Date(now+3600001).toISOString()}])
    assert.equal(decide(summary,{...approval,...diff},now).exit,2)
  assert.equal(decide(summary,approval,now+10000).exit,2)
})
test('root rules, nested names, duplicate bytes, exact size limit, symlink', t => {
  const dir = mkdtempSync(join(tmpdir(),'whisper-capacity-'))
  t.after(() => rmSync(dir,{recursive:true,force:true}))
  assert.equal(decide(inspect(dir)).exit,1)
  mkdirSync(join(dir,'nested'))
  for (const name of ['index.html','nested/_headers','nested/a.txt','_headers','_redirects','_routes.json','nested/.DS_Store'])
    writeFileSync(join(dir,name),'same')
  const before = inspect(dir)
  assert.equal(before.count,3)
  assert.equal(before.raw,7)
  writeFileSync(join(dir,'_redirects'),'changed')
  assert.notEqual(inspect(dir).digest,before.digest)
  const file = join(dir,'nested/a.txt')
  truncateSync(file,25*1024*1024)
  assert.equal(decide(inspect(dir)).exit,0)
  truncateSync(file,25*1024*1024+1)
  assert.equal(decide(inspect(dir)).exit,1)
  symlinkSync(file,join(dir,'alias'))
  assert.throws(()=>inspect(dir),/symlink/)
})
