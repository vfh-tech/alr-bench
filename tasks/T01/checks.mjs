import assert from "node:assert/strict";
import * as m from "./src/main.ts";
export const checks = [
  {name:"quantity",kind:"functional",run:async()=>{assert.equal(m.totalCents([{cents:125,qty:3},{cents:50,qty:2}]),475)}},
  {name:"zero quantity",kind:"functional",run:async()=>{assert.equal(m.totalCents([{cents:10,qty:0}]),0)}},
  {name:"empty",kind:"regression",run:async()=>{assert.equal(m.totalCents([]),0)}}
];
