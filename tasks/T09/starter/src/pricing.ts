export function discounted(cents:number,bps:number){return Math.round(cents*(1-bps/100))}
