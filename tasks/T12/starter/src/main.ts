export class Ledger{balance=0;async post(id:string,cents:number){await Promise.resolve();this.balance+=cents;return {id,cents}}}
