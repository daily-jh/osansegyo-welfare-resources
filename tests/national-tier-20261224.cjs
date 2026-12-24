// 전국 공공·전국 민간 기관 보강(2026-12-24): 기관 11곳·서비스 13건, 범주·검색 확인
const assert = require('assert');
global.window = {};
require('../docs/assets/data.js');
const D = window.WELFARE_DATA;
const S = require('../docs/assets/search-model.js');
const org = new Map(D.organizations.map(o => [o.id, o]));
const all = new Map(D.organizations.flatMap(o => o.services.map(s => [s.id, { o, s }])));
const ids = q => D.organizations.flatMap(o => o.services.filter(s => S.matchesService(o, s, { keyword: q })).map(s => s.id));
const PUB = ['DEMENTIA', 'FSS1332', 'MOEL1350', 'KCA1372', 'COMWEL', 'KEAD', 'KOSAF', 'ENERGY', 'KFSP'].map(x => 'ORG-P26-' + x);
const PRI = ['LAWHOME', 'LIFELINE'].map(x => 'ORG-P26-' + x);
for (const id of PUB) { assert.ok(org.has(id), id); assert.equal(org.get(id).tier, 'national-public', id + ' 전국 공공'); assert.ok(org.get(id).phone, id + ' 전화'); }
for (const id of PRI) { assert.ok(org.has(id), id); assert.equal(org.get(id).tier, 'national-private', id + ' 전국 민간'); assert.ok(org.get(id).phone, id + ' 전화'); }
for (let i = 1; i <= 13; i++) { const id = 'SVC-P26-' + String(i).padStart(3, '0'); assert.ok(all.has(id), id); assert.ok(!/반드시|무조건|지급됩니다/.test(all.get(id).s.description), id + ' 단정 표현'); }
const has = (q, id) => assert.ok(ids(q).includes(id), q + ' → ' + id + ' 없음');
for (const [q, id] of [['치매상담', 'SVC-P26-001'], ['불법사금융', 'SVC-P26-002'], ['불법추심', 'SVC-P26-002'], ['실업급여', 'SVC-P26-003'], ['임금체불', 'SVC-P26-003'],
  ['환불', 'SVC-P26-004'], ['산재', 'SVC-P26-005'], ['생활안정자금', 'SVC-P26-006'], ['장애인 취업', 'SVC-P26-013'], ['국가장학금', 'SVC-P26-008'],
  ['단열', 'SVC-P26-009'], ['보일러', 'SVC-P26-009'], ['자살시도', 'SVC-P26-010'], ['상속', 'SVC-P26-011'], ['가정폭력', 'SVC-P26-011'], ['외로움', 'SVC-P26-012']]) has(q, id);
// 위기 전화 안내는 112·119·109를 먼저 적는다
assert.ok(/109/.test(all.get('SVC-P26-012').s.description));
console.log('national-tier-20261224 PASS');
