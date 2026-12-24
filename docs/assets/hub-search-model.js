/* © 2026 오산세교종합사회복지관 김지훈 팀장. 통합 검색 모델(비AI, 개인정보 없음, 이용 기록 없음).
 * 1) 기관·서비스 밖의 사이트 내용(통합돌봄 안내·자가점검 상황·서식·긴급 전화·하위 화면)을 영역별로 찾는다.
 * 2) 자주 찾는 말에 답 카드를 고른다. 3) 초성(ㄱㄱㅂㅈ)과 오타(장기요향)에서 맞는 말을 찾는다.
 * 4) 기관 창에서 같은 분류의 다른 기관 서비스를 고른다(함께 보는 서비스). */
(function(root){'use strict';
const norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('ko').replace(/[\s\u200b\u00a0·()\-]+/g,'');
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
// 한글 음절은 첫소리로, 그 밖의 글자는 그대로 둔다.
function chosung(s){let out='';for(const ch of String(s??'')){const c=ch.charCodeAt(0);out+=c>=0xAC00&&c<=0xD7A3?CHO[Math.floor((c-0xAC00)/588)]:ch}return out}
const isChosung=q=>{const t=String(q??'').replace(/\s+/g,'');return t.length>=2&&/^[ㄱ-ㅎ]+$/.test(t)};
// 글자 단위 편집 거리(짧은 말만 비교하므로 단순 계산으로 충분하다).
function distance(a,b){const A=[...a],B=[...b];let prev=Array.from({length:B.length+1},(_,j)=>j);
 for(let i=1;i<=A.length;i++){const cur=[i];for(let j=1;j<=B.length;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(A[i-1]===B[j-1]?0:1));prev=cur}return prev[B.length]}

const PAGES=[
 ['복지혜택 자가점검','benefit-check.html','받을 수 있는 혜택 자격 자가점검 어려운 일 상황 먼저 문의할 곳'],
 ['필요한 도움으로 찾기','service-guide.html','필요한 도움 대상 지원방식 의뢰 연계 시트 인쇄 대체 문의'],
 ['통합돌봄 길잡이','care/','통합돌봄 돌봄통합지원법 장기요양 방문진료 퇴원 개인별지원계획 통합지원회의'],
 ['자원 공백 지도','resource-gaps.html','자원 공백 빈칸 부족 지역 자원 발굴 욕구영역 대상'],
 ['영역별 한눈에 보기','resource-map.html','영역별 한눈에 연결도 기관 지도'],
 ['공공데이터 기관 목록','public-facilities.html','공공데이터 시설 목록 경로당 어린이집 기관 목록'],
 ['청소년 지원 연계','youth-risk/','청소년 위기 위기평가 위기징후 학교 밖 청소년 연계'],
 ['자료 기준·이용안내','data-guide.html','자료 기준 출처 확인 상태 오류 정정 CSV'],
 ['변경 이력','changelog.html','변경 이력 업데이트 새로 바뀐']
];
const DOMAIN_LABEL={health:'보건의료',prevent:'건강관리·예방',ltc:'장기요양',daily:'일상생활돌봄',housing:'주거',family:'가족 등 지원'};
const FORM_FILES={apply:'care/forms/form1-apply-20260320.hwp',plan:'care/forms/form2-plan-20260320.hwp'};

// 사이트 안내를 영역별 항목으로 모은다. care: CARE_DATA, situations: WelfareTools.SITUATIONS
function buildIndex({care,situations}={}){
 const items=[];
 const add=(kind,title,text,href,extra={})=>items.push({kind,title,text:title+' '+(text||''),href,...extra});
 for(const [title,href,words] of PAGES)add('page',title,words,href);
 if(care){
  for(const s of care.services||[])add('care',s.name,[DOMAIN_LABEL[s.domain],s.what,s.osan].join(' '),'care/#map',{note:DOMAIN_LABEL[s.domain]||''});
  for(const st of care.steps||[])add('care','통합돌봄 절차 · '+st.label,st.text,'care/#law',{note:'절차'});
  for(const c of care.lawCards||[])add('care',c.title,c.body,'care/#law',{note:'법 한눈에'});
  for(const [key,f] of Object.entries(care.forms||{}))if(FORM_FILES[key])add('form',f.name+' ('+f.no+')',[f.basis,'서식 양식 신청서 계획서 내려받기 hwp'].join(' '),FORM_FILES[key],{note:'HWP 내려받기',download:true});
  for(const h of care.hotlines||[])add('call',h.label+' '+h.num,'긴급 전화 상담 신고','tel:'+h.tel,{note:h.num});
 }
 for(const s of situations||[])add('check',s.q,[s.need,'자가점검 상황'].join(' '),'benefit-check.html?sit='+encodeURIComponent(s.id),{note:s.need,urgent:!!s.urgent});
 return items;
}
const KIND_ORDER=['call','care','check','form','page'];
const KIND_LABEL={call:'긴급·상담 전화',care:'통합돌봄 안내',check:'자가점검 상황',form:'신청 서식',page:'다른 화면'};
// match(text,keyword)는 메인 검색의 낱말 규칙(ResourceSearch.queryMatch)을 그대로 쓴다.
function search(items,keyword,match,limit=3){
 const q=String(keyword||'').trim();if(!q)return [];
 const groups=[];
 const qn=norm(q);
 // 전화는 넓혀 찾지 않고 글자 그대로 맞을 때만 보인다(엉뚱한 번호가 위에 뜨지 않게).
 for(const kind of KIND_ORDER){const hit=items.filter(x=>x.kind===kind&&(kind==='call'?norm(x.text).includes(qn):match(x.text,q)));if(hit.length)groups.push({kind,label:KIND_LABEL[kind],total:hit.length,items:hit.slice(0,limit)})}
 return groups;
}
// 답 카드: 검색어 안에 열쇠말이 있으면(띄어쓰기 무시) 그 카드를 고른다. 위급 카드를 먼저 본다.
// not: 이 말이 검색어에 있으면 그 카드는 고르지 않는다(예: '화재감지기'에 화재 피해 카드를 띄우지 않음).
function answerFor(answers,keyword){
 const q=norm(keyword);if(q.length<2)return null;
 const list=[...(answers||[])].sort((a,b)=>(b.urgent?1:0)-(a.urgent?1:0));
 return list.find(a=>!(a.not||[]).some(k=>q.includes(norm(k)))&&a.keys.some(k=>{const n=norm(k);return n.length>=2&&(q.includes(n)||n.startsWith(q)&&q.length>=3)}))||null;
}
// 답 카드에 덧붙일 안내(검색어에 학생·혼자·야간 같은 말이 함께 있을 때만).
function answerExtras(answer,keyword){const q=norm(keyword);return ((answer&&answer.more)||[]).filter(m=>m.when.some(w=>q.includes(norm(w))))}
// 뜻이 둘로 갈리는 짧은 말은 먼저 묻는다(예: '전손' → 주택인지 차량인지).
const CLARIFY=[{word:'전손',ask:'어떤 피해인가요?',options:['주택 전손','차량 전손'],unless:['주택','집','화재','차량','자동차','차']}];
function clarify(keyword){const q=norm(keyword);const c=CLARIFY.find(x=>q===norm(x.word)||q.includes(norm(x.word))&&!x.unless.some(u=>q.includes(norm(u))));return c?{ask:c.ask,options:c.options}:null}
// 초성·오타 후보에 쓸 말: 분류, 답 카드 열쇠말, 기관·통합돌봄 서비스 이름 등.
function vocabulary({data,care,answers,situations}={}){
 const set=new Set(),add=w=>{const t=String(w||'').replace(/\([^)]*\)/g,'').trim();if(t.length>=2&&t.length<=20)set.add(t)};
 const tx=data&&data.taxonomy||{};for(const k of ['need','target','form'])(tx[k]||[]).forEach(add);
 // noTypo: 오타 후보로 쓰지 않을 짧은 말(예: '불면'을 '불길'로 고쳐 주지 않게).
 (answers||[]).forEach(a=>{add(a.title);a.keys.filter(k=>!(a.noTypo||[]).includes(k)).forEach(add)});
 (care&&care.services||[]).forEach(s=>add(s.name));
 (situations||[]).forEach(s=>add(s.need));
 for(const o of data&&data.organizations||[]){if(['중단','폐지'].includes(o.status))continue;add(o.name);for(const s of o.services||[])add(s.name)}
 return [...set];
}
// 초성 검색: 말의 첫소리가 검색어로 시작하면 먼저, 안에 들어 있으면 그다음.
function chosungMatches(vocab,keyword,limit=6){
 if(!isChosung(keyword))return [];
 const q=String(keyword).replace(/\s+/g,''),scored=[];
 for(const w of vocab){const c=chosung(w).replace(/\s+/g,'');const at=c.indexOf(q);if(at>=0)scored.push([w,at===0?0:1,w.length])}
 return scored.sort((a,b)=>a[1]-b[1]||a[2]-b[2]||a[0].localeCompare(b[0],'ko')).slice(0,limit).map(x=>x[0]);
}
// 오타: 결과가 없을 때만 부른다. 2~4글자는 1글자, 5글자 이상은 2글자까지 다른 말을 고른다.
function didYouMean(vocab,keyword){
 const q=norm(keyword);if(q.length<2||isChosung(keyword))return '';
 const limit=q.length>=5?2:1;let best='',bestD=limit+1,bestLen=Infinity;
 for(const w of vocab){const n=norm(w);if(Math.abs(n.length-q.length)>limit||n===q)continue;const d=distance(q,n);if(d<bestD||d===bestD&&n.length<bestLen){best=w;bestD=d;bestLen=n.length}}
 return bestD<=limit?best:'';
}
// 함께 보는 서비스(이용 기록은 쓰지 않는다).
// ① 같은 종류의 다른 기관을 오산→인근 시→경기→전국 순서로, ② 모자라면 욕구영역·대상이 겹치는 다른 기관 서비스로 채운다.
// ②에서는 흔한 분류(예: 위기가구)는 가볍게, 드문 분류는 무겁게 세고, 분류를 많이 단 서비스는 조금 깎는다. 기관마다 하나씩.
const TIERS=['osan','near','gyeonggi','national-public','national-private'];
const tierRank=o=>{const k=TIERS.indexOf(o&&o.tier);return k<0?9:k};
const tags=(s,k)=>Array.isArray(s&&s.tags&&s.tags[k])?s.tags[k]:[];
function related(data,orgId,limit=4){
 const orgs=(data&&data.organizations||[]).filter(o=>!['중단','폐지'].includes(o.status));
 const me=orgs.find(o=>o.id===orgId);if(!me)return [];
 const all=orgs.flatMap(o=>(o.services||[]).map(s=>({o,s}))),N=all.length||1;
 const freq={need:{},target:{}};for(const {s} of all)for(const k of ['need','target'])for(const t of tags(s,k))freq[k][t]=(freq[k][t]||0)+1;
 const w=(k,t)=>Math.log((N+1)/((freq[k][t]||0)+1));
 const mine={need:new Set((me.services||[]).flatMap(s=>tags(s,'need'))),target:new Set((me.services||[]).flatMap(s=>tags(s,'target')))};
 const scoreOf=s=>{const n=tags(s,'need').filter(x=>mine.need.has(x)),t=tags(s,'target'),tShared=t.filter(x=>mine.target.has(x));
  if(!n.length||t.length&&mine.target.size&&!tShared.length)return null;
  const raw=n.reduce((a,x)=>a+w('need',x),0)*2+tShared.reduce((a,x)=>a+w('target',x),0);
  return {score:raw/Math.sqrt(Math.max(1,tags(s,'need').length)),shared:[...new Set([...n,...tShared])]}};
 const best=new Map();
 for(const {o,s} of all){if(o.id===me.id)continue;const sc=scoreOf(s);if(!sc)continue;const prev=best.get(o.id);if(!prev||sc.score>prev.score)best.set(o.id,{o,s,...sc})}
 const out=[],seen=new Set();
 // ① 같은 종류
 for(const o of orgs.filter(o=>o.id!==me.id&&me.kind&&o.kind===me.kind&&(o.services||[]).length).sort((a,b)=>tierRank(a)-tierRank(b)||a.name.localeCompare(b.name,'ko'))){
  if(out.length>=limit)break;const b=best.get(o.id);out.push({o,s:b?b.s:o.services[0],shared:b?b.shared:[],why:'같은 종류 기관'});seen.add(o.id)}
 // ② 겹치는 분류: 가장 높은 점수의 절반 이상만
 const rest=[...best.values()].filter(x=>!seen.has(x.o.id)),top=Math.max(0,...rest.map(x=>x.score));
 for(const x of rest.filter(x=>x.score>=top*0.5).sort((a,b)=>b.score-a.score||tierRank(a.o)-tierRank(b.o)||a.o.name.localeCompare(b.o.name,'ko'))){
  if(out.length>=limit)break;out.push({o:x.o,s:x.s,shared:x.shared,why:'겹치는 분류: '+x.shared.slice(0,3).join('·')})}
 return out;
}
const api={norm,chosung,isChosung,distance,buildIndex,search,answerFor,answerExtras,clarify,vocabulary,chosungMatches,didYouMean,related,KIND_LABEL,PAGES};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.HubSearch=api;
})(typeof window!=='undefined'?window:globalThis);
