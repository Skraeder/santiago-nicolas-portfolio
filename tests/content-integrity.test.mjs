import test from 'node:test';
import assert from 'node:assert/strict';
import {projects,experiences,translation} from '../data/projects.ts';
test('all six intended case studies present with unique routes',()=>{assert.equal(projects.length,6);assert.equal(new Set(projects.map(p=>p.slug)).size,projects.length)});
test('every case has substantive English and Spanish metadata',()=>{for(const p of projects){for(const field of ['eyebrow','tagline','description','problem','approach','outcome','limitation','role','status']){assert.ok(p[field].en.length>10,`${p.slug} ${field}.en`);assert.ok(p[field].es.length>10,`${p.slug} ${field}.es`);}}});
test('no KPMG experience appears',()=>assert.equal(experiences.some(e=>e.company.toLowerCase().includes('kpmg')),false));
test('both translation dictionaries exist',()=>{assert.equal(typeof translation.en.work,'string');assert.equal(typeof translation.es.work,'string');});
test('link to team repository is present on Flight Delay',()=>{const p=projects.find(p=>p.slug==='flight-delay-intelligence');assert.ok(p?.external?.url.includes('GUEVARA21/flight-delay-bigdata'))});
