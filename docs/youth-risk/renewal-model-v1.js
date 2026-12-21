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
const VERSION='0.1.0-20261220';
const NAMES=['안정관찰','초기주의','집중지원','다기관 집중개입','최우선 안전대응'];
const STATUS=['추천','문의','접수','이용'];
const isNum=v=>typeof v==='number'&&isFinite(v);
const SAFE=()=>{const k=K();return k&&k.SAFETY_ITEMS?k.SAFETY_ITEMS.slice():[1,2,7,25]};
function topic(n){try{const k=IK(),it=k&&k.item(n);if(it&&it.topic)return it.topic}catch(_){}return n+'번 문항'}
function itemLabel(p,n){const v=(p.answers||[])[n-1];return n+'번 '+topic(n)+' · '+(v==='unknown'||v==null?'미상':v+'점')}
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
  title:t==null?'단계 미확정':t+'단계 '+NAMES[t-1]+(R.provisional?' (잠정)':''),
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
function planDomains(p){try{const a=PL().analyze(p);return {plans:a.plans,defaults:(a.defaultDomains||[]).slice()}}catch(_){return {plans:[],defaults:[]}}}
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
function map3(p,R,g){
 const worry=[...g.explicit.map(x=>'긴급 체크: '+x),...g.now.map(n=>itemLabel(p,n)),...g.act.map(n=>itemLabel(p,n))];
 const good=((R.deep&&R.deep.strengths)||[]).slice(0,4).map(s=>s.label+': '+s.text);
 const need=[];const first=R.deep&&R.deep.summary&&R.deep.summary.first;if(first)need.push(first);
 (R.agenda||[]).forEach(a=>{if(a&&a.t&&!need.includes(a.t))need.push(a.t)});
 return {worry,good,need:need.slice(0,6),unknown:g.unknown.map(n=>itemLabel(p,n))};
}
function cells(R){return (R.cells||[]).map(c=>({key:c.k,name:c.name,value:c.value,why:c.why||''}))}
function aiPrompt(p,R,opt){
 const o=opt||{},a=p.answers||[],sp=support(R),sf=safety(p,R);
 const zero=[],detail=[];
 a.forEach((v,i)=>{const n=i+1;if(isNum(v)&&v===0)zero.push(n);else detail.push('- '+itemLabel(p,n))});
 const L=['[OY-RALS 시범 · AI 요청문] 학생 식별정보 없음. 진단·판정이 아니라 실무 검토 보조용입니다.',
  '안전: '+(sf.state==='now'?'확인 필요(오늘 안)':sf.state==='check'?'안전 문항 미상 · 확인 필요':'안전 문항 응답 없음'),
  '지원 우선순위: '+sp.title+(sp.why?' ('+sp.why+')':''),
  '개입 수준: '+sp.level,
  '0점 문항(번호만): '+(zero.length?zero.join(', '):'없음'),
  '1~4점·미상 문항:',...detail];
 if(o.includeNarrative&&String(p.caseContext||'').trim())L.push('서술기록(작성자가 포함을 선택함):',String(p.caseContext).slice(0,5000));
 L.push('요청: 위 결과로 학교·복지기관이 함께 볼 지원 계획 초안을 써 주세요. 점수와 단계는 바꾸지 말고, 확인되지 않은 사실은 만들지 마세요.');
 return L.join('\n');
}
function referral(p,R,state){
 const st=state||{},g=groups(p),sp=support(R),sf=safety(p,R),to=(st.referTo||'').trim(),ask=(st.referAsk||'').trim();
 const linked=Object.entries(st.links||{}).filter(([,v])=>v&&isNum(v.status)).map(([name,v])=>name+' · '+STATUS[v.status]);
 return ['청소년 위기징후 평가 의뢰 요약 (OY-RALS 시범)',
  '받는 곳: '+(to||'(적어 주세요)'),
  '사례 코드: '+((st.caseCode||'').trim()||'(적어 주세요)')+' · 학생 이름은 적지 않습니다',
  '의뢰 이유: '+(g.act.concat(g.now).map(n=>n+'번 '+topic(n)).join(', ')||'두드러진 어려움 없음'),
  '안전 확인: '+(sf.state==='now'?'안전 신호 있음 · '+(st.safetyDone||'확인 결과를 적어 주세요'):sf.state==='check'?'안전 문항 미상 · 확인 필요':'안전 문항 응답 없음'),
  '지원 우선순위(시스템): '+sp.title+(st.finalTier?' · 실무자 확인: '+st.finalTier:''),
  '요청 사항: '+(ask||'(적어 주세요)'),
  '먼저 맡을 곳: '+(((st.decision||{}).lead)||'(정해 주세요)')+((st.decision||{}).when?' · 다음 확인 '+st.decision.when:''),
  '정보 공유 동의 범위: '+((st.consent||'').trim()||'(확인 필요)'),
  ...(linked.length?['연계 상태: '+linked.join(' / ')]:[]),
  '이 요약은 선별 결과이며 진단·자격 판정이 아닙니다. 서술기록은 넣지 않았습니다.'].join('\n');
}
function build(p,state){
 const R=OD().resolve(p),g=groups(p);
 return {version:VERSION,R,groups:g,bars:bars(R),support:support(R),safety:safety(p,R),core3:core3(p,R),map3:map3(p,R,g),
  cells:cells(R),plan:planDomains(p),firstLink:firstLink(p,state)};
}
function exportState(p,state){
 const st=state||{};
 return {format:'oy-rals-renewal-case',formatVersion:1,savedAt:st.savedAt||'',answers:(p.answers||[]).slice(),explicit:(p.explicit||[]).slice(),
  followups:{...(p.followups||{})},student:{grade:(p.student||{}).grade||'',dong:(p.student||{}).dong||''},
  work:{caseCode:st.caseCode||'',existing:st.existing||'',domains:(st.domains||[]).slice(),decision:st.decision||{},links:st.links||{},finalTier:st.finalTier||'',finalWhy:st.finalWhy||'',referTo:st.referTo||'',referAsk:st.referAsk||'',consent:st.consent||'',safetyDone:st.safetyDone||'',scales:st.scales||{}}};
}
const api=Object.freeze({VERSION,NAMES,STATUS,groups,bars,support,safety,candidates,firstLink,core3,map3,cells,aiPrompt,referral,build,exportState,topic});
if(node)module.exports=api;else root.OYRenewal=api;
})(typeof window!=='undefined'?window:globalThis);
