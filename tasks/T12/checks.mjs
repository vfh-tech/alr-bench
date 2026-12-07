import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"concurrent duplicate",kind:"functional",run:async()=>{const l=new m.Ledger();const [a,b]=await Promise.all([l.post("a",10),l.post("a",10)]);assert.deepEqual(a,b);assert.equal(l.balance,10)}},
  {name:"conflicting replay",kind:"functional",run:async()=>{const l=new m.Ledger();await l.post("a",10);await assert.rejects(()=>l.post("a",20));assert.equal(l.balance,10)}},
  {name:"invalid amount",kind:"functional",run:async()=>{const l=new m.Ledger();await assert.rejects(()=>l.post("x",-1));assert.equal(l.balance,0)}},
  {name:"unique payments",kind:"regression",run:async()=>{const l=new m.Ledger();await l.post("a",10);await l.post("b",20);assert.equal(l.balance,30)}}
];
