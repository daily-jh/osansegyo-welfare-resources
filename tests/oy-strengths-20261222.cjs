'use strict';
/* 강점·보호요인 선택 문항(2026-12-22 지훈: 평가 척도 안 선택 항목 + 종합 판단). 가상 100사례(실제 사례 아님).
   1) 강점 평정은 OYDecision 결과(단계·안전·판정 칸)를 조금도 바꾸지 않는다.
   2) 종합 판단 규칙(수준·균형·핵심 보호요인·지원 방향·교차 확인)이 정의대로 나온다.
   3) 메모는 AI 요청문에 서술 포함을 고른 경우에만 들어가고, 응답 파일에는 들어가지 않는다. */
const assert=require('assert/strict'),fs=require('fs'),path=require('path');
global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const S=require(path.join(SRC,'oy-strengths-v1.js'));
const OD=require(path.join(SRC,'oy-decision-v1.js'));
const M=require(path.join(SRC,'renewal-model-v1.js'));
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const cases=require('./fixtures/synthetic-cases100-20261027.json');
const EXP=['현재 자해·자살 시도 또는 구체적인 실행 계획·수단이 확인됨','아동학대·성폭력이 의심됨 (즉각적 위해 여부와 무관하게 신고의무 확인)'];
const payload=c=>({type:'youth-support-data-v1',student:{gender:'미확인',grade:'',dong:''},answers:c.answers.slice(),domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],
  explicit:c.explicit.map(i=>EXP[i]||EXP[0]),followups:{...c.followups},caseContext:c.narrative||''});
const IDS=S.ITEMS.map(x=>x.id),VALS=[2,1,0,'unknown'];
let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const randomStrengths=()=>{const ratings={};IDS.forEach(id=>{if(rnd()<0.8)ratings[id]=VALS[Math.floor(rnd()*4)]});return {ratings,memo:rnd()<0.5?'가상: 그림 그리기를 좋아함 · 비밀메모':''}};

// 0. 문항 구성: 10개, 관계·환경 5 + 학생 자신 5, rel은 1~25 사이
assert.equal(S.ITEMS.length,10);assert.equal(S.ITEMS.filter(x=>x.g==='ext').length,5);assert.equal(new Set(IDS).size,10);
for(const x of S.ITEMS){assert.ok(x.rel.length&&x.rel.every(n=>Number.isInteger(n)&&n>=1&&n<=25),x.id);assert.ok(x.use&&x.build&&x.q,x.id)}
assert.ok(S.SOURCES.length>=8&&S.SOURCES.every(s=>s.ref&&s.use));

// 1. clean: 알 수 없는 키·값을 버리고 메모 길이를 자른다
assert.equal(S.clean(null),null);assert.equal(S.clean([]),null);assert.equal(S.clean({ratings:{}}),null);
assert.deepEqual(S.clean({ratings:{adult:2,friend:1,carer:'3',peer:5,school:'unknown',hope:0,__proto__x:1}}).ratings,{adult:2,school:'unknown',hope:0});
assert.equal(S.clean({ratings:{},memo:'x'.repeat(3000)}).memo.length,S.MEMO_MAX);
assert.equal(Object.keys(S.clean({ratings:{adult:2},name:'홍길동',phone:'010'})).sort().join(),'format,memo,ratings');

// 2. 수준 규칙
const L=r=>S.synth({ratings:r},Array(25).fill(0),null,false).level.k;
assert.equal(S.synth(null,Array(25).fill(0)).level.k,'none');
assert.equal(L({adult:2,peer:2,interest:2,voice:'unknown'}),'partial');                       // 미상 뺀 평정 4개
assert.equal(L({adult:2,peer:2,interest:2,voice:1,hope:0}),'rich');                           // 뚜렷 3, 양쪽 뚜렷
assert.equal(L({adult:2,peer:2,school:2,voice:1,hope:0}),'some');                             // 뚜렷 3이지만 학생 자신 쪽 뚜렷 없음
assert.equal(L({adult:1,peer:1,interest:1,voice:1,hope:0}),'some');
assert.equal(L({adult:1,peer:0,interest:1,voice:0,hope:0,routine:0}),'build');
// 균형 문장
assert.match(S.synth({ratings:{adult:2,peer:1,school:1,carer:1,service:1,interest:0,voice:0,ask:0,routine:0,hope:0}},Array(25).fill(0)).balance,/스스로 쓰는 힘/);
assert.match(S.synth({ratings:{adult:0,peer:0,school:0,carer:0,service:0,interest:2,voice:1,ask:1,routine:1,hope:1}},Array(25).fill(0)).balance,/곁의 지지가 약합니다/);
// 핵심 보호요인: 안전 신호 + 어른 있음 → 안전계획 연락 대상, 어른 약함 → 오늘 찾기, 안전 신호 없고 어른 0 → 첫 과제
const base={peer:1,school:1,interest:1,voice:1,hope:1};
assert.match(S.synth({ratings:{...base,adult:2}},Array(25).fill(0),null,true).key,/안전계획의 연락 대상/);
assert.match(S.synth({ratings:{...base,adult:0}},Array(25).fill(0),null,true).key,/오늘 함께 찾습니다/);
assert.match(S.synth({ratings:{...base,adult:0}},Array(25).fill(0),null,false).key,/첫 과제/);
assert.equal(S.synth({ratings:{...base,adult:2}},Array(25).fill(0),null,false).key,'');
// 지원 방향: 단계 묶음 × 강점 수준
const rich={adult:2,peer:2,interest:2,voice:1,hope:0},build={adult:0,peer:0,interest:1,voice:0,hope:0};
assert.match(S.synth({ratings:rich},Array(25).fill(0),{tier:5}).approach,/집중 지원과 강점 활용/);
assert.match(S.synth({ratings:build},Array(25).fill(0),{tier:4}).approach,/보호요인 만들기/);
assert.match(S.synth({ratings:rich},Array(25).fill(0),{tier:3}).approach,/선별 지원에 강점/);
assert.match(S.synth({ratings:build},Array(25).fill(0),{tier:1}).approach,/예방적 지원/);
assert.match(S.synth({ratings:rich},Array(25).fill(0),{tier:null}).approach,/단계가 확정되면/);
// 교차 확인: 강점 있음 + 관련 문항 2점 이상 → diff, 강점 약함 + 관련 2점 이상 → gap(키울 강점 맨 앞)
{const a=Array(25).fill(0);a[22]=3;a[2]=2;
 const s=S.synth({ratings:{adult:2,peer:0,interest:0,school:1,voice:1}},a);
 assert.equal(s.items.find(x=>x.id==='adult').tone,'diff');assert.match(s.items.find(x=>x.id==='adult').say,/23번 신뢰할 어른·실제 도움 부족 3점/);
 assert.equal(s.items.find(x=>x.id==='peer').tone,'gap');assert.equal(s.gaps[0].id,'peer');
 assert.equal(s.items.find(x=>x.id==='school').tone,'same');}
