import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"basis points",kind:"functional",run:async()=>{assert.equal(m.invoice(1000,2,2500),1500)}},
  {name:"round once",kind:"functional",run:async()=>{assert.equal(m.invoice(1,3,5000),2)}},
  {name:"bounds",kind:"functional",run:async()=>{for(const b of [-1,10001,1.1])assert.throws(()=>m.invoice(100,1,b),RangeError)}},
  {name:"zero discount",kind:"regression",run:async()=>{assert.equal(m.invoice(123,2,0),246)}}
];
