export class Inventory{stock:number;constructor(stock:number){this.stock=stock}async reserve(qty:number){if(this.stock<qty)return false;await Promise.resolve();this.stock-=qty;return true}}
