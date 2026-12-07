import type {Agent,Usage} from './types.ts';
export const agents:Agent[]=['mock','claude-code','opencode','omp','antigravity'];
export function commandFor(agent:Agent,model:string,prompt:string,extra:string[]=[]){
 switch(agent){
 case 'claude-code':return {command:'claude',args:['-p',prompt,'--model',model,'--output-format','json',...extra]};
 case 'opencode':return {command:'opencode',args:['run','--standalone','--model',model,'--format','json',...extra,prompt]};
 case 'omp':return {command:'omp',args:['-p','--mode','json','--no-session','--model',model,...extra,prompt]};
 case 'antigravity':return {command:'agy',args:['-p',prompt,'--model',model,'--output-format','json',...extra]};
 default:throw new Error('mock runs in runner');
 }
}
export const emptyUsage=():Usage=>({input:null,output:null,cacheRead:null,total:null,costUsd:null,toolCalls:null,source:'unavailable'});
const n=(v:unknown):number|null=>typeof v==='number'&&Number.isFinite(v)&&v>=0?v:null;
function events(out:string):any[]{try{const x=JSON.parse(out);return Array.isArray(x)?x:[x]}catch{return out.split(/\r?\n/).flatMap(l=>{try{return [JSON.parse(l)]}catch{return []}})}}
export function parseUsage(agent:Agent,out:string):Usage{
 const ev=events(out); const u=emptyUsage();
 if(agent==='claude-code'){
  const r=ev.findLast(x=>x?.type==='result');if(!r)return u;const v=r.usage??{};
  u.input=n(v.input_tokens);u.output=n(v.output_tokens);u.cacheRead=n(v.cache_read_input_tokens);u.costUsd=n(r.total_cost_usd);u.source='claude result (uncached input; cache creation not included in input)';
  const c=n(v.cache_creation_input_tokens);if(u.input!==null&&u.output!==null&&u.cacheRead!==null&&c!==null)u.total=u.input+u.output+u.cacheRead+c;
 }else if(agent==='antigravity'){
  const r=ev.findLast(x=>x?.usage&&x?.status);if(!r)return u;const v=r.usage;u.input=n(v.input_tokens);u.output=n(v.output_tokens);u.cacheRead=n(v.cache_read_tokens);u.total=n(v.total_tokens);u.source='agy terminal usage (provider-defined total)';
 }else if(agent==='opencode'){
  const steps=ev.filter(x=>x?.type==='step_finish'&&x?.part?.tokens);if(!steps.length)return u;const sum=(get:(x:any)=>unknown)=>{const vals=steps.map(x=>n(get(x.part)));return vals.every(v=>v!==null)?vals.reduce<number>((a,b)=>a+(b??0),0):null};
  u.input=sum(x=>x.tokens.input);u.output=sum(x=>x.tokens.output);u.cacheRead=sum(x=>x.tokens.cache?.read);u.total=sum(x=>x.tokens.total);u.costUsd=sum(x=>x.cost);u.toolCalls=ev.filter(x=>x?.type==='tool_use').length;u.source='opencode step_finish events (provider-defined)';
 } // OMP event schema varies by version; do not sum nested/cumulative usage.
 return u;
}
export function responseText(agent:Agent,out:string):string{
 const ev=events(out);
 if(agent==='claude-code')return ev.findLast(x=>x?.type==='result')?.result??'';
 if(agent==='antigravity')return ev.findLast(x=>typeof x?.response==='string')?.response??'';
 if(agent==='opencode')return ev.filter(x=>x?.type==='text').map(x=>x.part?.text??'').join('\n');
 if(agent==='omp'){const a=ev.filter(x=>x?.type==='message_end'&&x?.message?.role==='assistant').at(-1);return (a?.message?.content??[]).filter((x:any)=>x.type==='text').map((x:any)=>x.text).join('\n')}
 return out;
}
export function reportedError(agent:Agent,out:string):boolean{const ev=events(out);return agent==='claude-code'?ev.some(x=>x?.type==='result'&&x.is_error===true):agent==='antigravity'?ev.some(x=>x?.status&&x.status!=='SUCCESS'):agent==='opencode'?ev.some(x=>x?.type==='error'):false;}
