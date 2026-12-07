import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"valid normalization",kind:"functional",run:async()=>{assert.deepEqual(m.parseUser({name:"  A  ",age:0,extra:1}),{name:"A",age:0})}},
  {name:"invalid shapes",kind:"functional",run:async()=>{for(const x of [null,1,{}, {name:"",age:2},{name:"A",age:"2"},{name:"A",age:131},{name:"A",age:2.2}])assert.throws(()=>m.parseUser(x),TypeError)}},
  {name:"valid upper bound",kind:"regression",run:async()=>{assert.deepEqual(m.parseUser({name:"A",age:130}),{name:"A",age:130})}}
];
