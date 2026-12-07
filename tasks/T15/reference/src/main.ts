export function validEvidence(e:Record<string,string>,current:Record<string,string>){const keys=Object.keys(e);return keys.length>0&&keys.every(k=>Object.hasOwn(current,k)&&current[k]===e[k])}
