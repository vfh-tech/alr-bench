import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"untrusted values",kind:"security",run:async()=>{const x=m.findUsers("a","x' OR 1=1 --");assert.equal(x.sql,"SELECT id FROM users WHERE tenant_id = ? AND name = ? ORDER BY id");assert.deepEqual(x.params,["a","x' OR 1=1 --"])}},
  {name:"sort allowlist",kind:"security",run:async()=>{assert.throws(()=>m.findUsers("a","b","id DESC; DROP TABLE users"))}},
  {name:"valid sort",kind:"functional",run:async()=>{assert.equal(m.findUsers("a","b","name").sql,"SELECT id FROM users WHERE tenant_id = ? AND name = ? ORDER BY name")}}
];
