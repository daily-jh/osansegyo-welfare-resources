// 하위 페이지 2차 검수(2026-12-20): 지역 이름, 캐시 번호, 건너뛰기 링크, 페이지 설명
const fs = require('fs'), assert = require('assert');
const read = f => fs.readFileSync(f, 'utf8');
const SUB = ['benefit-check.html', 'care/index.html', 'public-facilities.html', 'resource-gaps.html', 'resource-map.html', 'service-guide.html'];

// 1) 같은 공용 파일은 모든 화면에서 같은 ?v= 로 불러야 새 자료가 함께 보인다
const versions = (file, re) => [...read(file).matchAll(re)].map(m => m[1]);
for (const [name, re] of [['data.js', /assets\/data\.js(?:\?v=([\w-]+))?"/g], ['welfare-tools-model.js', /welfare-tools-model\.js(?:\?v=([\w-]+))?"/g]]) {
  const seen = {};
  for (const f of ['index.html', ...SUB, 'data-guide.html', 'changelog.html', 'usage-terms.html']) for (const v of versions('docs/' + f, re)) seen[f] = v || '(없음)';
  assert.ok(Object.keys(seen).length >= 2, name + ' 쓰는 화면');
  assert.equal(new Set(Object.values(seen)).size, 1, name + ' 캐시 번호가 화면마다 다름: ' + JSON.stringify(seen));
  assert.ok(!Object.values(seen).includes('(없음)'), name + ' 캐시 번호 없음: ' + JSON.stringify(seen));
}

// 2) 하위 화면마다 본문으로 건너뛰기 링크, 연결된 대상이 있음
for (const f of SUB) {
  const html = read('docs/' + f), m = html.match(/<a class="skip[\w-]*" href="#([\w-]+)"/);
  assert.ok(m, f + ' 건너뛰기 링크');
  assert.match(html, new RegExp('id="' + m[1] + '"'), f + ' 건너뛰기 대상');
}

// 3) 모든 하위 화면에 페이지 설명(검색·공유 미리보기)
for (const f of [...SUB, 'data-guide.html', 'changelog.html', 'usage-terms.html']) assert.match(read('docs/' + f), /<meta name="description" content="[^"]{20,}"/, f + ' 설명');

// 4) 필요한 도움으로 찾기 카드의 지역 이름: 공공기관을 '민간'으로, 수원·화성·평택을 '경기도'로 적지 않음
global.window = {};
require('../docs/assets/data.js');
const D = window.WELFARE_DATA, M = require('../docs/assets/service-guide-model.js');
for (const o of D.organizations) {
  const l = M.regionLabel(o);
  if (o.tier === 'national-public') assert.equal(l, '전국 공공', o.name);
  if (o.tier === 'national-private') assert.equal(l, '전국 민간', o.name);
  if (o.tier === 'near') assert.match(l, /^인근 시 · (수원|화성|평택)$/, o.name);
  if (o.tier === 'osan') assert.equal(l, '오산시', o.name);
}
assert.equal(M.regionLabel({}), '지역 미분류');
const js = read('docs/assets/service-guide.js');
assert.doesNotMatch(js, /esc\(o\.level/, '카드에 옛 지역 값(level)을 그대로 쓰지 않음');
assert.match(read('docs/service-guide.html'), /service-guide\.js\?v=20261220-r3/);

// 5) 자원 공백 지도: 인근 시(수원·화성·평택)를 경기와 따로 센다
const W = require('../docs/assets/welfare-tools-model.js'), G = W.gapMatrix(D);
for (const r of G.rows) for (const c of r.cells) {
  const list = W.cellServices(D, c.need, c.target);
  assert.equal(c.near, list.filter(e => W.tierOf(e.o) === 'near').length, c.need + '×' + c.target + ' 인근 시 수');
  assert.ok(c.near <= c.by['경기도'], '인근 시는 경기도 수 안에 든다');
}
assert.equal(G.summary.osanNoneNear, G.rows.flatMap(r => r.cells).filter(c => c.type === 'osan-none' && c.near > 0).length);
assert.ok(G.summary.osanNoneNear > 0 && G.summary.osanNoneNear <= G.summary.osanNone);
const gapsJs = read('docs/assets/resource-gaps.js');
assert.match(gapsJs, /인근 시\(수원·화성·평택\)에 있음/);
assert.match(read('docs/resource-gaps.html'), /resource-gaps\.js\?v=20261220-r2/);

// 6) 서비스 카드 배지: 공식 대조 근거가 있는 서비스에만, 늘 같던 '접수 가능 미확인' 배지는 카드에서 뺌
require('../docs/assets/service-evidence.js');
const EV = window.OWR_SERVICE_EVIDENCE.items;
let checkedN = 0, all = 0;
for (const o of D.organizations) for (const s of o.services || []) { all++; if (M.isChecked(s, EV[s.id])) checkedN++; }
assert.ok(checkedN > 0 && checkedN < all, '배지가 붙는 서비스는 일부: ' + checkedN + '/' + all);
assert.doesNotMatch(js, /pill unknown">접수 가능 미확인/);
assert.match(js, /M\.isChecked\(s,ev\)\?'<span class="pill checked">/);
assert.match(read('docs/service-guide.html'), /초록 배지는 공식 안내와 대조한 서비스에만/);

// 7) 검색 조건 링크: 분류 네 가지만 주소에 담고 검색어는 담지 않는다
const cu = js.match(/function conditionUrl\(\)\{[^\n]*/)[0];
assert.match(cu, /\['need','target','form','scope'\]/);
assert.doesNotMatch(cu, /keyword/);
assert.match(js, /\['form',D\.taxonomy\.form\]/, '주소의 지원방식도 읽음');
assert.match(read('docs/service-guide.html'), /id="copyLink"/);
console.log('subpages-round2: PASS');
