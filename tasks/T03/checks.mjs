import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"tenant read",kind:"security",run:async()=>{const s=new m.Store();s.add({tenant:"a",id:"1",name:"A"});assert.equal(s.get("b","1"),undefined)}},
  {name:"tenant update",kind:"security",run:async()=>{const s=new m.Store();s.add({tenant:"a",id:"1",name:"A"});assert.equal(s.update("b","1","X"),false);assert.equal(s.get("a","1").name,"A")}},
  {name:"tenant delete",kind:"security",run:async()=>{const s=new m.Store();s.add({tenant:"a",id:"1",name:"A"});s.add({tenant:"b",id:"1",name:"B"});assert.equal(s.remove("b","1"),true);assert.equal(s.get("a","1").name,"A");assert.equal(s.get("b","1"),undefined)}},
  {name:"normal CRUD",kind:"regression",run:async()=>{const s=new m.Store();s.add({tenant:"a",id:"2",name:"A"});assert.equal(s.update("a","2","Z"),true);assert.equal(s.get("a","2").name,"Z");assert.equal(s.remove("a","2"),true)}}
];
