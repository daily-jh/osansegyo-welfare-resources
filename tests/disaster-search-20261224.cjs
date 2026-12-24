// 화재·재난 피해 자원 검색(2026-12-24 반영안 5절 인수 테스트): 일반 검색·통합 검색 답 카드·AI 추천
const assert = require('assert');
global.window = {};
require('../docs/assets/data.js');
const D = window.WELFARE_DATA;
const S = require('../docs/assets/search-model.js');
const H = require('../docs/assets/hub-search-model.js'), { ANSWERS } = require('../docs/assets/hub-answers.js');
const A = require('../docs/assets/ai-recommend-model.js');

// 메인 검색 목록(app.js visible()와 같은 순서: 지역 범주 → 관련도 → 이름)
const TO = ['osan', 'near', 'gyeonggi', 'national-public', 'national-private'], tierOf = o => { const k = TO.indexOf(o.tier); return k < 0 ? 3 : k };
function main(q, level = '전체') {
  const st = { keyword: q }, svc = o => o.services.filter(s => S.matchesService(o, s, st));
  const rank = o => { const n = S.norm(q), name = S.norm(o.name); return name === n ? 8 : name.includes(n) ? 5 : svc(o).filter(s => S.queryMatch(s.name, q)).length * 3 };
  return D.organizations.filter(o => !['중단', '폐지'].includes(o.status) && (level === '전체' || o.scope === level) && svc(o).length)
    .sort((a, b) => tierOf(a) - tierOf(b) || rank(b) - rank(a) || a.name.localeCompare(b.name, 'ko'))
    .map(o => ({ o, ids: svc(o).map(s => s.id) }));
}
const ids = (q, n = 99) => main(q).slice(0, n).flatMap(x => x.ids);
const card = q => (H.answerFor(ANSWERS, q) || {}).id;
const ai = (q, n = 6) => A.recommend(D, q, { limit: n }).items.map(r => r.service.id);
const has = (list, id, msg) => assert.ok(list.includes(id), msg + ' — ' + id + ' 없음');

// 등록 확인: 기존 ID 유지·신규 서비스
const all = new Map(D.organizations.flatMap(o => o.services.map(s => [s.id, { o, s }])));
for (const id of ['SVC-SSIS-WLF00003786', 'SVC-SSIS-WLF00000917', 'SVC-SSIS-WLF00003180', 'SVC-00050', 'SVC-00052', 'SVC-00104', 'SVC-NC25-032', 'SVC-SSIS-WLF00003236', 'SVC-Z26-003',
  'SVC-D26-001', 'SVC-D26-002', 'SVC-D26-003', 'SVC-D26-004', 'SVC-D26-005', 'SVC-D26-006', 'SVC-D26-007']) assert.ok(all.has(id), id);
// 공고형(희망브리지)은 신청 가능으로 보이지 않는다
const hb = all.get('SVC-D26-006').s;
assert.equal(hb.operationType, '공모형'); assert.notEqual(S.applicationState(hb), '모집중');
assert.ok(/접수 확인 필요/.test(hb.name) && !/무조건|반드시 지급/.test(hb.description) && /보장하지 않/.test(hb.description));
// 희망브리지·LH 임시주거(과거 실적)는 신청 자원으로 싣지 않는다
assert.ok(![...all.values()].some(x => /희망브리지/.test(x.o.name) && /LH|임시주거|구호시설/.test(x.s.name)));

// 1) 화재 / 화 재 / 집에 불이 났어요 → 119 안내 카드 + 시청 임시거처·긴급복지 주거·구호물품, 감지기만 나오거나 0건이면 실패
for (const q of ['화재', '화 재', '집에 불이 났어요']) {
  assert.equal(card(q), 'disaster', q);
  assert.ok(ANSWERS.find(a => a.id === 'disaster').phones.some(p => p[0] === '119'));
  const r = ids(q); for (const id of ['SVC-D26-001', 'SVC-SSIS-WLF00000917', 'SVC-SSIS-WLF00003786']) has(r, id, q);
  assert.equal(main(q)[0].o.id, '259715c9f4', q + ' 첫 카드는 오산시청');
  assert.ok(main(q).length < 30, q + ' 결과가 지나치게 넓음');
}
assert.equal(main('화 재').length, main('화재').length, '한 글자씩 띄어 써도 같은 결과');
// 2) 주택 전손 오늘 잘 곳이 없어요 → D02·D05와 129(카드), 시설 개방 확인 안내
{ const q = '주택 전손 오늘 잘 곳이 없어요'; assert.equal(card(q), 'disaster'); const a = ANSWERS.find(x => x.id === 'disaster');
  assert.ok(a.phones.some(p => p[0] === '129') && /시설 개방/.test(a.where)); const r = ids(q); has(r, 'SVC-D26-001', q); has(r, 'SVC-SSIS-WLF00000917', q);
  const x = ai(q); has(x.slice(0, 3), 'SVC-D26-001', 'AI ' + q); }
// 3) 화재로 혼자 남은 학생 통학 → 1388·학생맞춤온콜 + 가족 동반 거처 문의
{ const q = '화재로 혼자 남은 학생 통학', a = H.answerFor(ANSWERS, q), more = H.answerExtras(a, q);
  assert.equal(a.id, 'disaster'); const ph = more.flatMap(m => m.phones || []).map(p => p[0]);
  assert.ok(ph.includes('1388') && ph.includes('031-371-0760'), q); assert.ok(more.some(m => /가족이 함께 머물 거처/.test(m.text)));
  const x = ai('화재로 혼자 남은 중학생이 통학이 어려워요'); has(x, 'SVC-D26-007', 'AI 학생'); has(x, 'SVC-SSIS-WLF00003236', 'AI 1388'); }
