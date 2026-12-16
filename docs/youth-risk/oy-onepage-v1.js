/* OY-RALS 핵심 결과 1장 v1 — 평가를 마치면 여섯 칸(01 안전 확인 결과·02 지원 우선순위·03 척도·04 서술기록·05 통합 사정·06 역할 및 지원사항, 2026-11-25 개편)으로 한 장만 먼저 보여 주고,
   척도 해석·서술기록 분석·통합 사정의견은 「자세히 보기」 아래로 접는다(문시중 교사 의견 2026-10-28: 결과가 너무 많다, 이걸 다 해야 하나).
   판정은 07 최종 보고서와 같은 값(OYFinalReport.model → OYDecision.forPayload)만 읽고 다시 계산하지 않는다. 서술 원문은 쓰지 않는다.
   역할(oy-prefs OYRole)에 따라 '다음 할 일'과 '이 역할은 여기까지'만 바뀐다. 다른 역할 메뉴는 숨기지 않고 연하게 보인다. */
(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const VERSION='2.0.0-six-20261125';
const need=(n,g)=>node?require('./'+n):root[g];
const FR=()=>need('oy-final-report-v1.js','OYFinalReport');
const LIB=()=>{try{return need('oy-scale-library-v1.js','OYScaleLibrary')}catch(_){return null}};
const SC=()=>{try{return need('oy-safety-contacts-v1.js','OYSafetyContacts')}catch(_){return null}};
const OBS=()=>{try{return need('oy-perspective-v1.js','OYPerspective').OBS||{}}catch(_){return {}}};
const IK=()=>{try{return need('oy-item-knowledge-v1.js','OYItemKnowledge')}catch(_){return null}};
const NI=()=>{try{return need('oy-narrative-interpretation-v1.js','OYNarrativeInterpretation')}catch(_){return null}};
/* 01 칸 근거가 '7번 응답'처럼 번호만 있으면 읽는 사람이 무엇에 대한 응답인지 알 수 없다(2026-11-16 검수). 번호 옆에 문항 주제를 붙인다. 판정 값은 그대로. */
function safetyNames(R){
  const K=IK();if(!K||!K.item)return '';
  const pos=(R&&R.safetyPos)||[],open=(R&&R.safetyOpen)||[];
  const nm=n=>{try{return n+'번 '+K.item(n).topic}catch(_){return ''}};
  const a=pos.map(nm).filter(Boolean),b=pos.length?[]:open.map(nm).filter(Boolean);
  return a.length?a.join(' · '):b.length?'미상: '+b.join(' · '):'';
}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NAMES=['안정관찰','초기주의','집중지원','다기관 집중개입','최우선 안전대응'];
const dots=v=>'<span class="oy1-dots" role="img" aria-label="가장 높은 문항 '+v+'점">'+[1,2,3,4].map(k=>'<i class="'+(k<=v?'f':'')+'"></i>').join('')+'</span>';

/* 역할별 범위. steps는 상단 메뉴 data-oy-step 값(0=01 선별평가, 1=02 척도분석, 9=03 서술기록 분석, 10=04 통합사정, 2=05 지역자원연계, 06 기관별 개입방안: 6=학교·8=교육지원청·3=복지관·기관, 7=07 최종보고서). */
const SCOPE={
  teacher:{name:'담임교사',steps:['0','1','9','10','2','6'],end:'담임교사는 학생의 변화를 가장 먼저 알아차리고 연결하는 역할입니다. 이 한 장을 교육복지사(또는 Wee클래스)에게 전해 주시면 이후 지원은 학교와 기관이 함께 이어 갑니다. 가까운 기관은 05 지역자원연계에서 볼 수 있습니다.'},
  edu:{name:'교육복지사',steps:['0','1','9','10','2','6','8'],end:'교육복지사는 학교 안 지원을 정하고 학교 밖 기관과 잇는 역할입니다. 02~04 결과와 06 기관별 개입방안의 학교·교육지원청 탭을 중심으로 보고, 학교 밖 자원은 05 지역자원연계에서 찾습니다.'},
  team:{name:'학맞통 지원팀',steps:['0','1','9','10','6','8','7'],end:'학맞통 지원팀은 학교 안 논의에서 지원 계획과 맡을 기관을 정하는 역할입니다. 이 한 장과 06 기관별 개입방안의 교육지원청 탭, 07 최종보고서를 회의 자료로 쓰고, 근거가 더 필요하면 02 척도분석과 03 서술기록 분석을 엽니다.'},
  cwc:{name:'사회복지관 실무자',steps:['0','1','9','10','2','3','7'],end:'사회복지관은 사정부터 계획·보고서까지 사례를 이끄는 역할입니다. 01부터 07까지 전체 흐름을 쓰고, 이 한 장은 사례회의 첫 장으로 씁니다.'},
  child:{name:'아동·가족기관 실무자',steps:['0','1','9','10','2','3','7'],end:'아동·가족기관은 가족과 돌봄 영역의 전문 지원을 맡는 역할입니다. 01부터 07까지 전체 흐름을 쓰고, 이 한 장은 사례회의 첫 장으로 씁니다.'},
  admin:{name:'행정복지센터 실무자',steps:['0','1','9','10','2','3','7'],end:'행정복지센터는 공공 급여·서비스를 확인하고 연결하는 역할입니다. 02~04 결과와 05 지역자원연계, 06 기관별 개입방안의 복지관·기관 탭(행정복지센터 역할)을 봅니다.'}
};
/* 2026-11-25 지훈: 한 장은 담임교사 관점으로 먼저 연다. 다른 역할을 누르면 바로 그 관점으로 바뀐다. 역할은 여전히 저장하지 않는다. */
const DEFAULT_ROLE='teacher';
const roleNow=()=>{try{return (root.OYRole&&root.OYRole.current())||DEFAULT_ROLE}catch(_){return DEFAULT_ROLE}};

/* 한 장에 들어갈 값. p는 평가 결과(payload), role은 역할 id. */
function model(p,role){
  const k=FR().model(p,{includeNarrative:false});
  const ans=p.answers||[];
  const unknown=ans.filter(v=>v==='unknown'||v==null).length;
  const prof=(k.profile||[]).filter(d=>(d.peak||0)>=2).sort((a,b)=>(b.peak||0)-(a.peak||0)).slice(0,3).map(d=>({t:d.name,v:d.peak||0,label:d.label||''}));
  const hard=prof.length?prof:k.keys.filter(x=>x.v>0).map(x=>({t:x.t,v:x.v,label:''}));
  const safetyTone=k.urgent?'r':k.safety.tone==='check'?'c':'ok';
  const sel=k.R.selection||{};
  const steps=nextSteps(k,role,unknown,sel);
  const teach=extras(k,ans,role);
  const narrNote=narrNoteOf(k);
  /* 2026-11-03 검수 P1: 서술 안전 단서와 같은 주제 문항 0점이 어긋나면 모든 역할판 01에 판정 사슬 안건과 같은 문장을 싣는다(05와 같은 문장). */
  const mismatchNote=((k.R&&k.R.agenda)||[]).filter(a=>a.k==='mismatch').map(a=>a.t)[0]||'';
  /* 안전 유형별 오늘 연락처(가상 1,200사례 P1-3): 서술에만 안전 단서가 있어 척도 영역이 비어도 연락할 곳이 보이게 한다. */
  const contacts=safetyTone==='ok'?[]:((SC()&&SC().fromChain(k.R,(Array.isArray(p.explicit)?p.explicit:[]).concat((p.followups||{})[4]==='yes'?['강요·협박·착취']:[])))||[]).slice(0,2);
  const narr=narrOf(p,k),integ=integOf(k);
  return {k,role,narr,integ,contacts,safetyNames:safetyNames(k.R),scope:SCOPE[role]||null,unknown,hard,safetyTone,steps,teach,narrNote,mismatchNote,tier:k.tier,tierName:k.tierName,tierWhy:k.tierWhy,provisional:!!k.R.provisional};
}
/* 04 서술기록 칸: 원문은 쓰지 않고 분석 결과(문장 수·출처·생활 주제·안전 단서·척도 대조)만 옮긴다. */
function narrOf(p,k){
  const R=k.R||{},safe=(R.narrSafety||[]).slice(0,3),zero=(R.narrZero||[]).map(z=>z.item+'번 '+z.topic).slice(0,2);
  if(!k.hasNarr)return {present:false,safe,zero};
  let g=null;try{const N=NI();g=N&&N.narrative?N.narrative(p).glance:null}catch(_){g=null}
  return {present:true,sentences:g?g.sentences:0,sources:g?g.sources.slice(0,3):[],themes:g?g.themes.slice(0,3):[],fit:g?g.fit:'',safe,zero};
}
/* 05 통합 사정 칸: 판정 사슬 ④⑤⑥(개입 수준·통합사례관리·진행체계)을 그대로 옮긴다. 07 최종 보고서와 같은 값. */
function integOf(k){
  const R=k.R||{},sel=R.selection||{};
  return {level:R.levelOpen?'개입 수준 미확정':((R.level||{}).name||'—'),levelOpen:!!R.levelOpen,sel:selName(sel),met:sel.status==='met',lead:k.lead||'',path:k.path||''};
}
/* 역할별로 한 장을 채우는 추천 항목. 모두 척도 응답·판정 사슬·해석에서 나오며 서술 원문은 쓰지 않는다.
   블록: {h 제목, li 목록 | p 문단, tip 작은 안내, cls}. 마지막은 그 역할이 손으로 적는 메모 칸. */
const first=t=>String(t||'').split(/(?<=다\.)\s+/)[0];
const roleItems=(d,name)=>(((d.roles||[]).find(r=>r.role===name)||{}).items||[]).slice(0,3);
function extras(k,ans,role){
  if(!SCOPE[role])return null;
  const d=k.R.deep||{},I=k.R.integrated||{},O=OBS(),sel=k.R.selection||{};
  const watch=ans.map((v,i)=>({n:i+1,v})).filter(x=>Number.isInteger(x.v)&&x.v>=2&&O[x.n]).sort((a,b)=>b.v-a.v).slice(0,5).map(x=>O[x.n]);
  /* 척도에서 나오는 '강점'은 모두 '어려움이 보고되지 않았습니다' 문장이라 버팀목이 아니다(무작위 500사례 P1-5).
     미상이 없을 때만 '응답상 어려움이 없던 영역'으로 이름만 한 줄 보이고, 미상이 있으면 뺀다. */
  const unknownN=ans.filter(v=>v==='unknown'||v==null).length;
  const quiet=(k.strengths||[]).filter(x=>/보고되지 않았/.test(x.text||'')).map(x=>x.label);
  const real=(k.strengths||[]).filter(x=>!/보고되지 않았/.test(x.text||'')).slice(0,2).map(x=>x.label+' · '+first(x.text));
  const strengths=real.length?real:(!unknownN&&quiet.length?[quiet.slice(0,4).join('·')+' (응답상 어려움 없음. 지원이 필요 없다는 뜻은 아닙니다)']:[]);
  const strengthH=real.length?'이 학생의 버팀목':'응답상 어려움이 없던 영역';
  /* 1단계이고 2점 이상 영역도 오늘 확인할 것도 없으면 기관 목록은 싣지 않는다(P1-6). */
  const calm=(k.tier===1)&&!m_hard(k)&&!k.urgent&&!needToday(k);
  const near=calm?[]:(k.resources||[]).slice(0,3).map(r=>({b:r.name,t:r.service,s:r.domain}));
  const hardNames=(k.profile||[]).filter(x=>(x.peak||0)>=2).map(x=>x.name);
  const scales=scalesFor(k,hardNames);
  /* 학년 한 줄(G6): 05 보고서와 같은 학년 해석에서 첫 문장만. 판정은 바꾸지 않는다. */
  const g=k.grade,gradeLead=g?g.short+' · '+String(g.band||'').split(' · ').pop()+': '+first(((g.readings||[])[0]||{}).text||('이 시기의 핵심 과업은 '+(g.tasks||[]).slice(0,2).join(', ')+'입니다.')):'';
  const qs=all=>(I.questions||[]).filter(q=>all||q.why!=='안전 확인').slice(0,all?3:2).map(q=>'“'+q.q+'”');
  const meet=[...k.agenda.map(a=>a.t),...(k.meet||[])].slice(0,4);
  const stops=(k.stops||[]).map(st=>st.h+' · '+(((st.rows||[])[0]||{}).what||'')).filter(t=>!/ · $/.test(t)).slice(0,4);
  const goals=(k.goals||[]).slice(0,3).map(g=>g.topic+' → '+g.target);
  /* 보호자 문장은 자르지 않는다. 둘째 문장이 '보호자에게 먼저 연락하지 않고…' 같은 핵심 지시일 때가 많다(무작위 500사례 2026-10-29). */
  const fam=String(k.family||'').trim();
  const B=[];const add=(h,o)=>{if((o.li&&o.li.length)||o.p||o.near&&o.near.length||o.scales&&o.scales.length)B.push({h,...o})};
  /* 2026-11-24 학맞통 연계: 교육복지사·학맞통 지원팀 한 장에 연계 층과 첫 할 일 한 블록(04 학교 지원에 전체). */
  const addSchoolLink=()=>{try{const L=root.OYSchoolLink;if(!L)return;const m=L.build({answers:ans},k.R);B.push({h:'학맞통 연계 경로',li:[m.head,m.first,...(m.reasons.length?['교육지원청 센터 요청 사유: '+m.reasons.join(' · ')]:[])],tip:'단계별 담당과 지원 종류는 06 기관별 개입방안의 학교·교육지원청 화면 첫머리에 있습니다. 대상 선정은 학교장이 합니다.'})}catch(_){}};
  const scaleTip='추가 자료 · 척도 자료실에서 개요와 공식 배포처를 봅니다. 척도 점수는 OY-RALS 판정에 더하지 않습니다.';
  const addScales=()=>add('더 확인해 볼 척도',{scales,p:scales.length?'':'현재 결과와 학교급에 맞춰 제안할 추가 척도가 없습니다. 필요하면 척도 자료실을 살펴보세요.',tip:scaleTip,library:true});
  const nearTip='연결은 담당자와 함께 정합니다. 05 지역자원 지도에서 더 볼 수 있습니다.';
  if(role==='teacher'){
    const care=['어려움을 반 친구들 앞에서 지적하거나 묻지 않습니다.','원인(학대·방임 등)을 짐작해 학생이나 보호자에게 캐묻지 않습니다. 본 것만 적습니다.'];
    if(k.urgent)care.unshift('비밀로 해 달라는 부탁에는 "너를 지키려면 도와줄 선생님께 알려야 해"라고 말하고 약속하지 않습니다.');
    else if(needToday(k))care.unshift((checkWhat(k)||'현재 안전')+'은 담임이 캐묻지 말고 교육복지사·상담교사가 직접 확인하도록 오늘 넘깁니다.');
    B.push({h:'교실에서 살펴볼 모습',lead:gradeLead,li:watch,tip:watch.length?'언제·어떤 수업에서 봤는지 날짜와 함께 사실만 짧게 적어 두면 교육복지사에게 큰 도움이 됩니다.':'',p:watch.length?'':'2점 이상 응답이 없어 따로 살필 모습은 없습니다. 평소처럼 지켜봅니다.'});
    add('수업·생활에서 도울 수 있는 것',{li:roleItems(d,'교사')});
    add('학생에게 이렇게 물어보세요',{li:k.urgent?[]:qs(false),tip:'대답을 재촉하지 않고, 말해 준 것에 고맙다고 해 주세요.'});
    B.push({h:'조심할 점',li:care.slice(0,3),cls:'oy1-care'});
    add('보호자와 이야기할 때',{p:fam});
    add(strengthH,{li:strengths});
    addScales();
    add('가까운 지역 기관',{near,tip:nearTip});
    return {title:'담임교사가 알아 두면 좋은 것',blocks:B,memo:['교육복지사에게 전할 메모','예: 3주째 월요일 1교시에 자주 졸고, 준비물을 자주 빠뜨림. 이름·서술기록은 쓰지 않습니다.']};
  }
  if(role==='edu'){
    add('학교 안에서 할 지원',{li:roleItems(d,'교육복지사')});
    add('담임교사에게 부탁할 관찰',{li:watch.slice(0,4),tip:'06 기관별 개입방안 · 학교의 「2주 관찰 기록지」로 함께 적습니다.'});
    add('학생 면담에서 물을 것',{li:qs(true)});
    addScales();
    addSchoolLink();
    B.push({h:'학맞통·통합사례관리 판단',li:[selName(sel)+' · '+(sel.why||''),sel.systems&&sel.systems.length?'함께 필요한 개입체계: '+sel.systems.join(', '):'학교 안 지원으로 시작합니다.','주관 제안: '+k.lead],cls:sel.status==='met'?'':'oy1-care'});
    add('보호자 연락',{p:fam,tip:'학생맞춤통합지원은 학생·보호자 동의가 필요합니다.'});
    add(strengthH,{li:strengths});
    add('가까운 지역 기관',{near,tip:nearTip});
    return {title:'교육복지사가 챙길 것',blocks:B,memo:['사례회의에 올릴 메모','예: 담임 2주 관찰 결과, 보호자 상담 일정, 학교 안에서 이미 한 지원.']};
  }
  if(role==='team'){
    B.push({h:'판정 한눈에',li:k.cells.map(c=>c.name+': '+c.value)});
    addSchoolLink();
    add('사례회의에서 정할 것',{li:meet,cls:'oy1-care'});
    B.push({h:'누가 맡나',li:['주관 제안: '+k.lead,...(k.parts.length?['함께: '+k.parts.join(', ')]:[]),...(k.cands.length?['문의할 곳: '+k.cands.map(c=>c.s).join(', ')]:[])]});
    add('시기별 계획',{li:stops});
    add('지원 목표',{li:goals});
    add('보호자 동의·연락',{p:fam,tip:'학생맞춤통합지원은 학생·보호자 동의가 필요합니다.'});
    add(strengthH,{li:strengths});
    addScales();
    return {title:'학맞통 지원팀 사례회의 준비',blocks:B,memo:['회의 메모','예: 선정 여부, 맡을 기관과 담당자, 다음 점검일.']};
  }
  /* 사회복지관·아동가족기관·행정복지센터: 같은 사례관리 항목 위에 역할마다 다른 첫 블록을 둔다(무작위 500사례 P1-4·G4). */
  const own=agencyOwn(role,k,sel,hardNames);if(own)B.push(own);
  add('기관이 할 일',{li:roleItems(d,'사례관리자')});
  B.push({h:'개입 수준',li:[k.level.name,...[k.level.contact,k.level.meeting].filter(Boolean)]});
  B.push({h:'통합사례관리 선정',li:[selName(sel),sel.why||''].filter(Boolean),cls:sel.status==='met'?'':'oy1-care'});
  add('사례회의에서 정할 것',{li:meet,cls:'oy1-care'});
  add('시기별 계획',{li:stops});
  add('지원 목표',{li:goals});
  add('가족과 함께하기',{p:fam});
  addScales();
  add('연계 후보 기관',{near,tip:nearTip});
  return {title:SCOPE[role].name+' 실무 정리',blocks:B,memo:['사례 메모','예: 초기상담 일정, 확인할 급여·서비스, 협력 기관 담당자.']};
}
/* 결과 → 척도 자료실 연결(G5). 2점 이상 영역마다 더 확인해 볼 공개 척도 1~2개, 학교급에 맞는 것만. 정서는 초등용 RCADS·SCARED도 둔다(PHQ·GAD-7은 중·고). */
const SCALE_BY={'자해·정서·정신건강':['phq','gad7','rcads','scared'],'디지털·온라인 안전':['smart'],'가족·돌봄':['maca'],'행동·건강 안전':['crafft'],'학습·출결':['basic'],'관계·지지체계':['cyrm'],'학교폭력·또래 안전':['sdq'],'아동학대·보호':['cries']};
function scalesFor(k,hard){
  const L=LIB();if(!L||!L.SCALES)return [];
  const lv=k.grade&&L.levelOf?L.levelOf(k.grade.short||k.grade.label||''):'';
  const ids=[];if((k.R.narrSafety||[]).length||k.urgent||k.safety.tone==='check')ids.push('asq');
  hard.forEach(n=>(SCALE_BY[n]||[]).forEach(id=>{if(ids.indexOf(id)<0)ids.push(id)}));
  return ids.map(id=>L.SCALES.find(x=>x.id===id)).filter(x=>x&&(!lv||x.levels.indexOf(lv)>=0)).slice(0,3).map(x=>({id:x.id,b:x.name,t:x.short}));
}
/* 역할별 첫 블록. 어려움 영역 이름(2점 이상)에 따라 확인할 제도·지원을 고른다. 대상 여부는 담당자가 확인한다. */
function agencyOwn(role,k,sel,hard){
  const has=n=>hard.indexOf(n)>=0,L=[];
  const abuse=has('아동학대·보호')||(k.R.narrSafety||[]).length>0;
  if(role==='admin'){
    if(abuse)L.push('학대·안전 문제는 행정복지센터가 혼자 판단하지 않고 아동보호 담당(시군구 아동학대전담공무원)과 함께합니다.');
    if(has('경제·주거'))L.push('국민기초생활보장(생계·주거·교육급여) 수급 여부와 신청 가능성','긴급복지지원: 갑작스러운 위기 사유가 있으면 생계·주거 지원');
    if(has('가족·돌봄'))L.push('한부모가족 지원·아이돌봄서비스 등 돌봄 지원 대상 여부');
    if(has('장애·발달 및 접근성'))L.push('장애인 등록·발달재활서비스 등 장애 관련 지원');
    if(has('학습·출결')&&!has('경제·주거'))L.push('교육급여·교육비 지원 대상 여부');
    L.push('위기가구 맞춤형 복지 상담(찾아가는 보건복지 상담)으로 가구 전체 욕구 확인');
    return {h:'확인할 공공급여·서비스',li:L.slice(0,4),tip:'대상 여부와 신청 조건은 담당 공무원이 확인합니다.'};
  }
  if(role==='child'){
    if(abuse)L.push('학대가 의심되면 아동보호전문기관·아동학대전담공무원과 역할을 나눕니다. 신고의무를 먼저 확인합니다.');
    if(has('가족·돌봄'))L.push('방과 후 돌봄 공백(지역아동센터·다함께돌봄 등)이 있는지 확인','보호자 양육 부담과 가족 관계를 가족상담·부모교육으로 지원');
    if(has('경제·주거'))L.push('가구의 경제·주거 어려움은 행정복지센터와 함께 확인');
    if(has('관계·지지체계'))L.push('학생 곁에 있을 믿을 어른(멘토·돌봄 교사) 연결');
    L.push('보호자와 처음 만날 때 가족이 원하는 도움부터 묻습니다.');
    return {h:'돌봄·가족 지원에서 볼 것',li:L.slice(0,4)};
  }
  if(role==='cwc'){
    const multi=sel.status==='met'||sel.status==='review';
    const mine=/복지관/.test(String(k.lead||''));
    L.push(!multi?'지금은 한 기관 지원으로 시작하고, 어려움이 늘면 통합사례관리를 다시 판단합니다.':mine?'2개 이상 기관의 개입이 필요하고 복지관 주관이 제안됩니다. 주관 여부를 사례회의에서 확정합니다.':'2개 이상 기관의 개입이 필요하지만 주관 제안은 다른 기관입니다. 복지관은 함께하는 기관으로 맡을 일을 정합니다.');
    L.push('주관 제안: '+k.lead+((k.parts||[]).length?' · 함께: '+k.parts.join(', '):''));
    if(multi&&mine)L.push('주관을 맡으면 초기상담 → 사례회의 소집 → 기관별 역할 나누기 순서로 갑니다.');
    return {h:'통합사례관리 주관 판단',li:L};
  }
  return null;
}
/* 서술기록이 있는데 시스템이 읽은 안전 단서가 없으면 그렇다고 적는다. 사전이 모르는 말투의 위험은 작성자만 안다. */
function narrNoteOf(k){
  const R=k.R||{};
  if(!k.hasNarr||k.urgent||(R.narrSafety||[]).length||((R.five||{}).immediate||[]).length)return '';
  return '서술기록이 있습니다. 시스템이 서술에서 읽은 안전 단서는 0개입니다. 서술에 적은 위험(성적 위해·자해 흔적·가출 등)은 작성자가 직접 판단해 교육복지사에게 오늘 알려 주세요.';
}
/* 받침(ㄹ 제외)이 있으면 '으로'. 판정 문구를 문장 안에 넣을 때 쓴다. */
const ro=w=>{w=String(w);const c=w.slice(-1).charCodeAt(0)-0xAC00,f=c>=0&&c<11172?c%28:0;return w+(f&&f!==8?'으로':'로')};
const selName=sel=>(sel.label||'')+(sel.provisional&&sel.status==='met'?' (잠정)':'');
const m_hard=k=>(k.profile||[]).some(d=>(d.peak||0)>=2);
/* 척도 안전 응답은 없지만 오늘 확인할 것(서술 안전 단서·추가확인·안전 문항 미상). 4단계 이상이면 이유가 없어도 오늘 알린다. */
function checkWhat(k){
  const R=k.R||{},w=[];
  if((R.narrSafety||[]).length)w.push('서술에 나온 '+R.narrSafety.slice(0,2).join('·')+' 단서');
  if((R.pending||[]).length)w.push(R.pending.map(n=>n+'번').join('·')+' 추가확인');
  if((R.safetyOpen||[]).length)w.push('미상인 안전 문항('+R.safetyOpen.map(n=>n+'번').join('·')+')');
  return w.join(', ');
}
const needToday=k=>!k.urgent&&(k.safety.tone==='check'||(k.tier||0)>=4);
function nextSteps(k,role,unknown,sel){
  const S=[],multi=sel.status==='met'||sel.status==='review';
  const what=checkWhat(k),today=needToday(k);
  const safetyFirst=k.urgent?(/지금 바로/.test(k.safety.value)?'지금 바로 ':'오늘 안에 ')+ro(k.immediate||'학교 안전 절차')+' 확인합니다. 기다리거나 혼자 판단하지 않습니다.':today?'오늘 안에 '+(what||'현재 안전')+'을 학생과 직접 확인합니다. 확인 전에는 안전하다고 보지 않습니다.':'';
  if(role==='teacher'){
    if(k.urgent)S.push('지금 교육복지사·상담교사·관리자에게 바로 알립니다. 학교 위기대응 절차를 따릅니다.');
    else if(today)S.push('오늘 안에 교육복지사·상담교사에게 직접 알립니다'+(what?'('+what+')':'')+'. 확인할 때까지 기다리지 않습니다.');
    S.push('이 한 장을 교육복지사(또는 Wee클래스)에게 전달합니다.');
    if(unknown)S.push('모르는 문항 '+unknown+'개는 미상으로 둔 채 넘겨도 됩니다. 교육복지사가 보완합니다.');
    if(!k.urgent&&!today&&m_hard(k))S.push('궁금하면 05 지역자원 지도에서 어려운 영역에 맞는 가까운 기관을 봅니다.');
    if(S.length<3)S.push(k.urgent||today?'학생을 혼자 두지 않고, 들은 말과 시간을 그대로 적어 둡니다.':'평소처럼 지켜보고, 달라진 점이 있으면 날짜와 함께 짧게 적어 둡니다.');
  }else if(role==='edu'){
    if(safetyFirst)S.push(safetyFirst);
    if(unknown)S.push('미상 '+unknown+'개를 학생·담임과 확인해 01에서 고친 뒤 다시 봅니다.');
    S.push('04 학교 지원의 교육복지사 절차로 학교 안 지원을 정합니다.');
    if(multi)S.push('학교 밖 기관이 함께 필요합니다('+selName(sel)+'). 학맞통 지원팀·'+josa(k.lead,'과','와')+' 함께 사례회의 안건으로 올립니다.');
  }else if(role==='team'){
    if(safetyFirst)S.push(safetyFirst);
    S.push('07 최종 보고서를 사례회의 자료로 씁니다.');
    S.push('통합사례관리: '+selName(sel)+'. 주관은 '+ro(k.lead)+' 잠정 제안합니다.');
  }else{
    if(safetyFirst)S.push(safetyFirst);
    if(k.first&&!k.urgent&&!today)S.push(k.first);
    S.push('진행: '+k.path+' (주관 '+k.lead+')');
    if(k.agenda.length)S.push('사례회의에서 정할 것 '+k.agenda.length+'가지가 있습니다.');
  }
  return S.slice(0,3);
}

/* 제목 아래 한 줄 요약(잡지의 deck). 판정 값을 문장으로 옮길 뿐 새로 판단하지 않는다. */
const josa=(w,a,b)=>{const c=String(w).slice(-1).charCodeAt(0)-0xAC00;return w+(c>=0&&c<11172&&c%28?a:b)};
function deck(m){
  const k=m.k,names=m.hard.map(h=>h.t);
  if(k.urgent)return '안전 신호가 있어 오늘 바로 확인하고 연결해야 하는 학생입니다.';
  if(needToday(k)&&checkWhat(k))return '오늘 안전을 먼저 확인해야 하는 학생입니다('+checkWhat(k)+')'+(m.tier?'. '+m.tier+'단계 '+m.tierName+'.':'.');
  if(!m.tier)return '모르는 응답이 남아 있어 확인이 먼저인 학생입니다'+(names.length?'. '+names.join('·')+'의 어려움이 보입니다.':'.');
  return m.tier+'단계 '+m.tierName+(names.length?'. '+josa(names.join('·'),'을','를')+' 함께 살펴야 하는 학생입니다.':'. 두드러진 어려움 없이 지켜보는 학생입니다.');
}
/* 네 칸 제목은 질문형 대신 이름으로 붙인다: 안전 확인 결과·지원 우선순위·주요 어려움 영역·교사 역할 및 지원사항(지훈 2026-10-29). */
/* 03·04 칸은 색 띠가 없어 해석이 없는 것처럼 보였다(지훈 2026-10-29). 칸 끝에 「자세히 알아보기 ↓」를 두어 해당 결과 탭으로 바로 내려간다. */
const goBtn=(tab,no,name)=>'<button type="button" class="oy1-go" data-oy1-go="'+tab+'">자세히 · '+no+' '+esc(name)+' <span aria-hidden="true">'+(tab==='integrated'?'↓':'→')+'</span></button>';
/* 06 칸에서 그 역할이 이어서 볼 상단 메뉴로 간다(담임교사는 지역자원연계, 학교 쪽은 학교·교육지원청, 기관은 복지관·기관 탭). */
const ROLE_STEP={teacher:['2','05 지역자원연계'],edu:['6','06 학교 개입방안'],team:['8','06 교육지원청 개입방안'],cwc:['3','06 기관 개입방안'],child:['3','06 기관 개입방안'],admin:['3','06 기관 개입방안']};
/* 보는 방법: 결론 → 근거(02 척도분석 · 03 서술기록 분석) → 실행(06). 서술기록이 없으면 03은 건너뛴다(2026-12-16). */
const HOW=narr=>'<div class="oy1-how"><b class="oy1-how-k">보는 방법</b><ol><li><span>결론</span>안전 확인 · 지원 우선순위</li><li><span>근거</span>'+(narr?'02 척도분석 · 03 서술기록 분석':'02 척도분석 (서술기록 없음)')+' → 통합사정</li><li><span>실행</span>06 기관별 개입방안 · 역할별 할 일</li></ol><p>근거 칸의 「자세히」를 누르면 해당 단계로 이동하고, 통합사정의 자세한 내용은 이 아래 판정 근거와 의견서에 이어집니다.</p></div>';
/* 자세히 보기는 한 장 아래 끝에 걸친 띠 버튼 + 아래 화살표(지훈 2026-10-29). */
const bandHtml=on=>on?'<span class="oy1-band-t">자세히 보기 접기</span><span class="oy1-band-a" aria-hidden="true">▲</span>':'<span class="oy1-band-t">자세히 보기</span><small>02 척도분석 · 03 서술기록 분석 · 04 통합사정</small><span class="oy1-band-a" aria-hidden="true">▼</span>';
const dutyTitle=m=>m.scope?(m.role==='teacher'?'교사':m.scope.name)+' 역할 및 지원사항':'역할 및 지원사항';
function html(m,mode){
  const k=m.k,sc=m.scope,res=mode==='result',role=mode==='role';
  const tierBar='<ol class="oy1-tier" aria-label="지원 우선순위 5단계">'+NAMES.map((n,i)=>'<li class="'+(m.tier===i+1?'on':'')+(i===4?' top':'')+'"><b>'+(i+1)+'</b><span>'+esc(n)+'</span></li>').join('')+'</ol>';
  const hard=m.hard.length?'<ul class="oy1-hard">'+m.hard.map(h=>'<li><span>'+esc(h.t)+'</span>'+dots(h.v)+'</li>').join('')+'</ul>':'<p class="oy1-muted">'+(m.k.urgent||needToday(m.k)?'2점 이상인 척도 영역은 없습니다. 단계는 01 안전 확인 결과 때문에 정해졌습니다.':'2점 이상인 영역이 없습니다. 평소처럼 지켜봅니다.')+'</p>';
  const roles=Object.keys(SCOPE);
  const today=(()=>{try{return new Date().toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'})}catch(_){return ''}})();
  return '<header class="oy1-mast"><span class="oy1-kicker">OY-RALS '+(role?'역할별 할 일':'핵심 결과 한 장')+(sc?' · '+esc(sc.name)+'판':'')+'</span><span class="oy1-meta">'+esc(today)+' · 실무자 확인 전 초안 · 학생 이름·서술기록 미포함</span></header>'+
   '<div class="oy1-head"><h3 id="oy1Title">'+(role?esc(dutyTitle(m)):'핵심 결과 요약')+'</h3><p class="oy1-deck">'+esc(role?'04 통합사정의 결론을 바탕으로 이 역할이 이번 주에 할 일과 현장에서 살필 점입니다.':deck(m))+'</p>'+
   (res?'':'<p class="oy1-role">'+(sc?esc(sc.name)+' 관점으로 열었습니다. 다른 역할을 누르면 바로 그 관점으로 바뀌며, 판정은 그대로이고 역할별 할 일과 현장 노트만 바뀝니다.':'역할을 누르면 그 실무자 관점으로 다음 할 일이 맞춰집니다')+'</p>')+'</div>'+
   (res?'':'<div class="oy1-pick'+(sc?'':' oy1-pick-open')+'" role="group" aria-label="실무자 관점 바꾸기">'+roles.map(r=>'<button type="button" data-oy-role="'+r+'" aria-pressed="'+(m.role===r)+'">'+esc(SCOPE[r].name)+'</button>').join('')+'</div>')+
   (role?'':HOW(m.narr&&m.narr.present))+
   '<div class="oy1-grid">'+
   (role?'':'<section class="oy1-q oy1-'+m.safetyTone+'" data-oy1-card="1"><h4><i></i><em>결론</em>안전 확인 결과</h4><p class="oy1-v">'+esc(k.safety.value)+'</p><p class="oy1-why">'+esc(safetyWhy(m))+'</p>'+(m.narrNote?'<p class="oy1-narr">'+esc(m.narrNote)+'</p>':'')+(m.mismatchNote?'<p class="oy1-narr">'+esc(m.mismatchNote)+'</p>':'')+
    (m.safetyTone==='c'?'<p class="oy1-callc">'+esc(((k.R.safetyOpen||[]).length&&!(k.R.narrSafety||[]).length&&!(k.R.pending||[]).length?'모르는 안전 문항은 안전하다고 보지 않습니다.':'확인하기 전에는 안전하다고 보지 않습니다.')+' 오늘 직접 확인해 주세요.')+'</p>':'')+(k.urgent||(m.tier||0)>=5?'<p class="oy1-call">급하면 <b>112</b> · 청소년상담 <b>1388</b> · 자살예방 <b>109</b></p>':'')+(m.contacts&&m.contacts.length?contactsHtml(m.contacts):'')+'</section>'+
   '<section class="oy1-q" data-oy1-card="2"><h4><i></i><em>결론</em>지원 우선순위</h4><p class="oy1-v">'+esc(m.tier?m.tier+'단계 '+m.tierName:m.tierName)+'</p>'+tierBar+'<p class="oy1-why">'+esc(m.tier?m.tierWhy:'모르는 문항을 확인하기 전에는 단계를 정하지 않습니다.')+'</p><button type="button" class="oy1-go" data-oy1-why>'+(m.tier?'이 단계가 나온 근거':'확인하면 어떻게 바뀌는지')+' <span aria-hidden="true">↓</span></button></section>'+
   '<section class="oy1-q" data-oy1-card="3"><h4><i></i><em>근거</em>척도 · 주요 어려움 영역</h4>'+hard+goBtn('score','02','척도분석')+'</section>'+
   '<section class="oy1-q" data-oy1-card="4"><h4><i></i><em>근거</em>서술기록 분석</h4>'+narrHtml(m.narr)+(m.narr&&m.narr.present?goBtn('narrative','03','서술기록 분석'):'')+'</section>'+
   '<section class="oy1-q oy1-int" data-oy1-card="5"><h4><i></i><em>근거 종합</em>통합사정 · 개입 방향</h4>'+integHtml(m.integ)+goBtn('integrated','04','통합 사정의견서')+'</section>')+
   (res?'':'<section class="oy1-q oy1-do" data-oy1-card="6"><h4><i></i><em>실행</em>'+esc(dutyTitle(m))+'</h4><ol class="oy1-steps">'+m.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>'+(ROLE_STEP[m.role]?'<button type="button" class="oy1-go" data-oy1-step="'+ROLE_STEP[m.role][0]+'">'+esc(ROLE_STEP[m.role][1])+' 메뉴로 <span aria-hidden="true">→</span></button>':goBtn('integrated','04','통합 사정의견서'))+'</section>')+
   '</div>'+
   (!res&&m.teach?teachHtml(m.teach):'')+
   (!res&&sc?'<blockquote class="oy1-end"><p>'+esc(sc.end)+'</p><cite>'+esc(sc.name)+'의 역할</cite></blockquote>':'')+
   '<div class="oy1-actions">'+(m.role==='teacher'?'<button type="button" class="flow-btn flow-primary" data-oy1-pass aria-expanded="false" aria-controls="oy1Pass">교육복지사에게 전달하기</button>':'')+
   '<button type="button" class="flow-btn'+(m.role==='teacher'?'':' flow-primary')+'" data-oy1-print>이 한 장 인쇄 · PDF</button>'+
   '<button type="button" class="flow-btn oy1-check" data-oy1-check>이 결과가 맞나요? · 검토 의견</button>'+
   (m.scope&&m.scope.steps.includes('2')?'<button type="button" class="flow-btn oy1-map" data-oy1-map>지역자원 지도 보기</button>':'')+
   '</div>'+
   (m.role==='teacher'?'<div class="oy1-pass" id="oy1Pass" hidden><p><b>전달 방법 두 가지</b> 어느 쪽이든 학생 이름과 서술기록은 들어가지 않습니다.</p><ol><li><button type="button" class="flow-btn" data-oy1-print>한 장 인쇄해서 건네기</button></li><li><button type="button" class="flow-btn" data-oy1-json>응답 파일(JSON) 저장해서 보내기</button> <small>교육복지사가 「JSON 불러오기」로 열면 이어서 보완할 수 있습니다.</small></li></ol></div>':'')+
   '<p class="oy1-foot">판정은 04 통합사정의 판정 근거·07 최종보고서와 같은 값입니다. 이 한 장은 시스템이 낸 초안이며 실무자 판단을 대신하지 않습니다.</p>'+
   (mode?'':'<button type="button" class="flow-btn oy1-more oy1-band" data-oy1-more aria-expanded="false" aria-controls="journey88">'+bandHtml(false)+'</button>');
}
function narrHtml(n){
  if(!n.present)return '<p class="oy1-v oy1-v-s">서술기록 없음</p><p class="oy1-why">척도 응답만으로 판정했습니다. 관찰·면담 기록을 01 선별평가에 더하면 척도와 대조한 분석이 이 칸에 채워집니다.</p>';
  const row=(h,v)=>v?'<div><dt>'+esc(h)+'</dt><dd>'+esc(v)+'</dd></div>':'';
  return '<p class="oy1-v oy1-v-s">'+(n.sentences?'문장 '+n.sentences+'개 분석':'서술기록 분석')+'</p><dl class="oy1-dl">'+
    row('기록 출처',n.sources.join(' · '))+row('보고된 생활 주제',n.themes.join(' · ')||'두드러진 주제 없음')+
    row('안전 단서',n.safe.length?n.safe.join(' · '):'시스템이 읽은 단서 없음')+row('척도와 대조',n.fit)+
    (n.zero.length?row('불일치 확인',n.zero.join(' · ')+' 0점 응답'):'')+'</dl>';
}
function integHtml(g){
  const row=(h,v)=>v?'<div><dt>'+esc(h)+'</dt><dd>'+esc(v)+'</dd></div>':'';
  return '<p class="oy1-v oy1-v-s'+(g.levelOpen?' oy1-open':'')+'">'+esc(g.level)+'</p><dl class="oy1-dl">'+row('통합사례관리',g.sel)+row('주관(잠정)',g.lead)+row('진행체계',g.path)+'</dl>';
}
/* 근거가 번호뿐일 때(예: '7번 응답')만 이름 붙인 문장으로 바꾼다. 서술 단서·추가확인 같은 다른 근거 문장은 그대로 둔다. */
function safetyWhy(m){const w=String(m.k.safety.why||'');return m.safetyNames&&/^\d+번(·\d+번)* (응답|미상)$/.test(w)?m.safetyNames:w;}
function contactsHtml(list){
  return '<div class="oy1-contacts"><b>오늘 연락처</b>'+list.map(c=>'<p><span>'+esc(c.h)+'</span> '+c.rows.slice(0,2).map(r=>'<b>'+esc(r.b)+'</b>').join(' · ')+'</p>').join('')+'</div>';
}
function teachHtml(t){
  const ul=a=>'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
  const blk=b=>'<section class="oy1-t '+(b.cls||'')+'"><h4>'+esc(b.h)+'</h4>'+(b.lead?'<p class="oy1-grade">'+esc(b.lead)+'</p>':'')+
    (b.scales&&b.scales.length?'<ul class="oy1-scales">'+b.scales.map(x=>'<li><button type="button" data-oy1-scale="'+esc(x.id)+'">'+esc(x.b)+' <span aria-hidden="true">→</span></button> <small>'+esc(x.t)+'</small></li>').join('')+'</ul>':'')+
    (b.li&&b.li.length?ul(b.li):'')+(b.p?'<p>'+esc(b.p)+'</p>':'')+
    (b.near&&b.near.length?'<ul>'+b.near.map(r=>'<li><b>'+esc(r.b)+'</b> '+esc(r.t)+' <small>'+esc(r.s)+'</small></li>').join('')+'</ul>':'')+
    (b.tip?'<p class="oy1-tip">'+esc(b.tip)+'</p>':'')+(b.library?'<button type="button" class="flow-btn" data-oy1-library>척도 자료실 전체 보기 →</button>':'')+'</section>';
  const memo='<section class="oy1-t oy1-memo"><h4>'+esc(t.memo[0])+'</h4><label class="oy1-vh" for="oy1Memo">'+esc(t.memo[0])+'</label><textarea id="oy1Memo" rows="4" maxlength="300" placeholder="'+esc(t.memo[1])+'"></textarea><p class="oy1-tip">저장되지 않습니다. 인쇄하면 함께 나옵니다.</p></section>';
  /* 첫 결과와 역할 선택 시 펼친다. 실무자가 읽은 뒤 직접 접을 수 있다. */
  return '<details class="oy1-notes"'+(notesOpen?' open':'')+'><summary><span class="oy1-sub-k">현장 노트</span><b>'+esc(t.title)+'</b><small>'+(t.blocks.length+1)+'가지 · 펼치기</small></summary><div class="oy1-tgrid">'+t.blocks.map(blk).join('')+memo+'</div></details>';
}
function text(m){
  const k=m.k,L=['OY-RALS 핵심 결과 한 장'+(m.scope?' · '+m.scope.name+' 기준':''),''];
  L.push('1. 안전 확인 결과: '+k.safety.value+' ('+safetyWhy(m)+')');
  if(m.narrNote)L.push('   '+m.narrNote);
  if(m.mismatchNote)L.push('   '+m.mismatchNote);
  (m.contacts||[]).forEach(c=>L.push('   오늘 연락처 · '+c.h+': '+c.rows.map(r=>r.b).join(', ')));
  L.push('2. 지원 우선순위: '+(m.tier?m.tier+'단계 '+m.tierName:m.tierName));
  L.push('3. 척도 · 주요 어려움 영역: '+(m.hard.map(h=>h.t+' '+h.v+'점').join(', ')||'2점 이상 영역 없음'));
  const n=m.narr||{present:false,safe:[],zero:[]};
  L.push('4. 서술기록 분석: '+(n.present?['문장 '+n.sentences+'개',n.themes.length?'주제 '+n.themes.join('·'):'','안전 단서 '+(n.safe.join('·')||'없음'),n.fit].filter(Boolean).join(' / '):'서술기록 없음(척도 응답만으로 판정)'));
  const g=m.integ||{};L.push('5. 통합 사정 · 개입 방향: '+g.level+' / 통합사례관리 '+g.sel+' / 주관 '+g.lead+' / 진행 '+g.path);
  L.push('6. '+dutyTitle(m)+':');m.steps.forEach((s,i)=>L.push('  '+(i+1)+') '+s));
  if(m.teach){L.push('',m.teach.title);m.teach.blocks.forEach(b=>{const a=(b.lead?[b.lead]:[]).concat(b.li||[],b.p?[b.p]:[],(b.near||[]).map(r=>r.b+' '+r.t),(b.scales||[]).map(x=>x.b+' · '+x.t));if(a.length){L.push(b.h);a.forEach(x=>L.push('  - '+x))}});}
  return L.join('\n');
}

/* ── 화면 연결 ── */
let cur=null,open={},notesOpen=true;
const memos=new Map();
function flow(){return root.document&&root.document.getElementById('assessmentFlow');}
function navMine(role){
  const doc=root.document,sc=SCOPE[role];
  doc.querySelectorAll('.flow-nav [data-oy-step]').forEach(b=>{const mine=!sc||sc.steps.includes(b.dataset.oyStep);b.classList.toggle('oy1-other',!mine);if(!mine)b.title='다른 역할 자료 · 필요할 때 열 수 있습니다';else b.removeAttribute('title');});
}
function setFold(on){const f=flow();if(f)f.classList.toggle('oy1-fold',on);const b=root.document.querySelector('[data-oy1-more]');if(b){b.setAttribute('aria-expanded',String(!on));b.innerHTML=bandHtml(!on);}}
function render(){
  const doc=root.document;let box=doc.getElementById('oyOnePage');
  navMine(roleNow());
  /* 2026-12-16 7단계(지훈 선택): 한 장의 결론(안전·우선순위·척도·서술·통합 칸)은 04 통합사정 맨 위에,
     역할 칸·현장 노트·메모는 06 기관별 개입방안 · 학교 맨 위에 둔다. 같은 상자를 단계에 따라 옮겨 그린다. */
  const res=!!(cur&&cur.ready&&cur.payload&&cur.stage===2&&cur.view!=='map'&&cur.resultTab==='integrated'),role=!!(cur&&cur.ready&&cur.payload&&cur.stage===6);
  const f0=flow();if(f0)f0.classList.remove('oy1-fold');
  if(!res&&!role){if(box)box.hidden=true;return;}
  if(!box){box=doc.createElement('section');box.id='oyOnePage';box.className='oy1';box.setAttribute('aria-labelledby','oy1Title');}
  const anchor=res?doc.getElementById('journey88'):doc.getElementById('schoolArea');
  if(anchor&&anchor.parentNode&&anchor.previousElementSibling!==box)anchor.parentNode.insertBefore(box,anchor);else if(!box.parentNode)flow().prepend(box);
  box.classList.toggle('oy1-mode-role',role);box.classList.toggle('oy1-mode-result',res);
  let m;try{m=model(cur.payload,roleNow())}catch(e){box.hidden=true;return;}
  const oldMemo=box.querySelector('#oy1Memo');
  if(oldMemo&&box.__memoKey)memos.set(box.__memoKey,oldMemo.value);
  box.hidden=false;box.innerHTML=html(m,res?'result':'role');box.__model=m;
  box.__memoKey=String(cur.payload.flowRevision)+':'+m.role;
  const newMemo=box.querySelector('#oy1Memo');if(newMemo)newMemo.value=memos.get(box.__memoKey)||'';
}
/* A4 한 장(여백 14mm → 688×1017px)에 맞는 가장 큰 배율을 찾는다. 화면 규칙으로 재므로 인쇄 때는 조금 더 여유가 생긴다. */
function fitA4(el){
  const W=688,H=1017,st=el.style;st.cssText='display:block;position:absolute;left:-10000px;top:0;visibility:hidden';
  let z=.86;for(;z>.5;z-=.02){st.width=(W/z)+'px';if(el.scrollHeight*z<=H)break;}
  st.cssText='';st.zoom=String(Math.round(z*100)/100);el.dataset.zoom=st.zoom;
}
function printOne(doc){
  const box=doc.getElementById('oyOnePage');if(!box||!box.__model)return;
  const old=doc.getElementById('oy1-print-root');if(old)old.remove();
  const el=doc.createElement('section');el.id='oy1-print-root';el.className='oy1 oy1-print';
  el.innerHTML=html(box.__model);
  el.querySelectorAll('.oy1-actions,.oy1-pass,.oy1-pick,.oy1-band,.oy1-go,.oy1-how,[data-oy1-library]').forEach(x=>x.remove());
  el.querySelectorAll('details.oy1-notes').forEach(x=>{x.open=true;});
  /* 메모는 화면에서 쓴 글을 줄 친 칸으로 옮겨 인쇄한다(저장하지 않음). */
  const memo=doc.getElementById('oy1Memo'),ta=el.querySelector('#oy1Memo');if(ta){const dv=doc.createElement('div');dv.className='oy1-lines';dv.textContent=memo?memo.value:'';ta.replaceWith(dv);el.querySelectorAll('.oy1-memo .oy1-tip,.oy1-memo .oy1-vh').forEach(x=>x.remove());}
  doc.body.append(el);fitA4(el);doc.body.classList.add('oy1-printing');
  const w=doc.defaultView,done=()=>{el.remove();doc.body.classList.remove('oy1-printing');w&&w.removeEventListener('afterprint',done)};
  if(w){w.addEventListener('afterprint',done);try{w.print()}catch(_){done()}}
}
/* G7: 검토단 탭을 열고 지금 판정 띠 값(단계·개입 수준·통합사례관리)만 내용 칸에 붙인다. 이름·서술·응답 원본은 넣지 않는다. */
function reviewLine(m){
  const R=m.k.R||{},sel=R.selection||{};
  return '[검토할 판정] 지원 우선순위 '+(m.tier?m.tier+'단계 '+m.tierName:'단계 미확정')+' · 개입 수준 '+(R.levelOpen?'미확정':((R.level||{}).name||'—'))+' · 통합사례관리 '+selName(sel)+(m.scope?' · 역할 '+m.scope.name:'');
}
function askReview(doc){
  const box=doc.getElementById('oyOnePage'),fb=doc.getElementById('oyFeedback');if(!box||!box.__model||!fb)return;
  const fold=doc.getElementById('oyfbFold');if(fold)fold.open=true;const tab=fb.querySelector('[data-oyfb-kind="expert"]');if(tab)tab.click();
  const ta=doc.getElementById('oyfbBody');if(ta){const line=reviewLine(box.__model);if(ta.value.indexOf('[검토할 판정]')<0)ta.value=(line+'\n'+ta.value).slice(0,1000);ta.dispatchEvent(new root.Event('input',{bubbles:true}));}
  fb.scrollIntoView({behavior:'smooth',block:'start'});
}
function bind(doc){
  if(!doc||doc.__oy1Bound)return;doc.__oy1Bound=true;
  doc.addEventListener('click',e=>{
    const t=e.target&&e.target.closest?e.target:null;if(!t)return;
    if(t.closest('[data-oy-role]')){notesOpen=true;const selected=t.closest('[data-oy-role]').dataset.oyRole;const inResult=!!t.closest('#oyOnePage');setTimeout(()=>{render();if(inResult){const b=doc.querySelector('#oyOnePage [data-oy-role="'+selected+'"]');if(b)b.focus({preventScroll:true});}},0);return;}
    const more=t.closest('[data-oy1-more]');if(more&&cur){const rev=cur.payload.flowRevision;open[rev]=!open[rev];setFold(!open[rev]);if(open[rev]){const j=doc.getElementById('journey88');j&&j.scrollIntoView({behavior:'smooth',block:'start'});}return;}
    const go=t.closest('[data-oy1-go]');if(go&&cur){const to=go.dataset.oy1Go;if(to==='integrated'&&cur.stage===2){const j=doc.getElementById('journey88');j&&j.scrollIntoView({behavior:'smooth',block:'start'});return;}const n=doc.querySelector('.flow-nav [data-oy-step="'+({score:'1',narrative:'9',integrated:'10'})[to]+'"]');if(n&&!n.disabled)n.click();return;}
    /* 02 칸 → 판정 근거 띠의 ③ 지원 우선순위를 펼쳐 보여 준다. 단계 미확정이면 '확인하면 결과가 어떻게 바뀌나'도 함께 연다. */
    if(t.closest('[data-oy1-why]')&&cur){const basis=doc.getElementById('j88-basis')||doc.getElementById('journey88');if(basis){if(basis.tagName==='DETAILS')basis.open=true;const b=basis.querySelector('[data-oyd-open="tier"]');if(b&&b.getAttribute('aria-expanded')!=='true')b.click();const w=basis.querySelector('details.oyd-whatif'),mm=doc.getElementById('oyOnePage').__model;if(w&&mm&&!mm.tier)w.open=true;basis.scrollIntoView({behavior:'smooth',block:'start'});}return;}
    if(t.closest('[data-oy1-library]')){const L=LIB();if(L&&L.open)L.open(doc);return;}
    const sc=t.closest('[data-oy1-scale]');if(sc){const L=LIB();if(L&&L.open){L.open(doc);const c=doc.getElementById('osl-'+sc.dataset.oy1Scale);if(c){c.hidden=false;const g=c.closest('.osl-group');if(g)g.hidden=false;c.open=true;setTimeout(()=>c.scrollIntoView({behavior:'smooth',block:'start'}),120);}}return;}
    if(t.closest('[data-oy1-check]')){askReview(doc);return;}
    const st=t.closest('[data-oy1-step]');if(st){const n=doc.querySelector('.flow-nav [data-oy-step="'+st.dataset.oy1Step+'"]');if(n&&!n.disabled)n.click();return;}
    if(t.closest('[data-oy1-map]')){const n=doc.querySelector('.flow-nav [data-oy-step="2"]');if(n&&!n.disabled)n.click();return;}
    if(t.closest('[data-oy1-print]')){printOne(doc);return;}
    const pass=t.closest('[data-oy1-pass]');if(pass){const p=doc.getElementById('oy1Pass');if(p){p.hidden=!p.hidden;pass.setAttribute('aria-expanded',String(!p.hidden));}return;}
    if(t.closest('[data-oy1-json]')){const b=doc.getElementById('exportAssessment');if(b&&!b.disabled)b.click();return;}
  });
  doc.addEventListener('toggle',e=>{const d=e.target;if(d&&d.classList&&d.classList.contains('oy1-notes')&&d.closest('#oyOnePage'))notesOpen=d.open;},true);
  root.addEventListener('oy-journey-view',e=>{if(e.detail.payload&&(!cur||!cur.payload||cur.payload.flowRevision!==e.detail.payload.flowRevision))notesOpen=true;cur=e.detail;setTimeout(render,0);});
}
const api=Object.freeze({VERSION,SCOPE,model,html,text,reviewLine});
if(node)module.exports=api;else{root.OYOnePage=api;if(root.document)bind(root.document);}
})(typeof window!=='undefined'?window:globalThis);
