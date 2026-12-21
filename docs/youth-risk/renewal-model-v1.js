/* OY-RALS 리뉴얼 시범(6화면) 결과 모델 · 2026-12-20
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
const VERSION='0.3.0-20261221';
const NAMES=['안정관찰','초기주의','집중지원','다기관 집중개입','최우선 안전대응'];
const STATUS=['추천','문의','접수','이용'];
const isNum=v=>typeof v==='number'&&isFinite(v);
const SAFE=()=>{const k=K();return k&&k.SAFETY_ITEMS?k.SAFETY_ITEMS.slice():[1,2,7,25]};
function topic(n){try{const k=IK(),it=k&&k.item(n);if(it&&it.topic)return it.topic}catch(_){}return n+'번 문항'}
function itemLabel(p,n){const v=(p.answers||[])[n-1];return n+'번 '+topic(n)+' · '+(v==='unknown'||v==null?'미상':v+'점')}
/* 1화면에서 실무자가 고르는 강점(2026-12-21 지훈 5차). rel은 그 강점과 반대 방향을 묻는 문항이다.
   교차 결과는 보여 주기용이며 점수·판정에 쓰지 않는다. */
const STRENGTHS=[
 {id:'adult',t:'믿고 이야기하는 어른이 있음',rel:[23]},{id:'friend',t:'가까운 친구가 있음',rel:[22,3]},
 {id:'attend',t:'학교에 오려는 마음이 있음',rel:[9,11]},{id:'hobby',t:'좋아하는 활동·취미가 있음',rel:[22,24]},
 {id:'ask',t:'스스로 도움을 청할 수 있음',rel:[23,6]},{id:'carer',t:'보호자가 협조적임',rel:[17,16,1,2]},
 {id:'routine',t:'잠·식사 등 생활 리듬이 있음',rel:[8,16,24]},{id:'learn',t:'배우려는 의욕이 있음',rel:[10,11]},
 {id:'voice',t:'감정을 말로 표현할 수 있음',rel:[6,12]},{id:'service',t:'이미 도움받는 기관이 있음',rel:[23,21]}];
function strengthCross(p,ids){
 const a=p.answers||[];
 return STRENGTHS.filter(x=>(ids||[]).includes(x.id)).map(x=>{
  const vals=x.rel.map(n=>({n,v:a[n-1]})),hi=vals.filter(o=>isNum(o.v)&&o.v>=2),unk=vals.filter(o=>o.v==='unknown'||o.v==null);
  const tone=hi.length?'diff':unk.length?'unk':vals.every(o=>isNum(o.v)&&o.v===0)?'same':'mixed';
  const say={diff:'척도와 다른 신호 · '+hi.map(o=>o.n+'번 '+topic(o.n)+' '+o.v+'점').join(', ')+' · 면담에서 확인',
   unk:'관련 문항 미상('+unk.map(o=>o.n+'번').join(', ')+') · 함께 확인',same:'척도와 같은 방향(관련 문항 0점)',mixed:'관련 문항에 가벼운 어려움(1점)이 함께 있음'}[tone];
  return {id:x.id,t:x.t,tone,say,rel:x.rel.slice()};
 });
}
function groups(p){
 const S=SAFE(),a=p.answers||[],out={now:[],act:[],watch:[],unknown:[],explicit:(p.explicit||[]).slice()};
 a.forEach((v,i)=>{const n=i+1;if(v==='unknown'||v==null){out.unknown.push(n);return}if(!isNum(v)||v<1)return;
  if(S.includes(n))out.now.push(n);else if(v>=3)out.act.push(n);else out.watch.push(n)});
 return out;
}
function bars(R){
 const S=SAFE();
 return ((R.deep&&R.deep.profile)||[]).map(d=>{const max=d.known*4;return {name:d.name,sum:d.sum,max,ratio:max?d.sum/max:null,unknown:(d.unknown||[]).length,
  safety:(d.items||[]).some(n=>S.includes(n)&&(d.positive||[]).includes(n)),label:d.label}});
}
function support(R){
 const t=R.tier;
 return {tier:t,provisional:!!R.provisional,status:t==null?'undetermined':R.provisional?'provisional':'set',
  title:t==null?'단계 미확정'+(R.tierRange?' · 잠정 '+(R.tierRange.lo===R.tierRange.hi?R.tierRange.lo:R.tierRange.lo+'~'+R.tierRange.hi)+'단계':''):t+'단계 '+NAMES[t-1]+(R.provisional?' (잠정)':''),
  range:R.tierRange||null,
  why:(R.cells&&R.cells[2]&&R.cells[2].why)||'',level:R.levelOpen?'미확정 · 잠정 '+R.level.name:R.level.name,
  pending:(R.pending||[]).slice()};
}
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
 return {plans,defaults:order.filter(i=>set.has(i)),engineDefaults:base}}catch(_){return {plans:[],defaults:[],engineDefaults:[]}}}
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
 /* 강점은 실무자가 고른 것 → 서술기록 → 척도 순. 0점(보고 없음)은 강점으로 넣지 않는다. */
 const picked=STRENGTHS.filter(x=>((state||{}).strengths||[]).includes(x.id)).map(x=>'실무자 확인: '+x.t);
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
  form:['## 1. 시작 질문 (관계 맺기, 2개)','## 2. 안전 확인 질문','## 3. 영역별 확인 질문','| 영역 | 질문 | 확인하려는 것 |','|---|---|---|','## 4. 강점·바람을 찾는 질문 (3개)','## 5. 마무리와 다음 약속']}};
