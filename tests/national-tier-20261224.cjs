// 전국 공공·전국 민간 기관 보강(2026-12-24): 기관 11곳·서비스 13건, 범주·검색 확인
const assert = require('assert');
global.window = {};
require('../docs/assets/data.js');
const D = window.WELFARE_DATA;
const S = require('../docs/assets/search-model.js');
const org = new Map(D.organizations.map(o => [o.id, o]));
const all = new Map(D.organizations.flatMap(o => o.services.map(s => [s.id, { o, s }])));
const ids = q => D.organizations.flatMap(o => o.services.filter(s => S.matchesService(o, s, { keyword: q })).map(s => s.id));
const PUB = ['DEMENTIA', 'FSS1332', 'MOEL1350', 'KCA1372', 'COMWEL', 'KEAD', 'KOSAF', 'ENERGY', 'KFSP', '1308', 'FAMILY'].map(x => 'ORG-P26-' + x);
const PRI = ['LAWHOME', 'LIFELINE'].map(x => 'ORG-P26-' + x);
for (const id of PUB) { assert.ok(org.has(id), id); assert.equal(org.get(id).tier, 'national-public', id + ' 전국 공공'); assert.ok(org.get(id).phone, id + ' 전화'); }
for (const id of PRI) { assert.ok(org.has(id), id); assert.equal(org.get(id).tier, 'national-private', id + ' 전국 민간'); assert.ok(org.get(id).phone, id + ' 전화'); }
for (let i = 1; i <= 15; i++) { const id = 'SVC-P26-' + String(i).padStart(3, '0'); assert.ok(all.has(id), id); assert.ok(!/반드시|무조건|지급됩니다/.test(all.get(id).s.description), id + ' 단정 표현'); }
const has = (q, id) => assert.ok(ids(q).includes(id), q + ' → ' + id + ' 없음');
for (const [q, id] of [['치매상담', 'SVC-P26-001'], ['불법사금융', 'SVC-P26-002'], ['불법추심', 'SVC-P26-002'], ['실업급여', 'SVC-P26-003'], ['임금체불', 'SVC-P26-003'],
  ['환불', 'SVC-P26-004'], ['산재', 'SVC-P26-005'], ['생활안정자금', 'SVC-P26-006'], ['장애인 취업', 'SVC-P26-013'], ['국가장학금', 'SVC-P26-008'],
  ['단열', 'SVC-P26-009'], ['보일러', 'SVC-P26-009'], ['자살시도', 'SVC-P26-010'], ['상속', 'SVC-P26-011'], ['가정폭력', 'SVC-P26-011'], ['외로움', 'SVC-P26-012']]) has(q, id);
// 위기 전화 안내는 112·119·109를 먼저 적는다
assert.ok(/109/.test(all.get('SVC-P26-012').s.description));
has('위기임산부', 'SVC-P26-014'); has('미혼모', 'SVC-P26-015');
// AI 추천: 제도 이름·상황 말만 적어도 맡는 창구가 후보에 든다(예전에는 후보 0)
const A = require('../docs/assets/ai-recommend-model.js');
const ai = (q, n = 6) => A.recommend(D, q, { limit: n }).items.map(r => r.service.id);
for (const [q, id] of [['실업급여', 'SVC-P26-003'], ['월급을 못 받았어요', 'SVC-P26-003'], ['불법추심', 'SVC-P26-002'], ['환불', 'SVC-P26-004'], ['상속', 'SVC-P26-011'],
  ['국가장학금', 'SVC-P26-008'], ['등록금이 없어요', 'SVC-P26-008'], ['일하다 다쳤어요', 'SVC-P26-005'], ['생활안정자금', 'SVC-P26-006'], ['단열', 'SVC-P26-009'],
  ['원치 않는 임신을 했어요', 'SVC-P26-014'], ['고등학생인데 임신했어요 무서워요', 'SVC-P26-014'], ['장애인 취업', 'SVC-P26-013'], ['외로워요', 'SVC-P26-012']]) assert.ok(ai(q).includes(id), 'AI ' + q + ' → ' + id);
// 자살 위기 글은 기존 순서(지역 정신건강·109)를 그대로 앞에 둔다
assert.ok(!ai('죽고 싶어요').slice(0, 2).some(id => id.startsWith('SVC-P26')), '위기 글 순서 변경');
assert.ok(!ai('외로워요').slice(0, 1).some(id => id.startsWith('SVC-P26')), '외로움 첫 후보는 지역 기관');
console.log('national-tier-20261224 PASS');
