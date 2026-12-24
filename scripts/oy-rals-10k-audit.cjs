'use strict';
/* OY-RALS 가상 사례 1만 건 검수 (2026-12-24 지훈: "사례 1만건 추가 검수하고 결과 값 수정사항 확인",
   "강점에 대한 부분이 척도 지표에 대응, 보완하는 값으로 기능하게 확인").
   실제 학생 자료가 아니다. 학교 현장 분포에 가깝게(대부분 낮음, 일부 복합, 드문 안전 신호) 시드 고정으로 만든다.
   익명 처리된 실제 자료(answers 25개·strengths·followups만, 이름·서술 없이)가 생기면 --cases 파일로 같은 검사를 돌린다.
   점수·판정 엔진은 읽기만 한다. 사용: node scripts/oy-rals-10k-audit.cjs [--n 10000] [--seed 20261224] [--cases file.json] [--out dir] */
const fs=require('fs'),path=require('path');
global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const args=process.argv.slice(2),arg=(k,d)=>{const i=args.indexOf(k);return i<0?d:args[i+1]};
const N=+arg('--n',10000),SEED=+arg('--seed',20261224),OUT=arg('--out',null),CASES=arg('--cases',null);
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const OD=require(path.join(SRC,'oy-decision-v1.js')),M=require(path.join(SRC,'renewal-model-v1.js')),S=require(path.join(SRC,'oy-strengths-v1.js'));
const SAFE=[1,2,7,25];
const DOM=[[1,2],[3,4,5],[6,7,8],[9,10,11],[12,13],[14,15],[16,17,18],[19,20,21],[22,23],[24,25]];
let seed=SEED>>>0||1;const rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296};
const pick=a=>a[Math.floor(rand()*a.length)];
const fixtures=require(path.join(__dirname,'../tests/fixtures/synthetic-cases100-20261027.json'));
const NARR=[...new Set(fixtures.map(c=>c.narrative).filter(Boolean))];
/* 잠재 요인: 전반 어려움 g, 묶음(가정·경제 / 정서·관계·디지털 / 학교·행동) */
function gen(i){
 const r=rand(),g=r<.62?rand()*.08:r<.86?.08+rand()*.17:r<.97?.25+rand()*.25:.5+rand()*.4;
 const cl={home:rand()*.6,mind:rand()*.6,school:rand()*.6};
 const clOf=n=>[1,2,16,17,18,19,20,21].includes(n)?'home':[6,7,8,22,23,24,25].includes(n)?'mind':'school';
 const answers=[];
 for(let n=1;n<=25;n++){
  let p=g*(.55+cl[clOf(n)]);if(SAFE.includes(n))p*=n===7?.55:.28;if([14,15].includes(n))p*=.5;
  let v=0;if(rand()<p){const s=rand();v=s<.45?1:s<.75?2:s<.92?3:4;if(g<.1&&v>2)v=2}
  answers.push(v)}
 const ur=rand();if(ur<.16){const k=1+Math.floor(rand()*(ur<.03?6:3));for(let j=0;j<k;j++){const n=1+Math.floor(rand()*25);if(!SAFE.includes(n)||rand()<.25)answers[n-1]='unknown'}}
 const followups={};const pos=SAFE.filter(n=>typeof answers[n-1]==='number'&&answers[n-1]>=1);
 if(pos.length){for(const k of [4,5,12,13]){const s=rand();followups[k]=s<.65?'no':s<.85?'unknown':'yes'}}
 const explicit=pos.length&&rand()<.12?['현재 자해·자살 시도 또는 구체적인 실행 계획·수단이 확인됨']:[];
 const narrative=rand()<.22?pick(NARR):'';
 let strengths=null;
 if(rand()<.72){const ratings={};for(const x of S.ITEMS){const relHi=x.rel.reduce((m,n)=>Math.max(m,typeof answers[n-1]==='number'?answers[n-1]:0),0);
   const s=rand(),pu=.07,p2=Math.max(.05,.55-g*.6-relHi*.08),p0=Math.min(.7,.1+g*.5+relHi*.1);
   ratings[x.id]=s<pu?'unknown':s<pu+p2?2:s<pu+p2+p0?0:1}
  strengths={ratings,memo:''}}
 return {id:'S'+String(i+1).padStart(5,'0'),g:+g.toFixed(3),answers,followups,explicit,narrative,strengths};
}
const payload=c=>({type:'youth-support-data-v1',student:{gender:'미확인',grade:'',dong:''},answers:c.answers.slice(),
 domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],explicit:(c.explicit||[]).slice(),
 followups:{...(c.followups||{})},caseContext:c.narrative||'',...(c.strengths?{strengths:c.strengths}:{})});
