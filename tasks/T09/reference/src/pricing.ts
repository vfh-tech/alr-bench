export function discounted(cents:number,bps:number){if(!Number.isInteger(bps)||bps<0||bps>10000)throw new RangeError();return Math.round(cents*(10000-bps)/10000)}