assert.match(S.synth({ratings:rich},Array(25).fill(0)).guard,/낮추지 않습니다/);

// 3. 가상 100사례: 강점을 넣어도 판정은 그대로, 결과 모델·AI 요청문·의뢰 요약은 강점을 담는다
let shown=0;
for(const c of cases){
  const p=payload(c),R0=OD.resolve(p),sv=randomStrengths(),ps={...p,strengths:S.clean(sv)};
  const R1=OD.resolve(ps);
  assert.equal(R1.tier,R0.tier,c.id+' tier');assert.equal(!!R1.urgent,!!R0.urgent,c.id+' urgent');
  assert.deepEqual(R1.cells.map(x=>x.value),R0.cells.map(x=>x.value),c.id+' cells');
  assert.deepEqual(R1.tierRange||null,R0.tierRange||null,c.id+' range');
  assert.equal(JSON.stringify(R1),JSON.stringify(R0),c.id+' resolve 전체');
  const m=M.build(ps,{}),m0=M.build(p,{});
  assert.equal(m.support.title,m0.support.title,c.id+' support');assert.equal(m.safety.state,m0.safety.state,c.id+' safety');
  assert.ok(m.strengths&&m.strengths.items.length===10,c.id);
  if(ps.strengths){shown++;assert.notEqual(m.strengths.level.k,'none',c.id);
    for(const x of m.strengths.items){if(x.v==null)continue;const hi=x.rel.some(n=>typeof p.answers[n-1]==='number'&&p.answers[n-1]>=2);
      if(x.v>=1)assert.equal(x.tone==='diff',hi,c.id+' cross '+x.id);if(x.v===0)assert.equal(x.tone==='gap',hi,c.id+' gap '+x.id)}
    const good=m.map3.good.filter(t=>t.startsWith('실무자 확인: '));assert.equal(good.length,Math.min(6,m.strengths.items.filter(x=>x.v===1||x.v===2).length),c.id+' good');
    // 안전 신호가 있으면 핵심 보호요인 줄이 늘 있다
    if(m.safety.state==='now'||ps.answers.some((v,i)=>[0,1,6,24].includes(i)&&typeof v==='number'&&v>=1))assert.ok(m.strengths.key,c.id+' key');
  } else assert.equal(m.strengths.level.k,'none');
  const ai=M.aiPrompt(ps,R1,{purpose:'plan'}),aiN=M.aiPrompt(ps,R1,{purpose:'plan',includeNarrative:true});
  if(ps.strengths){assert.match(ai,/\[강점·보호요인 종합 · 실무자 평정, 점수·단계에는 쓰지 않고 영역 보완 값으로 씀\]/,c.id);assert.match(ai,/낮추지 않습니다/)}
  else assert.match(ai,/\[강점·보호요인\] 선택 문항을 고르지 않음/);
  if(sv.memo){assert.equal(ai.includes('비밀메모'),false,c.id+' memo 기본 제외');assert.ok(aiN.includes('비밀메모'),c.id+' memo 포함 선택')}
  const ref=M.referral(ps,R1,{});assert.equal(ref.includes('비밀메모'),false,c.id+' ref memo');
  if(m.strengths.leverage.length)assert.match(ref,/강점\(실무자 평정\): /,c.id);
}
assert.ok(shown>=80,'강점 있는 사례 '+shown);
// 4. 메모는 서술기록(caseContext)에 섞지 않는다 → 서술 해석이 강점 메모로 바뀌지 않음
{const p=payload(cases[0]);const R0=OD.resolve(p),R1=OD.resolve({...p,strengths:S.clean({ratings:{},memo:'자해 생각이 있다고 함'})});assert.equal(JSON.stringify(R1),JSON.stringify(R0))}
console.log('PASS oy-strengths',{cases:cases.length,withStrengths:shown});
