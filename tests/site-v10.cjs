// 하위 화면 공통 v10(2026-12-22): 모든 하위 화면이 첫 화면과 같은 결(site-v10.css)을 마지막에 읽고,
// 「자원 찾기」·「복지자원 검색」으로 들어오면 복지자원 찾기 첫 화면 맨 위에서 열린다(가운데 #searchArea로 내려가지 않음).
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','docs');
const pages=['benefit-check.html','changelog.html','data-guide.html','public-facilities.html','resource-gaps.html','resource-map.html','service-guide.html','usage-terms.html','care/index.html'];
for(const p of pages){
  const html=fs.readFileSync(path.join(root,p),'utf8');
  const links=[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
  assert.ok(/(^|\/)assets\/site-v10\.css$/.test(links.at(-1)||''),p+': site-v10.css is the last stylesheet');
  assert.match(html,/<html lang="ko" data-tone="(map|guide|benefit|care|gaps|facilities|docs)">/,p+': each page has its own tone');
  assert.ok(!/href="(\.\.?\/|index\.html)#searchArea"/.test(html),p+': links open the home page at the top');
}
for(const p of ['youth-risk/index.html','youth-risk/classic.html','youth-risk/support.js']){
  assert.ok(!fs.readFileSync(path.join(root,p),'utf8').includes('href="../#searchArea"'),p+': OY-RALS opens the resource home at the top');
}
const css=fs.readFileSync(path.join(root,'assets/site-v10.css'),'utf8');
assert.match(css,/--s10-accent:#3b63d5/);
for(const t of ['map','guide','benefit','care','gaps','facilities','docs'])assert.match(css,new RegExp('html\\[data-tone='+t+'\\]\\{--s10-accent:#'));
assert.match(css,/section\.hero[^{]*\{[^}]*border-radius:28px/);
assert.ok(!/outline:3px/.test(css),'no thick focus line');
console.log('site-v10 ok');
