'use strict';
/* 재평가 비교(2026-12-22): 지난 응답 파일과 이번 응답을 나란히 둔다. 가상 사례만 쓴다(실제 학생 자료 아님).
   - 두 번 모두 OYDecision 값을 그대로 쓰고 새 점수·단계를 만들지 않는다.
   - 미상은 0점으로 치지 않고, 미상이 낀 영역 합계는 비교하지 않는다.
   - 잘못된 파일은 읽지 않는다. 지난 파일에 이름·서술이 있어도 비교 결과에 들어가지 않는다. */
const assert=require('assert/strict'),fs=require('fs'),path=require('path');
global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const OD=require(path.join(SRC,'oy-decision-v1.js')),M=require(path.join(SRC,'renewal-model-v1.js'));
const cases=require('./fixtures/synthetic-cases100-20261027.json');
const EXP=['현재 자해·자살 시도 또는 구체적인 실행 계획·수단이 확인됨','아동학대·성폭력이 의심됨 (즉각적 위해 여부와 무관하게 신고의무 확인)'];
const pay=c=>({student:{gender:'미확인',grade:'',dong:''},answers:c.answers.slice(),domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],
 explicit:c.explicit.map(i=>EXP[i]||EXP[0]),followups:{...c.followups},caseContext:c.narrative||''});
const file=p=>({format:'osan-youth-risk-backup-v1',savedOn:'2026-11-03',answers:p.answers.slice(),explicit:p.explicit.slice(),followups:{...p.followups}});

// 1. 파일 읽기: 형식이 맞는 것만, 날짜는 날짜 모양일 때만
const p0=pay(cases[0]);
assert.ok(M.readPrev(file(p0)));
assert.equal(M.readPrev(file(p0)).date,'2026-11-03');
assert.equal(M.readPrev({...file(p0),savedOn:'홍길동'}).date,'');
for(const bad of [null,[],{},{...file(p0),format:'x'},{...file(p0),answers:[1]},{...file(p0),answers:Array(25).fill(5)},
  {...file(p0),explicit:'a'},{...file(p0),followups:{'9':'yes'}},{...file(p0),followups:{'4':'maybe'}}])assert.equal(M.readPrev(bad),null);
const named=M.readPrev({...file(p0),student:{name:'가상학생'},caseContext:'서술 내용 비밀'});
assert.deepEqual(Object.keys(named).sort(),['answers','date','explicit','followups']);
assert.ok(M.readPrev({format:'oy-rals-renewal-case',formatVersion:1,savedAt:'2026-10-01T03:00:00Z',answers:p0.answers,explicit:[],followups:{}}));

// 2. 같은 응답끼리는 변화 없음, 판정은 엔진 그대로
for(const c of cases){
 const cur=pay(c),prev=M.readPrev(file(cur)),r=M.compare(prev,cur);
 assert.equal(r.counts.worse+r.counts.better+r.counts.resolved+r.counts.lost,0,c.id);
 const R=OD.resolve({...cur,caseContext:''});
 assert.equal(r.after.support.tier,R.tier,c.id);assert.equal(r.before.support.tier,R.tier,c.id);
 assert.equal(r.tierMove,R.tier==null?'open':'same',c.id);
 assert.equal(r.narrDiffers,M.support(OD.resolve(cur)).title!==M.support(R).title,c.id);
 assert.doesNotMatch(M.compareText(r,prev.date),/가상학생|비밀/);
}

// 3. 모든 사례 쌍에서: 엔진 값 그대로, 문항 분류가 맞고, 미상 영역은 비교하지 않음
let pairs=0,ups=0,downs=0;
for(let i=0;i<cases.length;i++){
 const a=pay(cases[i]),b=pay(cases[(i+7)%cases.length]),r=M.compare(M.readPrev(file(a)),b);pairs++;
 const Ra=OD.resolve({...b,caseContext:'',answers:a.answers,explicit:a.explicit,followups:a.followups}),Rb=OD.resolve({...b,caseContext:''});
 assert.equal(r.before.support.tier,Ra.tier);assert.equal(r.after.support.tier,Rb.tier);
 if(r.tierMove==='up')ups++;if(r.tierMove==='down')downs++;
 r.items.forEach(x=>{const u=a.answers[x.n-1],v=b.answers[x.n-1],nu=typeof u==='number',nv=typeof v==='number';
  if(nu&&nv)assert.equal(x.kind,v>u?'worse':v<u?'better':'same');else if(!nu&&nv)assert.equal(x.kind,'resolved');else if(nu&&!nv)assert.equal(x.kind,'lost');else assert.equal(x.kind,'unknown');
  assert.equal(x.big,nu&&nv&&Math.abs(v-u)>=2)});
 r.domains.forEach(d=>{if(d.before.unknown||d.after.unknown)assert.equal(d.delta,null,d.name);if(d.comparable)assert.equal(d.delta,d.after.sum-d.before.sum)});
 const t=M.compareText(r,'2026-11-03');assert.match(t,/^\[재평가 비교\] 지난 평가 2026-11-03/);assert.match(t,/단정하지 않습니다/);
}
assert.ok(ups>0&&downs>0);

// 4. 새 안전 신호가 먼저 보인다
const quiet=Array(25).fill(0),loud=quiet.slice();loud[6]=2;
const base={...p0,answers:loud,explicit:[],followups:{},caseContext:''};
const r4=M.compare({answers:quiet,explicit:[],followups:{}},base);
assert.deepEqual(r4.safetyNew,[7]);assert.match(M.compareHead(r4),/안전 신호/);
const r5=M.compare({answers:loud,explicit:[],followups:{}},{...base,answers:quiet});
assert.equal(r5.counts.better,1);assert.equal(r5.items[6].big,true);

// 5. AI 요청문에 비교 요약이 들어간다(넣은 경우만)
const R0=OD.resolve(p0);
assert.doesNotMatch(M.aiPrompt(p0,R0,{state:{}}),/재평가 비교/);
assert.match(M.aiPrompt(p0,R0,{state:{cmp:M.compareText(r4,'')}}),/\[재평가 비교 · 실무자가 불러온 지난 응답과 비교\]/);
console.log('PASS oy-recheck',{pairs,ups,downs});
