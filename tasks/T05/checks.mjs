import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"sort and dedupe",kind:"functional",run:async()=>{assert.deepEqual(m.pendingMigrations([3,2,1,3],[1]),[2,3])}},
  {name:"drift",kind:"functional",run:async()=>{assert.throws(()=>m.pendingMigrations([1],[2]))}},
  {name:"already applied",kind:"regression",run:async()=>{const a=[2,1];assert.deepEqual(m.pendingMigrations(a,[1,2]),[]);assert.deepEqual(a,[2,1])}}
];
