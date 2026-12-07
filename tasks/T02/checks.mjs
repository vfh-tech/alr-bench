import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"first page",kind:"functional",run:async()=>{assert.deepEqual(m.paginate([1,2,3],1,2),[1,2])}},
  {name:"last page",kind:"functional",run:async()=>{assert.deepEqual(m.paginate([1,2,3],2,2),[3])}},
  {name:"invalid",kind:"functional",run:async()=>{for(const [p,s] of [[0,2],[1,0],[1.5,2]])assert.throws(()=>m.paginate([1],p,s),RangeError)}},
  {name:"no mutation",kind:"regression",run:async()=>{const a=[1,2];m.paginate(a,1,1);assert.deepEqual(a,[1,2]);assert.deepEqual(m.paginate([],1,2),[])}}
];
