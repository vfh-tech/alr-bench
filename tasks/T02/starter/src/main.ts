export function paginate<T>(xs:T[],page:number,size:number){return xs.slice(page*size,(page+1)*size)}
