/* OY-RALS deep interpretation model v1: MMPI-style full report from the 25 CORE responses.
   Order: summary → response validity → domain profile → elevated-domain pattern → domain detail →
   critical items → linked patterns → strengths → understanding → role actions → interview → reassessment → one notice.
   Reads CORE (criteria.js), item knowledge and cross patterns. Never changes scores or safety decisions. */
(function(root){'use strict';
const node=typeof module!=='undefined'&&module.exports;
const OC=node?require('./oy-constants-v1.js'):root.OYConstants;
const C=node?require('./criteria.js'):root.YouthCriteria;
const CC=(()=>{try{return node?require('./case-context-core.js'):null}catch(_){return null}})()||{reconcile:(a,t)=>root.YouthCaseContextCore?root.YouthCaseContextCore.reconcile(a,t):null};
const K=node?require('./oy-item-knowledge-v1.js'):root.OYItemKnowledge;
const X=node?require('./oy-cross-patterns-v1.js'):root.OYCrossPatterns;
// Grade lens is optional: without it (or without a grade) the report is unchanged.
const GL=(()=>{try{return node?require('./oy-grade-lens-v1.js'):root.OYGradeLens}catch(_){return null}})();
// Evidence registry is optional too: it adds the "why" lines and source list, never a score or a level.
const EV=(()=>{try{return node?require('./oy-evidence-v1.js'):root.OYEvidence}catch(_){return null}})();
// Cross-lens reading is optional: it adds the multi-discipline interpretation and source buttons, never a score or a level.
const XL=(()=>{try{return node?require('./oy-cross-lens-v1.js'):root.OYCrossLens}catch(_){return null}})();
const VERSION='1.2.0-crosslens-20261216';
const LEVELS=['보고 없음','경미','주의','상승','현저'];
const SAFETY=OC.SAFETY_ITEMS,PRIORITY=[4,5,8,12,13,16,19,20];
const NOTICE='이 해석지는 25문항 응답을 OY-RALS 규칙에 따라 풀어 쓴 실무 참고자료입니다. 문장은 응답이 가리키는 상태를 읽기 쉽게 서술한 것이며, 진단·학대 판정·위험 예측이나 서비스 자격 결정이 아닙니다. 면담과 관찰로 확인한 사실이 응답보다 우선하고, 안전 신호가 있으면 이 해석지와 관계없이 소속기관의 보호·신고 절차를 먼저 따릅니다. 0~4점 기준과 교차 패턴은 전문가 내용타당도 검토 전 개발판입니다. 공식 점수와 안전판정은 CORE(criteria.js)가 정합니다.';
const DOMAIN_TEXT=[
 ['보호자와의 관계에서 학생이 안전하게 지내는지가 이 영역의 핵심입니다.','이번 응답에서 보호자에 의한 위해·방임은 보고되지 않았습니다. 면담에서 확인되면 보호자를 지원의 협력자로 함께할 수 있습니다.'],
 ['또래 관계 안에서의 피해·강요·가해가 이 영역의 핵심입니다.','이번 응답에서 또래 괴롭힘·강요·가해 행동은 보고되지 않았습니다. 면담에서 확인되면 학교 안 또래 관계를 지원의 발판으로 쓸 수 있습니다.'],
 ['마음의 고통과 안전 신호, 생활 리듬의 변화가 이 영역의 핵심입니다.','이번 응답에서 정서적 어려움은 보고되지 않았습니다. 면담에서 확인되면 다른 영역의 지원을 받아들일 여력이 있는지 함께 살핍니다.'],
 ['학교에 오고, 배우고, 학교에 마음을 두는 세 가지가 이 영역의 핵심입니다.','이번 응답에서 출결·학습·학교 소속감의 어려움은 보고되지 않았습니다. 면담에서 확인되면 학교를 지원을 시작할 장소로 쓸 수 있습니다.'],
 ['자신과 타인을 다치게 할 수 있는 행동이 이 영역의 핵심입니다.','이번 응답에서 위험행동·물질 사용은 보고되지 않았습니다. 면담에서 확인되면 어려움을 대화로 다룰 여지가 큽니다.'],
 ['학생 특성에 맞는 환경과 서비스가 제공되는지가 이 영역의 핵심입니다.','이번 응답에서 학습 편의·서비스 접근의 어려움은 보고되지 않았습니다. 필요한 학습 지원을 더할 때 걸림돌이 있는지 면담에서 확인합니다.'],
 ['돌봄을 받는 일, 가족 관계, 학생이 맡은 돌봄 책임이 이 영역의 핵심입니다.','이번 응답에서 돌봄·가족 관계의 어려움은 보고되지 않았습니다. 면담에서 확인되면 가정을 지원의 협력 자리로 삼을 수 있습니다.'],
 ['먹고, 입고, 머물고, 필요한 지원을 이용하는 생활 기반이 이 영역의 핵심입니다.','이번 응답에서 기본생활·주거의 어려움은 보고되지 않았습니다. 면담에서 확인되면 지원을 관계와 학교생활에 집중할 수 있습니다.'],
 ['원하는 활동에 참여하고 믿을 어른에게 도움을 받는 연결이 이 영역의 핵심입니다.','이번 응답에서 활동 참여·믿을 어른의 어려움은 보고되지 않았습니다. 학생이 꼽는 어른과 활동을 면담에서 확인해 지지망의 발판으로 씁니다.'],
 ['디지털 이용 조절과 온라인 안전이 이 영역의 핵심입니다.','이번 응답에서 디지털 이용·온라인 안전의 어려움은 보고되지 않았습니다. 면담에서 확인되면 온라인 소통을 연결 수단으로 쓸 수 있습니다.']
];
const isNum=v=>typeof v==='number';
// Korean particle by final consonant of the last Hangul syllable: josa('정서','은','는').
function josa(word,a,b){const m=String(word).match(/[가-힣](?=[^가-힣]*$)/);if(!m)return word+a;return word+((m[0].charCodeAt(0)-0xAC00)%28?a:b)}
const STRENGTH_LABEL=['보호자와의 관계','또래 관계','정서 상태','학교생활','행동 조절','학습 환경','가정의 돌봄','생활 기반','지지 관계','디지털 생활'];
const STRENGTH_ORDER=[3,1,8,6,2,4,7,9,5,0];
const topic=n=>K.item(n).topic;
const topics=ns=>ns.map(topic).join(', ');
function validity(values,c){
 const known=values.filter(isNum),rows=[];
 rows.push({label:'응답 완성도',state:c.unknownItems.length?(c.safetyUnknown.length?'보류':'주의'):'양호',
  text:c.unknownItems.length?'25문항 중 '+c.knownCount+'문항이 확인되었고, '+josa(topics(c.unknownItems),'은','는')+' 아직 확인되지 않았습니다(미상). 미상은 어려움이 없다는 뜻으로 읽지 않으며, 해당 영역은 확인된 내용만으로 읽습니다.'+(c.safetyUnknown.length?' 안전과 직결된 '+josa(topics(c.safetyUnknown),'이','가')+' 미상이어서 현재 안전 판단을 마치지 못한 상태입니다.':''):'25문항이 모두 확인되어 전체 프로파일을 그대로 읽을 수 있습니다.'});
 if(known.length>=20){
  const counts=[0,1,2,3,4].map(s=>known.filter(v=>v===s).length),mode=counts.indexOf(Math.max(...counts));
  if(known.every(v=>v===0))rows.push({label:'어려움 보고 없음',state:'주의',text:'모든 문항에서 어려움이 보고되지 않았습니다. 실제로 어려움이 적은 학생일 수도 있고, 평가자가 학생의 생활을 볼 기회가 적었거나 학생이 어려움을 드러내지 않은 경우에도 이렇게 나타납니다. 정보원(학생·보호자·교사)을 넓혀 한 번 더 살펴봅니다.'});
  else if(mode>0&&counts[mode]/known.length>=0.9)rows.push({label:'변별 낮음',state:'주의',text:'확인된 문항의 90% 이상이 같은 점수로 응답되어 문항별 차이가 거의 없습니다. 영역별 해석보다 전체적인 어려움의 크기를 보여 주는 응답으로 읽고, 가장 시급한 문항을 면담으로 가려냅니다.'});
  if(counts[4]>=8)rows.push({label:'극단 응답',state:'주의',text:'가장 심한 수준의 응답이 '+counts[4]+'문항으로 많습니다. 실제 위기가 겹친 상황이거나 평가 당시의 긴박함이 점수 전반에 반영된 경우입니다. 이 문항들 중 현재 진행 중인 것과 과거 사건을 구분해 우선순위를 정합니다.'});
 }
 const pairs=[[2,3,[16,19],'방임 의심은 높게 응답되었는데 일상 돌봄 공백과 생활물품 부족은 보고되지 않았습니다. 방임 판단의 근거가 된 구체적 장면을 기록해 두면 이후 협의가 분명해집니다.'],
  [7,3,[6],'자해·죽음 관련 신호는 높게 응답되었는데 정서적 고통은 보고되지 않았습니다. 학생이 고통을 드러내지 않거나 평가자가 정서 상태를 볼 기회가 적었던 경우에 나타나는 조합이므로, 안전 신호의 근거를 중심으로 정서 상태를 직접 살펴봅니다.'],
  [8,3,[6],'급격한 수면·불안 변화는 높게 응답되었는데 정서적 고통은 보고되지 않았습니다. 신체 건강, 생활환경 변화, 약물 영향처럼 정서 외 원인을 함께 살펴봅니다.'],
  [1,3,[17],'보호자 위해 의심은 높게 응답되었는데 가족관계의 영향은 보고되지 않았습니다. 위해가 가족 갈등으로 축소되거나 반대로 분리되어 기록되지 않았는지 두 내용의 근거를 맞춰 봅니다.']];
 pairs.forEach(([a,min,others,text])=>{if(isNum(values[a-1])&&values[a-1]>=min&&others.every(o=>values[o-1]===0))rows.push({label:'문항 간 대조',state:'주의',text})});
 const level=c.safetyUnknown.length||c.knownCount<13?'보류':rows.some(r=>r.state!=='양호')?'주의':'양호';
 const summary=level==='양호'?'응답이 고르게 확인되어 이 해석지를 그대로 사례 이해에 사용할 수 있습니다.':level==='주의'?'이 해석지를 사용할 수 있으며, 표시된 점을 면담에서 함께 확인하면 해석의 정확도가 높아집니다.':'확인된 정보가 부족해 전체 프로파일보다 확인된 문항 중심으로 읽어야 하는 결과입니다.';
 return {level,summary,rows};
}
function profile(values){
 let off=0;
 return K.DOMAIN_SIZES.map((size,d)=>{
  const nums=Array.from({length:size},(_,k)=>off+k+1);off+=size;
  const vals=nums.map(n=>values[n-1]),known=vals.filter(isNum),unknown=nums.filter(n=>values[n-1]==='unknown');
  const peak=known.length?Math.max(...known):null,sum=known.reduce((a,b)=>a+b,0),mean=known.length?sum/known.length:null;
  const positive=nums.filter(n=>isNum(values[n-1])&&values[n-1]>0);
  return {id:d,name:K.DOMAIN_NAMES[d],items:nums,known:known.length,unknown,peak,sum,max:size*4,mean,positive,
   level:peak===null?null:peak,label:peak===null?'판단 보류':LEVELS[peak]+(unknown.length?' · 일부 미상':''),clear:!unknown.length&&known.length===size&&peak===0};
 });
}
function axes(values){
 return K.AXES.map(a=>{
  const known=a.items.filter(n=>isNum(values[n-1])),peak=known.length?Math.max(...known.map(n=>values[n-1])):null;
  const high=known.filter(n=>values[n-1]>=2).sort((x,y)=>values[y-1]-values[x-1]);
  return {id:a.id,name:a.name,peak,high,unknown:a.items.filter(n=>values[n-1]==='unknown'),
   text:peak===null?'확인된 응답이 없어 판단을 보류합니다.':peak===0?'어려움이 보고되지 않았습니다.':high.length?high.slice(0,3).map(topic).join(', ')+'에서 어려움이 두드러집니다.':'가벼운 어려움만 보고되었습니다.'};
 });
}
function rankDomains(prof){return prof.filter(d=>d.peak!==null&&d.peak>=2).sort((a,b)=>b.peak-a.peak||b.mean-a.mean||b.sum-a.sum||a.id-b.id)}
function code(values,prof,patterns,valid){
 const ranked=rankDomains(prof);
 if(!prof.some(d=>d.known))return {kind:'none',domains:[],name:'정보 확인 전 프로파일',text:'확인된 응답이 없어 프로파일을 그릴 수 없습니다. 안전문항부터 확인하고 학생과 가까운 어른에게서 정보를 모읍니다.'};
 if(valid.rows.some(r=>r.label==='변별 낮음')&&ranked.length>=5)return {kind:'flat',domains:ranked.map(d=>d.id),name:'전 영역 고른 상승 프로파일',text:'대부분의 영역이 비슷한 높이로 올라와 있어 특정 영역보다 생활 전반이 함께 흔들리고 있는 프로파일입니다. 이런 응답에서는 영역별 순서보다 안전 문항과 기본생활 문항을 먼저 가려내고, 나머지는 면담으로 우선순위를 다시 세웁니다.'};
 if(!ranked.length){
  const light=prof.filter(d=>d.peak===1);
  return {kind:'low',domains:[],name:light.length?'가벼운 신호 분산 프로파일':'낮은 프로파일',
   text:light.length?'주의 수준 이상의 문항 없이 '+light.map(d=>d.name).join('·')+' 영역에서 가벼운 어려움만 보고되었습니다. 지금은 집중 개입보다 학생이 느끼는 불편을 듣고 변화를 지켜보는 단계입니다.':'확인된 모든 문항에서 어려움이 보고되지 않았습니다. 응답 타당성 항목을 함께 보고, 학생이 편하게 도움을 청할 경로를 확인해 두는 것으로 충분한 단계입니다.'};
 }
 const top=ranked.slice(0,2);
 const lead=top.map(d=>d.positive.filter(n=>values[n-1]>=2).sort((a,b)=>values[b-1]-values[a-1])[0]);
 const leadText=lead.map(n=>K.reading(n,values[n-1])).join(' ');
 if(top.length===1){
  const d=top[0],p=patterns.find(x=>x.items.every(n=>K.DOMAIN_OF[n-1]===d.id));
  return {kind:'single',domains:[d.id],name:p?p.name:d.name+' 집중 프로파일',
   text:d.name+' 영역 한 곳에 어려움이 모여 있는 프로파일입니다. '+(p?p.loop+' 문항별 상태는 아래 영역별 심층 해석에 적었습니다.':leadText+' 다른 영역은 상대적으로 유지되고 있어, 이 영역부터 집중해 지원해 볼 수 있습니다.')};
 }
 const ids=top.map(d=>d.id);
 const p=patterns.find(x=>{const ds=x.items.map(n=>K.DOMAIN_OF[n-1]);return ids.every(id=>ds.includes(id))})||patterns.find(x=>x.items.some(n=>K.DOMAIN_OF[n-1]===ids[0]));
 // 2026-12-16: 가장 높은 영역에 닿지 않는 패턴 이름으로 프로파일을 부르지 않습니다(안전 우선 사례가 학습 패턴으로 불리던 문제).
 const third=ranked[2];
 return {kind:'pair',domains:ids,name:p?p.name:top.map(d=>d.name).join('–')+' 동반 상승 프로파일',
  text:top.map(d=>d.name).join(' × ')+' 영역이 가장 높게 올라온 프로파일입니다. '+(p?p.loop+' 문항별 상태는 아래 영역별 심층 해석에 적었습니다.':leadText+' 두 영역의 어려움이 같은 시기에 나타나고 있어, 한쪽만 지원하면 다른 쪽이 회복을 붙잡는 구조가 되기 쉽습니다.')+(third?' 그다음으로 '+third.name+' 영역('+LEVELS[third.peak]+')이 뒤따릅니다.':'')};
}
function domainDetail(values,d){
 const items=d.items.map(n=>{const v=values[n-1],k=K.item(n);return {n,topic:k.topic,value:v,anchor:isNum(v)?k.a[v]:null,reading:isNum(v)&&v>0?K.reading(n,v):null,sign:k.d,question:k.q}});
 const readings=items.filter(x=>x.reading).sort((a,b)=>b.value-a.value).map(x=>({topic:x.topic,text:x.reading}));
 const zero=items.filter(x=>x.value===0).map(x=>x.topic),unk=items.filter(x=>x.value==='unknown').map(x=>x.topic);
 const notes=[zero.length&&readings.length?josa(zero.join(', '),'은','는')+' 어려움이 보고되지 않아, 이 영역의 어려움은 특정 부분에 모여 있습니다.':'',unk.length?josa(unk.join(', '),'은','는')+' 아직 확인되지 않아(미상) 이 부분은 판단을 보류합니다.':''].filter(Boolean);
 const lead=DOMAIN_TEXT[d.id][0],text=[lead,...readings.map(x=>x.text),...notes].join(' ');
 const signs=items.filter(x=>isNum(x.value)&&x.value>=2).map(x=>x.sign);
 return {id:d.id,name:d.name,label:d.label,peak:d.peak,mean:d.mean,sum:d.sum,max:d.max,unknown:d.unknown,lead,readings,notes,text,signs,items};
}
function critical(values,c,p){
 const list=[];
 // Explicit urgent checks lead the safety section in the evaluator's own words.
 ((p&&p.explicit)||[]).forEach(t=>list.push({n:null,kind:'긴급',value:null,topic:'체크된 긴급 상황',reading:/^\d+번 추가확인: /.test(t)?topic(+String(t).match(/^\d+/)[0])+' 현재 안전 추가확인에서 “'+String(t).replace(/^\d+번 추가확인: /,'')+'”을 선택했습니다.':'평가 화면에서 “'+t+'” 항목을 체크했습니다.',action:'일반 상담 예약이나 사례회의를 기다리지 않고 지금 바로 보호 조치를 시작합니다. 급박한 위해는 112·119, 학대·성적 침해 의심은 신고 절차를 따릅니다.'}));
 SAFETY.forEach(n=>{const v=values[n-1];if(isNum(v)&&v>0)list.push({n,kind:'안전',value:v,topic:topic(n),reading:K.reading(n,v),action:K.item(n).e});else if(v==='unknown')list.push({n,kind:'안전 미상',value:v,topic:topic(n),reading:josa(topic(n),'이','가')+' 아직 확인되지 않아(미상) 현재 안전 판단을 마치지 못했습니다.',action:'오늘 안에 학생과 안전한 곳에서 직접 면담해 '+josa(topic(n),'을','를')+' 확인하고 결과를 평가에 기록합니다.'})});
 PRIORITY.forEach(n=>{const v=values[n-1];if(isNum(v)&&v>=3)list.push({n,kind:'우선',value:v,topic:topic(n),reading:K.reading(n,v),action:K.item(n).e})});
 const pending=c.pendingChecks.map(topic);
 return {list,pending,procedure:c.urgent||c.safetyUnknown.length||c.pendingChecks.length?'안전 신호가 있는 문항은 총점이나 다른 지원보다 먼저 다룹니다. 학대·위해가 의심되면 사실 확정을 기다리지 않고 신고의무와 소속기관 보호 절차를 따르며, 즉각적인 위험은 112·119로 연락합니다.':''};
}
// A score of 0 means "not reported", never a confirmed protective factor (project rule). When any safety signal
// is present, from the scale, an urgent check or the narrative, these reassuring lines are left out altogether:
// "정서가 안정적" next to an exploitation threat misleads. Domains the narrative names as a difficulty are left out too.
function strengths(values,prof,crit,p){
 if(crit&&crit.list.some(x=>x.kind==='안전'||x.kind==='긴급'))return [];
 let named=new Set();
 try{const r=CC&&p&&p.caseContext?CC.reconcile(values,p.caseContext):null;
  if(r&&r.needsSafetyAttention)return [];
  (r?r.signals:[]).filter(s=>['reported','unverified'].includes(s.polarity)&&s.subject!=='third-party').forEach(s=>s.items.forEach(n=>named.add(K.DOMAIN_OF[n-1])));}catch(_){}
 const out=STRENGTH_ORDER.filter(id=>prof[id].clear&&!named.has(id)).map(id=>({domain:prof[id].name,label:STRENGTH_LABEL[id],text:DOMAIN_TEXT[id][1]}));
 [[23,'믿을 어른이 없다는 어려움은 보고되지 않았습니다. 학생이 꼽는 어른을 면담에서 확인해 첫 연결 고리로 세웁니다.'],[11,'학교 소속감의 어려움은 보고되지 않았습니다. 면담에서 확인되면 학교 안 지원이 잘 받아들여질 조건입니다.'],[22,'활동 참여의 어려움은 보고되지 않았습니다. 학생이 이어 가는 활동을 면담에서 확인해 회복과 지지의 자리로 씁니다.']].forEach(([n,t])=>{if(values[n-1]===0&&!prof[K.DOMAIN_OF[n-1]].clear&&!named.has(K.DOMAIN_OF[n-1]))out.push({domain:topic(n),label:{23:'믿을 어른',11:'학교 소속감',22:'활동 참여'}[n],text:t})});
 return out;
}
function rankItems(values){return values.map((v,i)=>({n:i+1,v})).filter(x=>isNum(x.v)&&x.v>0).sort((a,b)=>Number(SAFETY.includes(b.n))-Number(SAFETY.includes(a.n))||b.v-a.v||a.n-b.n)}
function understanding(values,c,cd,patterns,str,crit){
 const top=rankItems(values).filter(x=>x.v>=2).sort((a,b)=>b.v-a.v||a.n-b.n).slice(0,3);
 if(!c.knownCount)return '확인된 응답이 없어 학생의 모습을 그릴 수 있는 정보가 아직 없습니다. 안전문항부터 확인하고 학생과 가장 가까운 어른에게 정보를 모으는 것이 첫 단계입니다.';
 if(!top.length)return '이번 응답에서 이 학생의 어려움은 가볍거나 드러나지 않은 상태입니다. 지금은 학생이 일상에서 느끼는 불편과 바라는 변화를 듣고, 힘들 때 연락할 수 있는 어른을 분명히 해 두는 것이 가장 좋은 지원입니다.'+(crit.list.length?' 다만 '+crit.list.map(x=>x.topic.replace(/\s*(?:안전\s*)?신호$/,'')).join('·')+(crit.list.every(x=>x.kind==='안전 미상')?' 부분이 아직 확인되지 않아 현재 상황을 먼저 직접 살펴봅니다.':' 신호가 있어 이 부분의 현재 상황은 먼저 직접 살펴봅니다.'):'');
 const s=['이 학생은 '+josa(top.map(x=>topic(x.n)).join(', '),'이','가')+' 가장 두드러지는 학생입니다.'];
 if(patterns[0])s.push(patterns[0].loop.split(/(?<=다\.)\s/)[0]);
 if(patterns[1])s.push('동시에 '+patterns[1].name.replace(/ 패턴$/,'')+' 흐름도 함께 나타납니다. '+patterns[1].loop.split(/(?<=다\.)\s/)[0]);
 const safety=crit.list.filter(x=>x.kind==='안전');
 // 2026-12-17: 앞 패턴 문장이 이미 안전 확인을 말했으면 같은 말을 다시 쓰지 않습니다(바로 뒤 '가장 먼저 할 일'이 안전 면담을 다시 짚음).
 if(safety.length&&!s.slice(1).some(t=>/안전 확인|현재 안전/.test(t)))s.push(josa(safety.map(x=>x.topic).join(', '),'이','가')+' 응답되어 모든 지원에 앞서 현재 안전을 먼저 확인합니다.');
 if(str.length)s.push(josa(str.length>1?josa(str[0].label,'과','와')+' '+str[1].label:str[0].label,'은','는')+' 이번 응답에서 어려움이 보고되지 않아, 면담에서 확인되면 지원을 시작할 발판이 됩니다.');
 // 2026-12-16: 두 패턴의 첫 개입이 같은 안전 면담이면 한 번만 씁니다.
 const firsts=[];patterns.slice(0,2).forEach(p=>{const f=p.first;if(!firsts.some(g=>g===f||(/안전 면담/.test(g)&&/안전 면담/.test(f))))firsts.push(f)});
 s.push(firsts.length>1?'먼저, '+firsts[0]+' 이어서, '+firsts[1]:'가장 먼저 할 일: '+(firsts[0]||K.item(top[0].n).e));
 return s.join(' ');
}
// 2026-12-20: 단계별 개입계획에 이미 적힌 과제는 직무별 목록에서 다시 쓰지 않고, 그 직무가 계획의 어느 과제를 맡는지만 짚습니다.
function roles(values,patterns,plan){
 const items=rankItems(values).filter(x=>x.v>=2||SAFETY.includes(x.n)).slice(0,5);
 const inPlan=new Set(((plan)||[]).flatMap(ph=>ph.rows.map(x=>x.what)));
 const pick=key=>[...new Set(items.map(x=>K.item(x.n)[key]))].filter(t=>!inPlan.has(t)).slice(0,4);
 const note={'교육복지사':'단계별 개입계획에서 교육복지사·상담교사가 표시된 과제를 맡습니다.','사례관리자':'단계별 개입계획에서 복지관·지역 기관과 전문기관 연계가 표시된 과제를 맡습니다.'};
 return [{role:'교사',items:pick('t')},{role:'교육복지사',items:pick('e')},{role:'사례관리자',items:pick('c')}].map(r=>r.items.length||!note[r.role]||!inPlan.size?r:{role:r.role,items:[note[r.role]]}).filter(r=>r.items.length);
}
function questions(values,patterns){
 const out=[],seen=new Set();
 patterns.slice(0,3).forEach(p=>{out.push({about:p.name,q:p.q});p.items.forEach(n=>seen.add(n))});
 rankItems(values).filter(x=>x.v>=2||SAFETY.includes(x.n)).forEach(x=>{if(out.length<7&&!seen.has(x.n)){out.push({about:topic(x.n),q:K.item(x.n).q});seen.add(x.n)}});
 values.forEach((v,i)=>{if(v==='unknown'&&out.length<8&&SAFETY.includes(i+1))out.push({about:topic(i+1)+' (미상)',q:K.item(i+1).q})});
 return out;
}
function reassess(values){
 // 2026-12-16: 다음 목표는 한 단계 낮은 기준의 문장을 그대로 붙이면 나빠진 상태처럼 읽혀서, '한 단계 가벼운 수준'임을 밝혀 씁니다. 안전 문항은 단계가 아니라 안전 계획 이행이 목표입니다.
 return rankItems(values).filter(x=>x.v>=2).slice(0,6).map(x=>({n:x.n,topic:topic(x.n),now:x.v,safety:SAFETY.includes(x.n),nowText:K.item(x.n).a[x.v],target:SAFETY.includes(x.n)?'안전 계획이 지켜지고, 위험이 생기면 학생이 먼저 알릴 수 있는 상태':[3,4].includes(x.n)?'피해가 멈추고, 다시 생기면 학생이 바로 알릴 어른과 경로가 정해진 상태':'한 단계 가벼운 수준으로 줄어든 상태 (기준: '+K.item(x.n).a[x.v-1]+')'}));
}
// Same conditions that put the five-level index at its safety-first ceiling: explicit check, confirmed current risk, or a 3-4 point safety item.
function urgentLevel(values,c,p){return !!((p&&p.explicit)||[]).length||c.checkItems.some(n=>((p&&p.followups)||{})[n]==='yes')||SAFETY.some(n=>isNum(values[n-1])&&values[n-1]>=3)}
// Who acts today versus who carries the case afterwards, for the safety signals (Claude draft; confirm against local agreements).
/* 2026-11-16 지훈 결정: 신호 하나만 고르지 않고 해당하는 안전 신호마다 오늘의 대응을 모두 싣는다.
   순서: 학대·방임 의심(1·2번)은 신고의무가 있어 늘 맨 앞, 그다음은 점수가 높은 신호부터(같으면 자해 → 성적 위해 → 강요·협박).
   주관은 맨 앞 신호의 기관. 해바라기센터·마주봄센터는 25번(성적 요구·성착취)일 때만 나온다. 4번(강요·협박·착취)은 경찰·학교폭력 절차로 간다.
   score(n)을 주지 않으면(서술 단서) 위 기본 순서를 쓴다. */
const SAFETY_ROUTES=[
 {items:[1,2],fixed:true,immediate:'발견한 교직원의 아동학대 신고(112) → 시·군·구 아동학대전담공무원·아동보호전문기관',lead:'시·군·구 아동학대전담공무원·아동보호전문기관, 학교·복지관 협력'},
 {items:[7],immediate:'학교 상담교사(Wee)·위기관리위원회의 당일 안전 면담, 급박하면 119·112',lead:'정신건강복지센터, 학교 Wee·복지관 협력'},
 {items:[25],immediate:'경찰 신고(112·117)와 증거 보전 안내 → 해바라기센터·디지털성범죄 피해 지원기관(마주봄센터)',lead:'해바라기센터·마주봄센터, 학교는 보호 조치와 학교폭력 절차'},
 {items:[4],immediate:'경찰(112·학교폭력 117) 상담·신고와 증거 보전 안내 → 학교폭력 사안 절차',lead:'학교(학교폭력 사안 절차)·학교전담경찰관, 청소년상담복지센터 협력'}
];
function safetyRoute(has,explicit,score){
 const hit=SAFETY_ROUTES.map((r,i)=>({r,i,v:score?Math.max(...r.items.map(n=>has(n)?(score(n)||0):0)):0})).filter(x=>x.r.items.some(has));
 if(!hit.length)return explicit?{immediate:'112·119 즉시 연락과 학교 위기관리위원회 소집',lead:null,routes:[]}:null;
 hit.sort((a,b)=>(b.r.fixed?1:0)-(a.r.fixed?1:0)||b.v-a.v||a.i-b.i);
 return {immediate:hit.map(x=>x.r.immediate).join(' 그리고 '),lead:hit[0].r.lead,routes:hit.map(x=>x.r.items[0])};
}
// Integrated case management view: intervention level, lead agency, ecology, phased plan, meeting agenda, consultant notes.
const ECO=[['self','개인'],['family','가족'],['school','학교'],['community','지역사회']];
const OWNER={protect:'아동보호·수사기관',crisis:'정신건강 위기대응',school:'학교(담임·교육복지사·Wee)',welfare:'복지관 통합사례관리',specialist:'전문 상담·치료기관'};
function casework(values,c,prof,patterns,crit,str,p){
 const val=n=>values[n-1],active=n=>isNum(val(n))&&(val(n)>=2||(SAFETY.includes(n)&&val(n)>=1));
 const act=values.map((v,i)=>i+1).filter(active);
 const safetyHigh=SAFETY.some(n=>isNum(val(n))&&val(n)>=2)||!!(p.explicit||[]).length||c.checkItems.some(n=>(p.followups||{})[n]==='yes');
 const safetyAny=crit.list.some(x=>x.kind.startsWith('안전'));
 const lv=c.observedLevel;
 const L=[
  {id:'monitor',name:'관찰·예방',contact:'담임이 학기 중 정기적으로 안부를 확인',meeting:'별도 사례회의 없이 담임·상담교사가 공유',review:'다음 정기 평가 때 재확인'},
  {id:'brief',name:'단기 개별지원',contact:'담당 교사·상담교사가 2주에 1회 이상 만남',meeting:'교내 담당자 간 협의 1회',review:'6~8주 뒤 재평가'},
  {id:'general',name:'일반 사례관리 (학교·복지 협력)',contact:'주 담당자가 1~2주에 1회 학생 접촉',meeting:'4주 안에 학교·복지 담당 협의(학맞통 협의 검토)',review:'3개월마다 재사정'},
  {id:'intensive',name:'집중 사례관리 (다기관)',contact:'주 담당자가 주 1회 이상 학생 접촉, 가족 접촉 병행',meeting:'2주 안에 다기관 사례회의',review:'1개월마다 진행 점검, 3개월 재사정'},
  {id:'crisis',name:'위기개입 후 집중 사례관리',contact:'당일 안전 확인, 이후 안정될 때까지 매일~주 2회 확인',meeting:'보호 조치 직후 긴급 사례회의',review:'안전 확보 후 2주 안에 전체 재사정'}];
 // Never below what the safety answers require: a current-risk follow-up left unconfirmed runs at the intensive level (provisional level 4),
 // and any positive or still-unknown safety item starts at least at direct individual support.
 const pending=c.pendingChecks.length>0,safetyPos=crit.list.some(x=>x.kind==='안전'),safetyOpen=crit.list.some(x=>x.kind==='안전 미상');
 const level=safetyHigh?L[4]:(safetyAny&&lv>=2)||pending?L[3]:(safetyPos||safetyOpen)&&lv<1?L[1]:L[[0,1,2,3][lv]];
 const reason=safetyHigh?'안전 신호가 뚜렷해 보호 조치가 다른 지원보다 앞서야 하는 사례입니다.':safetyAny&&lv>=2?'안전 신호와 여러 영역의 어려움이 함께 있어 한 담당자가 감당하기 어려운 사례입니다.':pending?'현재 안전 추가확인이 아직 확인되지 않아, 확인을 마칠 때까지 집중 수준으로 운영합니다(잠정).':safetyPos&&lv<1?'안전 관련 응답이 있어 오늘 안에 현재 안전을 확인하고, 담당자가 직접 만나는 개별지원으로 시작합니다.':safetyOpen&&lv<1?'안전 문항이 아직 확인되지 않아(미상) 오늘 안에 직접 확인하고, 담당자가 직접 만나는 개별지원으로 시작합니다.':['어려움이 가볍게 보고되어 관계를 유지하며 지켜보는 단계입니다.','어려움이 한두 영역에 모여 있어 해당 영역 담당이 직접 지원하는 것이 효율적입니다.','두 개 이상의 생활영역이 함께 흔들려 학교와 지역 복지가 역할을 나눠야 하는 사례입니다.','여러 영역의 어려움이 동시에 크게 나타나 다기관이 한 계획으로 움직여야 하는 사례입니다.'][lv];
 // lead agency from where the active difficulties sit
 const own={};act.forEach(n=>{const o=K.item(n).owner;own[o]=(own[o]||0)+(val(n)||1)});
 const order=Object.keys(own).sort((a,b)=>own[b]-own[a]);
 const first=own.protect?'protect':own.crisis?'crisis':null;
 const main=order.find(o=>o==='school'||o==='welfare')||order[0];
 /* 4번은 안전 문항이 아니다. 현재 위험 추가확인이 「예」일 때만 오늘의 대응에 싣는다(① 안전과 같은 기준). */
 const yes4=(p.followups||{})[4]==='yes',sc=n=>isNum(val(n))?val(n):0;
 const route0=safetyRoute(n=>isNum(val(n))&&(SAFETY.includes(n)?val(n)>=1:n===4?yes4&&val(n)>=1:val(n)>=2),!!(p.explicit||[]).length,sc);
 // A specialist agency leads only at the intensive/crisis levels and when its own item is 2+; suspected abuse always goes to the statutory route.
 const abuseAny=[1,2].some(n=>isNum(val(n))&&val(n)>=1),leadRoute=['intensive','crisis'].includes(level.id)||abuseAny?safetyRoute(n=>isNum(val(n))&&([1,2].includes(n)?val(n)>=1:n===4?yes4&&val(n)>=2:val(n)>=2),false,sc):null;
 const route=route0&&{...route0,lead:leadRoute&&leadRoute.lead||null};
 /* 보호·위기 기관은 오늘의 대응 경로가 주관을 정할 때만 주관이 된다. 경로가 없으면(예: 4번 2점, 현재 위험 아님) 학교가 맡는다. */
 const lead=route&&route.lead?route.lead:main&&!['protect','crisis'].includes(main)?OWNER[main]:main||route?OWNER.school:'학교 담임',immediate=route?route.immediate:'';
 const partners=order.filter(o=>o!==main&&!(route&&route.lead&&['protect','crisis'].includes(o))).map(o=>OWNER[o]).concat(route&&route.lead&&main?[OWNER[main]]:[]);
 const leadText=route&&route.lead?'안전 신호가 있어 오늘의 즉시 대응과 이후 사례관리 주관을 나눕니다. 오늘의 즉시 대응: '+route.immediate+'. 이후 사례관리: '+josa(route.lead.replace(/ \(.*\)$/,''),'이','가')+' 주관합니다.':(first==='protect'?'아동보호·수사기관의 판단과 보호 조치가 가장 먼저입니다. 그 뒤 ':first==='crisis'?'정신건강 위기대응 기관과 함께 하는 안전 확인이 가장 먼저입니다. 그 뒤 ':'')+(main==='welfare'?'생활 기반·가족 영역의 비중이 커서 복지관 통합사례관리가 주관하고 학교가 협력하는 구조가 맞습니다.':main==='school'?'어려움이 학교생활 안에 주로 드러나 학교(담임·교육복지사)가 주관하고 지역 기관이 협력하는 구조가 맞습니다.':'지원 영역에 맞는 기관이 주관합니다.');
 // ecology
 const ecology=ECO.map(([id,name])=>{
  const items=K.ITEMS.filter(k=>k.eco===id);
  const hard=items.filter(k=>active(k.n)).sort((a,b)=>val(b.n)-val(a.n)).map(k=>k.topic);
  const ok=items.filter(k=>val(k.n)===0).map(k=>k.topic);
  const unk=items.filter(k=>val(k.n)==='unknown').map(k=>k.topic);
  return {id,name,hard,ok,unk,res:[...new Set(items.filter(k=>active(k.n)).flatMap(k=>k.res.split(', ')))]};
 });
 // family engagement
 const abuse=[1,2].some(n=>isNum(val(n))&&val(n)>=1)||[1,2].some(n=>val(n)==='unknown');
 const famHigh=[16,17,18].some(n=>isNum(val(n))&&val(n)>=2);
 const family=abuse?'보호자 관련 안전 신호가 있거나 확인되지 않았습니다. 보호자에게 먼저 연락하지 않고, 연락이 학생에게 안전한지 보호 담당과 판단한 뒤 접촉 방식을 정합니다.':famHigh?'가족 상황이 어려움의 중심에 있어 보호자를 문제의 원인보다 함께 해결할 협력자로 초대합니다. 첫 연락은 학생의 어려움보다 가족이 받을 수 있는 도움을 중심으로 시작합니다.':'보호자에게는 학교에서 보이는 학생의 변화와 학교가 할 지원을 먼저 알리고, 가정에서 본 모습을 함께 듣습니다.';
 // phased plan
 const top=patterns.slice(0,3),ranked=rankItems(values).filter(x=>x.v>=2||SAFETY.includes(x.n));
 const RANK=['protect','crisis','welfare','school','specialist'];
 const pOwner=pt=>OWNER[pt.items.map(n=>K.item(n).owner).sort((a,b)=>RANK.indexOf(a)-RANK.indexOf(b))[0]];
 const now=[],used=new Set();
 if(crit.list.some(x=>x.kind==='긴급'))now.push({what:crit.list.find(x=>x.kind==='긴급').action,who:'발견한 교직원 → 112·119·보호 담당'});
 crit.list.filter(x=>x.kind.startsWith('안전')).forEach(x=>{now.push({what:x.action,who:[1,2,25].includes(x.n)?'교사 → 아동보호·수사기관':'교육복지사·상담교사'});if(x.kind==='안전'){const k=K.item(x.n);now.push({what:k.c,who:OWNER[k.owner]});used.add(x.n)}});
 const planned=[];
 top.forEach(pt=>{if(planned.some(q=>q.items.some(n=>pt.items.includes(n))&&!pt.safety))return;planned.push(pt)});
 if(planned[0]&&!planned[0].safety)now.push({what:planned[0].first,who:pOwner(planned[0])});
 if(!now.length)now.push({what:'학생과 짧게 만나 지금 가장 힘든 일과 바라는 변화를 듣습니다.',who:'담임'});
 const short=[];
 // 2026-12-16: 즉시 단계에 이미 안전 면담·안전 계획이 있으면 단기에는 같은 일을 다시 쓰지 않고 그 계획의 점검을 씁니다.
 const SAFE_RE=/안전 면담|안전 계획/,nowSafe=()=>now.some(x=>SAFE_RE.test(x.what));
 planned.slice(1).forEach(pt=>{if(SAFE_RE.test(pt.first)&&nowSafe()){const f='함께 만든 안전 계획이 지켜지는지 주 1회 이상 학생과 점검하고, 필요하면 계획을 고칩니다.';if(!short.some(x=>x.what===f))short.push({what:f,who:pOwner(pt)})}else short.push({what:pt.first,who:pOwner(pt)})});
 ranked.slice(0,3).forEach(x=>{const t=K.item(x.n).e;if(short.length<4&&!short.some(s=>s.what===t)&&!now.some(s=>s.what===t))short.push({what:t,who:'교육복지사'})});
 now.push({what:'주관 담당자를 정하고 학생·보호자 동의와 정보 공유 범위를 확인합니다.',who:lead});
 const mid=[];
 ranked.filter(x=>!used.has(x.n)).slice(0,4).forEach(x=>{const k=K.item(x.n);if(mid.length<3&&!mid.some(m=>m.what===k.c))mid.push({what:k.c,who:OWNER[k.owner]==='학교(담임·교육복지사·Wee)'?'복지관·지역 기관':OWNER[k.owner]})});
 mid.push({what:'합의한 목표의 변화를 점검하고 지원을 조정합니다. '+level.review+'.',who:lead});
 // goals from reassessment targets
 // Safety items get a safety-plan goal, never a target of 'one level lower'.
 const goals=ranked.filter(x=>x.v>=2).slice(0,3).map(x=>SAFETY.includes(x.n)?{topic:topic(x.n),goal:'학생과 함께 만든 안전 계획(연락할 사람·피할 수단·머물 곳)이 지켜지고, 위험이 생기면 학생이 먼저 알릴 수 있는 것',measure:'안전 계획 이행 여부와 학생이 말하는 현재 안전 정도를 주 1회 이상 확인'}:{topic:topic(x.n),goal:'다음 재평가까지 이 어려움이 지금보다 한 단계 가벼운 수준으로 줄어드는 것',measure:K.item(x.n).d.split(', ')[0]+' 등 일상 지표를 학생과 함께 정해 2주마다 기록'});
 // meeting agenda
 const agenda=[];
 if(safetyAny)agenda.push('현재 안전 판단과 보호·신고 절차 진행 상황 공유');
 agenda.push('주관 기관과 사례관리 담당자 지정 (제안: '+lead+')');
 agenda.push('우선 목표 2~3개 합의'+(top.length?' · '+top.slice(0,2).map(p=>p.name).join(', ')+' 중심':''));
 agenda.push('학생·보호자 동의와 기관 간 정보 공유 범위');
 if(abuse||famHigh)agenda.push('보호자 참여 방식과 첫 연락 담당');
 if(c.unknownItems.length)agenda.push('확인되지 않은 내용('+c.unknownItems.length+'문항)의 확인 담당과 방법');
 agenda.push('다음 점검일과 재사정 시기');
 // consultant notes
 const notes=[];
 // 2026-12-20: 패턴별 자문 포인트는 「문제 유지 고리」에 함께 실리므로 여기서는 다시 쓰지 않고 위치만 알립니다.
 if(top.length)notes.push({about:'패턴별 자문',text:top.map(p=>p.name).join(', ')+'의 자문 포인트는 문제 유지 고리(교차 패턴)에 함께 적었습니다.'});
 const elevated=prof.filter(d=>d.peak!==null&&d.peak>=2).length;
 if(elevated>=4)notes.push({about:'지원의 양',text:'어려운 영역이 많을수록 기관과 서비스를 한꺼번에 늘리기 쉽습니다. 학생과 가족이 만나는 창구는 주 담당자 한 명으로 정리하고, 연계는 우선 목표에 맞는 것부터 순서대로 합니다.'});
 if(!str.length&&c.knownCount)notes.push({about:'강점 찾기',text:'응답에서 강점이 드러나지 않았다고 강점이 없는 것은 아닙니다. 첫 면담에서 학생이 잘하는 일, 좋아하는 사람, 버티게 하는 것을 먼저 묻고 계획에 넣습니다.'});
 if(act.some(n=>[15,16,19,20,21].includes(n))&&main==='school')notes.push({about:'학교 밖 자원',text:'생활 기반 문제는 학교 안 대책만으로 풀리지 않습니다. 지역 복지 담당을 처음부터 회의에 참여시켜 역할을 나눕니다.'});
 notes.push({about:'학생의 자기결정',text:'계획은 학생이 동의한 목표에서 출발할 때 지속됩니다. 학생이 원하지 않는 지원은 이유를 듣고 대안을 함께 찾으며, 안전 조치만은 학생 동의와 관계없이 진행됨을 미리 설명합니다.'});
 const voice=['지금 가장 바뀌었으면 하는 일 한 가지는 무엇인가요?','도움을 받는다면 누구에게, 어떤 방식으로 받고 싶나요?','받고 싶지 않은 도움이나 알리고 싶지 않은 사람이 있나요?'];
 const nowPhase=urgentLevel(values,c,p)?'즉시 (지금 바로)':crit.list.some(x=>x.kind==='안전'||x.kind==='안전 미상')||c.pendingChecks.length?'즉시 (오늘~이번 주)':'즉시 (이번 주)';
 return {level:{...level,reason},lead,immediate,partners,leadText,ecology,family,plan:[{phase:nowPhase,rows:now},{phase:'단기 (2~4주)',rows:short},{phase:'중기 (1~3개월)',rows:mid}],goals,agenda,notes,voice};
}
function build(p){
 if(!p||!Array.isArray(p.answers)||p.answers.length!==25)throw Error('DEEP_INPUT_INVALID');
 const values=p.answers.slice(),c=C.evaluate(values,K.DOMAIN_SIZES,!!(p.explicit||[]).length,p.followups||{});
 const prof=profile(values),ax=axes(values),cross=X.match(values);
 // School-dropout steps (학업중단 숙려·진로) do not fit an elementary pupil; the pattern keeps its reading, the steps change.
 const elem=/^초/.test(String(p.student&&p.student.grade||''));
 const patterns=elem?cross.active.map(pt=>pt.id==='disengagement'?Object.assign({},pt,{first:'등교 압박보다 연결 유지를 목표로 정기 연락 담당을 정하고, 보호자와 함께 아침 등교 계획을 세워 불안·신체 증상을 다루는 상담을 연결합니다.',advice:'초등학생의 결석은 학생 혼자 정한 일이 아닐 수 있습니다. 보호자와 함께 아침 등교 과정과 불안을 살피고, 결석을 벌로 다루지 않습니다.'}):pt):cross.active;
 const valid=validity(values,c),cd=code(values,prof,patterns,valid),crit=critical(values,c,p),str=strengths(values,prof,crit,p);
 const detail=prof.filter(d=>d.positive.length||d.unknown.length).map(d=>domainDetail(values,d)).sort((a,b)=>(b.peak??-1)-(a.peak??-1)||(b.mean??0)-(a.mean??0)||a.id-b.id);
 const keys=rankItems(values).filter(x=>x.v>=2||SAFETY.includes(x.n)).slice(0,3).map(x=>topic(x.n));
 const urgentNow=urgentLevel(values,c,p),safetyCrit=crit.list.filter(x=>x.kind.startsWith('안전')),safetyTopics=safetyCrit.map(x=>x.topic).join(', ');
 const when=urgentNow?'지금 바로':crit.list.some(x=>x.kind==='안전'||x.kind==='안전 미상')?'오늘 안에':'이번 주 안에';
 const first=(p.explicit||[]).length?'지금 바로 체크된 긴급 상황의 보호 조치를 시작하고'+(safetyTopics?', '+josa(safetyTopics,'을','를')+' 직접 확인합니다.':' 담당 기관에 알립니다.'):safetyCrit.length?when+' '+safetyTopics+'의 현재 상황을 직접 안전 면담으로 확인합니다.':c.pendingChecks.length?'오늘 안에 '+crit.pending.join(', ')+'의 현재 위험 여부를 확인해 추가확인을 마칩니다.':patterns[0]?patterns[0].first:keys.length?K.item(rankItems(values)[0].n).e:'학생이 편하게 도움을 청할 사람과 다음 만남 날짜를 정합니다.';
 const level=c.provisional?(c.incomplete?'확인된 응답 기준 '+['관찰·예방','개별영역 지원','복합욕구 조정','다기관 집중검토'][c.observedLevel]+' 수준 · 전체 판정 보류':'안전 추가확인 대기 · '+['관찰·예방','개별영역 지원','복합욕구 조정','다기관 집중검토'][c.observedLevel]+' 수준'):['관찰·예방','개별영역 지원','복합욕구 조정','다기관 집중검토'][c.level]+' 수준';
 const cw=casework(values,c,prof,patterns,crit,str,p);
 // Three outputs, three names: CORE 공식 판정 (c.title), this reading's casework level, and SUPPORT-5 elsewhere.
 const out={version:VERSION,core:c,title:c.title,summary:{level:cw.level.name,domainLevel:level,safety:c.urgent?'안전 확인 우선':c.safetyUnknown.length||c.pendingChecks.length?'안전 확인 미완료':'이번 응답의 안전 신호 없음',keys,first,total:c.incomplete?'확인 '+c.knownCount+'문항 합계 '+c.knownTotal+'점 (미상 '+c.unknownItems.length+'문항)':c.knownTotal+' / 100점'},
  validity:valid,profile:prof,axes:ax,code:cd,detail,critical:crit,patterns:{active:patterns,pending:cross.pending},strengths:str,
  understanding:urgentNow?understanding(values,c,cd,patterns,str,crit).replace(/오늘 안에/g,'지금 바로'):understanding(values,c,cd,patterns,str,crit),casework:cw,items:values.map((v,i)=>({n:i+1,topic:topic(i+1),value:v,anchor:isNum(v)?K.anchor(i+1,v):null})),roles:roles(values,patterns,cw.plan),questions:questions(values,patterns),reassess:reassess(values),notice:NOTICE};
 // The grade reads the same responses against developmental tasks; it never feeds back into scores or levels.
 out.grade=GL&&GL.fromPayload?GL.fromPayload(p,out):null;
 out.evidence=evidenceOf(values,prof,cw);
 out.lens=null;if(XL){try{out.lens=XL.build(p)}catch(_){out.lens=null}}
 return out;
}
function evidenceOf(values,prof,cw){
 if(!EV)return null;
 const ids=prof.filter(d=>d.peak!==null&&d.peak>=1).map(d=>d.id),lv=EV.LEVEL[cw.level.id]||null,checks=EV.checks(values);
 return {domains:ids.map(i=>({name:EV.DOMAIN[i].name,why:EV.DOMAIN[i].why,ev:EV.DOMAIN[i].ev.slice()})),
  level:lv&&{why:lv.why,ev:lv.ev.slice(),note:EV.LEVEL.note},checks,
  sources:EV.forCase(ids,cw.level.id,checks.map(c=>c.id)).map(s=>({id:s.id,ref:s.ref,url:s.url,use:s.use}))};
}
const cite=a=>a&&a.length?' ['+a.join(', ')+']':'';
function evidenceHtml(r){
 const e=r.evidence;if(!e)return '';
 return '<section class="odi-sec odi-s-evidence"><h3>'+nm('왜 이렇게 돕나요','개입 근거')+'</h3>'
  +(e.checks.length?'<h4 class="odi-sub">함께 확인할 것</h4><ul class="odi-list">'+e.checks.map(c=>'<li><p class="odi-act">'+esc(c.text)+esc(cite(c.ev))+'</p></li>').join('')+'</ul>':'')
  +(e.domains.length?'<ul>'+e.domains.map(d=>'<li><strong>'+esc(d.name)+'</strong> '+esc(d.why)+'<span class="odi-muted">'+esc(cite(d.ev))+'</span></li>').join('')+'</ul>':'<p>어려움이 보고된 영역이 없어, 관계를 유지하며 변화를 지켜보는 것이 근거에 맞는 대응입니다.</p>')
  +'<details class="odi-ev-src"><summary>이 해석의 근거 문헌 ('+e.sources.length+'건)</summary><ol>'+e.sources.map(s=>'<li><strong>['+esc(s.id)+']</strong> '+(s.url?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.ref)+'</a>':esc(s.ref))+' <span class="odi-muted">— '+esc(s.use)+'</span></li>').join('')+'</ol>'
  +'<p><a href="references.html" target="_blank" rel="noopener noreferrer">전체 참고문헌·근거 보기 ↗</a></p></details></section>';
}
function evidenceText(r){
 const e=r.evidence;if(!e)return [];
 return ['','[왜 이렇게 돕나요 · 근거]',...e.checks.map(c=>'- 함께 확인할 것: '+c.text+cite(c.ev)),...e.domains.map(d=>'- '+d.name+': '+d.why+cite(d.ev)),...(e.level?['- 개입 수준: '+e.level.why+cite(e.level.ev),'  '+e.level.note]:[]),'이 해석의 근거 문헌',...e.sources.map(s=>'  ['+s.id+'] '+s.ref+(s.url?' '+s.url:''))];
}
const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
// Body uses plain-language topics only; item numbers and scores live in the appendix.
function sections(r){
 const out=[];
 if(r.critical.list.length||r.critical.pending.length)out.push('critical');
 out.push('understanding');if(r.lens)out.push('shape');if(r.grade)out.push('grade');out.push('case','code','profile','detail','patterns');if(r.lens)out.push('lens');out.push('ecology','strengths','plan','roles','agenda','questions','consult','reassess','validity');
 return out;
}
const TITLES={critical:'우선 안전 확인',understanding:'사례개념화',shape:'점수 프로파일 해석',lens:'다관점 교차 해석',grade:'학년(발달단계)으로 읽기',case:'개입 수준과 주관기관',ecology:'생태체계 사정',plan:'단계별 개입계획',agenda:'사례회의 안건',consult:'슈퍼비전·자문 의견',code:'응답 프로파일 유형',profile:'영역별 프로파일',detail:'영역별 심층 해석',patterns:'문제 유지 고리 (교차 패턴)',strengths:'강점·보호요인',roles:'직무별 실천 과제',questions:'면담 확인 질문',reassess:'재사정 지표',validity:'응답 타당도 점검'};
// Paged report. The same sections, regrouped into life themes a practitioner can page through,
// each theme climbing from plain wording to the professional concept. Text, scores and judgements are unchanged.
let ladderMod;
function ladder(){
 if(ladderMod===undefined)ladderMod=node?(function(){try{return require('./oy-concept-ladder-v1.js')}catch(_){return null}})():(root.OYConceptLadder||null);
 return ladderMod;
}
function figuresOf(r){
 const F=node?(function(){try{return require('./oy-scale-figures-v1.js')}catch(_){return null}})():root.OYScaleFigures;
 if(!F)return null;
 try{return {api:F,f:F.build({answers:r.items.map(x=>x.value)})}}catch(_){return null}
}
function themeState(r,L){
 const T=L.THEMES.map((t,i)=>({...t,i,doms:t.domains.map(d=>r.profile[d]),names:t.domains.map(d=>r.profile[d].name),
  peak:Math.max(-1,...t.domains.map(d=>r.profile[d].peak??-1)),
  detail:r.detail.filter(d=>t.domains.indexOf(d.id)>=0),
  safety:r.critical.list.filter(x=>x.n&&t.domains.indexOf(K.DOMAIN_OF[x.n-1])>=0),
  own:[],linked:[]}));
 const edges=[];
 r.patterns.active.forEach(p=>{
  const ts=[];p.items.forEach(n=>{const i=L.THEME_OF_DOMAIN[K.DOMAIN_OF[n-1]];if(i!==undefined&&ts.indexOf(i)<0)ts.push(i)});
  if(!ts.length)return;
  T[ts[0]].own.push(p);
  if(ts.length>1){ts.slice(1).forEach(i=>T[i].linked.push(p));edges.push({a:ts[0],b:ts[1],p});}
 });
 T.forEach(t=>{t.active=t.peak>=2||t.own.length||t.linked.length||t.safety.length});
 return {T,edges};
}
// Pentagon of the five themes; a line means two themes are held together by one cross pattern.
function linkMap(S){
 const W=380,H=350,cx=190,cy=182,R=118;
 const pos=S.T.map((t,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return [cx+R*Math.cos(a),cy+R*Math.sin(a)]});
 // Same ramp as the radar bands: 주의 = 2구간, 상승 = 3구간, 현저 = 4구간.
 const fill=p=>p>=4?'#8a1c1c':p===3?'#c42b2b':p===2?'#e07068':'#ffffff',ink=p=>p>=3?'#ffffff':'#16273a';
 const groups={};S.edges.forEach(e=>{const k=Math.min(e.a,e.b)+'-'+Math.max(e.a,e.b);(groups[k]=groups[k]||[]).push(e.p.name)});
 let s='<svg viewBox="0 0 '+W+' '+H+'" class="odi-mapsvg" role="img" aria-label="'+esc('생활 주제 연결 지도: '+(S.edges.length?S.edges.map(e=>josa(S.T[e.a].title,'과','와')+' '+josa(S.T[e.b].title,'이','가')+' '+josa(e.p.name,'으로','로')+' 이어짐').join(', '):'두 주제에 걸친 패턴 없음'))+'">';
 Object.keys(groups).forEach(k=>{const ab=k.split('-'),a=+ab[0],b=+ab[1],names=groups[k],p1=pos[a],p2=pos[b];
  s+='<g><title>'+esc(names.join(' · '))+'</title><line x1="'+p1[0]+'" y1="'+p1[1]+'" x2="'+p2[0]+'" y2="'+p2[1]+'" stroke="#1765bd" stroke-opacity=".5" stroke-width="'+(2+names.length*2.5)+'" stroke-linecap="round"/>'
   +(names.length>1?'<circle cx="'+(p1[0]+p2[0])/2+'" cy="'+(p1[1]+p2[1])/2+'" r="11" fill="#fff" stroke="#1765bd"/><text x="'+(p1[0]+p2[0])/2+'" y="'+((p1[1]+p2[1])/2+4.5)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#1765bd">'+names.length+'</text>':'')+'</g>';});
 S.T.forEach((t,i)=>{const x=pos[i][0],y=pos[i][1],inner=t.own.filter(p=>!S.edges.some(e=>e.p===p)).length;
  s+='<g><circle cx="'+x+'" cy="'+y+'" r="33" fill="'+fill(t.peak)+'" stroke="'+(t.peak>=2?'none':'#dbe3ec')+'" stroke-width="1.5"/>'
   +(inner?'<circle cx="'+x+'" cy="'+y+'" r="38" fill="none" stroke="#1765bd" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 4"/>':'')
   +'<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-size="13" font-weight="700" fill="'+ink(t.peak)+'">'+esc(t.peak<0?'미상':LEVELS[t.peak])+'</text>'
   +'<text x="'+x+'" y="'+(y+(y>cy?54:-44))+'" text-anchor="middle" font-size="13.5" font-weight="700" fill="#16273a">'+esc(t.title)+'</text></g>';});
 return s+'</svg>';
}
function themeBody(r,t,L,fig){
 const items=t.doms.reduce((a,d)=>a.concat(d.items),[]).filter(n=>isNum(r.items[n-1].value)&&r.items[n-1].value>=2);
 const pats=t.own.concat(t.linked);
 const reads=t.detail.reduce((a,d)=>a.concat(d.readings),[]).slice(0,4);
 const signs=[];items.forEach(n=>{const d=K.item(n).d.split(/,\s*/)[0];if(signs.indexOf(d)<0&&signs.length<5)signs.push(d)});
 let h='<ol class="odi-ladder">';
 h+='<li class="odi-rung" data-rung="1"><h4>응답 소견 <small>문항 반응 해석</small></h4>'
  +(reads.length?'<ul>'+reads.map(x=>'<li><strong>'+esc(x.topic)+'</strong> '+esc(x.text)+'</li>').join('')+'</ul>':'<p>이 주제에서는 어려움이 가볍게 보고되었습니다.</p>')
  +t.detail.reduce((a,d)=>a+d.notes.map(n=>'<p class="odi-muted">'+esc(n)+'</p>').join(''),'')
  +(signs.length?'<p class="odi-muted">관찰 지표(학교·가정 장면)</p><div class="odi-signchips">'+signs.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>':'')+'</li>';
 if(pats.length){
  h+='<li class="odi-rung" data-rung="2"><h4>공존 문제·교차 패턴 <small>동반 개입 대상</small></h4><p class="odi-muted">이 영역의 문제는 단독으로 유지되지 않습니다. 아래 공존 문제를 하나의 개입 단위로 묶어 다룹니다.</p>'
   +pats.map(p=>{
    const others=[];p.items.forEach(n=>{const i=L.THEME_OF_DOMAIN[K.DOMAIN_OF[n-1]];if(i!==undefined&&i!==t.i&&others.indexOf(L.THEMES[i].title)<0)others.push(L.THEMES[i].title)});
    const c=L.concept(p.id);
    return '<div class="odi-pair"><p class="odi-plain">'+esc(c?c.term:p.name)+'</p><p class="odi-with">'+p.items.map(n=>'<span class="odi-chip">'+esc(topic(n))+'</span>').join('<span aria-hidden="true">+</span>')+(others.length?'<span class="odi-muted"> · 연관 영역: '+esc(others.join(', '))+'</span>':'')+'</p><p>'+esc(p.loop)+'</p><p class="odi-signs"><strong>관찰 지표</strong> '+esc(p.sign)+'</p></div>'}).join('')+'</li>';
  h+='<li class="odi-rung" data-rung="3"><h4>사례개념화 <small>유지 기제·자문 포인트</small></h4>'
   +pats.map(p=>{const c=L.concept(p.id);return '<div class="odi-term">'+(c?'<p class="odi-termname">'+esc(c.term)+' <span class="odi-muted">· '+esc(p.name)+'</span></p><p>'+esc(c.why)+'</p>':'<p class="odi-termname">'+esc(p.name)+'</p><p>'+esc(p.loop)+'</p>')+'<p class="odi-advice"><strong>자문 포인트</strong> '+esc(p.advice)+'</p></div>'}).join('')+'</li>';
 }
 const firsts=[];pats.forEach(p=>{if(firsts.indexOf(p.first)<0&&firsts.length<2)firsts.push(p.first)});
 if(!firsts.length&&items.length)firsts.push(K.item(items[0]).e);
 const qs=(pats.length?pats.slice(0,2).map(p=>p.q):items.slice(0,2).map(n=>K.item(n).q));
 const re=r.reassess.filter(x=>t.domains.indexOf(K.DOMAIN_OF[x.n-1])>=0).slice(0,3);
 const res=[];items.forEach(n=>K.item(n).res.split(/,\s*/).forEach(x=>{if(res.indexOf(x)<0&&res.length<5)res.push(x)}));
 h+='<li class="odi-rung" data-rung="4"><h4>단기 개입계획 <small>1주 이내</small></h4><dl class="odi-todo">'
  +(firsts.length?'<div><dt>'+nm('먼저 할 일','초기 개입')+'</dt><dd>'+firsts.map(esc).join('<br>')+'</dd></div>':'')
  +(qs.length?'<div><dt>'+nm('학생에게 물어볼 말','면담 질문')+'</dt><dd>'+qs.map(q=>'“'+esc(q)+'”').join('<br>')+'</dd></div>':'')
  +(res.length?'<div><dt>'+nm('연계 자원 유형','자원 연계')+'</dt><dd>'+esc(res.join(' · '))+'</dd></div>':'')
  +(re.length?'<div><dt>'+nm('다시 볼 기준','재사정 지표')+'</dt><dd>'+re.map(x=>'<strong>'+esc(x.topic)+'</strong> 지금: '+esc(x.nowText)+' → 다음 목표: '+esc(x.target)).join('<br>')+'</dd></div>':'')
  +'</dl></li></ol>';
 if(fig)h+=fig.api.part(fig.f,'domains',{only:t.names,title:'이 주제의 구간 위치',desc:'이 주제에 속한 영역이 척도 범위의 어느 구간에 놓이는지 봅니다.'});
 return h;
}
// 2026-11-25 지훈: 해석지 제목은 실무 전문용어로 쓴다. 현장 표현(plain)은 전문가 노트의 용어 대조표에만 남긴다.
const nm=(plain,term)=>esc(term);
function page(key,title,deck,inner,opts){
 const o=opts||{};
 return '<section class="odi-page odi-page-'+key+'" data-page="'+key+'" aria-label="'+esc(title)+'">'
  +(o.cover?'':'<header class="odi-open"><p class="odi-pageno"><span class="odi-page-index"></span></p><h2>'+(o.titleHtml||esc(title))+'</h2>'+(deck?'<p>'+esc(deck)+'</p>':'')+(o.tags||'')+'</header>')
  +inner+'</section>';
}
function pagedHtml(r,body,head,glance,L,opts){
 const screen=!!(opts&&opts.screen);
 const S=themeState(r,L),fig=figuresOf(r);
 const sec=(k,title,inner)=>'<section class="odi-sec odi-s-'+k+'"><h3>'+(Array.isArray(title)?nm(title[0],title[1]):esc(title))+'</h3>'+inner+'</section>';
 const first=r.understanding.split(/(?<=다\.)\s/)[0],rest=r.understanding.slice(first.length).trim();
 const pages=[];
 // 1. Cover: who this student is, what is unsafe now, and how the difficulties hold each other together.
 let cover=head+glance;
 if(r.critical.list.length||r.critical.pending.length)cover+=sec('critical',['먼저 안전부터','위기 사정'],body.critical());
 cover+=sec('understanding',['이 아이 이야기','사례개념화'],'<p class="odi-lead">'+esc(rest||r.understanding)+'</p>');
 if(r.lens)cover+=sec('shape',['점수의 모양','점수 프로파일 해석'],body.shape());
 if(r.grade)cover+=sec('grade',['학년으로 읽기','발달단계 관점 · '+r.grade.label],body.grade());
 if(fig)cover+='<div class="odi-sec odi-figsec">'+fig.api.part(fig.f,'total')+'</div>';
 cover+='<section class="odi-sec odi-s-patterns"><h3>'+nm('함께 움직이는 어려움','교차 패턴·문제 유지 순환')+'</h3>'
  +'<p class="odi-muted">노드는 생활 영역, 굵은 선은 두 영역 문제의 상호 유지 관계입니다. 연결이 집중된 노드가 이 사례의 핵심 유지 기제입니다.</p>'
  +'<div class="odi-map">'+linkMap(S)
  +(S.edges.length?'<ul class="odi-links">'+S.edges.slice(0,6).map(e=>{const c=L.concept(e.p.id);return '<li><strong>'+esc(topic(e.p.items[0]))+' ↔ '+esc(topic(e.p.items[1]))+'</strong>'+esc(c?c.term:e.p.name)+'<br><span class="odi-pname">'+esc(e.p.name)+'</span></li>'}).join('')+'</ul>'
   :'')
  // A pattern whose two items sit in one theme draws no line; the dashed ring marks it, and it is named here.
  +(()=>{const inner=r.patterns.active.filter(p=>!S.edges.some(e=>e.p===p));
   if(!inner.length)return S.edges.length?'':'<p class="odi-muted">영역 간 교차 패턴은 나타나지 않았습니다. 영역별로 독립 해석합니다.</p>';
   return (S.edges.length?'':'<p class="odi-muted">영역 간 교차 패턴은 없고, 점선 원은 한 영역 안의 공존 문제입니다.</p>')
    +'<ul class="odi-links odi-links-inner">'+inner.slice(0,4).map(p=>{const c=L.concept(p.id);return '<li><strong>'+esc(topic(p.items[0]))+' ↔ '+esc(topic(p.items[1]))+'</strong>'+esc(c?c.term:p.name)+'<br><span class="odi-pname">'+esc(p.name)+'</span></li>'}).join('')+'</ul>';})()+'</div>'
  +(r.patterns.pending.length?'<p class="odi-muted"><strong>미상 문항으로 판정 보류한 패턴</strong> '+esc(r.patterns.pending.map(p=>p.name).join(' · '))+'</p>':'')
  +'</section><nav class="odi-toc" aria-label="차례"></nav>';
 /* 2026-12-16 7단계 화면(screen): 강점·면담 질문은 04 통합사정 한 곳에 모으고, 응답상 조용한 영역과 안전 문항 그림은 첫 장으로 옮긴다. 인쇄·TXT는 그대로. */
 if(screen){const quiet0=S.T.filter(t=>!t.active);if(quiet0.length)cover+='<p class="odi-muted">특이 소견 없는 영역: '+esc(quiet0.map(t=>t.title).join(', '))+'</p>';if(fig)cover+='<div class="odi-sec odi-figsec">'+fig.api.part(fig.f,'safety')+'</div>';cover+='<p class="odi-next"><strong>이어지는 단계</strong> 강점·보호요인과 면담 확인 질문은 서술기록과 합쳐 04 통합사정에서 정리합니다.</p>';}
 pages.push(page('cover','사례 요약·위기 사정','현재 위기 수준, 주요 욕구, 영역 간 교차 패턴을 한 장에 요약합니다.',cover,{titleHtml:nm('사례 개요와 안전 확인','사례 요약·위기 사정')}));
 // 2. One page per life theme that this response actually raises.
 const act=S.T.filter(t=>t.active).sort((a,b)=>(b.safety.length?1:0)-(a.safety.length?1:0)||b.peak-a.peak||(b.own.length+b.linked.length)-(a.own.length+a.linked.length));
 act.forEach(t=>{
  const tags='<p class="odi-tags">'+t.doms.map(d=>'<span class="odi-chip odi-l'+(d.peak??'u')+'">'+esc(d.name)+' · '+esc(d.label)+'</span>').join('')+'</p>';
  let inner='';
  if(t.safety.length)inner+='<section class="odi-sec odi-s-critical"><h3>'+nm('이 주제의 안전 신호','위기 지표')+'</h3><ul class="odi-list">'+t.safety.map(x=>'<li><strong>'+esc(x.topic)+'</strong><p>'+esc(x.reading)+'</p><p class="odi-act">'+esc(x.action)+'</p></li>').join('')+'</ul></section>';
  inner+='<section class="odi-sec odi-s-theme-'+t.key+'"><h3>'+esc(t.title)+' 해석</h3>'+themeBody(r,t,L,fig)+'</section>';
  pages.push(page('theme-'+t.key,t.title,t.deck,inner,{tags,titleHtml:nm(t.title,t.term)}));
 });
 // 2b. 2026-12-16 지훈: 임상심리·사례관리·가족복지·관련법·아동발달 관점을 교차해 읽고, 줄마다 관련 근거로 가는 버튼을 붙인다.
 if(r.lens)pages.push(page('lens','다관점 교차 해석','같은 응답을 임상심리·사례관리·가족복지·관련 법령·아동발달 관점에서 겹쳐 읽습니다. 여러 관점이 함께 가리키는 곳이 개입의 중심입니다.',body.lens(),{titleHtml:nm('여러 전문가의 눈으로 읽기','다관점 교차 해석')}));
 // 3. What is holding, 4. the figures and terms behind it all.
 let str=sec('strengths',['잘 버티고 있는 부분','강점·보호요인'],body.strengths());
 const quiet=S.T.filter(t=>!t.active);
 if(quiet.length)str+='<p class="odi-muted">특이 소견 없는 영역: '+esc(quiet.map(t=>t.title).join(', '))+'</p>';
 str+=sec('questions',['면담에서 묻기','면담 확인 질문'],body.questions());
 if(fig)str+='<div class="odi-sec odi-figsec">'+fig.api.part(fig.f,'safety')+'</div>';
 // The casework level, plan, ecology and agenda are judged with the narrative in 통합 사정의견, not on the scale pages.
 str+='<p class="odi-next"><strong>연계 문서</strong> 사례관리 수준, 단계별 개입계획, 생태체계 사정, 사례회의 안건은 서술기록을 합친 통합 사정의견에서 확정합니다.</p>';
 if(!screen)pages.push(page('strengths','강점·보호요인','개입의 출발점이 되는 개인·환경 자원입니다. 강점 관점 면담의 도입부에서 먼저 다룹니다.',str,{titleHtml:nm('잘 버티고 있는 부분','강점·보호요인')}));
 let pro='<section class="odi-sec odi-s-gloss"><h3>용어 대조표</h3><p class="odi-muted">해석지의 전문 용어와 학생·보호자 면담에서 쓸 현장 표현입니다.</p><div class="odi-table"><table><thead><tr><th scope="col">전문 용어</th><th scope="col">현장 표현</th><th scope="col">정의</th></tr></thead><tbody>'
  +L.GLOSSARY.map(g=>'<tr><th scope="row" class="odi-termcell">'+esc(g.term)+'</th><td>'+esc(g.plain)+'</td><td>'+esc(g.text)+'</td></tr>').join('')+'</tbody></table></div></section>';
 pro+=sec('code',['응답의 모양','응답 프로파일 유형'],body.code())+sec('profile',['영역별 높낮이','영역별 프로파일'],body.profile());
 if(fig)pro+='<div class="odi-sec odi-figsec">'+['domains','axes','dist','map','eco'].map(k=>fig.api.part(fig.f,k)).join('')+fig.api.noticeHtml(fig.f)+'</div>';
 pro+=sec('consult',['전문가 의견','슈퍼비전·자문'],body.consult())+sec('reassess',['다시 볼 기준','재사정 지표'],body.reassess())+sec('validity',['응답을 믿고 읽어도 되나','응답 타당도 점검'],body.validity());
 pro+=evidenceHtml(r)+appendixHtml(r);
 pages.push(page('expert','슈퍼비전·기록 자료','슈퍼비전과 사례기록에 쓰는 도식, 용어 대조표, 원자료입니다.',pro,{titleHtml:nm('전문가 노트','슈퍼비전·기록 자료')}));
 return '<article class="oy-deep-report odi-paged" data-report-version="'+VERSION+'" data-pages="'+pages.length+'"><div class="odi-pagetrack">'+pages.join('')+'</div>'
  +'<footer class="odi-notice"><h3>해석 안내</h3><p>'+esc(r.notice)+'</p></footer></article>';
}
function html(r,opts){
 const s=r.summary,ul=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
 const body={
  critical:()=>(r.critical.list.length?'<ul class="odi-list">'+r.critical.list.map(x=>'<li><strong>'+esc(x.topic)+'</strong><p>'+esc(x.reading)+'</p><p class="odi-act">'+esc(x.action)+'</p></li>').join('')+'</ul>':'')+(r.critical.pending.length?'<p><strong>안전 추가확인 남음</strong> '+esc(r.critical.pending.join(', '))+'</p>':'')+(r.critical.procedure?'<p class="odi-procedure">'+esc(r.critical.procedure)+'</p>':''),
  understanding:()=>'<p class="odi-lead">'+esc(r.understanding)+'</p>',
  shape:()=>XL&&r.lens?XL.shapeHtml(r.lens):'',
  lens:()=>XL&&r.lens?XL.html(r.lens):'',
  grade:()=>GL&&r.grade?GL.html(r.grade):'',
  case:()=>{const w=r.casework,l=w.level;return '<p class="odi-pattern-name">'+esc(l.name)+'</p><p>'+esc(l.reason)+'</p><dl class="odi-axes"><div><dt>접촉 빈도</dt><dd>'+esc(l.contact)+'</dd></div><div><dt>사례회의</dt><dd>'+esc(l.meeting)+'</dd></div><div><dt>점검·재사정</dt><dd>'+esc(l.review)+'</dd></div>'+(w.immediate?'<div><dt>즉시 대응</dt><dd>'+esc(w.immediate)+'</dd></div>':'')+'<div><dt>주관</dt><dd>'+esc(w.lead)+'</dd></div>'+(w.partners.length?'<div><dt>협력</dt><dd>'+esc(w.partners.join(', '))+'</dd></div>':'')+'</dl><p>'+esc(w.leadText)+'</p><p><strong>보호자 참여</strong> '+esc(w.family)+'</p>'+(r.evidence&&r.evidence.level?'<p class="odi-muted odi-ev-level"><strong>근거</strong> '+esc(r.evidence.level.why+cite(r.evidence.level.ev))+' '+esc(r.evidence.level.note)+'</p>':'')},
  ecology:()=>'<div class="odi-table odi-eco"><table><thead><tr><th scope="col">수준</th><th scope="col">어려움</th><th scope="col">보고 없는 항목</th><th scope="col">연계 자원 유형</th></tr></thead><tbody>'+r.casework.ecology.map(e=>'<tr><th scope="row">'+esc(e.name)+'</th><td>'+esc(e.hard.join(', ')||'두드러진 어려움 없음')+(e.unk.length?'<br><span class="odi-muted">미상: '+esc(e.unk.join(', '))+'</span>':'')+'</td><td>'+esc(e.ok.join(', ')||'—')+'</td><td>'+esc(e.res.join(', ')||'—')+'</td></tr>').join('')+'</tbody></table></div><p class="odi-muted">구체적인 기관은 05 지역자원연계 지도에서 대상·운영을 확인해 고릅니다.</p>',
  plan:()=>r.casework.plan.map(ph=>'<div class="odi-card"><h4>'+esc(ph.phase)+'</h4><ul>'+ph.rows.map(x=>'<li>'+esc(x.what)+' <span class="odi-who">'+esc(x.who)+'</span></li>').join('')+'</ul></div>').join('')+(r.casework.goals.length?'<h4 class="odi-sub">목표 예시</h4>'+ul(r.casework.goals.map(g=>'<strong>'+esc(g.topic)+'</strong> '+esc(g.goal)+'<br><span class="odi-muted">확인 방법: '+esc(g.measure)+'</span>')):''),
  agenda:()=>'<ol>'+r.casework.agenda.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ol>',
  consult:()=>ul(r.casework.notes.map(n=>'<strong>'+esc(n.about)+'</strong> '+esc(n.text))),
  code:()=>'<p class="odi-pattern-name">'+esc(r.code.name)+'</p><p>'+esc(r.code.text)+'</p>',
  profile:()=>'<ul class="odi-bars">'+r.profile.map(d=>'<li class="odi-l'+(d.peak??'u')+'"><span class="odi-bar-name">'+esc(d.name)+'</span><span class="odi-track" aria-hidden="true"><i style="width:'+(d.mean===null?0:Math.max(4,d.mean/4*100))+'%"></i></span><span class="odi-bar-val">'+esc(d.label)+'</span></li>').join('')+'</ul><dl class="odi-axes">'+r.axes.map(a=>'<div><dt>'+esc(a.name)+'</dt><dd>'+esc(a.text)+'</dd></div>').join('')+'</dl>',
  detail:()=>r.detail.length?r.detail.map(d=>'<div class="odi-domain odi-l'+(d.peak??'u')+'"><h4>'+esc(d.name)+'<span class="odi-tag">'+esc(d.label)+'</span></h4><p>'+esc(d.lead)+'</p>'+(d.readings.length?ul(d.readings.map(x=>'<strong>'+esc(x.topic)+'</strong> '+esc(x.text))):'')+d.notes.map(t=>'<p class="odi-muted">'+esc(t)+'</p>').join('')+(d.signs.length?'<p class="odi-signs"><strong>일상에서 보이는 모습</strong> '+esc(d.signs.join(' · '))+'</p>':'')+'</div>').join(''):'<p>어려움이 보고된 영역이 없습니다.</p>',
  patterns:()=>{const a=r.patterns.active;return (a.length?a.slice(0,3).map(p=>'<div class="odi-card"><h4>'+esc(p.name)+'</h4><p>'+esc(p.loop)+'</p><p><strong>관찰 지표</strong> '+esc(p.sign)+'</p><p class="odi-act"><strong>첫 개입</strong> '+esc(p.first)+'</p><p class="odi-advice"><strong>자문 포인트</strong> '+esc(p.advice)+'</p></div>').join('')+(a.length>3?'<p><strong>함께 나타난 다른 패턴</strong> '+esc(a.slice(3).map(p=>p.name).join(' · '))+'</p>':''):'<p>두 가지 이상의 어려움이 맞물린 패턴은 나타나지 않았습니다.</p>')+(r.patterns.pending.length?'<p class="odi-muted"><strong>미상 문항으로 판정 보류한 패턴</strong> '+esc(r.patterns.pending.map(p=>p.name).join(' · '))+'</p>':'')},
  strengths:()=>r.strengths.length?ul(r.strengths.map(x=>'<strong>'+esc(x.label)+'</strong> '+esc(x.text))):'<p>'+(r.critical.list.some(x=>x.kind==='안전'||x.kind==='긴급')?'안전 신호가 있어 응답 점수만으로 강점을 짐작하지 않습니다. 강점은 안전을 확인한 뒤 면담에서 학생이 잘하는 것과 좋아하는 것을 직접 물어 찾습니다.':'모든 영역에서 일부 어려움이 보고되어, 강점은 면담에서 학생이 잘하는 것과 좋아하는 것을 직접 물어 찾습니다.')+'</p>',
  roles:()=>r.roles.length?'<div class="odi-roles">'+r.roles.map(x=>'<div><h4>'+esc(x.role)+'</h4>'+ul(x.items.map(esc))+'</div>').join('')+'</div>':'<p>학생과 정기적으로 안부를 나누고 다음 확인 시점을 정합니다.</p>',
  questions:()=>'<h4 class="odi-sub">학생의 목소리</h4><ol class="odi-q">'+r.casework.voice.map(q=>'<li>“'+esc(q)+'”</li>').join('')+'</ol>'+(r.questions.length?'<h4 class="odi-sub">어려움을 구체화하는 질문</h4><ol class="odi-q">'+r.questions.map(x=>'<li><span>'+esc(x.about)+'</span>“'+esc(x.q)+'”</li>').join('')+'</ol>':''),
  reassess:()=>r.reassess.length?ul(r.reassess.map(x=>'<strong>'+esc(x.topic)+'</strong> 지금: '+esc(x.nowText)+'<br>다음 목표: '+esc(x.target))):'<p>다음 평가에서 지금의 응답이 유지되는지와 새로운 어려움이 생겼는지 봅니다.</p>',
  validity:()=>'<p><strong>'+esc(r.validity.level)+'</strong> · '+esc(r.validity.summary)+'</p>'+ul(r.validity.rows.map(x=>'<strong>'+esc(x.label)+'</strong> '+esc(x.text)))
 };
 const glance='<section class="odi-sec odi-glance"><h3>'+nm('한눈에 보기','사례 요약')+'</h3><dl><div class="'+(s.safety==='이번 응답의 안전 신호 없음'?'':'odi-alert')+'"><dt>'+nm('현재 안전','위기 수준')+'</dt><dd>'+esc(s.safety)+'</dd></div><div><dt>'+nm('핵심 어려움','주요 욕구')+'</dt><dd>'+(s.keys.length?s.keys.map(k=>'<span class="odi-chip">'+esc(k)+'</span>').join(''):'두드러진 어려움 없음')+'</dd></div><div><dt>'+nm('첫 행동','초기 개입')+'</dt><dd>'+esc(s.first)+'</dd></div><div><dt>'+nm('해석 신뢰도','응답 타당도')+'</dt><dd>'+esc(r.validity.level)+' · '+esc(r.validity.summary)+'</dd></div>'+(r.grade?'<div><dt>'+nm('학년','발달단계')+'</dt><dd>'+esc(r.grade.label+' · '+r.grade.band)+'</dd></div>':'')+'</dl></section>';
 const head='<header class="odi-head"><span class="odi-kicker">OY-RALS 척도 심층해석</span><h2>'+esc(r.code.name)+'</h2><p>CORE 공식 판정: '+esc(r.title)+'</p></header>';
 const L=ladder();
 if(L){try{return pagedHtml(r,body,head,glance,L,opts)}catch(_){/* fall through to the linear report */}}
 let h='<article class="oy-deep-report" data-report-version="'+VERSION+'">'+head+glance;
 sections(r).forEach((k,i)=>{h+='<section class="odi-sec odi-s-'+k+'"><h3><span class="odi-num">'+(i+1)+'</span>'+esc(TITLES[k])+'</h3>'+body[k]()+'</section>'});
 h+=evidenceHtml(r)+appendixHtml(r)+'<footer class="odi-notice"><h3>해석 안내</h3><p>'+esc(r.notice)+'</p></footer></article>';
 return h;
}
function appendixRows(r){
 const v=r.core;
 return {
  domains:r.profile.map(d=>[d.name,d.known?d.sum+' / '+(d.known*4):'—',d.mean===null?'—':d.mean.toFixed(1),d.label,d.unknown.length?d.unknown.join('·')+'번':'없음']),
  items:r.items.map(x=>[x.n+'번',x.topic,x.value==='unknown'?'미상':x.value+'점',x.value==='unknown'?'미상은 0점으로 계산하지 않음':x.anchor]),
  patterns:r.patterns.active.map(p=>[p.name,p.items.map(n=>n+'번').join('·'),p.extra.length?p.extra.map(n=>n+'번').join('·'):'—']).concat(r.patterns.pending.map(p=>[p.name+' (보류)',p.items.map(n=>n+'번').join('·'),'미상 '+p.unknown.join('·')+'번'])),
  critical:r.critical.list.map(x=>[x.n?x.n+'번':'체크',x.topic,x.value===null?'—':x.value==='unknown'?'미상':x.value+'점',x.kind]),
  reassess:r.reassess.map(x=>[x.n+'번',x.topic,x.now+'점',x.safety?'안전 계획 이행':(x.now-1)+'점 이하'])
 };
}
function appendixHtml(r){
 const t=(head,rows)=>rows.length?'<div class="odi-table"><table><thead><tr>'+head.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p>해당 없음</p>';
 const a=appendixRows(r);
 return '<section class="odi-appendix"><h3>근거 자료 · 문항과 점수</h3><p>본문 해석의 바탕이 된 원자료입니다. 원점수 '+esc(r.summary.total)+' · CORE 판단: '+esc(r.title)+'</p><p class="odi-muted">'+esc(r.core.reason)+'</p>'
  +'<details open><summary>영역별 점수</summary>'+t(['영역','확인 합계 / 최대','평균(0~4)','수준','미상'],a.domains)+'</details>'
  +'<details open><summary>결정적 문항</summary>'+t(['문항','내용','응답','구분'],a.critical)+'</details>'
  +'<details><summary>25문항 응답과 점수 기준</summary>'+t(['문항','내용','응답','이 점수의 기준'],a.items)+'</details>'
  +'<details><summary>패턴별 근거 문항</summary>'+t(['패턴','핵심 문항','함께 본 문항'],a.patterns)+'</details>'
  +'<details><summary>재평가 기준</summary>'+t(['문항','내용','현재','다음 목표'],a.reassess)+'</details></section>';
}
// Plain-text body of each section, shared by the TXT export and the ask panel.
function blocks(r){
 return {
  critical:()=>[...r.critical.list.map(x=>'- '+x.topic+': '+x.reading+'\n  → '+x.action),...(r.critical.pending.length?['- 안전 추가확인 남음: '+r.critical.pending.join(', ')]:[]),...(r.critical.procedure?[r.critical.procedure]:[])],
  understanding:()=>[r.understanding],
  shape:()=>XL&&r.lens?XL.shapeText(r.lens):[],
  lens:()=>XL&&r.lens?XL.text(r.lens):[],
  grade:()=>GL&&r.grade?GL.text(r.grade):[],
  case:()=>{const w=r.casework,l=w.level;return [l.name,l.reason,'- 접촉 빈도: '+l.contact,'- 사례회의: '+l.meeting,'- 점검·재사정: '+l.review,...(w.immediate?['- 즉시 대응: '+w.immediate]:[]),'- 주관: '+w.lead,...(w.partners.length?['- 협력: '+w.partners.join(', ')]:[]),w.leadText,'보호자 참여: '+w.family]},
  ecology:()=>[...r.casework.ecology.map(e=>'▸ '+e.name+'\n  어려움: '+(e.hard.join(', ')||'두드러진 어려움 없음')+(e.unk.length?' (미상: '+e.unk.join(', ')+')':'')+'\n  보고 없는 항목: '+(e.ok.join(', ')||'—')+'\n  연계 자원 유형: '+(e.res.join(', ')||'—')),'구체적인 기관은 05 지역자원연계 지도에서 대상·운영을 확인해 고릅니다.'],
  plan:()=>[...r.casework.plan.flatMap(ph=>['▸ '+ph.phase,...ph.rows.map(x=>'  - '+x.what+' ['+x.who+']')]),...(r.casework.goals.length?['목표 예시',...r.casework.goals.map(g=>'  - '+g.topic+': '+g.goal+'\n    확인 방법: '+g.measure)]:[])],
  agenda:()=>r.casework.agenda.map((a,i)=>(i+1)+'. '+a),
  consult:()=>r.casework.notes.map(n=>'- '+n.about+': '+n.text),
  code:()=>[r.code.name,r.code.text],
  profile:()=>[...r.profile.map(d=>'- '+d.name+': '+d.label),...r.axes.map(a=>'· '+a.name+': '+a.text)],
  detail:()=>r.detail.length?r.detail.flatMap(d=>['▸ '+d.name+' ('+d.label+')','  '+d.lead,...d.readings.map(x=>'  - '+x.topic+': '+x.text),...d.notes.map(t=>'  '+t),...(d.signs.length?['  일상에서: '+d.signs.join(' · ')]:[])]):['어려움이 보고된 영역이 없습니다.'],
  patterns:()=>r.patterns.active.length?[...r.patterns.active.slice(0,3).flatMap(p=>['▸ '+p.name,'  '+p.loop,'  일상에서: '+p.sign,'  첫 개입: '+p.first,'  자문 포인트: '+p.advice]),...(r.patterns.active.length>3?['함께 나타난 다른 패턴: '+r.patterns.active.slice(3).map(p=>p.name).join(' · ')]:[]),...(r.patterns.pending.length?['미상으로 판단 보류: '+r.patterns.pending.map(p=>p.name).join(' · ')]:[])]:['두 가지 이상의 어려움이 맞물린 패턴은 나타나지 않았습니다.'],
  strengths:()=>r.strengths.length?r.strengths.map(x=>'- '+x.label+': '+x.text):['- 면담에서 학생이 잘하는 것과 좋아하는 것을 직접 묻습니다.'],
  roles:()=>r.roles.flatMap(x=>['▸ '+x.role,...x.items.map(t=>'  - '+t)]),
  questions:()=>['학생의 목소리',...r.casework.voice.map(q=>'  - "'+q+'"'),'어려움을 구체화하는 질문',...r.questions.map((x,i)=>'  '+(i+1)+'. ['+x.about+'] "'+x.q+'"')],
  reassess:()=>r.reassess.map(x=>'- '+x.topic+'\n  지금: '+x.nowText+'\n  다음 목표: '+x.target),
  validity:()=>[r.validity.level+' · '+r.validity.summary,...r.validity.rows.map(x=>'- '+x.label+': '+x.text)]
 };
}
// Theme sections carry the same readings regrouped, so the ask panel can quote them like any other section.
function themeText(r,key){
 const L=ladder();if(!L)return '';
 const t=themeState(r,L).T.filter(x=>x.key===key)[0];if(!t)return '';
 const out=[t.title+' ('+t.term+')'];
 t.detail.forEach(d=>{out.push('▸ '+d.name+' ('+d.label+')','  '+d.lead);d.readings.forEach(x=>out.push('  - '+x.topic+': '+x.text));d.notes.forEach(n=>out.push('  '+n))});
 t.own.concat(t.linked).forEach(p=>{const c=L.concept(p.id);
  out.push('▸ '+(c?c.plain:p.name),'  전문 개념: '+(c?c.term:p.name)+(c?' — '+c.why:''),'  '+p.loop,'  첫 개입: '+p.first,'  자문 포인트: '+p.advice)});
 const re=r.reassess.filter(x=>t.domains.indexOf(K.DOMAIN_OF[x.n-1])>=0);
 re.forEach(x=>out.push('- 다시 볼 기준 '+x.topic+': 지금 '+x.nowText+' → '+x.target));
 return out.join('\n');
}
function sectionText(r,key){
 if(String(key).indexOf('theme-')===0)return themeText(r,String(key).slice(6));
 if(key==='gloss'){const L=ladder();return L?L.GLOSSARY.map(g=>'- '+g.plain+' = '+g.term+': '+g.text).join('\n'):''}
 if(key==='evidence')return evidenceText(r).slice(2).join('\n');
 const B=blocks(r);return B[key]?B[key]().join('\n'):'';
}
function text(r){
 const s=r.summary,L=[],B=blocks(r);
 L.push('■ OY-RALS 척도 심층해석 · '+r.code.name,'CORE 공식 판정: '+r.title,'','[한눈에 보기]',...(r.grade?['학년: '+r.grade.label+' · '+r.grade.band]:[]),'사례관리 수준: '+s.level,'현재 안전: '+s.safety,'핵심 어려움: '+(s.keys.join(', ')||'두드러진 어려움 없음'),'첫 행동: '+s.first,'해석 신뢰도: '+r.validity.level);
 sections(r).forEach((k,i)=>L.push('','['+(i+1)+'. '+TITLES[k]+']',...B[k]()));
 L.push(...evidenceText(r));
 const a=appendixRows(r);
 L.push('','[근거 자료 · 문항과 점수]','원점수: '+s.total,'CORE 판단: '+r.title,r.core.reason,'영역별 점수',...a.domains.map(x=>'- '+x[0]+': '+x[1]+' · 평균 '+x[2]+' · '+x[3]+(x[4]!=='없음'?' · 미상 '+x[4]:'')),'25문항 응답',...a.items.map(x=>'- '+x[0]+' '+x[1]+': '+x[2]),...(a.critical.length?['결정적 문항: '+a.critical.map(x=>x[0]+' '+x[2]).join(', ')]:[]),...(a.patterns.length?['패턴별 근거: '+a.patterns.map(x=>x[0]+' '+x[1]).join(' / ')]:[]),...(a.reassess.length?['재평가 기준: '+a.reassess.map(x=>x[0]+' '+x[2]+'→'+x[3]).join(', ')]:[]));
 L.push('','[해석 안내]',r.notice);
 return L.join('\n');
}
const api=Object.freeze({VERSION,NOTICE,LEVELS,TITLES,build,html,text,sectionText,safetyRoute,appendixRows});
if(node)module.exports=api;else root.OYDeepInterpretation=api;
})(typeof window!=='undefined'?window:globalThis);
