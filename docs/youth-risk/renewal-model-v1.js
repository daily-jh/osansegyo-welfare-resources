/* OY-RALS 6단계 화면 결과 모델(2026-12-20 리뉴얼 시범으로 시작, 2026-12-21부터 첫 화면) · 2026-12-20
   점수·안전판정·지원 우선순위는 다시 계산하지 않는다. OYDecision.resolve(p)가 낸 값을 그대로 모아
   한눈에 보기·함께 정리하기·연결하기·기록하기 화면, 의뢰 요약, AI 요청문이 같은 값을 쓰게 한다.
   - 미상은 0점으로 채우지 않는다. 단계가 없으면 '단계 미확정', 잠정이면 '잠정'을 그대로 보인다.
   - 문항 세 묶음은 표시용이다: 즉시 확인 = 안전 문항(1·2·7·25) 1점 이상 또는 긴급 체크,
     조치 필요 = 그 밖의 3~4점, 지켜보기 = 그 밖의 1~2점. 판정에는 쓰지 않는다.
   - 브라우저·node 둘 다에서 읽는다. 화면 코드는 renewal-v1.js. */
(function(root){'use strict';
const node=typeof module!=='undefined'&&module.exports;
const dep=(file,name)=>{if(node){try{return require('./'+file)}catch(_){return null}}return root[name]||null};
const OD=()=>dep('oy-decision-v1.js','OYDecision');
const PL=()=>dep('planning-model.js','YouthPlanning');
const SC=()=>dep('oy-safety-contacts-v1.js','OYSafetyContacts');
const YM=()=>dep('support-model.js','YouthMap');
const IK=()=>dep('oy-item-knowledge-v1.js','OYItemKnowledge');
const K=()=>dep('oy-constants-v1.js','OYConstants');
const OS=()=>dep('oy-strengths-v1.js','OYStrengths');
const FIVE=()=>dep('integrated-index-v1.js','OYFiveLevelIndex');
const VERSION='0.8.0-20261225';
const NAMES=['안정관찰','초기주의','집중지원','다기관 집중개입','최우선 안전대응'];
const STATUS=['추천','문의','접수','이용'];
const isNum=v=>typeof v==='number'&&isFinite(v);
const SAFE=()=>{const k=K();return k&&k.SAFETY_ITEMS?k.SAFETY_ITEMS.slice():[1,2,7,25]};
function topic(n){try{const k=IK(),it=k&&k.item(n);if(it&&it.topic)return it.topic}catch(_){}return n+'번 문항'}
function itemLabel(p,n){const v=(p.answers||[])[n-1];return n+'번 '+topic(n)+' · '+(v==='unknown'||v==null?'미상':v+'점')}
/* 강점·보호요인(2026-12-22 지훈: 평가 척도 안 선택 문항으로). 문항·종합 판단은 oy-strengths-v1.js.
   평가 화면 25문항 아래에서 고른 값이 p.strengths로 온다. 점수·단계·안전 판정에는 쓰지 않는다. */
function strengthsOf(p,R){
 const S=OS();if(!S)return null;
 let safe=false;try{safe=!!(R&&R.urgent)||(p.explicit||[]).length>0||SAFE().some(n=>isNum((p.answers||[])[n-1])&&p.answers[n-1]>=1)}catch(_){}
 try{return S.synth(p.strengths,p.answers,R,safe)}catch(_){return null}
}
/* 미상 먼저 확인할 순서(2026-12-25 지훈 '청소년위기징후도 검수 및 기능 추가'). 점수·단계는 새로 매기지 않는다.
   미상마다 '이 문항만 0점 / 4점으로 확인되면' 지원 우선순위가 어떻게 되는지(다른 미상은 0점으로 둔 비교용 가정)를
   integrated-index로 따로 계산해, 안전 문항 → 단계 차이가 큰 문항 → 번호 순으로 세운다. 면담 질문·관찰 단서는 문항 지식(q·d).
   화면에서는 '확인 순서 안내'일 뿐이며 미상은 0점이 아니다(가정값은 판정에 쓰지 않음). */
function unknownPlan(p){
 const a=(p&&p.answers)||[],unk=a.map((v,i)=>v==='unknown'||v==null?i+1:0).filter(Boolean);if(!unk.length)return [];
 const S=SAFE(),F=FIVE(),k=IK();
 const tierWith=(n,v)=>{if(!F)return null;try{return F.analyze({...p,answers:a.map((x,i)=>i===n-1?v:isNum(x)?x:0)},{noRange:true}).tier}catch(_){return null}};
 return unk.map(n=>{const lo=tierWith(n,0),hi=tierWith(n,4);let it=null;try{it=k&&k.item(n)}catch(_){}
   return {n,topic:topic(n),safety:S.includes(n),lo,hi,gap:isNum(lo)&&isNum(hi)?hi-lo:0,q:(it&&it.q)||'',d:(it&&it.d)||''}})
  .sort((x,y)=>(y.safety-x.safety)||(y.gap-x.gap)||(x.n-y.n));
}
/* 담임교사용 3분 보기(2026-12-25 지훈 '순차 진행' 1번; 문시중 연수 의견 '결과가 너무 많다'). 새로 계산하지 않고
   이미 나온 안전·지원 우선순위·주관·연락처와 문항 지식의 교사 할 일(t)만 골라 한 화면에 둔다.
   할 일 3가지: 안전(있으면) → 안전 문항 → 점수 높은 문항 순. 미상 안전 문항은 '직접 확인'으로 넣는다. */
function quick3(p,R){
 const a=(p&&p.answers)||[],S=SAFE(),k=IK(),sf=safety(p,R),sp=support(R),todo=[];
 const tOf=n=>{try{const it=k&&k.item(n);return (it&&it.t)||''}catch(_){return ''}};
 if(sf.state==='now'&&(p.explicit||[]).length)todo.push({k:'safety',t:'체크한 긴급 상황은 오늘 바로 학교 보호·신고 절차(담당 교사·관리자)에 알립니다.'});
 else if(sf.state==='now'&&sf.first)todo.push({k:'safety',t:sf.first});
 if(sf.state==='check')todo.push({k:'safety',t:'미상인 안전 문항('+sf.open.map(n=>n+'번 '+topic(n)).join(', ')+')을 학생과 짧게 면담해 직접 확인합니다.'});
 const ranked=a.map((v,i)=>({n:i+1,v})).filter(x=>isNum(x.v)&&x.v>=1).sort((x,y)=>(S.includes(y.n)-S.includes(x.n))||(y.v-x.v)||(x.n-y.n));
 for(const x of ranked){if(todo.length>=3)break;const t=tOf(x.n);if(t)todo.push({k:S.includes(x.n)?'safety':'item',n:x.n,t:x.n+'번 '+topic(x.n)+'('+x.v+'점): '+t})}
 if(!todo.length)todo.push({k:'watch',t:'두드러진 어려움이 보고되지 않았습니다. 지금처럼 지켜보고 1달 뒤 다시 살핍니다.'});
 const c0=(sf.contacts||[])[0],row=c0&&c0.rows&&c0.rows[0];
 /* 2026-12-25 고도화: 담임이 가장 먼저 묻는 "보호자에게 알려도 되나"를 같은 막음 규칙(parentLetter)으로 답한다. */
 let parent=null;try{const L=parentLetter(p,R,{}),ex=(p.explicit||[]);
  const hold=[1,2].some(n=>isNum(a[n-1])&&a[n-1]>=1)||ex.some(x=>/아동학대/.test(x))||((R&&R.narrSafety)||[]).some(x=>/보호자|방임|학대/.test(x));
  parent=hold?{mode:'hold',t:'보호자에게 먼저 알리지 마세요. 보호자 위해·방임 신호가 있어 학교 아동학대 대응 담당과 보호 절차를 먼저 진행합니다(의심만으로도 112 신고).'}
   :ex.length?{mode:'call',t:'긴급 상황은 안내문이 아니라 학교 절차에 따라 오늘 전화·면담으로 보호자에게 알립니다.'}
   :L.blocked?{mode:'check',t:'보호자에게 연락하기 전에 1·2번(보호자 위해·방임)을 학생과 먼저 확인하세요.'}
   :{mode:'letter',t:'보호자에게 보낼 쉬운 말 안내문(정보 공유 동의 포함)을 바로 만들 수 있습니다.'+(L.warn.length?' 보내기 전에 확인할 점이 '+L.warn.length+'가지 있습니다.':'')}}catch(_){parent=null}
 return {safety:sf.state,safetyText:sf.state==='now'?'오늘 안전 확인':sf.state==='check'?'안전 문항 미상 · 확인 필요':'안전 신호 없음',
  tier:sp.title,level:sp.level,todo:todo.slice(0,3),handTo:R.lead||'',contact:row?{name:row.b,note:row.t||'',group:c0.h||''}:null,
  unknown:(groups(p).unknown||[]).length,parent};
}
/* 2026-12-25 기관 사례회의 회의록(지훈 결정: 서술기록이 있어야 열림 · 화면에서 쓰고 인쇄만, 저장·사례 파일·ZIP에 넣지 않음).
   시스템은 안건과 제안만 채우고, 선정·합의는 회의 참석자가 고른다. 서술 원문과 학생 이름은 넣지 않는다. */
const MIN_NARR=20;
const MEET_KIND=['내부 사례회의','통합 사례회의'];
const MEET_PICK=['통합사례관리 선정','일반 사례관리','기존 지원 유지(선정하지 않음)','보류 · 확인 뒤 재논의'];
const MEET_RESULT=['원안 합의','일부 수정','재논의'];
function minutes(p,R,state){
 const narr=String(p&&p.caseContext||'').trim();
 if(narr.length<MIN_NARR)return {blocked:true,len:narr.length,min:MIN_NARR,why:narr?'서술기록이 '+narr.length+'자입니다. 회의에서 함께 읽을 수 있게 '+MIN_NARR+'자 이상 적어 주세요.':'서술기록이 없습니다. 회의록은 서술기록을 적은 뒤에 쓸 수 있습니다.'};
 const st=state||{},sp=support(R),sf=safety(p,R),c=core3(p,R),sel=R.selection||{};
 const agenda=(R.agenda||[]).filter(a=>a&&a.t).map(a=>({k:a.k||'',t:String(a.t)}));
 agenda.push({k:'plan',t:'지원계획과 기관별 역할·기한을 정하고, 다음 점검일을 잡습니다.'});
 const roles=[];if(R.lead)roles.push({who:R.lead,what:'사례 총괄 · 다음 회의 준비'});
 const f=(()=>{try{return firstLink(p,st)}catch(_){return null}})();
 if(f&&f.name&&f.name!==R.lead)roles.push({who:f.name,what:f.kind==='existing'?'지금 지원 이어 가기 · 변화 공유':'첫 연결 문의'});
 if(sf.state==='now')roles.unshift({who:'소속기관 보호 담당',what:'안전 응답 오늘 확인 · 보호 절차(회의를 기다리지 않음)'});
 return {blocked:false,code:st.caseCode||'',tier:sp.title,level:sp.level,safety:sf.state,
  safetyText:sf.state==='now'?'안전 응답 있음 · 회의 전 오늘 보호 절차로 확인':sf.state==='check'?'안전 문항 미상 '+sf.open.map(n=>n+'번').join('·')+' · 직접 확인 필요':'안전 응답 없음',
  narr:c[1].t,profile:c[0].t,selection:{label:sel.label||'',why:sel.why||'',status:sel.status||''},
  agenda,roles:roles.slice(0,4),kinds:MEET_KIND.slice(),picks:MEET_PICK.slice(),results:MEET_RESULT.slice()};
}
/* 회의록 글(복사용). m은 화면 입력값(메모리에만 있음). */
function minutesText(s,m){
 if(!s||s.blocked)return '';m=m||{};const v=k=>String(m[k]||'').trim()||'(적어 주세요)',L=[];
 L.push('기관 사례회의 회의록','','1. 회의 정보','- 사례 코드: '+(s.code||v('code')),'- 일시: '+v('date'),'- 장소: '+v('place'),'- 회의 구분: '+v('kind'),'- 참석: '+v('who'),'- 작성: '+v('writer'),'');
 L.push('2. 시스템 정리 (판단은 회의에서)','- 지원 우선순위: '+s.tier,'- 개입 수준: '+s.level,'- 안전: '+s.safetyText,'- 척도: '+s.profile,'- 서술과 척도: '+s.narr,'- 통합사례관리 제안: '+s.selection.label+(s.selection.why?' ('+s.selection.why+')':''),'');
 L.push('3. 안건과 논의');s.agenda.forEach((a,i)=>{L.push((i+1)+') '+a.t,'   논의: '+v('a'+i),'   결과: '+v('r'+i))});L.push('');
 L.push('4. 결정','- 사례 선정: '+v('pick'),'- 결정 이유: '+v('pickWhy'),'');
 L.push('5. 역할 분담');[0,1,2,3].forEach(k=>{const w=String(m['rw'+k]||'').trim(),t=String(m['rt'+k]||'').trim(),d=String(m['rd'+k]||'').trim();if(w||t||d)L.push('- '+(w||'(기관)')+' · '+(t||'(할 일)')+' · '+(d||'(기한)'))});
 if(![0,1,2,3].some(k=>String(m['rw'+k]||m['rt'+k]||'').trim()))L.push('- (적어 주세요)');L.push('');
 L.push('6. 다음 회의','- 일시: '+v('next'),'- 그때까지 확인할 것: '+v('nextWhat'),'','이 회의록은 화면에서 쓰고 인쇄만 합니다. 저장되지 않으며 학생 이름과 서술 원문은 적지 않습니다.');
 return L.join('\n');
}
function groups(p){
 const S=SAFE(),a=p.answers||[],out={now:[],act:[],watch:[],unknown:[],explicit:(p.explicit||[]).slice()};
 a.forEach((v,i)=>{const n=i+1;if(v==='unknown'||v==null){out.unknown.push(n);return}if(!isNum(v)||v<1)return;
  if(S.includes(n))out.now.push(n);else if(v>=3)out.act.push(n);else out.watch.push(n)});
 return out;
}
function bars(R,p){
 const S=SAFE(),cp=compOf(p);
 return ((R.deep&&R.deep.profile)||[]).map(d=>{const max=d.known*4,c=cp&&cp.rows.find(r=>r.items.join()===(d.items||[]).join());return {name:d.name,sum:d.sum,max,ratio:max?d.sum/max:null,unknown:(d.unknown||[]).length,
  safety:(d.items||[]).some(n=>S.includes(n)&&(d.positive||[]).includes(n)),label:d.label,
  comp:c&&c.risk>0&&c.state!=='na'?{state:c.state,net:c.net,shift:c.shift,say:c.say}:null}});
}
/* 2026-12-24 강점 보완 값(oy-strengths-v1 complement). 강점을 하나라도 고른 경우에만 쓴다. 점수·단계·안전 판정은 바꾸지 않는다. */
function compOf(p){const S=OS();if(!S||!S.complement||!p||!p.strengths)return null;try{const c=S.complement(p.strengths,p.answers);return c&&c.rated?c:null}catch(_){return null}}
function support(R){
 const t=R.tier;
 return {tier:t,provisional:!!R.provisional,status:t==null?'undetermined':R.provisional?'provisional':'set',
  title:t==null?'단계 미확정'+(R.tierRange?' · 잠정 '+(R.tierRange.lo===R.tierRange.hi?R.tierRange.lo:R.tierRange.lo+'~'+R.tierRange.hi)+'단계':''):t+'단계 '+NAMES[t-1]+(R.provisional?' (잠정)':'')+(R.tierCeil?' · 미상 확인 시 최대 '+R.tierCeil.hi+'단계':''),
  range:R.tierRange||null,ceil:R.tierCeil||null,
  why:(R.cells&&R.cells[2]&&R.cells[2].why)||'',level:R.levelOpen?'미확정 · 잠정 '+R.level.name:R.level.name,
  pending:(R.pending||[]).slice(),narrOnly:narrOnly(R),
  check:(()=>{const n=narrOnly(R);return n.length?'서술에는 있는데 점수는 0: '+n.slice(0,3).map(x=>x.n+'번 '+x.topic).join(', ')+(n.length>3?' 외 '+(n.length-3)+'개':'')+' · 점수를 다시 확인해 주세요':''})()};
}
/* 2026-12-24 1만 건 검수: 25문항을 0으로 두었는데 서술에 현재 어려움이 적힌 문항. 단계는 점수대로 두고, 다시 확인할 곳으로 보인다. */
function narrOnly(R){const rows=(R.integrated&&R.integrated.compare&&R.integrated.compare.rows)||[];
 return rows.filter(x=>(x.kind==='narrative'||x.kind==='fill')&&x.value===0&&!x.safety).map(x=>({n:x.n,topic:x.topic}))}
function safety(p,R){
 const ex=(p.explicit||[]).slice(),now=R.urgent||ex.length>0,open=(R.safetyOpen||[]).slice();
 let contacts=[];try{const sc=SC();contacts=sc?sc.fromChain(R,ex)||[]:[]}catch(_){contacts=[]}
 const a=p.answers||[],S=SAFE(),tally={signal:[],unknown:[],zero:[]};
 S.forEach(n=>{const v=a[n-1];if(v==='unknown'||v==null)tally.unknown.push(n);else if(isNum(v)&&v>=1)tally.signal.push(n);else tally.zero.push(n)});
 return {state:now?'now':open.length?'check':'none',tally,items:(R.safetyPos||[]).slice(),open,explicit:ex,narr:(R.narrSafety||[]).slice(),
  first:(R.deep&&R.deep.summary&&R.deep.summary.first)||'',contacts:Array.isArray(contacts)?contacts:(contacts.list||[])};
}
/* 먼저 다룰 영역 기본값: 계획 엔진의 기본 영역에 '가장 높은 문항 3점 이상' 영역과 안전 응답 영역을 더한다(2026-12-21 검수 6번).
   예: 가족·돌봄 3점이 빠지고 2점 영역만 골라지던 문제. 실무자가 눌러서 바꿀 수 있고 판정과는 무관하다. */
function planDomains(p){try{const a=PL().analyze(p),plans=a.plans||[],base=(a.defaultDomains||[]).slice();
 const add=plans.filter(x=>x.domain&&((+x.domain.peak||0)>=3||x.domain.safety)).map(x=>x.domain.i);
 const order=plans.map(x=>x.domain.i),set=new Set([...base,...add]);
 // 2026-12-24 강점 보완: 강점을 고른 경우 먼저 다룰 영역 순서를 '보완 후 지원 필요'로 정한다(안전 응답 영역은 늘 먼저). 고르는 영역 자체는 같다.
 const cp=compOf(p),rank=cp?new Map(cp.order.map((i,k)=>[i,k])):null;
 const defaults=order.filter(i=>set.has(i));
 if(rank)defaults.sort((x,y)=>(rank.has(x)?rank.get(x):99)-(rank.has(y)?rank.get(y):99)||order.indexOf(x)-order.indexOf(y));
 return {plans,defaults,engineDefaults:base,complemented:!!rank}}catch(_){return {plans:[],defaults:[],engineDefaults:[]}}}
function candidates(p,domainIndex){
 const {plans}=planDomains(p),g=plans.find(x=>x.domain&&x.domain.i===domainIndex),ym=YM();
 if(!g||!ym||!Array.isArray(p.resources)||!p.resources.length)return [];
 try{return ym.groupedCandidates(p,g.domain)||[]}catch(_){return []}
}
function firstLink(p,state){
 const st=state||{},ex=(st.existing||'').trim();
 if(ex)return {kind:'existing',name:ex,domain:''};
 const {plans,defaults}=planDomains(p);
 for(const i of defaults){const c=candidates(p,i);if(c.length){const d=plans.find(x=>x.domain.i===i);return {kind:'candidate',name:c[0].name,domain:d?d.domain.name:'',domainIndex:i,regionTag:c[0].regionTag||'',ageNote:c[0].ageNote||''}}}
 return null;
}
function core3(p,R){
 const s=(R.deep&&R.deep.summary)||{},I=R.integrated,cmp=(I&&I.compare)||{},len=k=>Array.isArray(cmp[k])?cmp[k].length:0;
 const keys=(s.keys||[]).slice(0,3).join(', ');
 const prof=keys?'두드러진 어려움은 '+keys+'입니다. '+(s.total||''):'두드러진 어려움이 보고되지 않았습니다. '+(s.total||'');
 let narr;
 if(!String(p.caseContext||'').trim())narr='서술기록이 없어 척도 응답만으로 읽었습니다.';
 else narr='서술과 척도가 같이 가리키는 것 '+len('agree')+'개, 서술에만 나온 것 '+(len('narrative')+len('fill'))+'개, 척도에만 나온 것 '+len('scale')+'개'+(len('conflict')?', 서로 다른 것 '+len('conflict')+'개':'')+'입니다.';
 const hasN=!!String(p.caseContext||'').trim(),tot=String(s.total||'').match(/(\d+)\s*\/\s*(\d+)/);
 return [{k:'profile',t:prof.trim(),keys:(s.keys||[]).slice(0,3),score:tot?{sum:+tot[1],max:+tot[2]}:null},
  {k:'narrative',t:narr,hasN,counts:hasN?{agree:len('agree'),narrative:len('narrative')+len('fill'),scale:len('scale'),conflict:len('conflict')}:null},
  {k:'decision',t:(R.lead||'')+(R.pathway?' · '+R.pathway:''),lead:R.lead||'',pathway:R.pathway||''}];
}
function map3(p,R,g,state){
 const worry=[...g.explicit.map(x=>'긴급 체크: '+x),...g.now.map(n=>itemLabel(p,n)),...g.act.map(n=>itemLabel(p,n))];
 /* 강점은 실무자가 평정한 것(뚜렷함 먼저) → 서술기록 → 척도 순. 0점(보고 없음)은 강점으로 넣지 않는다. */
 const so=strengthsOf(p,R),picked=so?so.items.filter(x=>x.v===2||x.v===1).sort((a,b)=>b.v-a.v).map(x=>'실무자 확인: '+x.t+' ('+x.label+')'):[];
 const narr=((R.integrated&&R.integrated.strengths)||[]).map(s=>(s.label||'서술')+': '+String(s.text||'').replace(/^“|”$/g,''));
 const sc=((R.deep&&R.deep.strengths)||[]).map(s=>s.label+': '+s.text);
 const good=[...picked,...narr,...sc].filter((x,i,a)=>a.indexOf(x)===i).slice(0,6);
 const need=[];const first=R.deep&&R.deep.summary&&R.deep.summary.first;if(first)need.push(first);
 (R.agenda||[]).forEach(a=>{if(a&&a.t&&!need.includes(a.t))need.push(a.t)});
 return {worry,good,need:need.slice(0,6),unknown:g.unknown.map(n=>itemLabel(p,n))};
}
function cells(R){return (R.cells||[]).map(c=>({key:c.k,name:c.name,value:c.value,why:c.why||''}))}
/* AI 요청문(2026-12-21 지훈 5차: 구체적인 프롬프트와 정해진 답 모양). 식별정보는 넣지 않는다. */
const AI_PURPOSE={
 plan:{name:'지원계획 초안',ask:['이 학생을 학교와 지역기관이 함께 도울 3개월 지원계획 초안을 써 주세요.','안전 신호가 있으면 오늘·이번 주 안전 조치를 맨 앞에 두세요.','먼저 다룰 영역마다 지금 상태, 3개월 목표, 할 일, 맡을 곳, 점검 방법을 정해 주세요.'],
  form:['## 1. 한 줄 요약','(두 문장 이내)','## 2. 오늘·이번 주 할 일','| 할 일 | 맡을 곳 | 기한 |','|---|---|---|','## 3. 영역별 지원계획','| 영역 | 지금 상태 | 3개월 목표 | 할 일 | 맡을 곳 | 점검 방법 |','|---|---|---|---|---|---|','## 4. 면담에서 확인할 질문 (5개)','## 5. 확인이 필요한 가정','(자료만으로 알 수 없어 확인해야 할 것)']},
 meeting:{name:'사례회의 자료',ask:['사례회의에서 10분 안에 함께 볼 발표 자료를 써 주세요.','결정해야 할 안건과 기관별 역할 분담안을 분명히 해 주세요.'],
  form:['## 1. 사례 요약 (3줄)','## 2. 안전 확인 상황','## 3. 핵심 욕구와 근거','| 욕구 | 근거(문항·서술) | 확실성(응답됨/서술 확인/가설) |','|---|---|---|','## 4. 회의에서 정할 안건','## 5. 기관별 역할 분담안','| 기관 | 맡을 일 | 첫 연락 시점 |','|---|---|---|','## 6. 다음 점검 일정과 지표']},
 interview:{name:'면담 질문',ask:['다음 학생 면담에서 쓸 질문지를 만들어 주세요.','미상 문항과 척도·서술이 서로 다른 부분을 먼저 확인하게 해 주세요.','질문은 학생이 답하기 쉬운 말로, 유도하지 않게 써 주세요.'],
  form:['## 1. 시작 질문 (관계 맺기, 2개)','## 2. 안전 확인 질문','## 3. 영역별 확인 질문','| 영역 | 질문 | 확인하려는 것 |','|---|---|---|','## 4. 강점·바람을 찾는 질문 (3개)','## 5. 마무리와 다음 약속']},
 /* 2026-12-21 지훈 요청: 「OY-RALS × 2026년 오산세교 사례관리 통합 적용 프롬프트」를 분석해 사례판정회의 사례보고서용으로 옮김.
    원양식 순서(1. 사례요약 1)~5) · 2. 개입내용 · 3. 사례계획 · 4. 논의요청 · 5. 회의의 권고), 기관 문체, 사실·진술·가설 구분,
    경제상황 수입→지출→부채→재산→기타, 위기도 척도(16문항·32점)와 OY-RALS 분리, 회의 전 판정·권고 미확정을 지키게 한다. */
 report:{name:'사례판정회의 사례보고서',
  rules:['- 오산세교종합사회복지관 사례관리 원양식 순서와 번호를 그대로 쓰고, 문체는 개조식 "~임, ~함, ~진술함, ~판단됨, ~검토하고자 함"으로 씁니다.',
   '- 문장 끝에 근거를 붙입니다: [척도 n번] [학생 진술] [보호자 진술] [교사 진술] [기관 확인] [관찰] [기록] [가설] [제안]. 사실·진술과 [가설]을 한 문장에 섞지 않습니다.',
   '- 욕구는 셋으로 나눕니다. 「제시된 욕구」는 아래 자료에 학생·보호자가 직접 말한 것으로 적힌 것만 씁니다. 「합의된 목표」는 당사자와 합의하기 전이면 "(당사자 협의 후 작성)"으로 둡니다. 「워커 사정」은 사례관리자 판단으로 적습니다.',
   '- 경제상황은 수입 → 지출 → 부채 → 재산 → 기타 순서로, 각 항목 첫 줄에 확인된 핵심과 금액을 적습니다. 자료에 없는 금액은 만들지 말고 "확인 필요"라고 씁니다. 공적급여는 신청·선정·지급을 구분합니다.',
   '- 가계도·생태도에는 아래 [가족·관계망]에 있는 사람과 기관만 씁니다. 가족관계를 지어내지 않고, 추천만 된 기관을 이용 중인 기관으로 쓰지 않습니다.',
   '- 소인·촉발·지속·보호(4P)는 확인된 것만 쓰고, 촉발 사건이나 원인이 확인되지 않았으면 "추가 면담 필요"라고 씁니다. 영역이 함께 나타난 것을 인과로 단정하지 않습니다.',
   '- OY-RALS 점수와 복지관 사례관리 위기도 척도(16문항·32점)를 합치거나 서로 바꾸지 않습니다. 위기도 척도를 실시하지 않았으면 "별도 실시 전"이라고 씁니다.',
   '- 사례관리 유형(초기 안전대응·단순 서비스 연계·일반 사례관리·집중 사례관리·통합사례회의·타 기관 이관)은 "검토안"으로만 적습니다. 판정은 사례판정회의에서 정합니다.',
   '- 「4. 논의요청 내용」은 회의에서 정할 질문으로 적고, 「5. 회의의 권고」는 회의 전이므로 "(회의 후 작성)"으로 비워 둡니다.',
   '- 학생·가족 이름, 연락처, 주소는 쓰지 않습니다. 학생은 "Ct"로 씁니다.'],
  ask:['아래 자료로 오산세교종합사회복지관 신규 사례판정회의에 올릴 사례보고서 초안을 원양식대로 써 주세요.','자료에 없는 칸은 지어내지 말고 "확인 필요"로 남기고, 마지막에 확인할 일 목록을 붙여 주세요.'],
  form:['# 사례판정회의 사례보고서 (초안)','## 1. 사례요약','### 1) 기본 정보','#### ① 인구통계학적 정보','| 항목 | 내용 |','|---|---|','| 사례 코드 | |','| 학년·성별 | |','| 거주 권역 | |','| 보장구분 | |','#### ② 클라이언트 사항','- 가정상황:','- 건강상황:','- 경제상황 (수입 → 지출 → 부채 → 재산 → 기타):','- 주거상황:','- 사회심리상황:','#### ③ 가족사항 및 종합의견','- 가족 구성 및 주요 상황:','- 통합 가계도(생태도): 동거가족을 가운데, 비동거 가족·학교·기관을 바깥에 두고 관계(실선=확인된 현재 관계, 점선=과거·연계 검토, X=단절)를 글로 설명','- 종합사정 및 개입 필요성:','### 2) 의뢰 과정 및 내용의 요약','### 3) 욕구','| 구분 | 내용 | 근거 |','|---|---|---|','| 제시된 욕구 (학생) | | |','| 제시된 욕구 (보호자·학교) | | |','| 합의된 목표 | (당사자 협의 후 작성) | |','| 워커 사정 | | |','### 4) 자원 및 장애물 사정','#### ① 강점 및 활용가능 자원','| 구분 | 내용 | 상태 (현재 이용·확인됨 / 연계 검토) |','|---|---|---|','#### ② 장애물 및 위기요인','### 5) 사정의 근거','- 확인된 의뢰 및 접수자료:','- 초기상담 및 면담기록:','- 객관적 증빙자료:','- 학생·보호자·학교의 진술 및 관찰:','- OY-RALS 위기징후 평가 결과:','- 복지관 사례관리 위기도 척도 결과:',': 본 사례는 [확인된 주요 어려움]이 확인되며, 이에 따른 [생활상의 영향]이 나타나는 상황임. [확인된 자원 및 강점]이 있으나 [미충족 욕구 및 지원 공백]에 대해 추가적인 개입 필요성이 검토됨. [사례관리 유형 검토안]은 사례회의를 통해 결정하고, [추가로 확인할 사항]에 대한 사정이 필요함.','## 2. 개입내용','(지금까지 실제로 한 개입만, 날짜순)','## 3. 사례계획','| 욕구 | 장기목표 | 단기목표 | 서비스 | 대상 | 제공기관 | 담당 | 기간 | 주기 | 점검방법 |','|---|---|---|---|---|---|---|---|---|---|','## 4. 논의요청 내용','## 5. 회의의 권고 (슈퍼비전 내용)','(회의 후 작성)','## 확인할 일']}};
/* 사례보고서 요청문에만 붙는 실무자 입력(저장하지 않음)과 생태도·계획 칸. 빈 칸은 '확인 필요'로 넘긴다. */
const RPT_FIELDS=[['route','의뢰 경로·의뢰일·의뢰 사유'],['studentNeed','학생이 직접 말한 어려움과 원하는 변화'],['carerNeed','보호자가 요청한 지원'],['schoolView','학교(교사) 관찰·의견'],['family','실제 동거가족과 돌봄 상황'],['health','건강상황'],['income','수입'],['expense','지출'],['debt','부채'],['asset','재산·거주 형태'],['econEtc','경제 기타 (공적급여 신청·선정·지급 등)'],['done','지금까지 한 개입 (날짜순)'],['riskScale','복지관 사례관리 위기도 척도 결과 (실시한 경우)']];
function reportData(p,R,st){
 const r=st.rpt||{},stu=p.student||{},have=RPT_FIELDS.filter(([k])=>String(r[k]||'').trim()),miss=RPT_FIELDS.filter(([k])=>!String(r[k]||'').trim());
 const eco=(st.eco||[]).filter(n=>n&&n.label);
 const pe=st.planEdits||{},planLines=Object.keys(pe).map(i=>{const x=pe[i]||{},d=(p.domains||[])[+i];return d&&(x.who||x.due||x.check)?'- '+d.name+': 맡을 사람 '+(x.who||'미정')+' · 기한 '+(x.due||'미정')+' · 점검 '+(x.check||'미정'):''}).filter(Boolean);
 const j=st.judge||{},dec=st.decision||{};
 return ['[기본 정보] 사례 코드 '+((st.caseCode||'').trim()||'(없음)')+' · 학년 '+(stu.grade||'미확인')+' · 성별 '+(stu.gender||'미확인')+' · 거주 행정동 '+(stu.dong||'미확인'),
  ...have.map(([k,t])=>'['+t+' · 실무자 입력] '+String(r[k]).trim().slice(0,1500)),
  ...(miss.length?['[아직 입력하지 않은 칸 · 확인 필요] '+miss.map(x=>x[1]).join(', ')]:[]),
  ...(eco.length?['[가족·관계망 · 생태도 칸]',...eco.map(n=>'- '+n.label+' ('+(n.kind==='family'?'가족':'기관·지지')+(n.cohabit?', 동거':'')+') · 관계 '+(n.strength||'미확인')+' · '+(n.status||'확인 상태 미상'))]:['[가족·관계망] 생태도 칸에 입력된 관계 없음']),
  ...(planLines.length?['[지원계획 칸 · 실무자 입력]',...planLines]:[]),
  ...((dec.lead||dec.when)?['[먼저 맡을 곳 · 실무자 선택] '+(dec.lead||'미정')+(dec.when?' · 다음 확인 '+dec.when:'')]:[]),
  ...(st.finalTier?['[실무자 확인 단계] '+st.finalTier+((st.finalWhy||'').trim()?' (이유: '+st.finalWhy.trim()+')':'')]:[]),
  ...((j.by||j.reviewer||j.date)?['[판정 기록] 평가자 '+(j.by||'-')+' · 검토자 '+(j.reviewer||'-')+' · 판정일 '+(j.date||'-')]:[])];
}
function aiPrompt(p,R,opt){
 const o=opt||{},a=p.answers||[],sp=support(R),sf=safety(p,R),g=groups(p),pur=AI_PURPOSE[o.purpose]||AI_PURPOSE.plan,st=o.state||{};
 const zero=[],detail=[];
 a.forEach((v,i)=>{const n=i+1;if(isNum(v)&&v===0)zero.push(n);else detail.push('- '+itemLabel(p,n)+(SAFE().includes(n)?' (안전 문항)':''))});
 const bar=bars(R,p).map(b=>'- '+b.name+': '+(b.max?b.sum+'/'+b.max:'응답 없음')+(b.unknown?' · 미상 '+b.unknown:'')+' · 가장 높은 문항 '+(b.label||''));
 const {plans}=planDomains(p),doms=(st.domains||[]).map(i=>{const x=plans.find(z=>z.domain.i===i);return x?x.domain.name:''}).filter(Boolean);
 const so=strengthsOf(p,R),OSm=OS();
 const L=['# 역할','당신은 학교와 지역사회가 함께 청소년을 돕는 사례관리를 거드는 사회복지 실무 보조자입니다. 아래 자료는 OY-RALS 25문항 위기징후 평가(선별 도구, 0~4점, 미상) 결과이며 학생을 알아볼 수 있는 정보는 뺐습니다.','',
  '# 꼭 지킬 것','- 점수, 단계, 안전 판정을 바꾸거나 새로 매기지 마세요. 아래 값을 그대로 씁니다.','- 강점 평정은 점수·단계를 낮추는 근거로 쓰지 말고, 무엇으로 도울지를 정하는 데만 쓰세요.','- 진단명, 학대 단정, 원인 단정을 쓰지 마세요. 함께 나타난 응답은 "가설"이라고 적습니다.','- 자료에 없는 사실은 만들지 말고 "확인 필요"라고 적습니다.','- 0점은 "어려움 보고 없음"이지 강점이 아닙니다. 강점은 아래 [강점]에 있는 것만 씁니다.','- 미상 문항은 0점으로 보지 말고 확인할 일로 둡니다.',...(sf.state==='now'?['- 안전 신호가 있으니 답의 맨 앞에 오늘 할 안전 조치(직접 안전 면담, 보호자·전문기관 연결, 급하면 112·119)를 둡니다.']:[]),'',
  ...(pur.rules?['# 이 문서에서 더 지킬 것',...pur.rules,'']:[]),
  '# 사례 자료',
  '[안전] '+(sf.state==='now'?'안전 신호 있음 · 오늘 확인 필요'+(sf.first?' · '+sf.first:''):sf.state==='check'?'안전 문항 미상('+sf.open.join('·')+'번) · 확인 필요':'안전 문항 4개 모두 0점'),
  '[지원 우선순위] '+sp.title+(sp.why?' ('+sp.why+')':''),...(sp.check?['[다시 확인] '+sp.check]:[]),'[개입 수준] '+sp.level,
  ...(R.lead?['[진행 제안] '+R.lead+(R.pathway?' · '+R.pathway:'')]:[]),
  '[영역별 응답 합계]',...bar,
  '[1~4점·미상 문항]',...(detail.length?detail:['- 없음']),
  '[0점 문항 번호] '+(zero.length?zero.join(', '):'없음'),
  ...(g.unknown.length?['[미상] '+g.unknown.join(', ')+'번 · 확인 전']:[]),
  ...(doms.length?['[실무자가 먼저 다룰 영역] '+doms.join(', ')]:[]),
  ...(OSm&&so?OSm.text(so,{includeMemo:!!o.includeNarrative}):['[강점·보호요인] 선택 문항을 고르지 않음']),
  ...((st.existing||'').trim()?['[이미 다니는 기관] '+st.existing.trim()]:[]),
  ...(st.chronic?['[지속 기간] 6개월 이상 이어진 어려움 (실무자 확인)'+((st.chronicNote||'').trim()?' · '+st.chronicNote.trim():'')+' · 단계는 바꾸지 말고 장기 계획에 반영']:[]),
  ...((st.cmp||'').trim()?['[재평가 비교 · 실무자가 불러온 지난 응답과 비교]',st.cmp.trim(),'(변화의 원인을 단정하지 말고, 사례 진행 점검 자료로만 쓰세요.)']:[]),
  ...(o.purpose==='report'?reportData(p,R,st):[]),
  ...(o.includeNarrative&&String(p.caseContext||'').trim()?['[서술기록 · 작성자가 포함을 선택함]',String(p.caseContext).slice(0,5000)]:[]),'',
  '# 해 줄 일 · '+pur.name,...pur.ask.map(x=>'- '+x),'',
  '# 답 형식 (아래 제목과 표를 그대로 쓰고, 한국어로 답하세요)',...pur.form];
 return L.join('\n');
}
/* AI 답 붙여넣기: 화면 판정과 다른 단계 숫자를 쓰면 알려 준다. */
function aiCheck(text,R,opt){
 const t=String(text||''),warn=[],tier=R.tier,o=opt||{};
 const nums=[...new Set((t.match(/([1-5])\s*단계/g)||[]).map(x=>+x[0]))];
 if(tier==null&&nums.length)warn.push('화면 판정은 미상이 남아 단계 미확정입니다'+(R.tierRange?'(잠정 '+R.tierRange.lo+'~'+R.tierRange.hi+'단계)':'')+'. AI 답의 '+nums.join('·')+'단계를 확정 판정으로 쓰지 마세요.');
 if(tier!=null&&nums.some(n=>n!==tier))warn.push('AI 답에 화면 판정('+tier+'단계)과 다른 단계('+nums.filter(n=>n!==tier).join('·')+'단계)가 있습니다. 화면 판정을 따릅니다.');
 if(/진단|장애가 있|우울증이|학대(했|를 당했)/.test(t))warn.push('진단·학대를 단정하는 표현이 있는지 확인해 주세요.');
 if(o.purpose==='report'){
  const r=(o.state||{}).rpt||{},econ=['income','expense','debt','asset','econEtc'].some(k=>String(r[k]||'').trim());
  const rec=(t.split(/\n#+\s*5\.\s*회의의 권고[^\n]*\n/)[1]||'').split(/\n#+\s/)[0].replace(/\(회의 후 작성\)/g,'').trim();
  if(rec)warn.push('「5. 회의의 권고」에 내용이 들어 있습니다. 회의 전에는 비워 두고 회의 결과로 채웁니다.');
  if(!econ&&/\d[\d,.]*\s*(만\s*)?원/.test(t))warn.push('경제상황을 입력하지 않았는데 금액이 있습니다. 자료에 없는 금액인지 확인해 주세요.');
  if(/위기도[^\n]{0,20}\d+\s*점/.test(t)&&!String(r.riskScale||'').trim())warn.push('위기도 척도 결과를 입력하지 않았는데 점수가 있습니다. OY-RALS 점수와 섞였는지 확인해 주세요.');
  if(!/\[(가설|척도|학생 진술|보호자 진술|교사 진술|기관 확인|관찰|기록|제안)/.test(t))warn.push('문장 끝 근거 표시([척도 n번], [학생 진술], [가설] 등)가 보이지 않습니다.');
 }
 return warn;
}
/* 의뢰서 두 갈래(2026-12-21 6차): 내부 연계(같은 기관 안 다른 팀)와 외부 의뢰(다른 기관).
   외부로 나가는 의뢰서는 꼭 필요한 정보만 담는다. 판정 기록(평가자·검토자 직위)과 내부 담당 배정은 빼고,
   동의 확인 전이면 맨 위에 보내기 전 확인 줄을 둔다. 아동학대·긴급 위기는 동의와 관계없이 신고·보호 절차. */
function referral(p,R,state){
 const st=state||{},g=groups(p),sp=support(R),sf=safety(p,R),to=(st.referTo||'').trim(),ask=(st.referAsk||'').trim();
 const linked=Object.entries(st.links||{}).filter(([,v])=>v&&isNum(v.status)).map(([name,v])=>name+' · '+STATUS[v.status]);
 const ext=st.referMode==='external',consentOk=!!st.consentOk;
 const head=ext?'청소년 위기징후 평가 외부 의뢰 요약 (OY-RALS)':'청소년 위기징후 평가 내부 연계 요청 (OY-RALS)';
 const gate=ext&&!consentOk?[sf.state==='now'?'보내기 전 확인: 안전 신호가 있어 신고·보호 절차는 동의와 관계없이 먼저 진행합니다. 그 밖의 정보 공유는 동의 범위를 확인하세요.':'보내기 전 확인: 학생·보호자 정보 공유 동의를 아직 확인하지 않았습니다. 동의를 받은 뒤 보내세요.']:[];
 const chronic=st.chronic?['지속 기간: 6개월 이상 이어진 어려움 (실무자 확인)'+((st.chronicNote||'').trim()?' · '+st.chronicNote.trim():'')]:[];
 return [head,...gate,
  '받는 곳: '+(to||(ext?'(받는 기관을 적어 주세요)':'(받는 팀을 적어 주세요)')),
  '사례 코드: '+((st.caseCode||'').trim()||'(적어 주세요)')+' · 학생 이름은 적지 않습니다',
  '의뢰 이유: '+(g.now.map(n=>n+'번 '+topic(n)+'(안전)').concat(g.act.map(n=>n+'번 '+topic(n))).join(', ')||'두드러진 어려움 없음'),
  ...(g.unknown.length?['확인 전(미상): '+g.unknown.map(n=>n+'번').join(', ')]:[]),
  ...((()=>{const so=strengthsOf(p,R);return so&&so.leverage.length?['강점(실무자 평정): '+so.leverage.map(x=>x.t+'('+x.label+')').join(', ')+' · '+so.level.t]:[]})()),
  ...chronic,
  '안전 확인: '+(sf.state==='now'?'안전 신호 있음 · '+(st.safetyDone||'확인 결과를 적어 주세요'):sf.state==='check'?'안전 문항 미상 · 확인 필요':'안전 문항 응답 없음'),
  '지원 우선순위(시스템): '+sp.title+(st.finalTier?' · 실무자 확인: '+st.finalTier+((st.finalWhy||'').trim()?' (이유: '+st.finalWhy.trim()+')':''):''),
  ...(!ext&&['by','reviewer','date','meeting'].some(k=>((st.judge||{})[k]||'').trim())?['판정 기록: '+[['평가자',(st.judge||{}).by],['검토자',(st.judge||{}).reviewer],['판정일',(st.judge||{}).date],['사례회의 결정',(st.judge||{}).meeting]].filter(x=>(x[1]||'').trim()).map(x=>x[0]+' '+x[1].trim()).join(' · ')]:[]),
  '요청 사항: '+(ask||'(적어 주세요)'),
  ...(ext?[]:['먼저 맡을 곳: '+(((st.decision||{}).lead)||'(정해 주세요)')+((st.decision||{}).when?' · 다음 확인 '+st.decision.when:'')]),
  ext?'정보 공유 동의: '+(consentOk?'확인함':'확인 전')+((st.consent||'').trim()?' · 범위 '+st.consent.trim():' · 범위를 적어 주세요 (학생·보호자 동의, 만 14세 미만은 법정대리인 동의)')
     :'정보 공유: 같은 기관 안 연계 · 초기상담 때 받은 동의 범위 안에서만 씁니다'+((st.consent||'').trim()?' ('+st.consent.trim()+')':''),
  ...(!ext&&linked.length?['연계 상태: '+linked.join(' / ')]:[]),
  '이 요약은 선별 결과이며 진단·자격 판정이 아닙니다. 서술기록은 넣지 않았습니다.'+(ext?' 학생 이름·연락처는 받는 기관과 따로 확인합니다.':'')].join('\n');
}
function build(p,state){
 const R=OD().resolve(p),g=groups(p);
 return {version:VERSION,R,groups:g,bars:bars(R,p),support:support(R),safety:safety(p,R),core3:core3(p,R),map3:map3(p,R,g,state),
  cells:cells(R),plan:planDomains(p),firstLink:firstLink(p,state),strengths:strengthsOf(p,R)};
}
/* ---------- 재평가 비교(2026-12-22 지훈 '재평가 비교') ----------
   지난번 응답 파일(25문항·안전확인만)과 이번 응답을 각각 OYDecision으로 따로 계산해 나란히 둔다.
   - 점수·단계를 새로 매기지 않는다. 두 번 모두 '문항 응답만'으로 계산한다(지난 파일에는 서술기록이 없으므로 같은 조건).
     이번 화면 판정이 서술기록 때문에 달라지면 그 사실을 따로 알린다.
   - 1점 차이는 관찰 시점·응답자 차이일 수 있어 '작은 변화', 2점 이상만 '큰 변화'로 표시한다. 원인은 단정하지 않는다.
   - 미상이 끼면 영역 합계를 빼고 비교하지 않는다(미상은 0점이 아니다). */
const BACKUP_FORMATS=['osan-youth-risk-backup-v1'];
function readPrev(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 const okFmt=BACKUP_FORMATS.includes(raw.format)||(raw.format==='oy-rals-renewal-case'&&raw.formatVersion===1);
 const a=raw.answers,ex=raw.explicit||[],fu=raw.followups||{};
 if(!okFmt||!Array.isArray(a)||a.length!==25||!a.every(v=>v==='unknown'||Number.isInteger(v)&&v>=0&&v<=4))return null;
 if(!Array.isArray(ex)||ex.length>8||!ex.every(v=>typeof v==='string'&&v.length<200))return null;
 if(typeof fu!=='object'||Array.isArray(fu)||!Object.entries(fu).every(([k,v])=>['4','5','12','13'].includes(k)&&['yes','no','unknown'].includes(v)))return null;
 const d=String(raw.savedOn||raw.savedAt||'').slice(0,10);
 return {answers:a.slice(),explicit:ex.slice(),followups:{...fu},date:/^\d{4}-\d{2}-\d{2}$/.test(d)?d:''};
}
const shown=v=>isNum(v)?v+'점':'미상';
function compare(prev,cur){
 const base={...cur,caseContext:''},P={...base,answers:prev.answers.slice(),explicit:(prev.explicit||[]).slice(),followups:{...(prev.followups||{})}};
 const Ra=OD().resolve(P),Rb=OD().resolve(base),Rnow=OD().resolve(cur),S=SAFE();
 const items=[];
 for(let n=1;n<=25;n++){
  const a=prev.answers[n-1],b=(cur.answers||[])[n-1],ka=isNum(a),kb=isNum(b);
  const kind=!ka&&!kb?'unknown':!ka?'resolved':!kb?'lost':b>a?'worse':b<a?'better':'same';
  items.push({n,topic:topic(n),before:ka?a:'unknown',after:kb?b:'unknown',delta:ka&&kb?b-a:null,kind,safety:S.includes(n),big:ka&&kb&&Math.abs(b-a)>=2});
 }
 const ba=bars(Ra),bb=bars(Rb);
 const domains=bb.map((d,i)=>{const o=ba.find(x=>x.name===d.name)||ba[i]||{};const same=o.max===d.max&&!o.unknown&&!d.unknown;
  return {name:d.name,before:{sum:o.sum,max:o.max,unknown:o.unknown||0},after:{sum:d.sum,max:d.max,unknown:d.unknown||0},delta:same?d.sum-o.sum:null,comparable:same}});
 const sa=safety(P,Ra),sb=safety(base,Rb),pa=support(Ra),pb=support(Rb),pn=support(Rnow);
 const exA=sa.explicit,exB=sb.explicit;
 const by=k=>items.filter(x=>x.kind===k);
 const tierMove=pa.tier!=null&&pb.tier!=null?(pb.tier>pa.tier?'up':pb.tier<pa.tier?'down':'same'):'open';
 return {before:{support:pa,safety:sa.state,signal:sa.tally.signal.slice(),unknown:prev.answers.filter(v=>!isNum(v)).length},
  after:{support:pb,safety:sb.state,signal:sb.tally.signal.slice(),unknown:(cur.answers||[]).filter(v=>!isNum(v)).length},
  tierMove,narrDiffers:pn.title!==pb.title,nowTitle:pn.title,
  explicitAdded:exB.filter(x=>!exA.includes(x)),explicitGone:exA.filter(x=>!exB.includes(x)),
  safetyNew:items.filter(x=>x.safety&&isNum(x.after)&&x.after>=1&&!(isNum(x.before)&&x.before>=1)).map(x=>x.n),
  items,domains,worse:by('worse'),better:by('better'),resolved:by('resolved'),lost:by('lost'),same:by('same'),
  counts:{worse:by('worse').length,better:by('better').length,resolved:by('resolved').length,lost:by('lost').length,same:by('same').length,big:items.filter(x=>x.big).length}};
}
function compareHead(c){
 if(c.explicitAdded.length||c.safetyNew.length)return '지난번에 없던 안전 신호가 이번에 있습니다';
 if(c.tierMove==='up')return '지원 우선순위가 한 단계 이상 높아졌습니다';
 if(c.tierMove==='down')return '지원 우선순위가 낮아졌습니다';
 if(c.counts.worse>c.counts.better)return '어려움이 늘어난 문항이 더 많습니다';
 if(c.counts.better>c.counts.worse)return '어려움이 줄어든 문항이 더 많습니다';
 return '지난번과 큰 차이가 없습니다';
}
function compareText(c,date){
 const line=x=>x.n+'번 '+x.topic+' '+shown(x.before)+'→'+shown(x.after)+(x.big?' (큰 변화)':'');
 const dom=c.domains.filter(d=>d.comparable&&d.delta).map(d=>d.name+' '+d.before.sum+'→'+d.after.sum+'/'+d.after.max);
 return ['[재평가 비교] 지난 평가'+(date?' '+date:'')+' → 이번 평가 · '+compareHead(c),
  '- 지원 우선순위: '+c.before.support.title+' → '+c.after.support.title+' (두 번 모두 문항 응답만으로 계산)',
  ...(c.narrDiffers?['- 이번 화면 판정은 서술기록을 함께 읽어 '+c.nowTitle+'입니다.']:[]),
  '- 안전 문항 1점 이상: '+(c.before.signal.length?c.before.signal.join('·')+'번':'없음')+' → '+(c.after.signal.length?c.after.signal.join('·')+'번':'없음'),
  ...(c.explicitAdded.length?['- 새로 체크된 긴급 안전확인: '+c.explicitAdded.join(' / ')]:[]),
  ...(c.explicitGone.length?['- 이번에는 체크되지 않은 긴급 안전확인: '+c.explicitGone.join(' / ')]:[]),
  '- 어려움이 늘어난 문항('+c.counts.worse+'): '+(c.worse.map(line).join(', ')||'없음'),
  '- 어려움이 줄어든 문항('+c.counts.better+'): '+(c.better.map(line).join(', ')||'없음'),
  ...(c.resolved.length?['- 미상에서 확인된 문항: '+c.resolved.map(line).join(', ')]:[]),
  ...(c.lost.length?['- 이번에 미상으로 남은 문항: '+c.lost.map(line).join(', ')]:[]),
  ...(dom.length?['- 영역 합계 변화: '+dom.join(', ')]:[]),
  '두 번의 선별 응답을 나란히 둔 것이며, 변화의 원인이나 효과를 단정하지 않습니다. 1점 차이는 관찰 시점·응답자 차이일 수 있습니다.'].join('\n');
}
/* 다음 확인 달력 파일(.ics, 2026-12-25). 4단계 '다음 확인'에서 고른 때를 기기 달력에 하루 일정으로 넣는다.
   학생 이름·서술·연락처는 넣지 않고 사례 코드·지원 우선순위·먼저 맡을 곳·확인할 것만 쓴다. 서버로 보내지 않는다. */
const WHEN_DAYS={'1주 뒤':7,'2주 뒤':14,'1달 뒤':'1m'};
function dueDate(when,from){
 const d=from instanceof Date?new Date(from.getTime()):new Date(),w=WHEN_DAYS[when];if(!w)return null;
 if(w==='1m'){const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+1);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()))}else d.setDate(d.getDate()+w);
 return d;
}
function icsText(s){return String(s==null?'':s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n')}
function icsFold(line){const enc=x=>typeof TextEncoder!=='undefined'?new TextEncoder().encode(x).length:Buffer.byteLength(x);const out=[];let cur='',lim=75;
 for(const ch of line){if(enc(cur+ch)>lim){out.push(cur);cur=' '+ch;lim=75}else cur+=ch}out.push(cur);return out.join('\r\n')}
function ics(p,R,state,opt){
 const st=state||{},dec=st.decision||{},o=opt||{},due=dueDate(dec.when,o.now);if(!due)return null;
 const ymd=d=>d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0');
 const end=new Date(due.getTime());end.setDate(end.getDate()+1);
 const now=o.now instanceof Date?o.now:new Date(),stamp=now.toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z');
 const code=String(st.caseCode||'').trim(),sp=support(R),sf=safety(p,R),g=groups(p);
 let doms=[];try{const pl=planDomains(p),sel=st.domains||pl.defaults||[];doms=(pl.plans||[]).filter(x=>sel.includes(x.domain.i)).map(x=>x.domain.name)}catch(_){doms=[]}
 const todo=[...(sf.state==='now'?['안전 확인 결과와 보호 조치 이행 점검']:sf.state==='check'?['미상인 안전 문항('+sf.open.join('·')+'번) 직접 확인']:[]),
  ...(g.unknown.length?['미상 '+g.unknown.map(n=>n+'번').join('·')+' 확인 뒤 응답 고치기']:[]),
  ...(doms.length?['먼저 다룰 영역 변화 점검: '+doms.join(', ')]:[]),'필요하면 25문항 재평가 후 2단계 재평가 비교'];
 const desc=['OY-RALS 다음 확인 ('+dec.when+')','사례 코드: '+(code||'(미기재)'),'지원 우선순위(시스템): '+sp.title,'먼저 맡을 곳: '+(dec.lead||'미정'),'확인할 것:',...todo.map(x=>'- '+x),'학생 이름·서술기록은 넣지 않았습니다. 선별 결과이며 진단이 아닙니다.'].join('\n');
 const uid=(o.uid||(now.getTime().toString(36)+Math.random().toString(36).slice(2,8)))+'@oy-rals';
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//OY-RALS//다음 확인//KO','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT','UID:'+uid,'DTSTAMP:'+stamp,
  'DTSTART;VALUE=DATE:'+ymd(due),'DTEND;VALUE=DATE:'+ymd(end),'SUMMARY:'+icsText('OY-RALS 다음 확인'+(code?' · '+code:'')+(dec.lead?' · '+dec.lead:'')),
  'DESCRIPTION:'+icsText(desc),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsText('OY-RALS 다음 확인'),'TRIGGER:-P1D','END:VALARM','END:VEVENT','END:VCALENDAR'].map(icsFold).join('\r\n')+'\r\n';
}
/* 사례 파일 이어 쓰기(2026-12-25 지훈 '순차 진행' 2번). exportState로 낸 case.json의 실무 기록 칸만 골라 되살린다.
   - 형식이 맞지 않거나 모양이 다른 값은 버린다(문자열 2,000자, 객체 3단계까지). 학생 이름·서술 칸은 처음부터 없다.
   - 응답(25문항·안전확인)은 화면 쪽 불러오기가 따로 검사한다. 여기서 점수·판정은 다루지 않는다. */
function readWork(raw){
 if(!raw||raw.format!=='oy-rals-renewal-case'||raw.formatVersion!==1||!raw.work||typeof raw.work!=='object')return null;
 const w=raw.work,str=v=>typeof v==='string'?v.slice(0,2000):'',plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
 const clean=(v,d)=>{if(typeof v==='string')return v.slice(0,2000);if(typeof v==='boolean')return v;if(isNum(v))return v;
  if(plain(v)&&d<3){const o={};for(const [k,x] of Object.entries(v).slice(0,80)){if(/^(__proto__|constructor|prototype)$/.test(k))continue;const c=clean(x,d+1);if(c!==undefined)o[String(k).slice(0,80)]=c}return o}return undefined};
 const obj=(v,keys)=>{const o={};if(plain(v))for(const k of keys)o[k]=str(v[k]);return o};
 const links={};if(plain(w.links))for(const [name,v] of Object.entries(w.links).slice(0,60)){if(plain(v)&&Number.isInteger(v.status)&&v.status>=0&&v.status<STATUS.length&&!/^(__proto__|constructor|prototype)$/.test(name))links[String(name).slice(0,120)]={...clean(v,1),status:v.status}}
 return {caseCode:str(w.caseCode).slice(0,60),existing:str(w.existing),
  domains:Array.isArray(w.domains)?[...new Set(w.domains.filter(i=>Number.isInteger(i)&&i>=0&&i<10))]:null,
  decision:obj(w.decision,['text','owner','next','lead','when']),links,finalTier:str(w.finalTier),finalWhy:str(w.finalWhy),referTo:str(w.referTo),referAsk:str(w.referAsk),
  consent:str(w.consent),safetyDone:str(w.safetyDone),scales:obj(w.scales,['now','goal']),judge:obj(w.judge,['by','reviewer','date','meeting']),
  planEdits:clean(w.planEdits,1)||{},hm:clean(w.hm,1)||{},referMode:w.referMode==='external'?'external':'internal',consentOk:w.consentOk===true,
  chronic:w.chronic===true,chronicNote:str(w.chronicNote),linkage:obj(w.linkage,['status','who','date','note']),savedAt:str(raw.savedAt).slice(0,40)};
}
/* 보호자 안내문(2026-12-25 지훈 '순차 진행' 4번, 10월 후보 N4). 지원 안내와 정보 공유 동의를 쉬운 말 한 장으로.
   - 점수·단계·문항 번호·'위기' 같은 말은 넣지 않는다. 도울 영역은 보호자가 읽기 쉬운 말로 바꾼다.
   - 1번(보호자에 의한 위해)·2번(방임)이 1점 이상이거나 미상, 긴급 체크, 서술의 보호자 위해·방임 단서가 있으면 안내문을 만들지 않고
     신고·보호 절차를 먼저 안내한다(보호자에게 먼저 알리면 학생이 더 위험해질 수 있음). 문구는 지훈 검토 전 초안이다. */
const PARENT_WORDS={1:'친구 관계와 학교에서의 안전',2:'마음 건강과 상담',3:'학습과 등교',4:'건강한 생활 습관',5:'배움에 필요한 편의와 지원',6:'가정의 돌봄 부담을 덜 수 있는 지원',7:'생활에 필요한 지원(식사·물품·주거 등)',8:'믿고 이야기할 어른과 즐거운 활동',9:'안전한 인터넷·휴대폰 사용'};
/* 2026-12-25 7번: 보호자 안내문 다국어(한국어와 함께 인쇄). 번역은 Claude 초안이라 보내기 전 가족센터 통번역사·다누리콜센터(1577-1366) 확인이 필요하다.
   문장 틀만 옮기고, 실무자가 적은 기관·담당자·받는 곳 이름은 그대로 둔다. 판정·점수·단계는 어느 언어에도 넣지 않는다. */
const PARENT_LANGS=[['ko','한국어'],['en','English (영어)'],['zh','中文 (중국어 간체)'],['vi','Tiếng Việt (베트남어)'],['ru','Русский (러시아어)'],['ja','日本語 (일본어)']];
const PARENT_I18N={
 ko:{title:'보호자님께 드리는 안내',hello:o=>'안녕하십니까. '+o+'입니다. 저희는 자녀가 학교와 생활에서 편안하게 지낼 수 있도록 여러 선생님과 함께 살피고 있습니다.',helpIntro:'최근 자녀에게 다음과 같은 도움이 있으면 좋겠다고 생각했습니다.',helpNone:'자녀가 지금처럼 잘 지낼 수 있도록 함께 지켜보고 싶습니다.',
  notJudge:'이 안내는 자녀를 평가하거나 잘못을 따지려는 것이 아닙니다. 보호자님과 자녀의 생각을 먼저 듣고, 필요한 도움을 함께 정하려고 합니다.',shareTo:t=>'필요하면 '+t+'의 도움도 함께 안내해 드리겠습니다. 다른 기관과 정보를 나누는 일은 보호자님(만 14세 이상은 자녀 본인도)이 동의하실 때만 합니다.',shareNone:'다른 기관의 도움이 필요하면 미리 안내드리고, 보호자님(만 14세 이상은 자녀 본인도)이 동의하실 때만 정보를 나눕니다.',
  noHarm:'동의하지 않으셔도 자녀가 학교에서 받는 수업이나 지원에 어떤 불이익도 없습니다.',contact:'궁금하신 점은 아래로 편하게 연락해 주십시오. 상담 날짜는 보호자님 편한 때로 맞추겠습니다.',consent:'────────────── 정보 공유 동의 (선택) ──────────────',student:'학생 이름: ____________    학년·반: ____________',
  info:'나누는 정보: 학교생활과 지원에 필요한 내용(이름·연락처는 꼭 필요할 때만)',recv:'받는 곳: ',purpose:'나누는 목적: 자녀에게 맞는 지원을 함께 계획하기 위해',keep:'보관 기간: 지원이 끝나면 기관 규정에 따라 지웁니다.',agree:'□ 동의합니다   □ 동의하지 않습니다',sign:'보호자 ____________ (서명)   학생(만 14세 이상) ____________ (서명)   날짜 ________',
  org:'○○학교(기관)',who:'담당자 ________',tel:'연락처 ________',words:null},
 en:{title:'Information for Parents and Guardians',hello:o=>'Hello. This is '+o+'. We are working together with several teachers to help your child feel comfortable at school and in daily life.',helpIntro:'Recently, we thought the following kinds of support could be helpful for your child.',helpNone:'We would like to keep supporting your child together with you so that they continue to do well.',
  notJudge:'This letter is not meant to evaluate your child or to find fault. We would like to hear your thoughts and your child\'s first, and then decide together what support is needed.',shareTo:t=>'If needed, we will also tell you about support from '+t+'. We will share information with another organization only if you agree (for children aged 14 or older, only if your child also agrees).',shareNone:'If support from another organization is needed, we will tell you first, and we will share information only if you agree (for children aged 14 or older, only if your child also agrees).',
  noHarm:'If you do not agree, your child will not be disadvantaged in any way in their classes or in the support they receive at school.',contact:'If you have any questions, please feel free to contact us below. We will arrange a meeting at a time that is convenient for you.',consent:'────────── Consent to share information (optional) ──────────',student:'Student name: ____________    Grade/Class: ____________',
  info:'Information shared: what is needed for school life and support (name and contact details only when necessary)',recv:'Shared with: ',purpose:'Purpose: to plan support that fits your child, together',keep:'Retention: deleted according to the organization\'s rules when support ends',agree:'□ I agree   □ I do not agree',sign:'Parent/Guardian ____________ (signature)   Student (14 or older) ____________ (signature)   Date ________',
  org:'○○ School (organization)',who:'Contact person ________',tel:'Phone ________',
  words:{1:'Friendships and safety at school',2:'Emotional health and counseling',3:'Learning and school attendance',4:'Healthy daily habits',5:'Support and accommodations for learning',6:'Support to ease the family\'s caregiving burden',7:'Support for daily needs (meals, supplies, housing, etc.)',8:'A trusted adult to talk to and enjoyable activities',9:'Safe use of the internet and mobile phones'}},
 zh:{title:'致家长的说明',hello:o=>'您好。这里是'+o+'。为了让孩子在学校和生活中过得安心舒适，我们正在与多位老师一起关心孩子的情况。',helpIntro:'最近，我们认为以下方面的帮助可能对孩子有益。',helpNone:'我们希望和您一起关注孩子，让孩子继续像现在这样好好成长。',
  notJudge:'这份说明并不是为了评价孩子或追究过错。我们希望先听取您和孩子的想法，再一起决定需要哪些帮助。',shareTo:t=>'如有需要，我们也会向您介绍'+t+'可以提供的帮助。只有在您同意的情况下（孩子年满14岁的，还需孩子本人同意），我们才会与其他机构分享信息。',shareNone:'如果需要其他机构的帮助，我们会事先告知您，并且只有在您同意的情况下（孩子年满14岁的，还需孩子本人同意）才会分享信息。',
  noHarm:'即使您不同意，孩子在学校的课程和所获得的支持也不会受到任何不利影响。',contact:'如有任何疑问，欢迎随时通过以下方式联系我们。面谈时间将按照您方便的时间安排。',consent:'────────── 信息共享同意书（自愿） ──────────',student:'学生姓名：____________    年级·班级：____________',
  info:'共享信息：学校生活及支持所需的内容（姓名、联系方式仅在必要时共享）',recv:'接收机构：',purpose:'共享目的：为孩子共同制定合适的支持计划',keep:'保存期限：支持结束后，按机构规定删除',agree:'□ 同意   □ 不同意',sign:'家长 ____________（签名）   学生（年满14岁）____________（签名）   日期 ________',
  org:'○○学校（机构）',who:'负责人 ________',tel:'联系电话 ________',
  words:{1:'朋友关系与校园安全',2:'心理健康与咨询',3:'学习与上学',4:'健康的生活习惯',5:'学习所需的便利与支持',6:'减轻家庭照顾负担的支持',7:'生活所需的支持（饮食、物品、住房等）',8:'可以信任、倾诉的大人和愉快的活动',9:'安全使用网络和手机'}},
 vi:{title:'Thư gửi quý phụ huynh',hello:o=>'Xin chào quý phụ huynh. Đây là '+o+'. Chúng tôi đang cùng nhiều thầy cô quan tâm để con có thể sống thoải mái ở trường và trong cuộc sống hằng ngày.',helpIntro:'Gần đây, chúng tôi nghĩ rằng con có thể cần những sự hỗ trợ sau đây.',helpNone:'Chúng tôi mong được cùng quý phụ huynh quan tâm để con tiếp tục phát triển tốt như hiện nay.',
  notJudge:'Thư này không nhằm đánh giá con hay tìm lỗi. Chúng tôi muốn lắng nghe ý kiến của quý phụ huynh và của con trước, rồi cùng nhau quyết định sự hỗ trợ cần thiết.',shareTo:t=>'Nếu cần, chúng tôi cũng sẽ giới thiệu sự hỗ trợ từ '+t+'. Chúng tôi chỉ chia sẻ thông tin với cơ quan khác khi quý phụ huynh đồng ý (nếu con từ 14 tuổi trở lên thì con cũng phải đồng ý).',shareNone:'Nếu cần sự hỗ trợ từ cơ quan khác, chúng tôi sẽ thông báo trước và chỉ chia sẻ thông tin khi quý phụ huynh đồng ý (nếu con từ 14 tuổi trở lên thì con cũng phải đồng ý).',
  noHarm:'Dù quý phụ huynh không đồng ý, con cũng sẽ không chịu bất kỳ thiệt thòi nào trong việc học hay sự hỗ trợ ở trường.',contact:'Nếu có thắc mắc, xin vui lòng liên hệ theo thông tin dưới đây. Chúng tôi sẽ sắp xếp buổi gặp vào thời gian thuận tiện cho quý phụ huynh.',consent:'────────── Đồng ý chia sẻ thông tin (tự nguyện) ──────────',student:'Họ tên học sinh: ____________    Khối·Lớp: ____________',
  info:'Thông tin được chia sẻ: nội dung cần thiết cho việc học và hỗ trợ (họ tên, liên lạc chỉ khi thật cần thiết)',recv:'Nơi nhận: ',purpose:'Mục đích: cùng lập kế hoạch hỗ trợ phù hợp với con',keep:'Thời gian lưu giữ: xóa theo quy định của cơ quan khi kết thúc hỗ trợ',agree:'□ Đồng ý   □ Không đồng ý',sign:'Phụ huynh ____________ (ký tên)   Học sinh (từ 14 tuổi) ____________ (ký tên)   Ngày ________',
  org:'Trường (cơ quan) ○○',who:'Người phụ trách ________',tel:'Số điện thoại ________',
  words:{1:'Quan hệ bạn bè và sự an toàn ở trường',2:'Sức khỏe tinh thần và tư vấn',3:'Học tập và việc đi học',4:'Thói quen sinh hoạt lành mạnh',5:'Hỗ trợ và điều kiện cần thiết cho việc học',6:'Hỗ trợ giảm gánh nặng chăm sóc trong gia đình',7:'Hỗ trợ nhu cầu sinh hoạt (bữa ăn, đồ dùng, nhà ở…)',8:'Người lớn đáng tin cậy để trò chuyện và các hoạt động vui vẻ',9:'Sử dụng Internet và điện thoại an toàn'}},
 ru:{title:'Информация для родителей (законных представителей)',hello:o=>'Здравствуйте. Вам пишет '+o+'. Вместе с несколькими учителями мы заботимся о том, чтобы вашему ребёнку было комфортно в школе и в повседневной жизни.',helpIntro:'В последнее время мы подумали, что ребёнку может быть полезна следующая поддержка.',helpNone:'Мы хотели бы вместе с вами поддерживать ребёнка, чтобы у него и дальше всё было хорошо.',
  notJudge:'Это письмо не предназначено для оценки ребёнка или поиска виноватых. Мы хотим сначала выслушать вас и ребёнка, а затем вместе решить, какая помощь нужна.',shareTo:t=>'При необходимости мы также расскажем вам о помощи, которую может оказать '+t+'. Мы передаём сведения другой организации только с вашего согласия (если ребёнку 14 лет или больше — также с согласия самого ребёнка).',shareNone:'Если понадобится помощь другой организации, мы заранее сообщим вам и передадим сведения только с вашего согласия (если ребёнку 14 лет или больше — также с согласия самого ребёнка).',
  noHarm:'Если вы не дадите согласия, это никак не отразится на занятиях ребёнка и на поддержке, которую он получает в школе.',contact:'Если у вас есть вопросы, пожалуйста, свяжитесь с нами по контактам ниже. Встречу мы назначим в удобное для вас время.',consent:'────────── Согласие на передачу сведений (по желанию) ──────────',student:'Имя ученика: ____________    Класс: ____________',
  info:'Передаваемые сведения: то, что нужно для школьной жизни и поддержки (имя и контакты — только при необходимости)',recv:'Получатель: ',purpose:'Цель: вместе спланировать подходящую для ребёнка поддержку',keep:'Срок хранения: после окончания поддержки сведения удаляются по правилам организации',agree:'□ Согласен(на)   □ Не согласен(на)',sign:'Родитель ____________ (подпись)   Ученик (14 лет и старше) ____________ (подпись)   Дата ________',
  org:'Школа (организация) ○○',who:'Ответственное лицо ________',tel:'Телефон ________',
  words:{1:'Отношения с друзьями и безопасность в школе',2:'Психологическое здоровье и консультации',3:'Учёба и посещение школы',4:'Здоровые привычки',5:'Условия и поддержка для учёбы',6:'Помощь, облегчающая нагрузку по уходу в семье',7:'Помощь в повседневных нуждах (питание, вещи, жильё и т. п.)',8:'Взрослый, которому можно доверять, и интересные занятия',9:'Безопасное использование интернета и телефона'}},
 ja:{title:'保護者の皆さまへのご案内',hello:o=>'こんにちは。'+o+'です。私たちは、お子さまが学校や生活の中で安心して過ごせるよう、複数の先生と一緒に見守っています。',helpIntro:'最近、お子さまに次のようなサポートがあるとよいと考えました。',helpNone:'お子さまがこれからも元気に過ごせるよう、一緒に見守っていきたいと考えています。',
  notJudge:'このご案内は、お子さまを評価したり、責めたりするためのものではありません。まず保護者の皆さまとお子さまのお考えを伺い、必要なサポートを一緒に決めたいと考えています。',shareTo:t=>'必要に応じて、'+t+'によるサポートについてもご案内します。他の機関と情報を共有するのは、保護者の皆さま（14歳以上の場合はお子さま本人も）が同意された場合のみです。',shareNone:'他の機関のサポートが必要な場合は事前にお知らせし、保護者の皆さま（14歳以上の場合はお子さま本人も）が同意された場合のみ情報を共有します。',
  noHarm:'同意されなくても、お子さまが学校で受ける授業やサポートに不利益が生じることは一切ありません。',contact:'ご不明な点がございましたら、下記までお気軽にご連絡ください。面談の日時は、保護者の皆さまのご都合に合わせます。',consent:'────────── 情報共有の同意（任意） ──────────',student:'児童生徒氏名：____________    学年・組：____________',
  info:'共有する情報：学校生活とサポートに必要な内容（氏名・連絡先は必要な場合のみ）',recv:'共有先：',purpose:'共有の目的：お子さまに合ったサポートを一緒に計画するため',keep:'保管期間：サポート終了後、機関の規定に従って削除します',agree:'□ 同意します   □ 同意しません',sign:'保護者 ____________（署名）   生徒（14歳以上）____________（署名）   日付 ________',
  org:'○○学校（機関）',who:'担当者 ________',tel:'連絡先 ________',
  words:{1:'友人関係と学校での安全',2:'心の健康と相談',3:'学習と登校',4:'健康的な生活習慣',5:'学びに必要な配慮とサポート',6:'家庭のケアの負担を軽くするサポート',7:'生活に必要なサポート（食事・物品・住まいなど）',8:'信頼して話せる大人と楽しい活動',9:'インターネット・スマートフォンの安全な使い方'}}
};
function letterText(lang,c){
 const T=PARENT_I18N[lang]||PARENT_I18N.ko,W=T.words||PARENT_WORDS,b=x=>String(x||'').trim();
 const help=[...new Set(c.sel.filter(i=>W[i]).map(i=>W[i]))];
 const org=b(c.org)||T.org,who=b(c.who)||T.who,tel=b(c.tel)||T.tel,to=b(c.to);
 return [T.title,'',T.hello(org),'',help.length?T.helpIntro:T.helpNone,...help.map(h=>'- '+h),'',T.notJudge,'',to?T.shareTo(to):T.shareNone,T.noHarm,'',T.contact,'- '+who+' · '+tel,'',
  T.consent,T.student,T.info,T.recv+(to||'____________'),T.purpose,T.keep,T.agree,T.sign].join('\n');
}
function parentLetter(p,R,state){
 const st=state||{},a=(p&&p.answers)||[],ex=(p.explicit||[]),why=[],warn=[];
 const v=n=>a[n-1];
 if(isNum(v(1))&&v(1)>=1)why.push('1번 보호자에 의한 위해 응답이 있습니다.');
 if(isNum(v(2))&&v(2)>=1)why.push('2번 방임 응답이 있습니다.');
 if(v(1)==='unknown'||v(1)==null||v(2)==='unknown'||v(2)==null)why.push('1번·2번(보호자 위해·방임)이 아직 확인되지 않았습니다. 확인한 뒤에 다시 보세요.');
 if(ex.length)why.push('긴급 안전확인이 체크되어 있습니다: '+ex.join(' / '));
 const ns=(R&&R.narrSafety)||[];if(ns.some(x=>/보호자|방임|학대/.test(x)))why.push('서술기록에 보호자 위해·방임 단서가 있습니다.');
 if(isNum(v(17))&&v(17)>=3)warn.push('가족관계·양육 스트레스가 높게 응답되었습니다. 보호자에게 보내기 전에 학생과 먼저 이야기해 보세요.');
 if(isNum(v(7))&&v(7)>=1)warn.push('자해·죽음 관련 안전 응답이 있습니다. 보호자 연락은 이 안내문보다 먼저 기관 절차에 따라 전화·면담으로 합니다.');
 if(isNum(v(25))&&v(25)>=1)warn.push('온라인 성적 요구·성착취 응답이 있습니다. 보호자에게 알리는 방법과 때를 학생과 먼저 정하고, 피해 지원 기관 안내를 함께 합니다.');
 if(isNum(v(18))&&v(18)>=3)warn.push('가족돌봄 책임이 크게 응답되었습니다. 학생을 탓하는 말로 읽히지 않는지 확인하세요.');
 if(why.length)return {blocked:true,why,warn:[],text:''};
 const sel=Array.isArray(st.domains)?st.domains:planDomains(p).defaults||[];
 const help=[...new Set(sel.filter(i=>PARENT_WORDS[i]).map(i=>PARENT_WORDS[i]))];
 const pr=st.parent||{},b=x=>String(x||'').trim(),to=b(st.referTo)||b((st.decision||{}).lead);
 const c={sel,org:pr.org,who:pr.who,tel:pr.tel,to},lang=PARENT_I18N[pr.lang]?pr.lang:'ko';
 const ko=letterText('ko',c),text=lang==='ko'?ko:letterText(lang,c)+(pr.both===false?'':'\n\n────────────── 한국어 (Korean) ──────────────\n\n'+ko);
 return {blocked:false,why:[],warn,help,text,lang,review:lang!=='ko'};
}
function exportState(p,state){
 const st=state||{};
 return {format:'oy-rals-renewal-case',formatVersion:1,savedAt:st.savedAt||'',answers:(p.answers||[]).slice(),explicit:(p.explicit||[]).slice(),
  followups:{...(p.followups||{})},student:{grade:(p.student||{}).grade||'',dong:(p.student||{}).dong||''},
  work:{referMode:st.referMode||'internal',consentOk:!!st.consentOk,chronic:!!st.chronic,chronicNote:st.chronicNote||'',caseCode:st.caseCode||'',existing:st.existing||'',domains:(st.domains||[]).slice(),decision:st.decision||{},links:st.links||{},finalTier:st.finalTier||'',finalWhy:st.finalWhy||'',referTo:st.referTo||'',referAsk:st.referAsk||'',consent:st.consent||'',safetyDone:st.safetyDone||'',scales:st.scales||{},judge:st.judge||{},planEdits:st.planEdits||{},hm:st.hm||{},linkage:st.linkage||{}}};
}
const api=Object.freeze({VERSION,readWork,parentLetter,PARENT_WORDS,PARENT_LANGS,PARENT_I18N,letterText,minutes,minutesText,MIN_NARR,unknownPlan,quick3,ics,dueDate,NAMES,STATUS,AI_PURPOSE,RPT_FIELDS,strengthsOf,aiCheck,readPrev,compare,compareHead,compareText,planDomains,groups,bars,support,safety,candidates,firstLink,core3,map3,cells,aiPrompt,referral,build,exportState,topic});
if(node)module.exports=api;else root.OYRenewal=api;
})(typeof window!=='undefined'?window:globalThis);
