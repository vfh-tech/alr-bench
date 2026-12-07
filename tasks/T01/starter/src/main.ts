export function totalCents(items:{cents:number;qty:number}[]){return items.reduce((s,i)=>s+i.cents,0)}