// 4) 침수 피해신고 / 폭우로 집이 잠겼어요 → 사유재산 피해신고·신고기한 + 구호·주거 경로
for (const q of ['침수 피해신고', '폭우로 집이 잠겼어요']) {
  assert.equal(card(q), 'disaster-flood', q); assert.ok(/10일 이내/.test(ANSWERS.find(a => a.id === 'disaster-flood').what));
  const r = ids(q); has(r, 'SVC-D26-003', q); has(r, 'SVC-D26-001', q); has(r, 'SVC-SSIS-WLF00003786', q);
}
has(ai('폭우로 집이 잠겨서 피해신고를 해야 해요').slice(0, 2), 'SVC-D26-003', 'AI 피해신고');
// 5) 화재증명원 / 재난심리 / 구호물품 → 각각 우선
assert.equal(card('화재증명원'), 'fire-cert'); assert.deepEqual(ids('화재증명원'), ['SVC-D26-005']);
assert.equal(card('재난심리'), 'disaster-mind'); assert.deepEqual(ids('재난심리'), ['SVC-NC25-032']);
assert.equal(card('구호물품'), 'relief-goods'); assert.equal(main('구호물품')[0].ids[0], 'SVC-SSIS-WLF00003786');
has(ai('화재 이후 아이가 불안하고 잠을 못 자요').slice(0, 1), 'SVC-NC25-032', 'AI 재난심리');
has(ai('화재증명원 어디서 떼나요').slice(0, 1), 'SVC-D26-005', 'AI 증명원');
// 6) 화재지원금 → 희망브리지 공고 상태, 무조건 지급 문구 없음
{ assert.equal(card('화재지원금'), 'fire-fund'); const a = ANSWERS.find(x => x.id === 'fire-fund');
  assert.ok(/접수 확인 필요/.test(a.what) && /보장되지 않/.test(a.what) && !/200만원 지급/.test(a.what)); has(ids('화재지원금'), 'SVC-D26-006', '화재지원금'); }
// 7) 한파쉼터 / 비상급수 → 안전지도, 숙박 확약 없음
for (const q of ['한파쉼터', '비상급수']) { assert.equal(card(q), 'shelter-map', q); assert.deepEqual(ids(q), ['SVC-D26-002']); assert.equal(ai(q + ' 찾아요')[0], 'SVC-D26-002'); }
assert.ok(/약속하지 않/.test(ANSWERS.find(a => a.id === 'shelter-map').where));
// 8) 차량 전손 / 불면 / 재난적의료비 / 화재감지기 → 재난 카드·재난 넓히기 없음, 기존 결과 그대로
for (const q of ['차량 전손', '불면', '재난적의료비', '화재감지기', '화재 감지기', '소화기 설치', '전소득']) {
  assert.equal(S.suggestWords(q).filter(w => /이재민|재난피해|재해구호/.test(w)).length, 0, q);
  assert.ok(!['disaster', 'disaster-now', 'disaster-flood', 'relief-goods'].includes(card(q)), q);
  assert.ok(!ids(q).some(id => /^SVC-D26-00[1346]$/.test(id)), q + ' 재난 구호가 섞임');
}
assert.deepEqual(ids('재난적의료비'), ['SVC-SSIS-WLF00003247']);
assert.equal(A.recommend(D, '재난적의료비 지원 받고 싶어요').items[0].service.id, 'SVC-SSIS-WLF00003247');
assert.ok(H.clarify('전손') && !H.clarify('차량 전손') && !H.clarify('주택 전손'));
// 9) 오산시 필터 + 화재 → 시청 유지, 동 행정복지센터 같은 카드 8개 연속 없음 / 129·경기·전국은 카드 전화로 유지
{ const r = main('화재', '오산시'); assert.ok(r.some(x => x.o.id === '259715c9f4')); assert.ok(r.filter(x => /행정복지센터/.test(x.o.name)).length <= 1, '동 카드 반복');
  assert.ok(main('화재').filter(x => /행정복지센터/.test(x.o.name)).length <= 1); }
// 다른 주거 위기(노숙·퇴거·가정폭력)는 재난 카드로 바꾸지 않고, AI 추천도 이재민 사업을 앞세우지 않는다
for (const q of ['노숙', '퇴거', '가정폭력', '잘 곳이 없어요']) assert.ok(!/^disaster/.test(card(q) || ''), q);
for (const q of ['월세가 밀려서 퇴거 위기예요', '노숙 위기 잘 곳이 없어요']) assert.ok(!ai(q).some(id => /^SVC-D26-00[16]$/.test(id)), q);
// AI 요청문: 재난이면 119·지급 약속 금지 문구
{ const t = '어젯밤 빌라 화재로 집이 다 타서 오늘 잘 곳이 없어요', r = A.recommend(D, t); assert.ok(r.detected.disaster); assert.ok(/119를 맨 앞/.test(A.prompt(t, r))); }
// 오타 고침이 '불면·불편·불안·불법·전손'을 화재 말로 바꾸지 않는다(화제 → 화재는 고친다)
{ const C = require('../docs/care/care-data.js'), W = require('../docs/assets/welfare-tools-model.js');
  const V = H.vocabulary({ data: D, care: C, answers: ANSWERS, situations: W.SITUATIONS });
  for (const q of ['불면', '불편', '불안', '불법', '전손']) assert.equal(H.didYouMean(V, q), '', q);
  assert.equal(H.didYouMean(V, '화제'), '화재'); }
console.log('disaster-search-20261224: PASS');
