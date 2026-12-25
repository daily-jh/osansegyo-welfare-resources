'use strict';
/* 2026-12-25 고도화: 3분 보기 「보호자 연락」 한 줄. 보호자 안내문과 같은 막음 규칙으로 알려도 되는지 답한다(가상 응답만). */
const assert=require('assert'),fs=require('fs'),path=require('path');
global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const OD=require(path.join(SRC,'oy-decision-v1.js')),RN=require(path.join(SRC,'renewal-model-v1.js'));
const U='unknown',pay=(answers,extra)=>({type:'youth-support-data-v1',answers,domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],explicit:[],followups:{4:'no',5:'no',12:'no',13:'no'},caseContext:'',...(extra||{})});
const Q=(a,ex)=>{const p=pay(a,ex);return RN.quick3(p,OD.resolve(p)).parent};
const z=()=>Array(25).fill(0);
{const a=z();a[2]=2;a[8]=3;const q=Q(a);assert.equal(q.mode,'letter');assert.match(q.t,/안내문/)}
{const a=z();a[0]=1;const q=Q(a);assert.equal(q.mode,'hold');assert.match(q.t,/먼저 알리지 마세요/);assert.match(q.t,/112/)}
{const a=z();a[1]=2;assert.equal(Q(a).mode,'hold','방임')}
{const a=z();a[1]=U;assert.equal(Q(a).mode,'check','방임 미상');assert.match(Q(a).t,/1·2번/)}
{const q=Q(z(),{explicit:['현재 자해·자살 시도 또는 구체적인 실행 계획·수단이 확인됨']});assert.equal(q.mode,'call');assert.match(q.t,/전화·면담/)}
{const q=Q(z(),{explicit:['아동학대·성폭력이 의심됨 (즉각적 위해 여부와 무관하게 신고의무 확인)']});assert.equal(q.mode,'hold')}
{const a=z();a[1]=1;const q=Q(a,{explicit:['현재 자해·자살 시도 또는 구체적인 실행 계획·수단이 확인됨']});assert.equal(q.mode,'hold','방임 신호가 있으면 전화 안내보다 보호 절차가 먼저')}
// 3분 보기의 판정 값은 그대로
{const a=z();a[0]=1;const p=pay(a),R=OD.resolve(p),q=RN.quick3(p,R);assert.equal(q.tier,RN.support(R).title)}
console.log('PASS 3분 보기 보호자 연락');
