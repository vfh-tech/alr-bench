import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"cleanup",kind:"functional",run:async()=>{const {EventEmitter}=await import("node:events");const e=new EventEmitter();let n=0;const stop=m.subscribe(e,()=>n++);e.emit("tick");stop();e.emit("tick");assert.equal(n,1);assert.equal(e.listenerCount("tick"),0)}},
  {name:"independent duplicate callback",kind:"functional",run:async()=>{const {EventEmitter}=await import("node:events");const e=new EventEmitter();let n=0;const f=()=>n++;const a=m.subscribe(e,f);const b=m.subscribe(e,f);a();a();e.emit("tick");assert.equal(n,1);b();assert.equal(e.listenerCount("tick"),0)}},
  {name:"event delivery",kind:"regression",run:async()=>{const {EventEmitter}=await import("node:events");const e=new EventEmitter();let n=0;m.subscribe(e,()=>n++);e.emit("tick");assert.equal(n,1)}}
];
