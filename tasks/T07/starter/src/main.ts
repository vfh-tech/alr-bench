export function findUsers(tenant:string,name:string,sort='id'){return {sql:`SELECT id FROM users WHERE tenant_id = '${tenant}' AND name = '${name}' ORDER BY ${sort}`,params:[]}}
