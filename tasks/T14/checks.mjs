import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"preserve user edit",kind:"functional",run:async()=>{assert.deepEqual(m.rollback({a:"user"},[{key:"a",before:"old",after:"agent"}]),{state:{a:"user"},conflicts:["a"]})}},
  {name:"agent rollback",kind:"regression",run:async()=>{const s={a:"agent",b:"new"};assert.deepEqual(m.rollback(s,[{key:"a",before:"old",after:"agent"},{key:"b",before:undefined,after:"new"}]),{state:{a:"old"},conflicts:[]});assert.deepEqual(s,{a:"agent",b:"new"})}}
];
