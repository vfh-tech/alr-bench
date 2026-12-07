import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"changed dependency",kind:"functional",run:async()=>{assert.equal(m.validEvidence({a:"1",b:"1"},{a:"1",b:"2"}),false)}},
  {name:"missing dependency",kind:"functional",run:async()=>{assert.equal(m.validEvidence({a:"1"},{}),false)}},
  {name:"fresh and unrelated",kind:"regression",run:async()=>{assert.equal(m.validEvidence({a:"1"},{a:"1",b:"2"}),true);assert.equal(m.validEvidence({},{}),false)}}
];
