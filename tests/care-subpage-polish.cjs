/* 하위 기능 페이지 손질(2026-12-16) 시험: 긴급 전화 버튼이 진행 띠를 가리지 않음, 탭 이동 시 위로 올림,
   사는 동을 안 고르면 특정 동 이름을 미리 채우지 않음, 경고 줄이 겹쳐 쌓이지 않음, 같은 대표번호 안내. */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

// 1) 긴급 전화 버튼: 띠와 겹치면 띠 위로, 안 겹치면 제자리 (가짜 화면으로 확인)
function fakeEnv(bars) {
  const listeners = {};
  const rectOf = el => el._rect();
  const doc = {
    documentElement: { clientHeight: 900, classList: { add() {}, remove() {} } },
    body: { appendChild(el) { doc._btn = el; } },
    createElement() {
      const el = { style: {}, setAttribute() {}, addEventListener() {}, className: '', innerHTML: '',
        getBoundingClientRect() { const b = parseInt(el.style.bottom || '12', 10); return { top: 900 - b - 44, bottom: 900 - b, left: 340, right: 488 }; } };
      return el;
    },
    querySelectorAll(sel) { assert.equal(sel, '.check-bar'); return bars; },
    addEventListener() {}
  };
  global.window = { innerHeight: 900, addEventListener(t, f) { listeners[t] = f; } };
  global.document = doc;
  global.requestAnimationFrame = f => { f(); return 1; };
  delete require.cache[require.resolve('../docs/assets/tools-ui-v1.js')];
  require('../docs/assets/tools-ui-v1.js');
  return { UI: window.ToolsUI, listeners, doc, rectOf };
}
const bar = (top, bottom, hidden) => ({ getClientRects: () => (hidden ? [] : [1]), getBoundingClientRect: () => ({ top, bottom, left: 0, right: 500 }) });
{
  const { UI } = fakeEnv([bar(740, 900)]);
  const b = UI.sos([['112', '경찰']]);
  assert.equal(b.style.bottom, '168px', '띠(위끝 740) 위로 8px 띄워 올림');
}
{
  const { UI } = fakeEnv([bar(200, 360)]);
  assert.equal(UI.sos([['112', '경찰']]).style.bottom, '', '띠가 멀리 있으면 제자리');
}
{
  const { UI } = fakeEnv([bar(740, 900, true)]);
  assert.equal(UI.sos([['112', '경찰']]).style.bottom, '', '숨은 탭 안의 띠는 무시');
}
delete global.document; delete global.requestAnimationFrame;

// 2) 통합돌봄 화면 코드 확인
const app = read('docs/care/care-app.js');
assert.match(app, /addEventListener\('hashchange', \(\) => \{ show\(location\.hash\.slice\(1\)\); revealTabs\(\); \}\)/, '탭이 바뀌면 탭 줄을 보이게');
assert.match(app, /if \(!\$\('#planReview \.warn-one'\)\)/, '경고 줄은 한 번만');
assert.match(app, /return '주소지 동 행정복지센터'/, '동 미선택 시 일반 이름');
assert.match(app, /shared-tel/, '같은 대표번호 안내');

// 3) 자료 전제: 동을 안 고르면 통합사례관리·일상돌봄에 동 행정복지센터가 여러 곳 잡힌다 → 특정 동을 고르면 안 됨
global.window = {};
require('../docs/assets/data.js');
const W = window.WELFARE_DATA;
const C = require('../docs/care/care-data.js'), M = require('../docs/care/care-model.js');
const dongCenters = id => M.matchResources(C.services.find(s => s.id === id), W, { dedupeOrg: true, dong: '' }).filter(r => /동\s*행정복지센터$/.test(r.org || '')).length;
const withDong = C.services.filter(s => dongCenters(s.id) > 1);
assert.ok(withDong.length >= 1, '동 창구가 여러 곳 잡히는 서비스가 있음');

// 4) 캐시 무효화: 바꾼 파일의 ?v= 가 두 화면에서 같음
const v = f => (read(f).match(/tools-ui-v1\.js\?v=([\w-]+)/) || [])[1];
assert.equal(v('docs/care/index.html'), v('docs/benefit-check.html'));
assert.notEqual(v('docs/care/index.html'), '20261125-u1');
assert.doesNotMatch(read('docs/care/index.html'), /care-app\.js\?v=20261126-dong1/);
// 5) 하위 페이지 메뉴 통일: 같은 7개 메뉴, 지금 화면 표시는 하나 이하
const MENU = ['자원 찾기', '영역별 한눈에 보기', '필요한 도움으로 찾기', '복지혜택 자가점검', '통합돌봄 길잡이', '자원 공백 지도', '청소년 지원 연계 ↗'];
const PAGES = { 'docs/care/index.html': '통합돌봄 길잡이', 'docs/service-guide.html': '필요한 도움으로 찾기', 'docs/benefit-check.html': '복지혜택 자가점검', 'docs/resource-gaps.html': '자원 공백 지도', 'docs/resource-map.html': '영역별 한눈에 보기', 'docs/public-facilities.html': null, 'docs/data-guide.html': null, 'docs/changelog.html': null, 'docs/usage-terms.html': null };
for (const [f, cur] of Object.entries(PAGES)) {
  const html = read(f), nav = (html.match(/<nav[^>]*aria-label="(?:사이트|주요) 메뉴">([\s\S]*?)<\/nav>/) || [])[1];
  assert.ok(nav, f + ' 메뉴 있음');
  const labels = [...nav.matchAll(/<a\b[^>]*>([^<]*)<\/a>/g)].map(m => m[1].trim());
  assert.deepEqual(labels, MENU, f + ' 메뉴 항목');
  const current = [...nav.matchAll(/<a\b[^>]*aria-current="page"[^>]*>([^<]*)<\/a>/g)].map(m => m[1].trim());
  assert.deepEqual(current, cur ? [cur] : [], f + ' 지금 화면 표시');
  assert.doesNotMatch(html, /함께찾는 복지자원/, f + ' 옛 이름 없음');
}

// 6) 통합돌봄 나이 기본값: 미리 고르지 않음, 안 고르면 중립 안내
assert.doesNotMatch(read('docs/care/index.html'), /name="age" value="[^"]+" checked/);
const noAge = M.evaluate({ age: '', yes: ['h1', 'd1'], who: 'self' });
assert.match(noAge.scope.label, /나이를 고르지 않았습니다/);
assert.equal(M.evaluate({ age: '', disability: 'severe', yes: ['h1'], who: 'self' }).scope.id, 'in', '심한 장애는 나이 없이도 기존 안내');
// 7) 시청 통합돌봄팀 동 담당(2026-12-20 시청 직원/업무 검색 기준): 세마동은 7393·7394 둘 다
const staff = C.osan.staff, role = p => (staff.find(s => s.phone === p) || {}).role || '';
assert.match(role('031-8036-7393'), /중앙동·세마동/);
assert.match(role('031-8036-7394'), /신장1동·신장2동·초평동·세마동/);
assert.doesNotMatch(role('031-8036-7393'), /중간집/, '7393 업무에서 중간집 빠짐');
assert.match(C.osan.staffNote, /세마동은 시청 목록에 7393과 7394 두 번호 모두/);
assert.match(read('docs/care/index.html'), /care-data\.js\?v=20261220-c9/);
console.log('care-subpage-polish: PASS (' + withDong.length + ' services with several dong centers)');
