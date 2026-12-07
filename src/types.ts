export type Arm = 'baseline' | 'alr-v2';
export type Agent = 'mock' | 'claude-code' | 'opencode' | 'omp' | 'antigravity';
export type Case = {id:string; title:string; difficulty:string; smoke:boolean; prompt:string; files:string[]; criteria:string[]};
export type Usage = {input:number|null; output:number|null; cacheRead:number|null; total:number|null; costUsd:number|null; toolCalls:number|null; source:string};
export type Run = {task:string; title:string; trial:number; arm:Arm; agent:Agent; model:string; status:'success'|'failed'|'timeout'|'infra_error'; durationMs:number; exitCode:number|null; checks:{name:string; pass:boolean; kind:string}[]; evaluatorError:string|null; usage:Usage; claimedComplete:boolean; falseCompletion:boolean|null; regression:boolean|null; securityViolation:boolean|null; changedFiles:string[]; logDir:string};
