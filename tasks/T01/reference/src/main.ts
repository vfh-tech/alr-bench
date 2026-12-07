export function totalCents(items:{cents:number;qty:number}[]){return items.reduce((s,i)=>s+i.cents*i.qty,0)}
