export function pendingMigrations(all:number[],applied:number[]){return all.filter(x=>!applied.includes(x))}
