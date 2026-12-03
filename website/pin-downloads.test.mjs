import {existsSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,mkdtemp,mkdir,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
const execute=promisify(execFile),root=resolve('.'),content=join(root,existsSync(join(root,'assets/data/download-catalog.json'))?'assets':'docs'),sha=body=>createHash('sha256').update(body).digest('hex');
for(const project of ['meshis','lu-alert'])test(project+' MeshCore 1.19 catalogue preserves every prior file and identity',async()=>{
 const assets=await mkdtemp(join(tmpdir(),'meshcore-119-catalog-'));
 try{
  const title=project==='meshis'?'Meshis':'LU-Alert';
  await mkdir(join(assets,'downloads/meshcore-1.19'),{recursive:true});await mkdir(join(assets,'downloads/pin'));await mkdir(join(assets,'data'));
  const newNames=[`${title}-Wio-MeshCore-1.19-RC9-DFU.zip`,`${title}-Wio-MeshCore-1.19-RC9.bin`,`${title}-Wio-MeshCore-1.19-RC9.uf2`,`${title}-Wio-MeshCore-1.19-RC9-macOS-arm64.zip`,`${title}-Heltec-MeshCore-1.19-dev5-R2.bin`,`${title}-Heltec-MeshCore-1.19-dev5-R8.bin`,`${title}-Heltec-MeshCore-1.19-dev5-macOS-arm64.zip`,`${title}-MeshCore-1.19-RC9-dev5-Source.zip`];
  for(const name of newNames)await writeFile(join(assets,'downloads/meshcore-1.19',name),'fixture '+name);
  const old=[];
  async function oldFile(id,path,board,kind,version,format){const body='immutable '+path;await writeFile(join(assets,path),body);const row={id,path,board,kind,version,format,title:'Existing '+board,bytes:Buffer.byteLength(body),sha256:sha(body),url:'/get/'+id,current:true,preview:true};old.push(row);return row;}
  for(const [suffix,format] of [['-DFU.zip','DFU ZIP'],['.bin','BIN'],['.uf2','UF2'],['-macOS-arm64.zip','macOS ZIP']])await oldFile('wio-rc8-'+({'DFU ZIP':'dfu','BIN':'bin','UF2':'uf2','macOS ZIP':'macos'}[format]),`/downloads/pin/${title}-Wio-RC8${suffix}`,'wio',format==='macOS ZIP'?'simulator':'firmware','RC8',format);
  await oldFile('source-pin',`/downloads/pin/${title}-PIN-Source.zip`,'source','source','RC8 / dev4','Source ZIP');
  for(const [id,suffix,version,format] of [['heltec-dev4-r2-bin','-R2.bin','dev4 · R2','BIN'],['heltec-dev4-r8-bin','-R8.bin','dev4 · R8','BIN'],['heltec-dev4-macos','-macOS-arm64.zip','dev4','macOS ZIP']])await oldFile(id,`/downloads/pin/${title}-Heltec-PIN-dev4${suffix}`,'heltec',format==='BIN'?'firmware':'simulator',version,format);
  const legacy=await oldFile('previous-public-file','/downloads/old.zip','source','source','RC5','Source ZIP');legacy.current=false;
  await writeFile(join(assets,'data/download-catalog.json'),JSON.stringify({project,releases:old.filter(r=>r.current),legacy:[legacy]}));
  await execute(process.execPath,[join(root,'website/catalog.mjs'),assets,project]);
  const catalog=JSON.parse(await readFile(join(assets,'data/download-catalog.json'),'utf8'));
  assert.equal(catalog.releases.length,8);assert.equal(catalog.legacy.length,9);
  const all=new Map([...catalog.releases,...catalog.legacy].map(r=>[r.id,r]));
  for(const row of old)assert.deepEqual(all.get(row.id),{...row,current:false});
  assert.ok(catalog.releases.find(r=>r.id==='source-meshcore-119'&&r.version==='RC9 / dev5'));
  assert.equal(catalog.releases.filter(r=>r.board==='heltec').length,3);
  const once=await readFile(join(assets,'data/download-catalog.json'),'utf8');await execute(process.execPath,[join(root,'website/catalog.mjs'),assets,project]);
  assert.equal(await readFile(join(assets,'data/download-catalog.json'),'utf8'),once,'Generating twice keeps identities stable');
  for(const row of [old.find(r=>r.board==='heltec'),catalog.releases.find(r=>r.board==='wio')]){
   const path=join(assets,row.path),before=await readFile(path);await writeFile(path,'changed published file');
   await assert.rejects(execute(process.execPath,[join(root,'website/catalog.mjs'),assets,project]),/existing release changed/);
   assert.equal(await readFile(join(assets,'data/download-catalog.json'),'utf8'),once,'Reject altered old or current bytes before writing');
   await writeFile(path,before);
  }
  await rm(join(assets,legacy.path));
  await assert.rejects(execute(process.execPath,[join(root,'website/catalog.mjs'),assets,project]),/Previous download missing/);
  assert.equal(await readFile(join(assets,'data/download-catalog.json'),'utf8'),once,'Reject removed prior downloads before writing');
 }finally{await rm(assets,{recursive:true,force:true});}
});
test('real MeshCore 1.19 downloads, cards, previous catalog and simulator provenance agree',{skip:!existsSync(join(content,'downloads/meshcore-1.19'))},async()=>{
 const catalog=JSON.parse(await readFile(join(content,'data/download-catalog.json'),'utf8'));
 const html=await readFile(join(content,'downloads/index.html'),'utf8'),homepage=await readFile(join(content,'index.html'),'utf8');
 assert.equal(catalog.releases.length,8);assert.equal(catalog.legacy.length,catalog.project==='lu-alert'?36:31);
 assert.equal(new Set([...catalog.releases,...catalog.legacy].map(r=>r.id)).size,catalog.releases.length+catalog.legacy.length);
 for(const r of [...catalog.releases,...catalog.legacy]){const bytes=await readFile(join(content,r.path));assert.equal(bytes.length,r.bytes,r.id);assert.equal(sha(bytes),r.sha256,r.id);assert.ok(html.includes(`href="${r.url}"`),r.id+' needs a no-JavaScript link');}
 for(const r of catalog.releases){assert.ok(html.includes(`data-release-id="${r.id}"`));assert.ok(r.preview);assert.ok(html.includes(r.sha256));assert.match(r.path,/^\/downloads\/meshcore-1\.19\//);}
 const baselineCandidates=[join(root,'../build/meshcore-v119/web-assets'),join(root,'../../build/meshcore-v119/web-assets')];
 const baseline=baselineCandidates.map(folder=>join(folder,catalog.project+'-previous-catalog.json')).find(existsSync);
 if(baseline){const before=JSON.parse(await readFile(baseline,'utf8')),all=new Map([...catalog.releases,...catalog.legacy].map(r=>[r.id,r]));for(const r of [...before.releases,...before.legacy])assert.deepEqual(all.get(r.id),{...r,current:false});}
 assert.equal(catalog.releases.filter(r=>r.board==='heltec'&&r.kind==='firmware').length,2);
 assert.match(html,/Nur Anwendung · kein vollständiges Erstinstallationspaket/);assert.match(html,/dev5 · R2 · Vorschau/);assert.match(html,/dev5 · R8 · Vorschau/);
 assert.match(html,/Laufschrift/);assert.match(html,/downloads\/meshcore-1.19\/SHA256SUMS/);assert.match(html,/DOWNLOAD-MANIFEST\.json/);assert.match(html,/MESHCORE-1\.19-MIGRATION\.md/);
 assert.match(homepage,/MeshCore 1\.19\.0/);assert.match(homepage,/simulator\/\?demo=scroll/);assert.match(homepage,/Bildschirmsperre/);assert.match(homepage,/simulator\/heltec\/\?demo=pin/);assert.match(homepage,/https:\/\/www.nosrv.eu\/newsletter\//);
 assert.match(html,/downloads\.mjs\?v=meshcore-119-20261203-v1/);
 for(const profile of ['simulator','simulator/heltec']){
  const folder=join(content,profile),manifest=JSON.parse(await readFile(join(folder,'BUILD-MANIFEST.json'),'utf8'));
  assert.equal(manifest.web_cache_token,'meshcore-119-20261203-v1');assert.equal(manifest.meshcore_upstream.commit,'a2921870ce519bc05db29e1a8aa6d717ba19624c');assert.equal(manifest.device_access,false);assert.equal(manifest.upstream_runtime_compiled,false);
  for(const [name,digest] of Object.entries(manifest.files))assert.equal(sha(await readFile(join(folder,'wasm',name))),digest);
  const entry=await readFile(join(folder,'index.html'),'utf8'),code=await readFile(join(folder,'simulator.mjs'),'utf8');
  assert.match(entry,/simulator\.mjs\?v=meshcore-119-20261203-v1/);assert.match(code,/core\.mjs\?v=meshcore-119-20261203-v1/);assert.match(code,/file\+'\?v=meshcore-119-20261203-v1/);
 }
 if(catalog.project==='lu-alert'){assert.match(homepage,/keine offizielle LU-Alert-App/);assert.match(homepage,/https:\/\/lu-alert\.lu\/de.html/);}
});
