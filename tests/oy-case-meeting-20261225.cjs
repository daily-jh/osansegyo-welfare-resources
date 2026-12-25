'use strict';
/* 2026-12-25 기관 사례회의 회의록 모델(가상 응답만). 서술기록이 있어야 열리고, 판정 값은 그대로 가져오며, 결정은 비워 둔다. */
const assert=require('assert'),fs=require('fs'),path=require('path');
global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const OD=require(path.join(SRC,'oy-decision-v1.js')),RN=require(path.join(SRC,'renewal-model-v1.js'));
const pay=(answers,extra)=>({type:'youth-support-data-v1',answers,domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],explicit:[],followups:{4:'no',5:'no',12:'no',13:'no'},caseContext:'',...(extra||{})});
const A=[0,0,2,1,2,3,0,1,2,3,2,1,2,3,2,1,3,1,2,1,2,1,1,0,0];
const NARR='가상 사례. 최근 한 달 결석이 잦고 저녁을 혼자 먹는 날이 많다고 학생이 말함. 담임은 수업 중 엎드려 있는 모습을 관찰함.';
// 서술 없음 → 막힘
{const p=pay(A),m=RN.minutes(p,OD.resolve(p));assert.equal(m.blocked,true);assert.match(m.why,/서술기록이 없습니다/)}
// 너무 짧음 → 막힘
{const p=pay(A,{caseContext:'결석 잦음'}),m=RN.minutes(p,OD.resolve(p));assert.equal(m.blocked,true);assert.match(m.why,/20자 이상/)}
// 공백만 → 막힘
{const p=pay(A,{caseContext:'      \n   '}),m=RN.minutes(p,OD.resolve(p));assert.equal(m.blocked,true)}
// 서술 있음 → 열림, 판정 값 그대로
{const p=pay(A,{caseContext:NARR}),R=OD.resolve(p),m=RN.minutes(p,R,{caseCode:'2026-세교-07'});
 assert.equal(m.blocked,false);assert.equal(m.tier,RN.support(R).title);assert.equal(m.selection.label,R.selection.label);
 assert.equal(m.code,'2026-세교-07');assert.ok(m.agenda.length>=1);assert.equal(m.agenda[m.agenda.length-1].k,'plan');
 R.agenda.forEach(a=>assert.ok(m.agenda.some(x=>x.t===a.t),'판정 안건이 모두 들어감'));
 assert.ok(m.roles.length>=1&&m.roles.length<=4);
 const txt=RN.minutesText(m,{});
 assert.ok(!txt.includes(NARR)&&!/결석이 잦고|혼자 먹는/.test(txt),'서술 원문은 회의록 글에 없음');
 assert.match(txt,/사례 선정: \(적어 주세요\)/,'선정은 회의가 고름');
 assert.match(txt,/저장되지 않으며/);
 const t2=RN.minutesText(m,{pick:'통합사례관리 선정',rw0:'복지관',rt0:'가정방문',rd0:'1월 2주',a0:'논의함'});
 assert.match(t2,/사례 선정: 통합사례관리 선정/);assert.match(t2,/- 복지관 · 가정방문 · 1월 2주/);assert.match(t2,/논의: 논의함/)}
// 안전 응답 → 보호 담당 역할이 맨 앞, 회의를 기다리지 않음
{const p=pay([2,0,3,3,2,3,0,2,4,3,2,1,2,3,2,2,3,1,2,3,2,2,1,0,0],{caseContext:NARR}),m=RN.minutes(p,OD.resolve(p));
 assert.equal(m.safety,'now');assert.match(m.roles[0].what,/회의를 기다리지 않음/);assert.match(m.safetyText,/오늘 보호 절차/)}
console.log('PASS 기관 사례회의 회의록 모델');
