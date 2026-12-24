// 통합 검색(2026-12-20): 답 카드·초성·오타·다른 안내·함께 보는 서비스
const fs = require('fs'), path = require('path'), assert = require('assert');
const read = f => fs.readFileSync(f, 'utf8');
global.window = {};
require('../docs/assets/data.js');
const D = window.WELFARE_DATA;
const H = require('../docs/assets/hub-search-model.js'), { ANSWERS } = require('../docs/assets/hub-answers.js');
const C = require('../docs/care/care-data.js'), W = require('../docs/assets/welfare-tools-model.js'), S = require('../docs/assets/search-model.js');

// 1) 답 카드 전화번호는 원자료(긴급 전화 목록·기관 이름·기관 전화)에 있는 번호만
//    (2026-12-24: 서비스별 접수창구 전화도 원자료로 본다. 예: 재난심리 전국 1670-9512, 적십자 경기지사 031-230-1600)
const known = new Set([...C.hotlines.map(h => h.num), ...D.organizations.flatMap(o => [o.phone, ...(o.name.match(/\d{3,4}(?:-\d{4})?/g) || []), ...o.services.flatMap(s => (s.contacts || []).map(c => c.phone))])].filter(Boolean));
for (const a of ANSWERS) {
  assert.ok(a.title && a.what && a.keys.length && a.phones.length, a.id);
  for (const [n] of a.phones.concat((a.more || []).flatMap(m => m.phones || []))) assert.ok(known.has(n), a.id + ' 전화 ' + n + ' 원자료에 없음');
  for (const [, href] of a.links || []) if (!href.startsWith('?')) assert.ok(fs.existsSync(path.join('docs', href.split('#')[0].split('?')[0] || 'index.html')) || fs.existsSync(path.join('docs', href.split('#')[0], 'index.html')), a.id + ' ' + href);
}
const ans = q => (H.answerFor(ANSWERS, q) || {}).id;
assert.equal(ans('긴급복지'), 'emergency-welfare');
assert.equal(ans('기초수급 신청'), 'basic-living');
assert.equal(ans('장기요양 등급'), 'long-term-care');
assert.equal(ans('통합돌봄 신청'), 'integrated-care');
assert.equal(ans('죽고 싶어요'), 'crisis');
assert.equal(ans('노인학대'), 'abuse');
assert.equal(ans('어린이집'), undefined);
assert.equal(ans('긴'), undefined, '한 글자는 고르지 않음');

// 2) 초성·오타
const V = H.vocabulary({ data: D, care: C, answers: ANSWERS, situations: W.SITUATIONS });
assert.equal(H.chosung('긴급복지'), 'ㄱㄱㅂㅈ');
assert.ok(H.isChosung('ㄱㄱ ㅂㅈ') && !H.isChosung('ㄱ') && !H.isChosung('긴급'));
assert.equal(H.chosungMatches(V, 'ㄱㄱㅂㅈ')[0], '긴급복지');
assert.equal(H.chosungMatches(V, 'ㅈㄱㅇㅇ')[0], '장기요양');
assert.equal(H.didYouMean(V, '장기요향'), '장기요양');
assert.equal(H.didYouMean(V, '긴급복ㅈ'), '긴급복지');
assert.equal(H.didYouMean(V, '장기요양'), '', '맞는 말에는 고치지 않음');
assert.equal(H.didYouMean(V, 'ㄱㄱㅂㅈ'), '', '초성은 오타로 보지 않음');

// 3) 사이트 안의 다른 안내: 영역별, 링크가 실제 파일로 이어짐
const idx = H.buildIndex({ care: C, situations: W.SITUATIONS });
for (const x of idx) if (!/^tel:/.test(x.href)) {
  const f = path.join('docs', x.href.split('#')[0].split('?')[0]);
  assert.ok(fs.existsSync(f) && (fs.statSync(f).isFile() || fs.existsSync(path.join(f, 'index.html'))), x.href);
}
const g = q => H.search(idx, q, S.queryMatch);
assert.deepEqual(g('서식').find(x => x.kind === 'form').items.map(x => x.download), [true, true]);
assert.ok(g('장기요양').some(x => x.kind === 'care'));
assert.ok(g('장기요양').some(x => x.kind === 'call'), '장기요양 전화');
assert.ok(!g('치매').some(x => x.kind === 'call'), '전화는 글자 그대로 맞을 때만');
assert.ok(g('학대').some(x => x.kind === 'check'), '자가점검 상황');
assert.equal(g('').length, 0);
assert.ok(idx.filter(x => x.kind === 'check').every(x => /benefit-check\.html\?sit=/.test(x.href)));

// 4) 함께 보는 서비스: 자기 기관 제외, 기관마다 하나, 같은 종류는 오산부터
const seogyo = H.related(D, 'b45bc16582');
assert.ok(seogyo.length > 0 && seogyo.length <= 4);
assert.ok(!seogyo.some(x => x.o.id === 'b45bc16582'));
assert.equal(new Set(seogyo.map(x => x.o.id)).size, seogyo.length);
assert.equal(seogyo[0].why, '같은 종류 기관');
assert.equal(seogyo[0].o.tier, 'osan', '같은 종류는 오산부터');
assert.deepEqual(H.related(D, 'no-such-org'), []);

// 5) 화면 연결과 개인정보
const index = read('docs/index.html');
const order = ['assets/data.js', 'assets/search-model.js', 'assets/app.js', 'care/care-data.js', 'assets/welfare-tools-model.js', 'assets/hub-answers.js', 'assets/hub-search-model.js', 'assets/hub-search.js'].map(s => index.indexOf('src="' + s));
assert.ok(order.every(i => i > 0), '스크립트 모두 있음');
assert.deepEqual([...order].sort((a, b) => a - b), order, '스크립트 순서');
assert.match(index, /id="hubPanel"/);
assert.match(index, /hub-search\.css\?v=/);
const app = read('docs/assets/app.js'), ui = read('docs/assets/hub-search.js');
assert.match(app, /new CustomEvent\('owr:search'/);
assert.match(app, /new CustomEvent\('owr:org-open'/);
assert.doesNotMatch(ui, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage/, '검색어를 보내거나 저장하지 않음');
assert.match(read('docs/assets/benefit-check.js'), /get\('sit'\)/);
console.log('hub-search: PASS (' + ANSWERS.length + ' answers, ' + idx.length + ' site items, ' + V.length + ' words)');
