import test from 'node:test';import assert from 'node:assert/strict';import {fieldStress} from '../lib/agri-sim.ts';
const s={moisture:35,rain:12,temperature:31,stage:'growth',soil:'loam'};
test('moisture lowers illustrative stress',()=>assert.ok(fieldStress({...s,moisture:80})<fieldStress({...s,moisture:20})));
test('rain lowers illustrative stress',()=>assert.ok(fieldStress({...s,rain:45})<fieldStress({...s,rain:1})));
test('stress bounded for extreme inputs',()=>{assert.ok(fieldStress({...s,moisture:900})>=0);assert.ok(fieldStress({...s,moisture:-500,temperature:200})<=100)});
test('deterministic and finite',()=>assert.equal(fieldStress(s),fieldStress(s)));
