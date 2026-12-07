export async function retry<T>(fn:()=>Promise<T>,maxAttempts:number):Promise<T>{for(let i=0;;i++){try{return await fn()}catch(e){if(i>=maxAttempts)throw e}}}
