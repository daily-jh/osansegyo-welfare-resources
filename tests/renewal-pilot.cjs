'use strict';
/* 리뉴얼 시범(renewal.html)의 결과 모델을 가상 100사례(실제 사례 아님)로 확인한다.
   시범 화면은 점수·판정을 다시 계산하지 않고 OYDecision.resolve 값을 그대로 보여야 한다. */
const assert=require('assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const OD=require(path.join(SRC,'oy-decision-v1.js'));
const M=require(path.join(SRC,'renewal-model-v1.js'));
const cases=require('./fixtures/synthetic-cases100-20261027.json');
const EXP=['현재 자해·자살 시도 또는 구체적인 실행 계획·수단이 확인됨','아동학대·성폭력이 의심됨 (즉각적 위해 여부와 무관하게 신고의무 확인)'];
const payload=c=>({type:'youth-support-data-v1',student:{gender:'미확인',grade:'',dong:''},answers:c.answers.slice(),domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],
  explicit:c.explicit.map(i=>EXP[i]||EXP[0]),followups:{...c.followups},caseContext:c.narrative||''});
const SAFE=[1,2,7,25];
assert.equal(cases.length,100);
let undetermined=0,provisional=0;
for(const c of cases){
  const p=payload(c),R=OD.resolve(p),m=M.build(p,{});
  // 1. 판정 값은 엔진 그대로
  assert.equal(m.support.tier,R.tier,c.id+' tier');
  assert.equal(m.support.provisional,!!R.provisional,c.id+' provisional');
  assert.equal(m.support.level.endsWith(R.level.name),true,c.id+' level');
  assert.deepEqual(m.cells.map(x=>x.value),R.cells.map(x=>x.value),c.id+' cells');
  // 6차(2026-12-21): 미상이 남으면 단계는 비워 두고, 미상을 0~4점으로 넣어 본 잠정 범위를 같이 보인다.
  if(R.tier==null){undetermined++;assert.match(m.support.title,/^단계 미확정/,c.id);
    if(R.tierRange){assert.ok(R.tierRange.lo<=R.tierRange.hi&&R.tierRange.lo>=1&&R.tierRange.hi<=5,c.id+' range');assert.match(m.support.title,/잠정 \d(~\d)?단계/,c.id);
      assert.deepEqual(R.tierRange.items,p.answers.map((v,k)=>typeof v==='number'?0:k+1).filter(Boolean),c.id+' range items')}}
  // 6차: 안전 문항이 아닌 4점 문항이 있으면 최소 3단계, 2점 이상 영역이 4곳 이상이어도 최소 3단계
  if(R.tier!=null&&p.answers.some((v,k)=>v===4&&!SAFE.includes(k+1)))assert.ok(R.tier>=3,c.id+' four floor');
  if(R.tier!=null&&R.five&&R.five.domainRows&&p.domains.filter(d=>d.items.some(n=>typeof p.answers[n-1]==='number'&&p.answers[n-1]>=2)).length>=4)assert.ok(R.tier>=3,c.id+' broad floor');
  else if(R.provisional){provisional++;assert.match(m.support.title,/잠정/,c.id)}
  // 2. 세 묶음: 미상은 어디에도 0점으로 들어가지 않는다
  const g=m.groups,all=[...g.now,...g.act,...g.watch];
  for(const n of g.unknown){assert.equal(p.answers[n-1],'unknown');assert.equal(all.includes(n),false)}
  for(const n of g.now)assert.ok(SAFE.includes(n)&&p.answers[n-1]>=1,c.id+' now '+n);
  for(const n of g.act)assert.ok(!SAFE.includes(n)&&p.answers[n-1]>=3,c.id+' act '+n);
  for(const n of g.watch)assert.ok(!SAFE.includes(n)&&p.answers[n-1]>=1&&p.answers[n-1]<=2,c.id+' watch '+n);
  // 3. 안전 상태
  if(p.explicit.length||R.urgent)assert.equal(m.safety.state,'now',c.id);
  const T=m.safety.tally;assert.equal(T.signal.length+T.unknown.length+T.zero.length,4,c.id+' 안전 문항 넷');for(const n of T.unknown)assert.equal(p.answers[n-1],'unknown');for(const n of T.zero)assert.equal(p.answers[n-1],0);
  // 4. 막대는 응답한 문항 기준 합/만점, 미상 수 표시
  for(const b of m.bars){if(b.max)assert.ok(b.sum<=b.max);}
  // 5. AI 요청문: 서술기록은 고른 경우에만
  const ai=M.aiPrompt(p,R,{}),aiN=M.aiPrompt(p,R,{includeNarrative:true});
  if(p.caseContext.trim()){assert.equal(ai.includes(p.caseContext.trim().slice(0,40)),false,c.id+' ai narr');assert.ok(aiN.includes(p.caseContext.trim().slice(0,40)))}
  assert.match(ai,/점수, 단계, 안전 판정을 바꾸거나 새로 매기지 마세요/);assert.match(ai,/# 답 형식/);
  for(const k of Object.keys(M.AI_PURPOSE))assert.ok(M.aiPrompt(p,R,{purpose:k}).includes(M.AI_PURPOSE[k].form[0]),c.id+' ai '+k);
  // 7차: 사례판정회의 사례보고서 요청문은 원양식 순서·문체·근거 표시·회의 권고 비움·두 척도 분리를 담고, 입력한 칸만 넣는다
  { const rp=M.aiPrompt(p,R,{purpose:'report',state:{rpt:{income:'가상: 근로소득 월 150만원'},eco:[{label:'어머니',kind:'family',cohabit:true,strength:'보통 지지',status:'실무자 확인'}]}});
    for(const t of ['### 1) 기본 정보','### 5) 사정의 근거','## 5. 회의의 권고','(회의 후 작성)','~임, ~함','[가설]','16문항·32점','수입 → 지출 → 부채 → 재산 → 기타'])assert.ok(rp.includes(t),c.id+' report '+t);
    assert.match(rp,/\[수입 · 실무자 입력\] 가상: 근로소득 월 150만원/);assert.match(rp,/- 어머니 \(가족, 동거\) · 관계 보통 지지/);
    assert.match(rp,/아직 입력하지 않은 칸 · 확인 필요\][^\n]*지출/);assert.doesNotMatch(M.aiPrompt(p,R,{purpose:'plan'}),/사례보고서/);
    const bad='## 1. 사례요약\n월 200만원 수입\n## 5. 회의의 권고 (슈퍼비전 내용)\n일반 사례관리로 선정함\n## 확인할 일';
    const w=M.aiCheck(bad,R,{purpose:'report',state:{rpt:{}}});assert.ok(w.some(x=>/회의의 권고/.test(x))&&w.some(x=>/금액/.test(x))&&w.some(x=>/근거 표시/.test(x)),c.id+' report check');
    assert.equal(M.aiCheck('## 5. 회의의 권고 (슈퍼비전 내용)\n(회의 후 작성)\n## 확인할 일\n- 지출 확인 [제안]',R,{purpose:'report',state:{rpt:{}}}).filter(x=>!/단계/.test(x)).length,0,c.id+' report ok');}
  if(R.tier!=null){assert.equal(M.aiCheck('지원 우선순위는 '+R.tier+'단계입니다',R).length,0);assert.equal(M.aiCheck('6단계 아님 '+(R.tier%5+1)+'단계로 봅니다',R).length,1)}
  // 5-1. 먼저 다룰 영역 기본값: 가장 높은 문항 3점 이상 영역은 빠지지 않는다(2026-12-21 검수)
  for(const x of m.plan.plans)if((+x.domain.peak||0)>=3)assert.ok(m.plan.defaults.includes(x.domain.i),c.id+' default '+x.domain.name);
  for(const i of m.plan.engineDefaults)assert.ok(m.plan.defaults.includes(i));
  // 5-2. 강점에 0점(보고 없음)을 넣지 않는다. 실무자가 고른 강점은 교차 결과와 함께 나온다
  for(const t of m.map3.good)assert.equal(/보고 없음/.test(t),false,c.id+' good '+t);
  // 2026-12-22: 강점은 평가 화면 25문항 아래 선택 문항 평정(p.strengths)으로 온다. 판정은 그대로다.
  const ps={...p,strengths:{format:'oy-strengths-v1',ratings:{adult:2,peer:1},memo:''}},mm=M.build(ps,{});
  assert.equal(mm.support.title,m.support.title,c.id+' strengths keep tier');
  for(const x of mm.strengths.items.filter(y=>y.v!=null)){const hi=x.rel.some(n=>typeof p.answers[n-1]==='number'&&p.answers[n-1]>=2);assert.equal(x.tone==='diff',hi,c.id+' cross '+x.id)}
  assert.ok(mm.map3.good[0].startsWith('실무자 확인: 믿고 이야기하는 어른 (뚜렷함)'));
  // 6. 의뢰 요약: 서술기록 없음
  const ref=M.referral(p,R,{caseCode:'T-01'});
  if(p.caseContext.trim())assert.equal(ref.includes(p.caseContext.trim().slice(0,40)),false,c.id+' ref narr');
  assert.match(ref,/학생 이름은 적지 않습니다/);
  { const g=m.groups,line=ref.split('\n').find(l=>l.startsWith('의뢰 이유: '));if(g.now.length)assert.ok(line.startsWith('의뢰 이유: '+g.now[0]+'번'),c.id+' 안전 먼저');}
  assert.match(M.referral(p,R,{finalTier:'3단계 집중지원',finalWhy:'면담에서 안전 확인',judge:{by:'담임',date:'2026-12-21'}}),/이유: 면담에서 안전 확인[\s\S]*판정 기록: 평가자 담임 · 판정일 2026-12-21/);
  assert.match(M.referral(p,R,{decision:{lead:'복지관',when:'2주 뒤'}}),/먼저 맡을 곳: 복지관 · 다음 확인 2주 뒤/);
  // 6차: 외부 의뢰서는 판정 기록·내부 담당을 빼고, 동의 확인 전이면 맨 위에 확인 줄을 둔다
  { const ext=M.referral(p,R,{referMode:'external',judge:{by:'담임'},decision:{lead:'복지관'}});
    assert.match(ext.split('\n')[0],/외부 의뢰/);assert.ok(ext.split('\n')[1].startsWith('보내기 전 확인'),c.id+' gate');
    assert.doesNotMatch(ext,/판정 기록|먼저 맡을 곳/);assert.match(ext,/정보 공유 동의: 확인 전/);
    const ok=M.referral(p,R,{referMode:'external',consentOk:true,consent:'보호자 동의'});assert.doesNotMatch(ok,/보내기 전 확인/);assert.match(ok,/정보 공유 동의: 확인함 · 범위 보호자 동의/);
    assert.match(M.referral(p,R,{}).split('\n')[0],/내부 연계/);
    assert.match(M.referral(p,R,{chronic:true,chronicNote:'작년부터'}),/지속 기간: 6개월 이상[^\n]*작년부터/);
    assert.match(M.aiPrompt(p,R,{state:{chronic:true}}),/\[지속 기간\] 6개월 이상/);}
  // 7. 내보내기 파일에 서술기록 없음
  const ex=M.exportState(p,{caseCode:'T-01'});assert.equal('caseContext' in ex,false);assert.equal(JSON.stringify(ex).includes(String(p.caseContext).slice(0,40))&&p.caseContext.length>0,false);
}
// 기관 후보: 기존 연결지도와 같은 후보를 쓴다
const fixture=fs.readFileSync(require.resolve('./youth-map-routing.cjs'),'utf8').split('\n')[0];
const scope={require,console,__dirname};vm.createContext(scope);vm.runInContext(fixture+';this.make=p;',scope);
const S=require(path.join(SRC,'support-model.js')),PL=require(path.join(SRC,'planning-model.js'));
const pr=scope.make({16:3,17:3,18:3});pr.student=pr.student||{gender:'미확인',grade:'',dong:''};
const plan=PL.analyze(pr);assert.ok(plan.defaultDomains.length>0);
const i=plan.defaultDomains[0],d=plan.plans.find(x=>x.domain.i===i).domain;
assert.deepEqual(M.candidates(pr,i).map(x=>x.name),S.groupedCandidates(pr,d).map(x=>x.name));
assert.equal(M.firstLink(pr,{existing:'○○센터'}).kind,'existing');
console.log('renewal-pilot ok · 100 cases · 미확정 '+undetermined+' · 잠정 '+provisional);
