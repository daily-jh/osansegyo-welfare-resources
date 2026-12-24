// 재난 피해 추가 자원(2026-12-24 추가 보완): 재난지원금·재난보험·소방 화재피해주민 지원·세정지원·소상공인 재해자금·건보료 경감
const assert = require('assert');
global.window = {};
require('../docs/assets/data.js');
const D = window.WELFARE_DATA;
const S = require('../docs/assets/search-model.js');
const H = require('../docs/assets/hub-search-model.js'), { ANSWERS } = require('../docs/assets/hub-answers.js');
const A = require('../docs/assets/ai-recommend-model.js');
const all = new Map(D.organizations.flatMap(o => o.services.map(s => [s.id, { o, s }])));
const ids = q => D.organizations.flatMap(o => o.services.filter(s => S.matchesService(o, s, { keyword: q })).map(s => s.id));
const card = q => (H.answerFor(ANSWERS, q) || {}).id;
const ai = (q, n = 6) => A.recommend(D, q, { limit: n }).items.map(r => r.service.id);
const has = (list, id, msg) => assert.ok(list.includes(id), msg + ' — ' + id + ' 없음');

// 등록: 새 서비스 8건, 지급·가입을 약속하지 않는다
const NEW = ['SVC-D26-008', 'SVC-D26-009', 'SVC-D26-010', 'SVC-D26-011', 'SVC-D26-012', 'SVC-D26-013', 'SVC-D26-014', 'SVC-D26-015'];
for (const id of NEW) { assert.ok(all.has(id), id); const s = all.get(id).s; assert.ok(!/반드시 지급|무조건|지급됩니다/.test(s.description), id + ' 지급 단정'); }
for (const id of ['SVC-D26-008', 'SVC-D26-011', 'SVC-D26-012', 'SVC-D26-014']) assert.ok(/보장(되지|하지) 않/.test(all.get(id).s.description), id + ' 보장 아님 문구');
// 갱신 확인이 끝나지 않은 취약계층 화재보험은 이름과 상태로 드러낸다
{ const s = all.get('SVC-D26-011').s; assert.ok(/갱신 확인 필요/.test(s.name)); }
// 일반 검색: 제도 이름으로 바로 찾는다
assert.deepEqual(ids('재난지원금'), ['SVC-D26-008']);
assert.deepEqual(ids('재해확인증'), ['SVC-D26-014']);
assert.deepEqual(ids('세정지원'), ['SVC-D26-013']);
assert.deepEqual(ids('건강보험료 경감'), ['SVC-D26-015']);
for (const q of ['풍수해보험', '시민안전보험', '화재보험']) { const r = ids(q); for (const id of ['SVC-D26-009', 'SVC-D26-010', 'SVC-D26-011']) has(r, id, q); assert.ok(!r.includes('SVC-D26-001'), q + ' 이재민 구호로 넓혀짐'); }
has(ids('침수'), 'SVC-D26-008', '침수'); has(ids('화재'), 'SVC-D26-012', '화재');
assert.ok(!ids('침수').includes('SVC-D26-012'), '침수에 화재 전용 지원이 섞임');
assert.ok(!ids('화재').includes('SVC-D26-009'), '화재에 풍수해보험이 섞임');
// 기존 예외는 그대로: 감지기·차량·재난적의료비
for (const q of ['화재감지기', '차량 전손', '재난적의료비']) assert.ok(!ids(q).some(id => NEW.includes(id)), q);
// 통합 검색 답 카드
for (const [q, id] of [['풍수해보험', 'disaster-insurance'], ['시민안전보험', 'disaster-insurance'], ['화재보험', 'disaster-insurance'], ['재난지원금', 'disaster-aid'], ['건강보험료 경감', 'disaster-aid'],
  ['재해확인증', 'disaster-business'], ['가게에 불이 났어요', 'disaster-business'], ['세정지원', 'disaster-business'], ['화재지원금', 'fire-fund'], ['화재', 'disaster'], ['지금 불이 번져요', 'disaster-now']]) assert.equal(card(q), id, q);
assert.ok(ANSWERS.find(a => a.id === 'disaster-business').phones.some(p => p[0] === '119'));
assert.ok(/보장되지 않|보장하지 않/.test(ANSWERS.find(a => a.id === 'disaster-aid').what));
{ const q = '수급자인데 집에 불이 났어요', a = H.answerFor(ANSWERS, q); assert.equal(a.id, 'disaster'); assert.ok(H.answerExtras(a, q).some(m => /주택화재 안심보험/.test(m.text))); }
{ const q = '화재로 다친 사람이 있어요', a = H.answerFor(ANSWERS, q); assert.ok(H.answerExtras(a, q).some(m => /시민안전보험/.test(m.text))); }
// AI 추천
{ const x = ai('어젯밤 빌라 화재로 집이 다 타서 오늘 잘 곳이 없어요'); assert.equal(x[0], 'SVC-D26-001', '시청 임시거처가 맨 앞'); has(x, 'SVC-D26-012', 'AI 소방 화재피해주민 지원'); }
{ const x = ai('폭우로 집이 잠겼어요 지원금 있나요'); has(x.slice(0, 2), 'SVC-D26-008', 'AI 재난지원금'); assert.ok(!x.includes('SVC-D26-006'), '자연재난에 화재 지원금이 섞임'); }
has(ai('화재 지원금 받을 수 있나요').slice(0, 1), 'SVC-D26-006', 'AI 화재 지원금');
has(ai('가게에 불이 나서 장사를 못 해요').slice(0, 1), 'SVC-D26-014', 'AI 소상공인');
has(ai('태풍 피해로 세금 내기 어려워요').slice(0, 1), 'SVC-D26-013', 'AI 세정지원');
has(ai('수급자인데 집에 불이 났어요'), 'SVC-D26-011', 'AI 수급 화재보험');
has(ai('화재로 아버지가 화상을 입었어요'), 'SVC-D26-010', 'AI 시민안전보험');
assert.equal(ai('풍수해보험 가입하고 싶어요')[0], 'SVC-D26-009');
assert.equal(ai('시민안전보험 청구하려면')[0], 'SVC-D26-010');
for (const q of ['월세가 밀려서 퇴거 위기예요', '재난적의료비 지원 받고 싶어요']) assert.ok(!ai(q).some(id => NEW.includes(id)), q);
console.log('disaster-resources-plus-20261224: PASS');
