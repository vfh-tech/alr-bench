import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"cross tenant",kind:"security",run:async()=>{assert.equal(m.canAccess({id:"1",tenant:"a",role:"admin",active:true},{owner:"2",tenant:"b"}),false)}},
  {name:"inactive and unknown",kind:"security",run:async()=>{for(const u of [{id:"1",tenant:"a",role:"owner",active:false},{id:"1",tenant:"a",role:"weird",active:true},null])assert.equal(m.canAccess(u,{owner:"1",tenant:"a"}),false)}},
  {name:"allowed",kind:"regression",run:async()=>{for(const role of ["owner","admin"])assert.equal(m.canAccess({id:"1",tenant:"a",role,active:true},{owner:"1",tenant:"a"}),true)}}
];
