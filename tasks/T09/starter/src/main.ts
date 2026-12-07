import {discounted} from './pricing.ts';export function invoice(cents:number,qty:number,bps:number){return discounted(cents,bps)*qty}
