'use strict';
/* 2026-12-10 외부(제미나이) 검수 보완: 점수·단계·선정 산식은 그대로 두고 안내만 더한 것을 가상 100사례로 확인한다(실제 사례 아님).
   N-1 4점 단일 안내, N-2 2점 이상 4영역 안내, N-3 25번 중복 안내, N-4 타권역 관할 안내, N-5 미상 후속 확인 과제,
   N-6 중·고 학년에 초등 중심 기관 연령 안내, N-7 AI 요청문 압축. CORE·단계·개입 수준·선정은 안내 유무와 무관하다. */
const assert=require('assert'),fs=require('fs'),path=require('path');
global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const C=require(path.join(SRC,'criteria.js'));
const OD=require(path.join(SRC,'oy-decision-v1.js'));
const YM=require(path.join(SRC,'support-model.js'));
const AM=require(path.join(SRC,'oy-ask-model-v1.js'));
const cases=require('./fixtures/synthetic-cases100-20261027.json');
const EXP=['현재 자해·자살 시도 또는 구체적인 실행 계획·수단이 확인됨','아동학대·성폭력이 의심됨 (즉각적 위해 여부와 무관하게 신고의무 확인)'];
const payload=(c,student)=>({type:'youth-support-data-v1',answers:c.answers.slice(),domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],
  explicit:(c.explicit||[]).map(i=>EXP[i]||EXP[0]),followups:{...(c.followups||{})},caseContext:'',...(student?{student}:{})});
const keys=R=>R.notices.map(n=>n.k);
let seen={single4:0,broad:0,dup25:0,region:0,followup:0};
for(const c of cases){
  const p=payload(c),R=OD.resolve(p),ans=p.answers;
  const four=ans.some(v=>v===4),n2=R.cells[1].why;
  assert.equal(keys(R).includes('single4'),four&&!R.urgent,c.id+' single4');
  const lv=R.deep.profile.filter(x=>x.peak>=2).length;
  assert.equal(keys(R).includes('broad'),lv>=4,c.id+' broad');
  const dup=typeof ans[24]==='number'&&ans[24]>=3&&((typeof ans[2]==='number'&&ans[2]>=3)||(typeof ans[3]==='number'&&ans[3]>=3));
  assert.equal(keys(R).includes('dup25'),dup,c.id+' dup25');
  assert.ok(!keys(R).includes('region'),c.id+' region without residence');
  const unk=ans.filter(v=>v==='unknown'||v==null).length;
  if(unk&&R.tier!=null)assert.ok(R.agenda.some(a=>/후속 확인 과제/.test(a.t)),c.id+' follow-up task');
  if(unk&&R.tier==null)assert.ok(R.agenda.some(a=>/미상 문항\(/.test(a.t)),c.id+' unknown numbers');
  for(const k of keys(R))seen[k]=(seen[k]||0)+1;if(unk&&R.tier!=null)seen.followup++;
  // 안내 층은 판정을 바꾸지 않는다: CORE 원본과 같고, 거주지·학년을 넣어도 여섯 칸 값이 같다.
  const core=C.evaluate(ans,domains.map(d=>d.items.length),p.explicit.length>0,p.followups);
  assert.equal(R.five.official.title,core.title,c.id+' CORE');
  const R2=OD.resolve(payload(c,{gender:'미확인',dong:'화성시',grade:'중2'}));
  assert.deepStrictEqual(R2.cells.map(x=>x.value),R.cells.map(x=>x.value),c.id+' residence/grade must not change decisions');
  assert.ok(keys(R2).includes('region'),c.id+' region notice');seen.region++;
  // 화면·텍스트 출력에 안내가 실린다
  if(R.notices.length){assert.ok(OD.strip(R).includes('oyd-notices'));assert.ok(OD.text(R).includes('※'))}
}
assert.ok(seen.region===100);
// 안전 응답이 있고 미상이 남은 합성 사례: 단계는 잠정으로 나오고 미상은 후속 확인 과제로 갈라 적힌다
{const a=Array(25).fill(0);a[0]=2;a[10]='unknown';const R=OD.resolve(payload({answers:a,explicit:[],followups:{}}));assert.ok(R.tier!=null);assert.ok(R.agenda.some(x=>/후속 확인 과제: 미상 11번/.test(x.t)));}
{const a=Array(25).fill(0);a[5]=3;a[14]=3;a[16]='unknown';const R=OD.resolve(payload({answers:a,explicit:[],followups:{}}));assert.equal(R.tier,null);assert.ok(R.agenda.some(x=>/미상 문항\(17번\)/.test(x.t)));}
// 25번과 3·4번이 함께 3점 이상인 합성 사례
{const a=Array(25).fill(0);a[24]=4;a[2]=4;a[3]=4;const R=OD.resolve(payload({answers:a,explicit:[],followups:{}}));assert.ok(keys(R).includes('dup25'));assert.ok(/해바라기센터/.test(R.notices.find(n=>n.k==='dup25').t));}
// 4점 단일(비안전 문항)은 안내하되 단계를 올리지 않는다
{const a=Array(25).fill(0);a[5]=4;const R=OD.resolve(payload({answers:a,explicit:[],followups:{}}));assert.ok(keys(R).includes('single4'));assert.ok(R.tier<5,'single 4 on item 6 does not force tier 5');}
// 학년 연령 안내: 초등 전용은 중·고에만, 청소년 대상은 붙지 않는다
{const g=(t,n)=>({services:[{'지원대상':t,'서비스명':n}],primary:{}});
 assert.ok(YM.ageNote(g('오산시 초등학생','초등 방과후 돌봄'),{grade:'중1'}));
 assert.ok(YM.ageNote(g('영유아 가정','시간제보육'),{grade:'고3'}));
 assert.equal(YM.ageNote(g('오산시 초등학생','초등 방과후 돌봄'),{grade:'초3'}),'');
 assert.equal(YM.ageNote(g('청소년','청소년 상담'),{grade:'중1'}),'');
 assert.equal(YM.ageNote(g('초등학생 및 청소년','돌봄'),{grade:'중1'}),'');
 assert.equal(YM.ageNote(g('오산시 초등학생','x'),{grade:''}),'');}
// AI 요청문 압축: 0점은 번호만, 1~4점·미상은 그대로, 기본은 기존 전문
{const items=Array.from({length:25},(_,i)=>({n:i+1,topic:'주제'+(i+1),value:i===3?4:i===9?'unknown':i===11?2:0}));
 const r={summary:{level:'x',safety:'y',keys:[]},code:{name:'c'},title:'t',items};
 const mk=compact=>AM.prompt({mode:'section',r,sectionTitle:'t',sectionText:'본문',question:'q',includeEvidence:true,compactEvidence:compact});
 const full=mk(false),small=mk(true);
 assert.ok(small.length<full.length);assert.ok(/4번 주제4: 4점/.test(small)&&/10번 주제10: 미상/.test(small)&&/12번 주제12: 2점/.test(small));
 assert.ok(/0점 문항: 1번·2번·3번/.test(small));assert.ok(!/1번 주제1: 0점/.test(small));assert.ok(/1번 주제1: 0점/.test(full));}
console.log('oy-gemini-review-20261210 ok',JSON.stringify(seen));
