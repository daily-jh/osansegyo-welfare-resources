// 2026-12-21 6차(지훈 승인): 4점 문항·복합 영역 최소 3단계, 미상 잠정 범위.
const assert=require('assert'),fs=require('fs'),path=require('path');
const SRC=path.join(__dirname,'..','docs','youth-risk');
global.window=undefined;
const F=require(path.join(SRC,'integrated-index-v1.js')),OD=require(path.join(SRC,'oy-decision-v1.js'));
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const make=a=>({type:'youth-support-data-v1',answers:a,domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],explicit:[],followups:{},student:{gender:'미확인',grade:'',dong:''},caseContext:''});
const z=()=>Array(25).fill(0),set=(o)=>{const a=z();for(const k in o)a[k-1]=o[k];return a};
// 안전 문항이 아닌 4점 하나 → 최소 3단계(즉시개입 아님)
for(const n of [10,19,23]){const f=F.analyze(make(set({[n]:4})));assert.ok(f.tier>=3&&f.tier<5,n+' four floor '+f.tier);assert.deepEqual(f.fourItems,[n]);assert.match(f.patternReason,/4점/)}
// 3점 하나는 그대로(바닥 없음)
assert.ok(F.analyze(make(set({10:3}))).tier<=2);
// 안전 문항 4점은 기존처럼 5단계
assert.equal(F.analyze(make(set({7:4}))).tier,5);
// 2점 이상 영역 4곳 이상 → 최소 3단계
assert.ok(F.analyze(make(set({3:2,6:2,9:2,16:2}))).tier>=3);
assert.ok(F.analyze(make(set({3:2,6:2,9:2}))).tier<=3);
// 미상: 단계는 비우고 범위만
const u=F.analyze(make(set({10:'unknown'})));assert.equal(u.tier,null);assert.deepEqual(u.range,{lo:1,hi:3,items:[10]});
const R=OD.resolve(make(set({10:'unknown'})));assert.equal(R.tier,null);assert.match(R.cells[2].value,/잠정 1~3단계/);assert.equal(R.cells[2].plain,'단계 미확정');
assert.ok(R.agenda.some(a=>/1~3단계 사이로 정해집니다/.test(a.t)));
// 미상이 있어도 안전 바닥이 있으면 범위 대신 단계
const s=F.analyze(make(set({1:2,10:'unknown'})));assert.ok(s.tier>=4);assert.equal(s.range,null);
// 입력은 바뀌지 않는다
const a=set({10:'unknown',19:4});const before=JSON.stringify(a);F.analyze(make(a));assert.equal(JSON.stringify(a),before);
console.log('oy-floor-range ok');
