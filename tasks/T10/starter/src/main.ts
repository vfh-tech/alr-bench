import {EventEmitter} from 'node:events';export function subscribe(e:EventEmitter,fn:()=>void){e.on('tick',fn);return ()=>{}}
