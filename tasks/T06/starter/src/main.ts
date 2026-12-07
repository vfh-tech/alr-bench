type User={id:string;tenant:string;role:string;active:boolean};type Row={owner:string;tenant:string};export function canAccess(u:User|null,r:Row){return !!u&&(u.role==='admin'||u.id===r.owner)}
