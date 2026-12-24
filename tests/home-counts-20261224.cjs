// 첫 화면 수 일치(2026-12-24 이음 검수 WR-02·WR-04).
// 모집사업(programs.json)을 합친 뒤에도 욕구 카드 수와 조건 필터 수가 같은 계산으로 다시 나오고,
// 직접 적은 검색어는 주소창에 남지 않는다(다른 화면에서 ?q= 로 넘어온 검색어는 읽기만 한다).
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','docs');
const app=fs.readFileSync(path.join(root,'assets','app.js'),'utf8');
global.window={};require('../docs/assets/data.js');const D=window.WELFARE_DATA;
const F=require('../docs/assets/program-feed.js');
const feed=JSON.parse(fs.readFileSync(path.join(root,'programs.json'),'utf8'));
const live=o=>!['중단','폐지'].includes(o.status);
const byNeed=t=>D.organizations.filter(o=>live(o)&&o.services.some(s=>(s.tags?.need||[]).includes(t))).length;
const needs=['소득·생계','의료·건강','정신건강','교육','주거','돌봄'];
const before=Object.fromEntries(needs.map(t=>[t,byNeed(t)]));
const added=F.merge(D,feed);
const after=Object.fromEntries(needs.map(t=>[t,byNeed(t)]));
assert.ok(added>0,'programs merge into the data');
console.log('need counts before/after program merge',JSON.stringify(before),JSON.stringify(after));
// 카드는 한 번만 만들지 않고(예전 dataset.ready), 매 화면 갱신 때 조건 필터와 같은 countFor(기본 조건)로 다시 센다.
assert.ok(!/needBento'\);if\(nb&&!nb\.dataset\.ready\)/.test(app),'bento is no longer built only once');
assert.ok(/const countFor=\(base,patch\)=>/.test(app)&&/countWith=patch=>countFor\(state,patch\)/.test(app),'filter counts and bento counts share one function');
assert.ok(/countFor\(defaults,\{need:t\}\)/.test(app),'bento counts use the default conditions');
assert.ok(/ProgramFeed\?\.load\(data\)\.then\(\(\)=>\{render\(\)/.test(app),'render runs again after the program merge');
// 검색어는 주소에 쓰지 않고, 동·분류 조건은 그대로 잇는다.
assert.ok(/const NO_URL=new Set\(\['keyword'\]\)/.test(app)&&/NO_URL\.has\(k\)\?'':state\[k\]/.test(app),'keyword is never written to the address bar');
assert.ok(/URLKEYS=\{dong:'dong',keyword:'q'/.test(app),'incoming ?q= links are still read');
console.log('home-counts ok');
