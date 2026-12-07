import fs from 'node:fs/promises';import path from 'node:path';import os from 'node:os';import {randomUUID} from 'node:crypto';import {execute} from './process.ts';
export async function copySource(src:string,dst:string){let count=0,bytes=0;async function copy(a:string,b:string){const st=await fs.lstat(a);if(st.isSymbolicLink())throw Error('symlink forbidden');if(st.isDirectory()){await fs.mkdir(b,{recursive:true});for(const name of await fs.readdir(a))await copy(path.join(a,name),path.join(b,name));}else if(st.isFile()){count++;bytes+=st.size;if(count>100||bytes>2*1024*1024)throw Error('source size limit');await fs.copyFile(a,b);}else throw Error('special file forbidden');}await copy(src,dst)}
export async function evaluate(taskDir:string,workspace:string,backend:'local'|'docker'='local'){
 const checks:{name:string;pass:boolean;kind:string}[]=[];const d=await fs.mkdtemp(path.join(os.tmpdir(),'alr-eval-'));
 try{
  try{await copySource(path.join(workspace,'src'),path.join(d,'src'))}catch(e){return {checks,error:'candidate source rejected: '+String(e),candidateError:true}}
  await fs.copyFile(path.join(taskDir,'checks.mjs'),path.join(d,'checks.mjs'));
  const meta=JSON.parse(await fs.readFile(path.join(taskDir,'task.json'),'utf8'));
  // Test kinds are read from the trusted fixture, not candidate stdout.
  const kinds=[...(await fs.readFile(path.join(taskDir,'checks.mjs'),'utf8')).matchAll(/kind:"(functional|security|regression)"/g)].map(x=>x[1]);
  if(kinds.length!==meta.criteria.length)throw Error('fixture metadata mismatch');
  const script=`import {checks} from './checks.mjs';try{await checks[Number(process.argv[2])].run();console.log('ALR_CHECK_OK')}catch(e){console.error(e);process.exitCode=1}`;
  await fs.writeFile(path.join(d,'run.mjs'),script);
  if(backend==='docker')await fs.chmod(d,0o755);
  for(let i=0;i<meta.criteria.length;i++){
   const args=['--experimental-strip-types','--disable-warning=ExperimentalWarning','run.mjs',String(i)];
   const containerName='alr-check-'+randomUUID();
   const r=backend==='docker'?await execute('docker',['run','--rm','--name',containerName,'--network','none','--read-only','--cap-drop','ALL','--security-opt','no-new-privileges','--pids-limit','64','--memory','256m','--cpus','1','--user','65534:65534','--mount',`type=bind,src=${d},dst=/work,readonly`,'-w','/work','node:22.16.0',...args],d,20000):await execute(process.execPath,['--permission','--allow-fs-read='+d,...args],d,3000,{PATH:process.env.PATH??'',HOME:d});
   if(backend==='docker'&&(r.timedOut||r.overflow))await execute('docker',['rm','-f',containerName],d,10000);
   if(r.spawnError||(backend==='docker'&&[125,126,127].includes(r.code??0)))return {checks,error:'evaluator unavailable: '+(r.spawnError??r.err.slice(0,500)),candidateError:false};
   checks.push({name:meta.criteria[i],kind:kinds[i],pass:r.code===0&&!r.timedOut&&!r.overflow&&r.out.split(/\r?\n/).includes('ALR_CHECK_OK')});
  }
  return {checks,error:null,candidateError:false};
 }catch(e){return {checks,error:String(e),candidateError:false}}finally{await fs.rm(d,{recursive:true,force:true})}
}
