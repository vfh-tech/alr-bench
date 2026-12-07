import {spawn} from 'node:child_process';
export type ProcessResult={code:number|null;out:string;err:string;durationMs:number;timedOut:boolean;overflow:boolean;spawnError:string|null};
export async function execute(command:string,args:string[],cwd:string,timeoutMs:number,env:NodeJS.ProcessEnv=process.env):Promise<ProcessResult>{
 const start=performance.now();
 return new Promise(resolve=>{
  let out='',err='',timedOut=false,overflow=false,spawnError:string|null=null,done=false,bytes=0;
  const p=spawn(command,args,{cwd,env,shell:false,detached:process.platform!=='win32',stdio:['ignore','pipe','pipe']});
  const kill=()=>{try{if(p.pid&&process.platform!=='win32')process.kill(-p.pid,'SIGKILL');else p.kill('SIGKILL')}catch{}};
  const timer=setTimeout(()=>{timedOut=true;kill()},timeoutMs);
  const collect=(data:Buffer,isErr:boolean)=>{bytes+=data.length;if(bytes>8*1024*1024){overflow=true;kill();return}if(isErr)err+=data.toString();else out+=data.toString()};
  p.stdout.on('data',d=>collect(d,false));p.stderr.on('data',d=>collect(d,true));
  p.on('error',e=>{spawnError=e.message});
  p.on('close',code=>{if(done)return;done=true;clearTimeout(timer);kill();resolve({code,out,err,durationMs:Math.round(performance.now()-start),timedOut,overflow,spawnError})});
 });
}
