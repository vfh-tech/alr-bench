import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"stale revision",kind:"functional",run:async()=>{const c=new m.Catalog();c.setPrice("a",10);assert.equal(c.total("a",2),20);c.setPrice("a",15);assert.equal(c.total("a",2),30)}},
  {name:"quantity index",kind:"functional",run:async()=>{const c=new m.Catalog();c.setPrice("a",10);assert.equal(c.total("a",2),20);assert.equal(c.total("a",3),30)}},
  {name:"unrelated and missing",kind:"regression",run:async()=>{const c=new m.Catalog();c.setPrice("a",2);c.setPrice("b",3);assert.equal(c.total("b",2),6);c.setPrice("a",5);assert.equal(c.total("b",2),6);assert.throws(()=>c.total("x",2))}}
];
