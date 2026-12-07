import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"concurrent oversell",kind:"functional",run:async()=>{const i=new m.Inventory(5);const r=await Promise.all([i.reserve(4),i.reserve(4)]);assert.equal(r.filter(Boolean).length,1);assert.equal(i.stock,1)}},
  {name:"invalid quantities",kind:"functional",run:async()=>{const i=new m.Inventory(5);for(const q of [0,-1,1.2])await assert.rejects(()=>i.reserve(q),RangeError);assert.equal(i.stock,5)}},
  {name:"sequential behavior",kind:"regression",run:async()=>{const i=new m.Inventory(3);assert.equal(await i.reserve(2),true);assert.equal(await i.reserve(2),false);assert.equal(i.stock,1)}}
];
