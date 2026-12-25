'use strict';
/* 2026-12-25 보호자 안내문(가상 응답만). 점수·단계·문항 번호·'위기'를 넣지 않고, 학대·방임 신호나 미상이면 만들지 않는다. */
const assert=require('assert'),fs=require('fs'),path=require('path');global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const OD=require(path.join(SRC,'oy-decision-v1.js')),RN=require(path.join(SRC,'renewal-model-v1.js'));
const U='unknown',pay=(answers,extra)=>({type:'youth-support-data-v1',answers,domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],explicit:[],followups:{4:'no',5:'no',12:'no',13:'no'},caseContext:'',...(extra||{})});
const L=(a,st,ex)=>{const p=pay(a,ex);return RN.parentLetter(p,OD.resolve(p),st||{})};
const base=[0,0,1,0,0,2,0,0,3,1,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0];
{const r=L(base,{decision:{lead:'복지관'},parent:{org:'가상중학교',who:'담임교사 가상',tel:'031-000-0000'}});
 assert.equal(r.blocked,false);assert.match(r.text,/^보호자님께 드리는 안내/);assert.match(r.text,/가상중학교/);assert.match(r.text,/복지관/);
 assert.match(r.text,/- 학습과 등교/);assert.match(r.text,/불이익도 없습니다/);assert.match(r.text,/만 14세 이상/);
 assert.doesNotMatch(r.text,/단계|위기|\d+번|\d점|미상/,'점수·단계·문항 번호·위기 없음')}
// 학대·방임·미상·긴급·서술 단서는 막음
for(const [a,ex,re] of [[[1,...base.slice(1)],{},/1번 보호자에 의한 위해/],[[0,2,...base.slice(2)],{},/2번 방임/],[[U,...base.slice(1)],{},/아직 확인되지 않았습니다/],
  [base,{explicit:['아동학대·성폭력이 의심됨 (즉각적 위해 여부와 무관하게 신고의무 확인)']},/긴급 안전확인/]]){
 const r=L(a,{},ex);assert.equal(r.blocked,true);assert.equal(r.text,'');assert.ok(r.why.some(x=>re.test(x)),String(re))}
// 경고만: 자해·성착취·가족 갈등
{const a=base.slice();a[6]=1;a[24]=1;a[16]=3;const r=L(a);assert.equal(r.blocked,false);assert.equal(r.warn.length,3)}
// 글자 그대로(HTML 아님)이며 입력값은 길이 그대로
assert.ok(L(base,{parent:{org:'<b>x</b>'}}).text.includes('<b>x</b>'),'텍스트로만 쓰고 화면에서 이스케이프');
console.log('PASS 보호자 안내문');
