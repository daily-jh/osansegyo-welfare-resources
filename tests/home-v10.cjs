// 메인 v10(2026-12-22): OY-RALS 첫 화면과 같은 결의 히어로와 '/' 검색 바로가기를 고정한다.
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','docs');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),css=fs.readFileSync(path.join(root,'assets/home-v10.css'),'utf8'),js=fs.readFileSync(path.join(root,'assets/home-v10.js'),'utf8');
// 마지막 스타일로 실려 앞선 층을 덮는다.
const links=[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
assert.equal(links.at(-1),'assets/home-v10.css','home-v10.css is the last stylesheet');
assert.ok(html.includes('src="assets/home-v10.js'));
// 가운데 큰 둥근 검색창, 둥근 칩, 12칸 현황 줄.
assert.match(css,/\.hero-search \.search-box\{[^}]*border-radius:999px/);
assert.match(css,/\.hero-search\{[^}]*max-width:860px/);
assert.match(css,/\.hero-bento\{grid-template-columns:repeat\(12/);
assert.ok(!/grid-area:auto!important/.test(css),'grid-area !important would cancel the spans');
// '/'는 입력 중이거나 창이 열렸을 때 가로채지 않고, 처음 열 때 포커스하지 않는다(#187 맨 위에서 열기).
assert.ok(js.includes("e.key!=='/'")&&js.includes("tag==='INPUT'")&&js.includes('dialog[open]'));
assert.ok(!/ready\(function\(\)\{[^]*?input\.focus\(\);\s*\}\);\s*\}\)\(\);?\s*$/.test(js.replace(/document\.addEventListener\('keydown'[^]*$/,'')),'no focus on load');
assert.ok(!/scrollIntoView|location\.hash\s*=/.test(js),'does not move the page on load');
// 검색칸에 굵은 초점선이 겹치지 않고(2026-12-22 지훈 님 요청), 바깥 둥근 창에 옅은 빛만 보인다.
assert.match(css,/\.search-box input:focus-visible\{outline:0!important/);
assert.match(css,/\.search-box\{[^}]*border:1px solid/);
console.log('home-v10 ok');
