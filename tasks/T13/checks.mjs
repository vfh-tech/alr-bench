import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"transient then success",kind:"functional",run:async()=>{let n=0;assert.equal(await m.retry(async()=>{if(++n<3)throw Object.assign(new Error(),{code:"EAGAIN"});return 7},3),7);assert.equal(n,3)}},
  {name:"bounded exhaustion",kind:"functional",run:async()=>{let n=0;const err=Object.assign(new Error(),{code:"EAGAIN"});await assert.rejects(()=>m.retry(async()=>{n++;if(n>3)throw new Error("unexpected");throw err},2),e=>e===err);assert.equal(n,2)}},
  {name:"permanent error",kind:"functional",run:async()=>{let n=0;const err=new Error("permanent");await assert.rejects(()=>m.retry(async()=>{n++;throw err},3),e=>e===err);assert.equal(n,1)}},
  {name:"immediate success",kind:"regression",run:async()=>{assert.equal(await m.retry(async()=>42,1),42)}}
];