const cases=CASES?JSON.parse(fs.readFileSync(CASES,'utf8')):Array.from({length:N},(_,i)=>gen(i));
const isN=v=>typeof v==='number';
const fails={},addFail=(k,id,info)=>{(fails[k]=fails[k]||[]).push(id+(info?' '+info:''))};
const dist={tier:{},level:{},select:{},provisional:0,undetermined:0,urgent:0,strengthLevel:{},cross:{}},byTier={};
const rows=[];
const t0=Date.now();
for(const c of cases){
 const p=payload(c);let R,m;
 try{R=OD.resolve(p);m=M.build(p,{})}catch(e){addFail('E0 엔진 오류',c.id,e.message);continue}
 const a=p.answers,known=a.filter(isN),raw=known.reduce((s,v)=>s+v,0),unk=a.filter(v=>!isN(v)).length;
 const tier=R.tier;dist.tier[tier==null?'미확정':tier]=(dist.tier[tier==null?'미확정':tier]||0)+1;
 dist.level[R.level.name]=(dist.level[R.level.name]||0)+1;dist.select[R.selection.status]=(dist.select[R.selection.status]||0)+1;
 if(R.provisional)dist.provisional++;if(tier==null)dist.undetermined++;if(R.urgent)dist.urgent++;
 // I1 CORE 원점수·단계 범위
 if(R.five&&R.five.raw!==raw)addFail('I1 원점수 불일치',c.id,R.five.raw+'≠'+raw);
 if(tier!=null&&!(tier>=1&&tier<=5))addFail('I1 단계 범위',c.id,tier);
 if(tier==null&&!unk)addFail('I1 미상 없이 미확정',c.id);
 // I2 안전 바닥
 const sp=SAFE.filter(n=>isN(a[n-1])&&a[n-1]>=1);
 if(sp.length&&tier!=null&&tier<2)addFail('I2 안전 응답인데 1단계',c.id);
 if(SAFE.some(n=>isN(a[n-1])&&a[n-1]>=2)&&tier!=null&&tier<4)addFail('I2 안전 2점 이상인데 4단계 미만',c.id,'tier '+tier);
 if(SAFE.some(n=>isN(a[n-1])&&a[n-1]>=3)&&tier!=null&&tier<5)addFail('I2 안전 3점 이상인데 5단계 미만',c.id,'tier '+tier);
 if(sp.length&&tier==null)addFail('I2 안전 응답인데 단계 비움',c.id);
 // I3 6차 바닥
 if(tier!=null&&a.some((v,k)=>v===4&&!SAFE.includes(k+1))&&tier<3)addFail('I3 4점인데 3단계 미만',c.id);
 const dom2=DOM.filter(d=>d.some(n=>isN(a[n-1])&&a[n-1]>=2)).length;
 if(tier!=null&&dom2>=4&&tier<3)addFail('I3 4개 영역인데 3단계 미만',c.id);
 // I5 미상 범위
 if(tier==null&&R.tierRange&&!(R.tierRange.lo<=R.tierRange.hi))addFail('I5 범위 뒤집힘',c.id);
 // I6 화면 값: 엔진과 같고 빈 값 없음
 if(m.support.tier!==tier)addFail('I6 화면 단계≠엔진',c.id);
 const js=JSON.stringify(m);if(/undefined|NaN|\[object Object\]/.test(js))addFail('I6 화면 값에 undefined·NaN',c.id,(js.match(/.{30}(undefined|NaN|\[object Object\]).{20}/)||[''])[0]);
 // I7 판정 사슬 규칙
 const sel=R.selection;
 if(/통합사례관리 병행|통합사례관리 중심/.test(R.pathway)&&sel.status!=='met')addFail('I7 R-1',c.id);
 if(['monitor','brief'].includes(R.level.id)&&!R.urgent&&sel.status==='met')addFail('I7 R-2',c.id);
 if(R.provisional&&sel.status==='not')addFail('I7 R-3',c.id);
 // I8 강점은 단계·안전을 바꾸지 않음
 if(c.strengths){const p2={...p};delete p2.strengths;const R2=OD.resolve(p2);if(R2.tier!==tier||R2.urgent!==R.urgent)addFail('I8 강점이 단계를 바꿈',c.id)}
 // I4 단조성: 문항 하나를 1점 올려도 단계가 내려가지 않음
 const n=1+Math.floor(rand()*25);if(isN(a[n-1])&&a[n-1]<4&&tier!=null){const a2=a.slice();a2[n-1]++;const T2=OD.resolve({...p,answers:a2}).tier;if(T2!=null&&T2<tier)addFail('I4 올렸는데 단계 내려감',c.id,n+'번 '+tier+'→'+T2)}
 // I5 미상을 채우면 범위 안
 if(tier==null&&R.tierRange){const a3=a.map(v=>isN(v)?v:Math.floor(rand()*5));const T3=OD.resolve({...p,answers:a3}).tier;if(T3!=null&&(T3<R.tierRange.lo||T3>R.tierRange.hi))addFail('I5 채운 값이 범위 밖',c.id,R.tierRange.lo+'~'+R.tierRange.hi+' got '+T3)}
 // I9 강점 보완: 고르는 영역은 같고 순서만 바뀜, 안전 영역은 덜어 보지 않음·맨 앞
 if(c.strengths){const p2={...p};delete p2.strengths;const d1=M.planDomains(p).defaults,d0=M.planDomains(p2).defaults;
  if(d1.slice().sort().join()!==d0.slice().sort().join())addFail('I9 강점이 고르는 영역을 바꿈',c.id);
  const cp=S.complement(c.strengths,a);cp.rows.forEach(r=>{if(r.safety&&r.net!=null&&r.risk!=null&&r.net<r.risk)addFail('I9 안전 영역을 덜어 봄',c.id,r.name)});
  const sf=cp.order.filter(i=>cp.rows[i].safety),head=cp.order.slice(0,sf.length);if(sf.join()!==head.join())addFail('I9 안전 영역이 앞에 오지 않음',c.id);
  if(d1[0]!==d0[0])dist.reorder=(dist.reorder||0)+1;if(d0.length>1)dist.multiDom=(dist.multiDom||0)+1}
 if(m.support.check)dist.narrCheck=(dist.narrCheck||0)+1;
 // 강점
 const so=m.strengths;
 if(so){dist.strengthLevel[so.level.k]=(dist.strengthLevel[so.level.k]||0)+1;so.items.forEach(x=>{dist.cross[x.tone]=(dist.cross[x.tone]||0)+1});
  if(tier!=null&&!so.approach&&!['none'].includes(so.level.k))addFail('S1 강점 지원 방향 없음',c.id)}
 rows.push({id:c.id,g:c.g,tier,raw,unk,dom2,urgent:!!R.urgent,composite:R.five&&R.five.composite,base:R.five&&R.five.baseTier,floor:R.five&&R.five.patternFloor,
  sLevel:so?so.level.k:null,sIndex:so?so.index:null,ratings:c.strengths?c.strengths.ratings:null,answers:a,level:R.level.id,select:sel.status});
}
const ms=Date.now()-t0;
/* 결과 값 살펴보기: 같은 단계 안 점수 폭, 원점수가 높은데 낮은 단계, 낮은데 높은 단계 */
const tiers=[1,2,3,4,5].map(t=>{const r=rows.filter(x=>x.tier===t);const raws=r.map(x=>x.raw).sort((a,b)=>a-b);
 return {tier:t,n:r.length,raw:{min:raws[0],med:raws[raws.length>>1],max:raws[raws.length-1]},byFloor:r.filter(x=>x.floor>x.base).length,urgent:r.filter(x=>x.urgent).length}});
