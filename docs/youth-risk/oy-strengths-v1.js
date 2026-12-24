/* OY-RALS 강점·보호요인 선택 문항과 종합 판단 (2026-12-22 지훈: "강점 파트가 따로 노는 것 같아 평가 척도 안에 선택 항목으로 녹이고,
   결과의 강점도 논문·척도·지침을 살펴 종합적으로 판단되게").
   - 25문항 위험 점수·지원 단계·안전 판정에는 쓰지 않는다. 같은 단계 안에서 "무엇으로 도울지"를 정하는 데만 쓴다.
     (구조화 전문가 판단 도구 SAVRY는 보호요인을 위험 점수에서 빼지 않고 따로 평정해 관리 계획에 쓴다.)
   - 평정은 CANS 강점 문항처럼 "지금 계획에 쓸 수 있는가"를 묻는다: 뚜렷함(2)·있음(1)·아직 약함(0)·미상.
   - 10개 문항은 발달자산 모형처럼 관계·환경(외적) 5개와 학생 자신(내적) 5개로 나눈다.
   - rel은 그 강점과 반대 방향을 묻는 25문항 번호다. 교차 확인은 보여 주기용이다. */
(function(root){
'use strict';
const VERSION='1.1.0-20261224';
const ITEMS=[
 {id:'adult',g:'ext',t:'믿고 이야기하는 어른',q:'힘들 때 이야기할 수 있는 어른(교사·이웃·친척·상담자)이 있나요?',rel:[23],
  use:'그 어른을 정기 만남과 안전계획의 연락 대상으로 정합니다.',build:'학생이 고른 어른 한 명과 연결합니다(담임·상담교사·멘토).'},
 {id:'carer',g:'ext',t:'보호자의 지지·협조',q:'보호자가 학생을 챙기고 도움에 협조하나요?',rel:[1,2,16,17],
  use:'보호자와 역할을 나눠 계획에 함께합니다.',build:'보호자 상담으로 협조할 수 있는 지점을 찾습니다. 보호자 위해 응답이 있으면 안전 확인이 먼저입니다.'},
 {id:'peer',g:'ext',t:'가까운 친구·또래 소속',q:'마음이 맞는 친구나 소속된 모임이 있나요?',rel:[3,22],
  use:'또래 활동·동아리를 지지 통로로 씁니다.',build:'안전한 또래 활동 하나를 함께 찾습니다.'},
 {id:'school',g:'ext',t:'학교와의 연결',q:'학교에 오려는 마음, 좋아하는 수업이나 교사가 있나요?',rel:[9,10,11],
  use:'출결·학습 지원의 동기로 씁니다.',build:'학교 안에서 작은 성공 경험 하나를 만듭니다.'},
 {id:'service',g:'ext',t:'이미 이어진 기관·지역 활동',q:'꾸준히 다니는 기관·센터·지역 활동이 있나요?',rel:[15,21,23],
  use:'그 기관과 역할을 나누고 서비스가 겹치지 않게 합니다.',build:'비용 부담 없이 다닐 수 있는 지역 활동을 연결합니다.'},
 {id:'interest',g:'int',t:'흥미·재능·좋아하는 활동',q:'좋아하거나 잘하는 활동(운동·그림·음악·게임 제작 등)이 있나요?',rel:[22,24],
  use:'흥미 활동을 참여와 관계의 입구로 씁니다.',build:'학생이 해 보고 싶은 활동을 물어 하나를 시작합니다.'},
 {id:'voice',g:'int',t:'감정 표현·조절',q:'자기 감정을 말로 표현하거나 스스로 가라앉힐 수 있나요?',rel:[6,12],
  use:'학생의 말로 상담 목표를 세웁니다.',build:'감정 말하기·조절 연습을 상담 목표로 넣습니다.'},
 {id:'ask',g:'int',t:'도움 요청·문제 해결',q:'어려울 때 스스로 도움을 청하거나 방법을 찾아보나요?',rel:[23,6],
  use:'어려울 때 연락할 방법을 학생과 미리 정해 둡니다.',build:'도움을 청하는 방법을 함께 연습합니다.'},
 {id:'routine',g:'int',t:'생활 리듬·자기관리',q:'잠·식사·등교 같은 하루 리듬을 스스로 지키나요?',rel:[8,16,24],
  use:'지금의 리듬을 지키는 것을 인정하고 유지 목표로 둡니다.',build:'잠이나 식사 한 가지부터 리듬을 만듭니다.'},
 {id:'hope',g:'int',t:'미래 희망·하고 싶은 것',q:'하고 싶은 일이나 이루고 싶은 목표를 말할 수 있나요?',rel:[11,6],
  use:'학생이 말한 목표를 계획의 첫 줄에 둡니다.',build:'작은 목표 하나를 학생과 함께 정합니다.'}];
const RATE=[{v:2,t:'뚜렷함',hint:'지금 계획에 바로 쓸 수 있음'},{v:1,t:'있음',hint:'있지만 더 키우면 도움이 됨'},
 {v:0,t:'아직 약함',hint:'찾지 못했거나 약함 · 키워 갈 목표'},{v:'unknown',t:'미상',hint:'아직 확인하지 못함'}];
const GROUP={ext:'관계·환경',int:'학생 자신'};
const MEMO_MAX=1000;
/* 근거: 종합 판단의 각 규칙이 기대는 자료. 화면 각주와 AI 요청문에 같은 목록을 쓴다. */
const SOURCES=[
 {id:'S1',ref:'Masten, A. S. (2001). Ordinary magic: Resilience processes in development. American Psychologist, 56(3), 227–238.',url:'https://doi.org/10.1037/0003-066X.56.3.227',
  use:'회복탄력성은 돌보는 어른·유능감·소속 같은 평범한 보호체계에서 나온다 → 어른·또래·학교·자기조절을 함께 봄'},
 {id:'S2',ref:'Resnick, M. D., Bearman, P. S., Blum, R. W., et al. (1997). Protecting adolescents from harm. JAMA, 278(10), 823–832.',url:'https://doi.org/10.1001/jama.278.10.823',
  use:'가족·학교 연결감이 정서 고통·자살 생각·위험행동을 줄이는 보호요인 → 보호자·학교 문항'},
 {id:'S3',ref:'Wyman, P. A., Pickering, T. A., Pisani, A. R., et al. (2019). Peer-adult network structure and suicide attempts in 38 high schools: Implications for network-informed suicide prevention. Journal of Child Psychology and Psychiatry, 60(10), 1065–1075.',url:'https://doi.org/10.1111/jcpp.13102',
  use:'믿을 만한 어른과 연결된 학생이 많을수록 자살시도가 적음 → 믿는 어른을 핵심 보호요인으로 따로 봄'},
 {id:'S4',ref:'Scales, P. C., Benson, P. L., Leffert, N., & Blyth, D. A. (2000). Contribution of developmental assets to the prediction of thriving among adolescents. Applied Developmental Science, 4(1), 27–46.',url:'https://doi.org/10.1207/S1532480XADS0401_3',
  use:'발달자산을 외적(지지·소속·시간 활용)과 내적(학습 의지·사회 역량·긍정 정체감)으로 나눔 → 두 묶음의 균형'},
 {id:'S5',ref:'Lyons, J. S. (2009). Communimetrics: A communication theory of measurement in human service settings. Springer. (CANS 강점 문항 평정 방식)',url:'https://praedfoundation.org/tools/the-child-and-adolescent-needs-and-strengths-cans/',
  use:'강점을 "계획에 쓸 수 있는가"로 평정(중심 강점·쓸 수 있는 강점·키울 강점·찾지 못함) → 뚜렷함·있음·아직 약함'},
 {id:'S6',ref:'Borum, R., Bartel, P., & Forth, A. (2006). Manual for the Structured Assessment of Violence Risk in Youth (SAVRY). PAR.',url:'',
  use:'보호요인은 위험 점수에서 빼지 않고 따로 평정해 관리 계획에 씀 → 강점은 단계·안전 판정을 바꾸지 않음'},
 {id:'S7',ref:'Goodman, R. (1997). The Strengths and Difficulties Questionnaire: A research note. Journal of Child Psychology and Psychiatry, 38(5), 581–586.',url:'https://doi.org/10.1111/j.1469-7610.1997.tb01545.x',
  use:'어려움과 강점을 한 도구 안에서 나란히 봄 → 25문항 뒤 선택 문항으로 둠'},
 {id:'S8',ref:'Rapp, C. A., & Goscha, R. J. (2012). The Strengths Model: A Recovery-Oriented Approach to Mental Health Services (3rd ed.). Oxford University Press.',url:'',
  use:'계획을 결함이 아니라 강점과 당사자의 바람에서 시작 → 학생 목표를 계획 첫 줄에'},
 {id:'S9',ref:'Turnell, A., & Edwards, S. (1999). Signs of Safety: A Solution and Safety Oriented Approach to Child Protection Casework. Norton.',url:'',
  use:'위험과 함께 이미 있는 안전·강점을 적어 안전계획을 세움 → 안전 신호가 있을 때 믿는 어른을 안전계획에'}];
const isNum=v=>typeof v==='number'&&isFinite(v);
const okVal=v=>v===0||v===1||v===2||v==='unknown';
/* 입력 정리: 알 수 없는 키·값은 버리고, 메모는 길이만 자른다. 아무 것도 고르지 않았으면 null. */
function clean(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 const r=raw.ratings&&typeof raw.ratings==='object'&&!Array.isArray(raw.ratings)?raw.ratings:{},ratings={};
 ITEMS.forEach(x=>{if(okVal(r[x.id]))ratings[x.id]=r[x.id]});
 const memo=typeof raw.memo==='string'?raw.memo.slice(0,MEMO_MAX):'';
 if(!Object.keys(ratings).length&&!memo.trim())return null;
 return {format:'oy-strengths-v1',ratings,memo};
}
function topicOf(n){try{const K=root.OYItemKnowledge||(typeof require==='function'?require('./oy-item-knowledge-v1.js'):null);const it=K&&K.item&&K.item(n);if(it&&it.topic)return it.topic}catch(_){}return n+'번 문항'}
/* 강점과 반대 방향 문항을 맞대 본다(보여 주기용). */
function cross(x,v,answers){
 const a=answers||[],vals=x.rel.map(n=>({n,v:a[n-1]})),hi=vals.filter(o=>isNum(o.v)&&o.v>=2),unk=vals.filter(o=>o.v==='unknown'||o.v==null);
 const hiTxt=hi.map(o=>o.n+'번 '+topicOf(o.n)+' '+o.v+'점').join(', ');
 if(v>=1){
  if(hi.length)return {tone:'diff',say:'관련 어려움도 응답됨 · '+hiTxt+' · 강점이 보이는 장면과 어려운 장면을 나눠 확인'};
  if(unk.length)return {tone:'unk',say:'관련 문항 미상('+unk.map(o=>o.n+'번').join(', ')+') · 함께 확인'};
  if(vals.every(o=>isNum(o.v)&&o.v===0))return {tone:'same',say:'척도와 같은 방향(관련 문항 0점)'};
  return {tone:'mixed',say:'관련 문항에 가벼운 어려움(1점)이 함께 있음'};
 }
 if(v===0)return hi.length?{tone:'gap',say:'강점이 약하고 관련 어려움도 있음 · '+hiTxt+' · 먼저 키울 강점'}:{tone:'weak',say:'아직 약함 · 키워 갈 강점'};
 return {tone:'open',say:'확인 전 · 면담에서 물어볼 강점'};
}
/* 위험 단계(엔진 값)와 강점 수준을 함께 읽어 지원 방향을 정한다. 단계 자체는 바꾸지 않는다. */
function approach(tier,lvl){
 const band=tier==null?'none':tier>=4?'high':tier===3?'mid':'low';
 const rich=lvl==='rich'||lvl==='some';
 if(lvl==='none')return '';
 if(lvl==='partial')return '강점 문항 절반 이상이 미상입니다. 다음 면담에서 강점 질문부터 확인한 뒤 계획에 넣습니다.';
 return {
  high:rich?'집중 지원과 강점 활용을 함께 합니다. 안전·보호 조치를 먼저 하고, 뚜렷한 강점은 학생이 계획에 참여하게 하는 통로로 씁니다.'
           :'집중 지원과 보호요인 만들기를 함께 합니다. 여러 기관이 한 계획으로 움직이고, 믿을 어른 연결을 초기 목표로 둡니다.',
  mid:rich?'선별 지원에 강점을 더합니다. 어려운 영역을 다룰 때 있는 강점을 디딤돌로 씁니다.'
          :'선별 지원에 보호요인 보강을 더합니다. 어려운 영역과 함께 강점 하나를 키우는 목표를 넣습니다.',
  low:rich?'관계를 유지하며 지켜보고 강점을 인정합니다. 변화가 생기면 바로 다시 평가합니다.'
          :'어려움은 적지만 보호요인이 약합니다. 동아리·멘토 같은 작은 연결로 예방적 지원을 권합니다.',
  none:rich?'단계가 확정되면 지원 수준에 맞춰 강점을 디딤돌로 씁니다.':'단계가 확정되면 지원 수준과 함께 보호요인 보강 목표를 넣습니다.'}[band];
}
/* 2026-12-24 지훈: "강점에 대한 부분이 척도 지표에 대응, 보완하는 값으로 기능하게".
   10개 영역마다 그 영역 문항(rel)과 맞닿은 강점을 모아 "받쳐 줄 힘"(0~1)을 내고, 영역 응답 비율과 함께 "보완 후 지원 필요"를 낸다.
   - 뚜렷한 강점은 필요를 최대 1/4까지 덜어 보이고, 관련 강점이 모두 약하면 1/4 더 높여 보인다(보호요인 결핍).
   - 안전 문항(1·2·7·25)에 응답이 있는 영역은 강점이 있어도 덜어 보이지 않는다.
   - 이 값은 같은 단계 안에서 먼저 다룰 영역 순서와 지원 방법을 정하는 데만 쓴다. CORE 점수·지원 우선순위 단계·안전 판정은 바꾸지 않는다. */
const DOMS=[['아동학대·보호',[1,2]],['학교폭력·또래 안전',[3,4,5]],['자해·정서·정신건강',[6,7,8]],['학습·출결',[9,10,11]],['행동·건강 안전',[12,13]],
 ['장애·발달 및 접근성',[14,15]],['가족·돌봄',[16,17,18]],['경제·주거',[19,20,21]],['관계·지지체계',[22,23]],['디지털·온라인 안전',[24,25]]];
const SAFE_ITEMS=[1,2,7,25];
function complement(data,answers){
 const d=clean(data),rt=(d&&d.ratings)||{},a=answers||[];
 const rows=DOMS.map(([name,its],i)=>{
  const kn=its.filter(n=>isNum(a[n-1])),sum=kn.reduce((t,n)=>t+a[n-1],0),risk=kn.length?sum/(4*kn.length):null,peak=kn.reduce((m,n)=>Math.max(m,a[n-1]),0);
  const safety=its.some(n=>SAFE_ITEMS.includes(n)&&isNum(a[n-1])&&a[n-1]>=1);
  const st=ITEMS.filter(x=>x.rel.some(n=>its.includes(n))).map(x=>{const v=Object.prototype.hasOwnProperty.call(rt,x.id)?rt[x.id]:null;return {id:x.id,t:x.t,v,label:v==null?'고르지 않음':RATE.find(r=>r.v===v).t}});
  const vals=st.map(x=>x.v).filter(isNum),support=vals.length?vals.reduce((t,v)=>t+v,0)/(2*vals.length):null;
  const state=!st.length?'na':support==null?'open':support>=.75?'held':support>0?'some':'thin';
  let net=risk;
  if(risk!=null&&risk>0&&support!=null){net=support===0?Math.min(1,risk*1.25):risk*(1-.25*support);if(safety)net=Math.max(risk,net)}
  const best=st.filter(x=>isNum(x.v)&&x.v>=1).sort((p,q)=>q.v-p.v).map(x=>x.t+'('+x.label+')');
  const say=!(risk>0)?'':state==='held'?'받쳐 줄 강점 뚜렷함: '+best.slice(0,2).join(', ')+(safety?' · 안전 응답이 있어 필요는 덜어 보지 않음':'')
   :state==='some'?'받쳐 줄 강점 일부: '+best.slice(0,2).join(', ')+(safety?' · 안전 응답이 있어 필요는 덜어 보지 않음':'')
   :state==='thin'?'받쳐 줄 강점이 약함 · 보호요인 보강을 함께 계획':state==='open'?'관련 강점 확인 전 · 면담에서 물어봄':'맞닿은 강점 문항 없음';
  return {i,name,items:its.slice(),risk:risk==null?null:Math.round(risk*100)/100,peak,safety,strengths:st,support:support==null?null:Math.round(support*100)/100,state,
   net:net==null?null:Math.round(net*100)/100,shift:risk!=null&&net!=null?Math.round((net-risk)*100):0,say};
 });
 const rated=Object.keys(rt).length>0;
 return {rated,rows,order:rows.filter(r=>r.risk>0).sort((p,q)=>(q.safety?1:0)-(p.safety?1:0)||(q.net-p.net)||p.i-q.i).map(r=>r.i),
  guard:'강점 보완 값은 같은 단계 안에서 먼저 다룰 영역과 지원 방법을 정할 때만 씁니다. 점수·단계·안전 판정은 바꾸지 않습니다.'};
}
/* 종합 판단. data = clean() 결과(또는 원본), answers = 25문항, R = OYDecision.resolve 결과(선택), safe = 안전 신호 여부(선택) */
function synth(data,answers,R,safe){
 const d=clean(data),rt=(d&&d.ratings)||{},memo=(d&&d.memo)||'';
 const items=ITEMS.map(x=>{const v=Object.prototype.hasOwnProperty.call(rt,x.id)?rt[x.id]:null;const c=v==null?{tone:'skip',say:'고르지 않음'}:cross(x,v,answers);
  return {id:x.id,g:x.g,group:GROUP[x.g],t:x.t,v,label:v==null?'고르지 않음':RATE.find(r=>r.v===v).t,tone:c.tone,say:c.say,use:x.use,build:x.build,rel:x.rel.slice()}});
 const rated=items.filter(x=>x.v!=null),known=rated.filter(x=>isNum(x.v));
 const cnt={clear:known.filter(x=>x.v===2).length,some:known.filter(x=>x.v===1).length,weak:known.filter(x=>x.v===0).length,
  unknown:rated.filter(x=>x.v==='unknown').length,skip:items.length-rated.length};
 const side=g=>({clear:known.filter(x=>x.g===g&&x.v===2).length,some:known.filter(x=>x.g===g&&x.v===1).length,weak:known.filter(x=>x.g===g&&x.v===0).length});
 const ext=side('ext'),int=side('int'),pts=known.reduce((s,x)=>s+x.v,0),index=known.length?Math.round(pts/(known.length*2)*100):null;
 let lvl;
 if(!rated.length)lvl='none';
 else if(known.length<5)lvl='partial';
 else if(cnt.clear>=3&&ext.clear>=1&&int.clear>=1)lvl='rich';
 else if(cnt.clear+cnt.some>=4)lvl='some';
 else lvl='build';
 const LV={none:'강점 문항 고르지 않음',partial:'강점 확인 중',rich:'강점 기반 뚜렷함',some:'강점 있음 · 키우며 활용',build:'강점 보강 필요'};
 const has=s=>s.clear+s.some>0;
 const balance=lvl==='none'?'':has(ext)&&has(int)?'관계·환경 강점과 학생 자신의 강점이 함께 있어 회복 자원이 고르게 있습니다.'
  :has(ext)?'곁의 지지는 있으나 학생 스스로 쓰는 힘은 아직 덜 보입니다. 학생의 흥미·바람을 더 물어봅니다.'
  :has(int)?'학생의 힘은 있으나 곁의 지지가 약합니다. 사람·기관 연결을 먼저 합니다.'
  :known.length?'쓸 수 있는 강점이 아직 확인되지 않았습니다. 보호요인 만들기를 계획 목표로 넣습니다.':'';
 const ad=items.find(x=>x.id==='adult'),a23=(answers||[])[22];
 const adultNeed=(ad.v===0||ad.v==='unknown'||ad.v==null)&&(isNum(a23)&&a23>=2||ad.v===0);
 const key=lvl==='none'?'':safe?(isNum(ad.v)&&ad.v>=1?'안전 신호가 있어 믿는 어른을 안전계획의 연락 대상으로 넣습니다.':'안전 신호가 있습니다. 안전계획에 넣을 믿는 어른을 오늘 함께 찾습니다.')
  :adultNeed?'믿고 이야기할 어른이 약합니다. 어른 한 명과 연결하는 것을 첫 과제로 둡니다.':'';
 const order=t=>({diff:0,same:1,mixed:2,unk:3})[t];
 const leverage=items.filter(x=>isNum(x.v)&&x.v>=1).sort((a,b)=>b.v-a.v||order(a.tone)-order(b.tone)).slice(0,4).map(x=>({id:x.id,t:x.t,label:x.label,use:x.use,tone:x.tone,say:x.say}));
 const gaps=items.filter(x=>x.v===0).sort((a,b)=>(a.tone==='gap'?0:1)-(b.tone==='gap'?0:1)||(a.id==='adult'?-1:0)).slice(0,3).map(x=>({id:x.id,t:x.t,build:x.build,tone:x.tone,say:x.say}));
 const ask=items.filter(x=>x.v==='unknown').map(x=>({id:x.id,t:x.t,q:ITEMS.find(y=>y.id===x.id).q}));
 const tier=R&&R.tier!=null?R.tier:null;
 const comp=lvl==='none'?null:complement(d,answers);
 return {version:VERSION,level:{k:lvl,t:LV[lvl]},index,counts:cnt,ext,int,balance,key,approach:approach(tier,lvl),complement:comp,
  items,leverage,gaps,ask,memo,coverage:rated.length?Math.round(known.length/ITEMS.length*100):0,
  guard:'강점은 위험 점수·지원 단계·안전 판정을 낮추지 않습니다. 영역마다 받쳐 줄 힘을 보완 값으로 더해, 같은 단계 안에서 먼저 다룰 영역과 무엇으로 도울지를 정하는 데 씁니다.'};
}
function headline(s){
 if(!s||s.level.k==='none')return '강점 문항 고르지 않음 (선택)';
 const c=s.counts;return s.level.t+' · 뚜렷함 '+c.clear+' · 있음 '+c.some+' · 아직 약함 '+c.weak+(c.unknown?' · 미상 '+c.unknown:'');
}
/* AI 요청문·보고서용 글. 메모는 서술기록처럼 다뤄 includeMemo일 때만 넣는다. */
function text(s,opt){
 const o=opt||{};if(!s||s.level.k==='none')return ['[강점·보호요인] 선택 문항을 고르지 않음'];
 const L=['[강점·보호요인 종합 · 실무자 평정, 점수·단계에는 쓰지 않고 영역 보완 값으로 씀]','- 판단: '+headline(s),
  ...(s.balance?['- 균형: '+s.balance]:[]),...(s.key?['- 핵심 보호요인: '+s.key]:[]),...(s.approach?['- 지원 방향: '+s.approach]:[]),
  ...s.leverage.map(x=>'- 쓸 강점: '+x.t+'('+x.label+') → '+x.use+(x.tone==='diff'?' · '+x.say:'')),
  ...s.gaps.map(x=>'- 키울 강점: '+x.t+' → '+x.build),
  ...(s.ask.length?['- 확인할 강점(미상): '+s.ask.map(x=>x.t).join(', ')]:[]),
  ...((s.complement&&s.complement.rows||[]).filter(r=>r.risk>0&&r.state!=='na').map(r=>'- 영역 보완: '+r.name+' 응답 '+Math.round(r.risk*100)+'% → 보완 후 '+Math.round(r.net*100)+'% · '+r.say)),
  '- '+s.guard];
 if(o.includeMemo&&String(s.memo||'').trim())L.push('[학생이 말한 강점·바람 · 작성자가 포함을 선택함]',String(s.memo).slice(0,MEMO_MAX));
 return L;
}
const api=Object.freeze({VERSION,ITEMS,RATE,GROUP,SOURCES,MEMO_MAX,DOMS,clean,synth,headline,text,cross,approach,complement});
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.OYStrengths=api;
})(typeof window!=='undefined'?window:globalThis);