function aiPrompt(p,R,opt){
 const o=opt||{},a=p.answers||[],sp=support(R),sf=safety(p,R),g=groups(p),pur=AI_PURPOSE[o.purpose]||AI_PURPOSE.plan,st=o.state||{};
 const zero=[],detail=[];
 a.forEach((v,i)=>{const n=i+1;if(isNum(v)&&v===0)zero.push(n);else detail.push('- '+itemLabel(p,n)+(SAFE().includes(n)?' (안전 문항)':''))});
 const bar=bars(R).map(b=>'- '+b.name+': '+(b.max?b.sum+'/'+b.max:'응답 없음')+(b.unknown?' · 미상 '+b.unknown:'')+' · 가장 높은 문항 '+(b.label||''));
 const {plans}=planDomains(p),doms=(st.domains||[]).map(i=>{const x=plans.find(z=>z.domain.i===i);return x?x.domain.name:''}).filter(Boolean);
 const cross=strengthCross(p,st.strengths||[]);
 const L=['# 역할','당신은 학교와 지역사회가 함께 청소년을 돕는 사례관리를 거드는 사회복지 실무 보조자입니다. 아래 자료는 OY-RALS 25문항 선별평가(0~4점, 미상) 결과이며 학생을 알아볼 수 있는 정보는 뺐습니다.','',
  '# 꼭 지킬 것','- 점수, 단계, 안전 판정을 바꾸거나 새로 매기지 마세요. 아래 값을 그대로 씁니다.','- 진단명, 학대 단정, 원인 단정을 쓰지 마세요. 함께 나타난 응답은 "가설"이라고 적습니다.','- 자료에 없는 사실은 만들지 말고 "확인 필요"라고 적습니다.','- 0점은 "어려움 보고 없음"이지 강점이 아닙니다. 강점은 아래 [강점]에 있는 것만 씁니다.','- 미상 문항은 0점으로 보지 말고 확인할 일로 둡니다.',...(sf.state==='now'?['- 안전 신호가 있으니 답의 맨 앞에 오늘 할 안전 조치(직접 안전 면담, 보호자·전문기관 연결, 급하면 112·119)를 둡니다.']:[]),'',
  '# 사례 자료',
  '[안전] '+(sf.state==='now'?'안전 신호 있음 · 오늘 확인 필요'+(sf.first?' · '+sf.first:''):sf.state==='check'?'안전 문항 미상('+sf.open.join('·')+'번) · 확인 필요':'안전 문항 4개 모두 0점'),
  '[지원 우선순위] '+sp.title+(sp.why?' ('+sp.why+')':''),'[개입 수준] '+sp.level,
  ...(R.lead?['[진행 제안] '+R.lead+(R.pathway?' · '+R.pathway:'')]:[]),
  '[영역별 응답 합계]',...bar,
  '[1~4점·미상 문항]',...(detail.length?detail:['- 없음']),
  '[0점 문항 번호] '+(zero.length?zero.join(', '):'없음'),
  ...(g.unknown.length?['[미상] '+g.unknown.join(', ')+'번 · 확인 전']:[]),
  ...(doms.length?['[실무자가 먼저 다룰 영역] '+doms.join(', ')]:[]),
  ...(cross.length?['[강점 · 실무자 확인]',...cross.map(c=>'- '+c.t+' → '+c.say)]:['[강점] 실무자가 고른 강점 없음']),
  ...((st.existing||'').trim()?['[이미 다니는 기관] '+st.existing.trim()]:[]),
  ...(st.chronic?['[지속 기간] 6개월 이상 이어진 어려움 (실무자 확인)'+((st.chronicNote||'').trim()?' · '+st.chronicNote.trim():'')+' · 단계는 바꾸지 말고 장기 계획에 반영']:[]),
  ...(o.includeNarrative&&String(p.caseContext||'').trim()?['[서술기록 · 작성자가 포함을 선택함]',String(p.caseContext).slice(0,5000)]:[]),'',
  '# 해 줄 일 · '+pur.name,...pur.ask.map(x=>'- '+x),'',
  '# 답 형식 (아래 제목과 표를 그대로 쓰고, 한국어로 답하세요)',...pur.form];
 return L.join('\n');
}
/* AI 답 붙여넣기: 화면 판정과 다른 단계 숫자를 쓰면 알려 준다. */
function aiCheck(text,R){
 const t=String(text||''),warn=[],tier=R.tier;
 const nums=[...new Set((t.match(/([1-5])\s*단계/g)||[]).map(x=>+x[0]))];
 if(tier==null&&nums.length)warn.push('화면 판정은 미상이 남아 단계 미확정입니다'+(R.tierRange?'(잠정 '+R.tierRange.lo+'~'+R.tierRange.hi+'단계)':'')+'. AI 답의 '+nums.join('·')+'단계를 확정 판정으로 쓰지 마세요.');
 if(tier!=null&&nums.some(n=>n!==tier))warn.push('AI 답에 화면 판정('+tier+'단계)과 다른 단계('+nums.filter(n=>n!==tier).join('·')+'단계)가 있습니다. 화면 판정을 따릅니다.');
 if(/진단|장애가 있|우울증이|학대(했|를 당했)/.test(t))warn.push('진단·학대를 단정하는 표현이 있는지 확인해 주세요.');
 return warn;
}
/* 의뢰서 두 갈래(2026-12-21 6차): 내부 연계(같은 기관 안 다른 팀)와 외부 의뢰(다른 기관).
   외부로 나가는 의뢰서는 꼭 필요한 정보만 담는다. 판정 기록(평가자·검토자 직위)과 내부 담당 배정은 빼고,
   동의 확인 전이면 맨 위에 보내기 전 확인 줄을 둔다. 아동학대·긴급 위기는 동의와 관계없이 신고·보호 절차. */