const inversions=rows.filter(x=>x.tier!=null).filter(x=>rows.some(()=>false));
/* 강점 × 척도 대응: 강점 문항과 관련 문항의 상관(강점이 높을수록 관련 어려움이 낮아야 정상) */
const corr=(xs,ys)=>{const n=xs.length,mx=xs.reduce((s,v)=>s+v,0)/n,my=ys.reduce((s,v)=>s+v,0)/n;let a=0,b=0,c=0;for(let i=0;i<n;i++){a+=(xs[i]-mx)*(ys[i]-my);b+=(xs[i]-mx)**2;c+=(ys[i]-my)**2}return b&&c?a/Math.sqrt(b*c):0};
const sCorr=S.ITEMS.map(x=>{const pr=rows.filter(r=>r.ratings&&isN(r.ratings[x.id]));const sv=pr.map(r=>r.ratings[x.id]),rv=pr.map(r=>Math.max(...x.rel.map(n=>isN(r.answers[n-1])?r.answers[n-1]:0)));
 return {id:x.id,t:x.t,rel:x.rel,n:pr.length,r:+corr(sv,rv).toFixed(3),diff:pr.filter((r,i)=>sv[i]>=1&&rv[i]>=2).length}});
const result={generatedAt:new Date().toISOString(),seed:SEED,source:CASES?'file':'synthetic',cases:cases.length,ms,
 dist,tiers,failures:Object.fromEntries(Object.entries(fails).map(([k,v])=>[k,{count:v.length,examples:v.slice(0,8)}])),strengthsVsScale:sCorr};
if(OUT){fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(OUT,'summary.json'),JSON.stringify(result,null,1));
 fs.writeFileSync(path.join(OUT,'rows.json'),JSON.stringify(rows));if(!CASES)fs.writeFileSync(path.join(OUT,'cases.json'),JSON.stringify(cases))}
console.log(JSON.stringify({cases:result.cases,ms,dist,tiers,failures:result.failures,strengthsVsScale:sCorr},null,1));
if(Object.keys(fails).length)process.exitCode=1;
