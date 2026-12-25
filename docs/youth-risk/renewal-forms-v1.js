/* OY-RALS 6단계 사례관리 서식·내보내기(2026-12-23 지훈 "더 좋은 방향으로 리뉴얼").
   예전 7단계 화면의 기관 실무자료(사례사정지·서비스계획서·사례회의 안건·진행점검 기록)와 ZIP 보관을
   새 화면의 판정 모델(OYRenewal.build)과 실무자가 적은 칸에서 바로 만든다. 점수·판정은 다시 계산하지 않는다.
   학생 이름과 서술기록은 넣지 않는다. 사례 코드만 쓴다. */
(function(root){'use strict';
const node=typeof module!=='undefined'&&module.exports;
const VERSION='1.1.0-20261225';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=x=>String(x==null?'':x).trim();
const LINK_REVIEW=['검토 전','후보 검토 완료','긴급 보호 우선 · 연계 보류'];
const STATUS=['추천','문의','접수','이용'];
const KINDS=[['assess','사례사정지'],['plan','서비스계획서'],['meeting','사례회의 안건'],['check','진행·점검 기록'],['close','종결·사후 점검표']];
const CLOSE_REASONS=['목표 달성','다른 기관으로 이관(주 담당 변경)','학생·보호자 거부 또는 연락 끊김','이사·전학','기타'];
const BLANK='(적어 주세요)';

function base(p,m,s){
 const st=s||{},j=st.judge||{},sp=m.support||{},R=m.R||{},lv=R.level||{};
 const tier=sp.title+(t(st.finalTier)?' → 실무자 확인 '+t(st.finalTier)+(t(st.finalWhy)?' (이유: '+t(st.finalWhy)+')':''):'');
 const sel=Array.isArray(st.domains)?st.domains:((m.plan||{}).defaults||[]);
 const plans=((m.plan||{}).plans||[]).filter(x=>sel.includes(x.domain.i));
 return {st,j,sp,R,lv,tier,plans,code:t(st.caseCode)||BLANK,grade:t((p.student||{}).grade)||'확인 전',date:t(j.date)};
}
function linkageLine(st){const L=st.linkage||{},s=LINK_REVIEW.includes(L.status)?L.status:'검토 전';return s+(t(L.who)?' · 담당 '+t(L.who):'')+(t(L.date)?' · 확인일 '+t(L.date):'')}
function linkageNote(st){return t((st.linkage||{}).note)}
function linkRows(st){return Object.entries(st.links||{}).filter(([,v])=>v&&Number.isFinite(v.status)).map(([name,v])=>[name,STATUS[v.status]||'추천',t(v.note)])}

function assess(p,m,s){
 const b=base(p,m,s),{st,j,R,lv}=b,map=m.map3||{},sf=m.safety||{};
 return {key:'assess',title:'사례사정지',sections:[
  {h:'1. 기본 정보',rows:[['사례 코드',b.code],['학년',b.grade],['사정일',b.date||BLANK],['평가자',t(j.by)||BLANK],['검토자',t(j.reviewer)||BLANK],['이미 다니는 곳',t(st.existing)||'없음 또는 확인 전']]},
  {h:'2. 판정 요약',rows:[['지원 우선순위',b.tier],['판정 근거',t(b.sp.why)],['개입 수준',t(lv.name)+(t(lv.reason)?' · '+t(lv.reason):'')],['안전',sf.state==='now'?'안전 신호 있음 · '+(t(st.safetyDone)||'확인 결과를 적어 주세요'):sf.state==='check'?'안전 문항 미상 · 확인 필요':'안전 문항 응답 없음'],['지속 기간',st.chronic?'6개월 이상 이어진 어려움 (실무자 확인)'+(t(st.chronicNote)?' · '+t(st.chronicNote):''):'확인 전 또는 6개월 미만']]},
  {h:'3. 판정 6칸',table:{head:['칸','값','근거'],rows:(m.cells||[]).map(c=>[c.name,c.value,c.why])}},
  {h:'4. 영역별 합계',table:{head:['영역','합계','수준'],rows:(m.bars||[]).map(x=>[x.name+(x.safety?' (안전)':''),x.sum+' / '+x.max+(x.unknown?' · 미상 '+x.unknown:''),x.label])}},
  {h:'5. 걱정되는 것 (2점 이상 문항)',list:map.worry||[],empty:'두드러진 걱정이 없습니다.'},
  {h:'6. 잘하고 있는 것 (강점)',list:map.good||[],empty:'면담에서 함께 찾아 적어 주세요.'},
  {h:'7. 아직 모르는 것',list:map.unknown||[],empty:'미상 문항이 없습니다.'},
  {h:'8. 먼저 필요한 것',list:map.need||[],empty:'사례회의에서 정해 주세요.'}
 ],foot:'시스템 판정은 실무자 판단을 돕는 자료입니다. 이 사정지는 실제 면담·사례회의 기록을 대신하지 않습니다.'};
}
function plan(p,m,s){
 const b=base(p,m,s),{st,lv}=b,d=st.decision||{},pe=i=>(st.planEdits||{})[i]||{};
 return {key:'plan',title:'서비스계획서',sections:[
  {h:'1. 계획 개요',rows:[['사례 코드',b.code],['지원 우선순위',b.tier],['개입 수준',t(lv.name)],['접촉 빈도',t(lv.contact)],['재사정',t(lv.review)],['먼저 맡을 곳',t(d.lead)||BLANK],['다음 확인',t(d.when)||BLANK]]},
  ...(b.plans.length?b.plans.map((x,k)=>({h:(k+2)+'. '+x.domain.name+(x.domain.safety?' (안전)':''),rows:[['지금 상태',x.baseline],['목표',x.goal],['할 일',x.task],['확인 방법',x.measure],['맡을 사람',t(pe(x.domain.i).who)||BLANK],['기한',t(pe(x.domain.i).due)||BLANK],['점검 주기',t(pe(x.domain.i).check)||BLANK]]})):[{h:'2. 영역별 계획',list:[],empty:'4단계에서 먼저 다룰 영역을 고르면 영역별 계획이 들어갑니다.'}])
 ],foot:'목표와 할 일은 시스템 초안입니다. 학생·보호자와 함께 확인하고 고쳐 쓰세요.'};
}
function meeting(p,m,s){
 const b=base(p,m,s),{st,j,R}=b,d=st.decision||{},sf=m.safety||{};
 const agenda=[];
 if(sf.state==='now')agenda.push('안전 확인 결과 공유: '+(t(st.safetyDone)||'누가 언제 확인했는지 적어 주세요'));
 (R.agenda||[]).forEach(a=>{if(a&&a.t&&!agenda.includes(a.t))agenda.push(a.t)});
 agenda.push('판정 확인: 시스템 '+b.sp.title+(t(st.finalTier)?' · 실무자 '+t(st.finalTier):' · 실무자 확인 전'));
 if(b.plans.length)agenda.push('먼저 다룰 영역: '+b.plans.map(x=>x.domain.name).join(' · '));
 agenda.push('먼저 맡을 곳과 다음 확인 날짜 정하기'+(t(d.lead)?' (제안: '+t(d.lead)+(t(d.when)?', '+t(d.when):'')+')':''));
 if(st.chronic)agenda.push('6개월 이상 이어진 어려움: 장기 계획과 재사정 주기 논의');
 if(t((st.linkage||{}).note))agenda.push('연계 진행 확인: '+t(st.linkage.note));
 const links=linkRows(st);if(links.length)agenda.push('연계 진행 확인: '+links.map(r=>r[0]+' '+r[1]).join(', '));
 return {key:'meeting',title:'사례회의 안건',sections:[
  {h:'1. 회의 정보',rows:[['사례 코드',b.code],['회의일',b.date||BLANK],['참석',BLANK],['회의 성격',t((b.lv||{}).meeting)||'정기 사례회의']]},
  {h:'2. 안건',list:agenda,ordered:true},
  {h:'3. 결정',rows:[['사례회의 결정',t(j.meeting)||BLANK],['정한 내용 메모',t(d.text)||BLANK],['다음 회의',BLANK]]}
 ],foot:'안전 신호가 있으면 회의를 기다리지 않고 소속기관 보호 절차를 먼저 진행합니다.'};
}
function check(p,m,s){
 const b=base(p,m,s),{st,lv}=b,pe=i=>(st.planEdits||{})[i]||{};
 const rows=b.plans.map(x=>[x.domain.name,t(pe(x.domain.i).who)||'',t(pe(x.domain.i).check)||'','','']);
 const links=linkRows(st);
 return {key:'check',title:'진행·점검 기록',sections:[
  {h:'1. 점검 기준',rows:[['사례 코드',b.code],['처음 판정',b.tier],['접촉 빈도',t(lv.contact)],['재사정',t(lv.review)]]},
  {h:'2. 영역별 점검',table:{head:['영역','맡은 사람','점검 주기','확인일','진행 상황'],rows:rows.length?rows:[['(4단계에서 영역을 고르세요)','','','','']]}},
  {h:'3. 연계 기록',rows:[['연계 후보 검토',linkageLine(st)],['연락한 곳·결과',linkageNote(st)||BLANK]],table:{head:['기관','상태','메모'],rows:links.length?links:[['','','']]}},
  {h:'4. 다음 점검',rows:[['다음 확인일',BLANK],['재사정 필요',BLANK]]}
 ],foot:'추천·문의 상태는 실제 접수나 이용을 뜻하지 않습니다. 접수·이용은 받는 기관에 확인한 뒤 바꿉니다.'};
}
/* 종결·사후 점검표(2026-12-25 지훈 '순차 진행' 3번, 10월 후보 N21). 목표 달성 점검과 종결 사유, 1·3개월 사후 점검.
   재평가 비교를 했으면 그 글을 그대로 붙인다(원인·효과는 단정하지 않음). 안전 신호가 있었던 사례는 종결 전에 안전 문항을 다시 확인하게 한다.
   종결 여부는 사례회의에서 정한다. 시스템은 종결을 판정하지 않는다. */
function close(p,m,s){
 const b=base(p,m,s),{st,j,lv}=b,sf=m.safety||{},d=st.decision||{};
 const goals=b.plans.map(x=>[x.domain.name+(x.domain.safety?' (안전)':''),t(x.goal),'□ 달성 □ 일부 □ 미달성','']);
 const cmp=t(st.cmp),safeHad=sf.state==='now'||(sf.items||[]).length>0||(sf.explicit||[]).length>0;
 return {key:'close',title:'종결·사후 점검표',sections:[
  {h:'1. 사례 개요',rows:[['사례 코드',b.code],['처음 판정',b.tier],['개입 수준',t(lv.name)],['먼저 맡은 곳',t(d.lead)||BLANK],['종결 검토일',BLANK]]},
  {h:'2. 목표 달성 점검',table:{head:['영역','목표','달성 정도','근거(관찰·면담·재평가)'],rows:goals.length?goals:[['(4단계에서 영역을 고르세요)','','□ 달성 □ 일부 □ 미달성','']]}},
  {h:'3. 재평가 비교',list:cmp?cmp.split('\n').filter(Boolean).map(x=>x.replace(/^- /,'')):[],empty:'아직 재평가 비교를 하지 않았습니다. 종결 전에 25문항을 다시 평가하고 2단계 「재평가 비교」에서 지난 응답 파일을 불러오면 여기에 들어갑니다.'},
  {h:'4. 안전 재확인',rows:[['처음 평가의 안전 신호',safeHad?'있었음 · '+((sf.items||[]).map(n=>n+'번').join('·')||'긴급 체크'):'없었음'],['종결 전 안전 문항(1·2·7·25번) 재확인',safeHad?'반드시 확인 · '+BLANK:BLANK],['보호·신고 절차 마무리',safeHad?BLANK:'해당 없음']]},
  {h:'5. 종결 사유',list:CLOSE_REASONS.map(r=>'□ '+r),empty:''},
  {h:'6. 종결 뒤 이어 갈 곳',rows:[['학교 안 지켜볼 사람',BLANK],['이용을 이어 가는 기관',linkRows(st).filter(r=>r[1]==='이용').map(r=>r[0]).join(', ')||BLANK],['다시 연락할 곳 안내',BLANK]]},
  {h:'7. 사후 점검',table:{head:['시점','점검일','확인 내용','다시 개입 필요'],rows:[['1개월 뒤','','','□ 예 □ 아니오'],['3개월 뒤','','','□ 예 □ 아니오']]}},
  {h:'8. 확인',rows:[['담당자',t(j.by)||BLANK],['검토자',t(j.reviewer)||BLANK],['사례회의 결정',BLANK]]}
 ],foot:'종결은 사례회의에서 정합니다. 시스템은 종결을 판정하지 않으며, 재평가 점수 변화만으로 종결하지 않습니다.'};
}
const MAKERS={assess,plan,meeting,check,close};
function build(kind,p,m,s){const f=MAKERS[kind]||assess;return f(p,m,s)}
function all(p,m,s){return KINDS.map(([k])=>build(k,p,m,s))}

function html(f){
 const sec=x=>{let o='<section class="rn-form-sec"><h4>'+esc(x.h)+'</h4>';
  if(x.rows)o+='<table class="rn-formtable"><tbody>'+x.rows.map(r=>'<tr><th scope="row">'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>').join('')+'</tbody></table>';
  if(x.table)o+='<div class="rn-tw"><table class="rn-formtable rn-formgrid"><thead><tr>'+x.table.head.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+x.table.rows.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  if(x.list){const tag=x.ordered?'ol':'ul';o+=x.list.length?'<'+tag+'>'+x.list.map(i=>'<li>'+esc(i)+'</li>').join('')+'</'+tag+'>':'<p class="rn-muted">'+esc(x.empty||'')+'</p>'}
  return o+'</section>'};
 return '<h3 class="rn-form-title">'+esc(f.title)+' <small>OY-RALS</small></h3>'+f.sections.map(sec).join('')+(f.foot?'<p class="rn-muted rn-form-foot">'+esc(f.foot)+'</p>':'');
}
function text(f){
 const out=['■ '+f.title+' (OY-RALS)'];
 f.sections.forEach(x=>{out.push('','['+x.h+']');
  (x.rows||[]).forEach(r=>out.push('- '+r[0]+': '+r[1]));
  if(x.table){out.push(x.table.head.join(' | '));x.table.rows.forEach(r=>out.push(r.map(c=>c||'-').join(' | ')))}
  if(x.list){if(x.list.length)x.list.forEach((i,k)=>out.push((x.ordered?(k+1)+'. ':'- ')+i));else out.push(x.empty||'')}
 });
 if(f.foot)out.push('','※ '+f.foot);
 return out.join('\n');
}
/* 내려받은 HTML 파일은 스크립트 없이 열리고 인쇄된다. */
function page(title,body){
 return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; object-src \'none\'; base-uri \'none\'"><title>'+esc(title)+'</title><style>body{font:16px/1.7 sans-serif;color:#1f3442;max-width:860px;margin:28px auto;padding:0 18px}h3{font-size:22px;margin:0 0 12px}h3 small{font-size:13px;color:#667}h4{font-size:17px;margin:20px 0 6px}table{border-collapse:collapse;width:100%;font-size:15px}th,td{border:1px solid #c8d3dc;padding:7px 9px;text-align:left;vertical-align:top}tbody th{width:28%;background:#f3f6f8;font-weight:600}thead th{background:#eef3f6}.rn-muted{color:#556;font-size:14px}@media print{body{margin:0;max-width:none}section{break-inside:avoid}}</style></head><body>'+body+'</body></html>';
}
function csvCell(v){const s=String(v==null?'':v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
function responses(p){
 const rows=[['번호','영역','문항','응답']];let n=0;
 (p.domains||[]).forEach(d=>(d.items||[]).forEach(q=>{const v=(p.answers||[])[n];n++;rows.push([n,d.name,q,Number.isFinite(v)&&v>=0?v:'미상'])}));
 return '\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n');
}
/* ZIP에 넣을 파일 목록. 의뢰서·AI 요청문·JSON은 화면에서 만든 글을 그대로 받는다. 파일 이름은 영문(압축 해제 프로그램 호환). */
function files(p,m,s,extra){
 const ex=extra||{},list=all(p,m,s),day=t(ex.day);
 const out=[{name:'README.txt',content:['OY-RALS 사례 자료'+(day?' ('+day+')':''),'','사례 코드: '+base(p,m,s).code,'지원 우선순위: '+base(p,m,s).tier,'',
  '01-case-assessment.html  사례사정지','02-service-plan.html     서비스계획서','03-case-meeting.html     사례회의 안건','04-progress-check.html   진행·점검 기록','08-case-closing.html     종결·사후 점검표',
  ...(ex.referral?['05-referral.txt          기관 의뢰서']:[]),...(ex.ai?['06-ai-request.txt        AI 요청문']:[]),'07-responses.csv         25문항 응답',...(ex.json?['case.json                다시 불러올 수 있는 응답·실무 기록']:[]),'',
  '학생 이름과 서술기록은 들어 있지 않습니다. 기관의 개인정보 보관 규정에 맞춰 보관하고, 쓰지 않을 때는 지워 주세요.','HTML 파일은 브라우저로 열어 인쇄·PDF 저장할 수 있습니다.'].join('\r\n')}];
 const names=['01-case-assessment.html','02-service-plan.html','03-case-meeting.html','04-progress-check.html','08-case-closing.html'];
 list.forEach((f,i)=>out.push({name:names[i],content:page(f.title,html(f))}));
 if(ex.referral)out.push({name:'05-referral.txt',content:String(ex.referral)});
 if(ex.ai)out.push({name:'06-ai-request.txt',content:String(ex.ai)});
 out.push({name:'07-responses.csv',content:responses(p)});
 if(ex.json)out.push({name:'case.json',content:String(ex.json)});
 return out;
}
/* 결과 TXT: 서식 다섯 가지(2026-12-25 종결 점검표 더함)와 의뢰서를 한 파일로. 메일·문서에 붙여 쓰기 쉽게 글자만 담는다. */
function summaryText(p,m,s,extra){
 const ex=extra||{};
 return ['OY-RALS 결과 요약'+(t(ex.day)?' ('+t(ex.day)+')':''),'학생 이름과 서술기록은 들어 있지 않습니다.','',...all(p,m,s).map(text).join('\n\n\n').split('\n'),...(ex.referral?['','','■ 기관 의뢰서',String(ex.referral)]:[])].join('\r\n');
}
const api=Object.freeze({VERSION,KINDS,LINK_REVIEW,build,all,html,text,page,responses,files,summaryText,linkageLine});
if(node)module.exports=api;else root.OYRenewalForms=api;
})(typeof window!=='undefined'?window:globalThis);
