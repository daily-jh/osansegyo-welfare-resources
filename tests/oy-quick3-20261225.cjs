'use strict';
/* 2026-12-25 담임교사용 3분 보기 모델(가상 응답만). 값은 판정에서 그대로 가져오고, 할 일은 최대 3개, 안전이 먼저. */
const assert=require('assert'),fs=require('fs'),path=require('path');
global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const OD=require(path.join(SRC,'oy-decision-v1.js')),RN=require(path.join(SRC,'renewal-model-v1.js'));
const U='unknown',pay=(answers,extra)=>({type:'youth-support-data-v1',answers,domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],explicit:[],followups:{4:'no',5:'no',12:'no',13:'no'},caseContext:'',...(extra||{})});
// 안전 신호 + 고점
{const p=pay([2,0,3,3,2,3,0,2,4,3,2,1,2,3,2,2,3,1,2,3,2,2,1,0,0]),R=OD.resolve(p),q=RN.quick3(p,R);
 assert.equal(q.safety,'now');assert.equal(q.tier,RN.support(R).title,'지원 우선순위는 판정 그대로');assert.equal(q.handTo,R.lead);
 assert.equal(q.todo.length,3);assert.equal(q.todo[0].k,'safety');assert.equal(q.todo[1].n,1);assert.equal(q.todo[2].n,9,'4점 문항이 다음');assert.ok(q.contact&&/112/.test(q.contact.name))}
// 긴급 체크
{const p=pay(Array(25).fill(0),{explicit:['현재 자해·자살 시도 또는 구체적인 실행 계획·수단이 확인됨']}),q=RN.quick3(p,OD.resolve(p));
 assert.match(q.todo[0].t,/오늘 바로 학교 보호·신고 절차/)}
// 안전 문항 미상
{const p=pay([0,U,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),q=RN.quick3(p,OD.resolve(p));
 assert.equal(q.safety,'check');assert.match(q.todo[0].t,/2번 방임\)을 학생과 짧게 면담해 직접 확인/);assert.equal(q.unknown,1)}
// 어려움 없음
{const p=pay(Array(25).fill(0)),q=RN.quick3(p,OD.resolve(p));assert.equal(q.safety,'none');assert.equal(q.todo.length,1);assert.equal(q.todo[0].k,'watch')}
console.log('PASS 담임교사용 3분 보기 모델');