function referral(p,R,state){
 const st=state||{},g=groups(p),sp=support(R),sf=safety(p,R),to=(st.referTo||'').trim(),ask=(st.referAsk||'').trim();
 const linked=Object.entries(st.links||{}).filter(([,v])=>v&&isNum(v.status)).map(([name,v])=>name+' · '+STATUS[v.status]);
 const ext=st.referMode==='external',consentOk=!!st.consentOk;
 const head=ext?'청소년 위기징후 평가 외부 의뢰 요약 (OY-RALS 시범)':'청소년 위기징후 평가 내부 연계 요청 (OY-RALS 시범)';
 const gate=ext&&!consentOk?[sf.state==='now'?'보내기 전 확인: 안전 신호가 있어 신고·보호 절차는 동의와 관계없이 먼저 진행합니다. 그 밖의 정보 공유는 동의 범위를 확인하세요.':'보내기 전 확인: 학생·보호자 정보 공유 동의를 아직 확인하지 않았습니다. 동의를 받은 뒤 보내세요.']:[];
 const chronic=st.chronic?['지속 기간: 6개월 이상 이어진 어려움 (실무자 확인)'+((st.chronicNote||'').trim()?' · '+st.chronicNote.trim():'')]:[];
 return [head,...gate,
  '받는 곳: '+(to||(ext?'(받는 기관을 적어 주세요)':'(받는 팀을 적어 주세요)')),
  '사례 코드: '+((st.caseCode||'').trim()||'(적어 주세요)')+' · 학생 이름은 적지 않습니다',
  '의뢰 이유: '+(g.now.map(n=>n+'번 '+topic(n)+'(안전)').concat(g.act.map(n=>n+'번 '+topic(n))).join(', ')||'두드러진 어려움 없음'),
  ...(g.unknown.length?['확인 전(미상): '+g.unknown.map(n=>n+'번').join(', ')]:[]),
  ...((st.strengths||[]).length?['강점(실무자 확인): '+STRENGTHS.filter(x=>st.strengths.includes(x.id)).map(x=>x.t).join(', ')]:[]),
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
 return {version:VERSION,R,groups:g,bars:bars(R),support:support(R),safety:safety(p,R),core3:core3(p,R),map3:map3(p,R,g,state),
  cells:cells(R),plan:planDomains(p),firstLink:firstLink(p,state),strengths:strengthCross(p,(state||{}).strengths||[])};
}
function exportState(p,state){
 const st=state||{};
 return {format:'oy-rals-renewal-case',formatVersion:1,savedAt:st.savedAt||'',answers:(p.answers||[]).slice(),explicit:(p.explicit||[]).slice(),
  followups:{...(p.followups||{})},student:{grade:(p.student||{}).grade||'',dong:(p.student||{}).dong||''},
  work:{referMode:st.referMode||'internal',consentOk:!!st.consentOk,chronic:!!st.chronic,chronicNote:st.chronicNote||'',caseCode:st.caseCode||'',existing:st.existing||'',domains:(st.domains||[]).slice(),decision:st.decision||{},links:st.links||{},finalTier:st.finalTier||'',finalWhy:st.finalWhy||'',referTo:st.referTo||'',referAsk:st.referAsk||'',consent:st.consent||'',safetyDone:st.safetyDone||'',scales:st.scales||{},judge:st.judge||{},planEdits:st.planEdits||{},hm:st.hm||{}}};
}
const api=Object.freeze({VERSION,NAMES,STATUS,STRENGTHS,AI_PURPOSE,strengthCross,aiCheck,planDomains,groups,bars,support,safety,candidates,firstLink,core3,map3,cells,aiPrompt,referral,build,exportState,topic});
if(node)module.exports=api;else root.OYRenewal=api;
})(typeof window!=='undefined'?window:globalThis);
