'use strict';
/* 2026-12-25 지훈 '청소년위기징후도 검수 및 기능 추가' (가상 응답만, 실제 학생 자료 없음)
   1) 안전 기준 등으로 단계가 섰지만 미상이 남은 경우: 단계는 그대로 두고 '미상 확인 시 최대 N단계'를 함께 보인다.
      미상을 어떤 값으로 확인해도 단계는 지금 단계 이상, 상한 이하여야 한다.
   2) 미상 먼저 확인할 순서: 안전 문항이 먼저, 그다음 단계 차이가 큰 문항. 면담 질문이 붙는다. 판정은 바뀌지 않는다.
   3) 다음 확인 달력 파일(.ics): 고른 때의 하루 일정, 줄 접기 75바이트, 이름·서술 없음. */
const assert=require('assert'),fs=require('fs'),path=require('path');
global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const FIVE=require(path.join(SRC,'integrated-index-v1.js')),OD=require(path.join(SRC,'oy-decision-v1.js')),RN=require(path.join(SRC,'renewal-model-v1.js'));
const U='unknown',FU={4:'no',5:'no',12:'no',13:'no'};
const pay=(answers,extra)=>({type:'youth-support-data-v1',answers,domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],explicit:[],followups:{...FU},caseContext:'',...(extra||{})});

// 1) 대표 사례: 7·25번 1점, 2번(방임) 미상 → 2단계, 상한 5단계
{const a=[0,U,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,1],p=pay(a);
 const f=FIVE.analyze(p);assert.equal(f.tier,2);assert.ok(f.ceiling&&f.ceiling.hi===5,'상한 5단계');assert.deepEqual(f.ceiling.items,[2]);
 const R=OD.resolve(p);assert.equal(R.tier,2,'단계는 그대로');assert.equal(R.tierCeil.hi,5);
 assert.match(R.cells.find(c=>c.k==='tier').value,/^2단계 초기주의 · 미상 확인 시 최대 5단계$/);
 assert.ok(R.agenda.some(x=>/최대 5단계까지 오를 수 있으니 미상부터 확인/.test(x.t)),'회의 안건');
 const B=RN.build(p,{});assert.equal(B.support.tier,2);assert.match(B.support.title,/2단계 초기주의 · 미상 확인 시 최대 5단계/);
 assert.match(RN.referral(p,R,{}),/지원 우선순위\(시스템\): 2단계 초기주의 · 미상 확인 시 최대 5단계/,'의뢰서에도 상한');
 // 미상을 확인하면 상한 표시는 사라진다
 const p2=pay(a.map(v=>v===U?0:v));assert.equal(FIVE.analyze(p2).ceiling,null);assert.equal(RN.build(p2,{}).support.title,'2단계 초기주의');}
// 미상이 없거나 단계가 비어 있으면 상한 없음(범위는 기존대로)
{const p=pay([0,0,1,0,0,1,0,0,0,1,0,0,U,0,0,0,1,0,0,0,0,0,0,0,0]),f=FIVE.analyze(p);assert.equal(f.tier,null);assert.equal(f.ceiling,null);assert.ok(f.range)}

// 무작위 가상 사례: 단계가 선 미상 사례에서 어떤 확인 값이든 tier ≤ 결과 ≤ 상한
let seed=20261225;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
let checked=0,withCeil=0;
for(let c=0;c<500&&checked<160;c++){
 const lvl=rnd(),a=Array.from({length:25},()=>rnd()<lvl*0.6?Math.floor(rnd()*5):0);
 const k=1+Math.floor(rnd()*2),unk=[];while(unk.length<k){const i=Math.floor(rnd()*25);if(!unk.includes(i))unk.push(i)}
 const b=a.slice();unk.forEach(i=>b[i]=U);const f=FIVE.analyze(pay(b));if(f.tier==null)continue;checked++;if(f.ceiling)withCeil++;
 const hi=f.ceiling?f.ceiling.hi:f.tier;
 for(let t=0;t<6;t++){const fill=b.map(v=>v===U?Math.floor(rnd()*5):v),t2=FIVE.analyze(pay(fill)).tier;
  assert.ok(t2>=f.tier&&t2<=hi,'범위 밖 '+b.join('')+' → '+fill.join('')+' : '+f.tier+'≤'+t2+'≤'+hi)}
}
assert.ok(checked>=100&&withCeil>=10,'가상 사례 수 '+checked+'/'+withCeil);

// 2) 미상 먼저 확인할 순서
{const p=pay([0,U,0,0,0,0,1,0,0,0,0,0,U,0,0,1,1,0,0,U,0,0,0,0,1]),plan=RN.unknownPlan(p);
 assert.deepEqual(plan.map(x=>x.n),[2,13,20],'안전 → 단계 차이 큰 순');assert.equal(plan[0].safety,true);
 assert.ok(plan.every(x=>x.q&&x.d),'면담 질문·관찰 단서');assert.ok(plan[1].gap>=plan[2].gap);
 const before=JSON.stringify(p.answers);RN.unknownPlan(p);assert.equal(JSON.stringify(p.answers),before,'응답을 바꾸지 않음');
 assert.deepEqual(RN.unknownPlan(pay(Array(25).fill(0))),[])}

// 3) 다음 확인 달력 파일
{const p=pay([0,U,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,1],{caseContext:'가상 서술 비밀문장'}),R=OD.resolve(p);
 assert.equal(RN.ics(p,R,{decision:{}}),null,'때를 고르지 않으면 없음');
 const now=new Date(2026,11,25,10,0,0);
 const t=RN.ics(p,R,{caseCode:'A-01',decision:{when:'1주 뒤',lead:'학교'}},{now,uid:'test'});
 assert.match(t,/^BEGIN:VCALENDAR\r\n/);assert.match(t,/END:VCALENDAR\r\n$/);
 assert.match(t,/\r\nDTSTART;VALUE=DATE:20270101\r\n/);assert.match(t,/\r\nDTEND;VALUE=DATE:20270102\r\n/);
 assert.match(t,/SUMMARY:OY-RALS 다음 확인 · A-01 · 학교/);assert.match(t,/TRIGGER:-P1D/);
 assert.ok(t.split('\r\n').every(l=>Buffer.byteLength(l)<=75),'75바이트 줄 접기');
 const flat=t.replace(/\r\n /g,'');assert.match(flat,/미상 2번 확인/);assert.match(flat,/최대 5단계/);assert.doesNotMatch(flat,/비밀문장/,'서술 없음');
 assert.equal(RN.dueDate('1달 뒤',new Date(2027,0,31)).toDateString(),new Date(2027,1,28).toDateString(),'달 끝 처리');
 assert.equal(RN.dueDate('2주 뒤',new Date(2026,11,25)).toDateString(),new Date(2027,0,8).toDateString())}
console.log('PASS 미상 상한 표시·미상 확인 순서·다음 확인 달력 ('+checked+'사례, 상한 '+withCeil+')');
