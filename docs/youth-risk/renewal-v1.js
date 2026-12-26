/* OY-RALS 6단계 화면(2026-12-20 리뉴얼 시범으로 시작, 2026-12-21부터 첫 화면 index.html) · 2026-12-20
   응답하기 → 한눈에 보기 → 분석 읽기 → 함께 정리하기 → 연결하기 → 기록하고 내보내기
   - 점수·판정은 기존 엔진(OYDecision 외)을 그대로 쓴다. 이 파일은 보여 주는 순서와 실무 기록만 다룬다.
   - 응답은 지금 사이트와 같은 assessment.html을 iframe으로 불러 받는다.
   - 브라우저 저장(sessionStorage)에는 실무 기록 칸만 둔다. 서술기록과 문항 응답은 저장하지 않는다. */
(function(){'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const M=window.OYRenewal;
const KEY='oy-renewal-work-v1';
/* 2026-12-21 외부 검수 반영: 전문 명칭을 앞에, 쉬운 말은 보조 설명으로 둔다. */
const SCREENS=['위기징후 평가','핵심 결과','심층분석','종합사정 및 지원계획','지역자원 연계','보고서 및 의뢰서'];
const SHORT=['평가','핵심 결과','심층분석','지원계획','자원 연계','보고서'];
/* 역할 이름은 OYOnePage.SCOPE의 이름을 그대로 쓴다(2026-12-21 검수: team은 학맞통 지원팀인데 복지관 사례관리팀으로 잘못 적었음). */
const ROLE_KEYS=['teacher','edu','team','cwc','child','admin'];
const roleName=k=>(window.OYOnePage&&OYOnePage.SCOPE&&OYOnePage.SCOPE[k]&&OYOnePage.SCOPE[k].name)||k;
let p=null,model=null,screen=1;
/* 화면 안 탭 자리(2026-12-21 지훈 3차 의견: 심층분석·지원계획·연계·보고서를 탭으로 나눔). 저장하지 않는다. */
const ui={s3:'scale',s3scale:0,s3int:0,s4:'sum',s5:'contacts',s6:'refer',s6f:'assess'};
/* 강점·보호요인은 평가 화면 25문항 아래 선택 문항으로 옮겼다(2026-12-22). 값은 p.strengths로 오고 저장하지 않는다. */
let hadResult=false,ecoNodes=null,ecoRev=-1,aiAnswer='';
/* 사례보고서 요청문용 실무자 입력(rpt)은 서술기록처럼 이 탭 메모리에만 둔다(저장·내보내기 안 함). */
let rpt={};
/* 재평가 비교(2026-12-22): 지난 응답 파일은 이 탭 메모리에만 둔다(저장소·주소에 남기지 않음). */
let cmpPrev=null;
/* 추가자료 · 척도 자료실(2026-12-22 지훈 '척도자료실 등 복원'): 이전 버전 7단계 메뉴 끝 '+ 추가자료'를 6단계 메뉴에 되살린다.
   단계 흐름과 별개라 평가 전에도 열리고, 점수·판정·응답을 건드리지 않는다. 닫으면 보던 단계로 돌아간다. */
let libOpen=false;
function libLevel(){try{const g=frame.contentDocument.getElementById('studentGrade');return g&&window.OYScaleLibrary?OYScaleLibrary.levelOf(g.value):''}catch(_){return ''}}
function openLib(){
 const box=$('rnLib');if(!box)return;
 libOpen=true;document.querySelectorAll('.rn-screen').forEach(s=>s.hidden=true);box.hidden=false;document.body.classList.add('rn-lib-open');document.body.classList.remove('rn-wide');
 try{mountLib()}catch(err){console.error(err)}
 nav();const lb=$('rnLegacyBar');if(lb)lb.hidden=true;window.scrollTo({top:0,behavior:'instant'});
 const h=box.querySelector('h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}
}
function mountLib(){
 const area=$('scaleLibraryArea');if(!area||!window.OYScaleLibrary)return;
 if(!area.dataset.ready){area.innerHTML=OYScaleLibrary.html({level:libLevel()});area.dataset.ready='1';area.hidden=false;
  area.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
   if(t.hasAttribute('data-osl-level'))libFilter(t.dataset.oslLevel);
   else if(t.hasAttribute('data-osl-open')){const open=t.textContent.includes('펼치기');area.querySelectorAll('.osl-card').forEach(d=>{if(!d.hidden)d.open=open});t.textContent=open?'모두 접기':'모두 펼치기'}
   else if(t.hasAttribute('data-osl-print')){area.querySelectorAll('.osl-card').forEach(d=>{if(!d.hidden)d.open=true});window.print()}
   else if(t.hasAttribute('data-osl-csv')){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([OYScaleLibrary.csv()],{type:'text/csv;charset=utf-8'}));a.download='OY-RALS-scale-library-'+OYScaleLibrary.CHECKED+'.csv';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}});
 }
 libFilter(libLevel());
}
function libFilter(lv){
 const area=$('scaleLibraryArea');if(!area)return;
 area.querySelectorAll('[data-osl-level]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.oslLevel===lv)));
 area.querySelectorAll('.osl-card').forEach(c=>{c.hidden=!!lv&&!c.dataset.levels.split(' ').includes(lv)});
 area.querySelectorAll('.osl-group').forEach(g=>{g.hidden=![...g.querySelectorAll('.osl-card')].some(c=>!c.hidden)});
}
function closeLib(){go(screen)}
function cmpNow(){if(!cmpPrev||!p)return null;const k=p.caseContext||'';if(cmpNow.p!==p||cmpNow.q!==cmpPrev||cmpNow.k!==k){cmpNow.v=M.compare(cmpPrev,p);cmpNow.p=p;cmpNow.q=cmpPrev;cmpNow.k=k}return cmpNow.v}
function cmpTxt(){try{const c=cmpNow();return c?M.compareText(c,cmpPrev.date):''}catch(_){return ''}}
const st=()=>({...work,rpt:{...rpt},cmp:cmpTxt(),eco:p?(()=>{try{return ecoSeed().map(n=>({label:n.label,kind:n.kind,cohabit:!!n.cohabit,strength:n.strength,status:n.status}))}catch(_){return []}})():[]});
const blank=()=>({caseCode:'',existing:'',domains:null,decision:{text:'',owner:'',next:'',lead:'',when:''},links:{},finalTier:'',finalWhy:'',referTo:'',referAsk:'',consent:'',safetyDone:'',scales:{now:'',goal:''},role:'teacher',rolePicked:false,aiNarr:false,aiPurpose:'plan',judge:{by:'',reviewer:'',date:'',meeting:''},planEdits:{},hm:{},referMode:'internal',consentOk:false,chronic:false,chronicNote:'',linkage:{status:'',who:'',date:'',note:''}});
let work=blank(),resumeMsg='',resumeHold=false;
try{const s=JSON.parse(sessionStorage.getItem(KEY)||'null');if(s&&typeof s==='object')work={...blank(),...s,decision:{...blank().decision,...(s.decision||{})},scales:{...blank().scales,...(s.scales||{})},judge:{...blank().judge,...(s.judge||{})},planEdits:{...(s.planEdits||{})},hm:{...(s.hm||{})},linkage:{...blank().linkage,...(s.linkage||{})}}}catch(_){}
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(work))}catch(_){}};
const frame=$('rnFrame');
let mapFrame=null,mapKey='',rev=0;
const send=(m,f)=>{try{(f||frame).contentWindow.postMessage(m,location.origin)}catch(_){}};
const LEADS=['학교','복지관','청소년상담복지센터','교육지원청','정신건강복지센터'],WHENS=['1주 뒤','2주 뒤','1달 뒤'];
const safe=(f,fallback)=>{try{return f()}catch(e){console.warn('[renewal]',e);return fallback==null?'<p class="rn-muted">이 부분을 불러오지 못했습니다.</p>':fallback}};

/* ---------- 내비게이션 ---------- */
function nav(){
 $('rnSaveAnswers').disabled=!p;
 $('rnTransfer').textContent=p?'':'평가 결과를 확인한 뒤 저장할 수 있습니다.';
 $('rnNav').innerHTML=SCREENS.map((n,i)=>'<button type="button" data-go="'+(i+1)+'" aria-label="'+(i+1)+'단계 '+n+'" aria-current="'+(!libOpen&&screen===i+1?'step':'false')+'"'+(i&&!p?' disabled':'')+'><b>'+(i+1)+'</b><span>'+SHORT[i]+'</span></button>').join('')
  +'<button type="button" class="rn-navlib" data-lib aria-pressed="'+libOpen+'" aria-label="추가자료 · 척도 자료실" title="평가 전에도 열 수 있는 참고 자료"><b>+</b><span>자료실</span></button>';
 $('rnPrev').disabled=screen===1;
 $('rnNow').textContent=libOpen?'추가자료 · 척도 자료실':screen+'/6 · '+SCREENS[screen-1];
 $('rnNext').textContent=libOpen?'돌아가기: '+SCREENS[screen-1]:screen===1?'응답 마치고 결과 보기':screen===6?'핵심 결과로':'다음: '+SCREENS[screen];
}
function go(n){
 if(n>1&&!p){n=1}
 if(libOpen){libOpen=false;document.body.classList.remove('rn-lib-open');const lb=$('rnLib');if(lb)lb.hidden=true}
 screen=n;document.body.classList.toggle('rn-wide',n===3||n===4);document.querySelectorAll('.rn-screen').forEach(s=>s.hidden=+s.dataset.screen!==n);
 nav();progress();legend();if(n>1)render(n);
 const lb=$('rnLegacyBar');if(lb){lb.hidden=!(p&&n>1);lb.classList.toggle('rn-later',n>2)}$('rnGlobalResources').hidden=n===1;topBar();
 const h=n===1?$('rnAssessmentStart'):document.querySelector('.rn-screen[data-screen="'+n+'"] h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}
 window.scrollTo({top:0,behavior:'instant'});
}
$('rnNav').addEventListener('click',e=>{if(e.target.closest('[data-lib]')){libOpen?closeLib():openLib();return}const b=e.target.closest('[data-go]');if(b&&!b.disabled)go(+b.dataset.go)});
$('rnPrev').onclick=()=>{if(libOpen){closeLib();return}go(Math.max(1,screen-1))};
 $('rnBackTop').onclick=()=>window.scrollTo({top:0,behavior:'auto'});
 $('rnStartAssessment').onclick=e=>{
  e.preventDefault();const target=$('rnAssessmentStart');
  const head=document.querySelector('.rn-head').getBoundingClientRect().height;
  window.scrollTo({top:window.scrollY+$('rnEntrySafety').getBoundingClientRect().top-head-12,behavior:'auto'});
  target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
 };
 $('rnHomeGuide').onclick=()=>{$('rnGuideBtn').click()};
 $('rnResourceStart').onclick=e=>$('rnStartAssessment').click(e);
 /* 첫 화면 역할 고르기(2026-12-22, 이전 버전 첫 화면의 '어떤 역할로 쓰시나요?'를 옮김). 고른 역할은 6단계 역할별 한 장의 첫 탭이 된다. */
 const ROLE_LABEL={teacher:'담임교사',edu:'교육복지사',team:'학맞통 지원팀',cwc:'사회복지관 실무자',child:'아동·가족기관 실무자',admin:'행정복지센터 실무자'};
 const homeRoles=()=>{document.querySelectorAll('[data-homerole]').forEach(b=>b.setAttribute('aria-pressed',String(!!work.rolePicked&&b.dataset.homerole===work.role)));
  const m=$('rnRoleMsg');if(m&&work.rolePicked)m.textContent=(ROLE_LABEL[work.role]||'')+'(으)로 골랐습니다. 6단계 ‘역할별 한 장’이 이 역할로 먼저 열립니다. 다시 누르면 선택을 풉니다.'};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-homerole]');if(!b)return;const k=b.dataset.homerole;
  if(work.rolePicked&&work.role===k){work.rolePicked=false;work.role='teacher';const m=$('rnRoleMsg');if(m)m.textContent='선택을 풀었습니다. 고르지 않아도 됩니다.'}else{work.role=k;work.rolePicked=true}
  save();homeRoles()});
 homeRoles.run=homeRoles;window.setTimeout(homeRoles,0);
 // Scroll to the safety panel in the same-origin assessment frame, retaining answers.
 $('rnHomeSafetyTop').onclick=()=>$('rnHomeSafety').click();
 /* 2026-12-23 검수: 이전 첫 화면의 '긴급 전화' 창 복원(번호는 oy-entry-popups-v1.js CALLS와 같음). 평가 전에도 바로 건다. */
 const CALLS=[['112','경찰','범죄·학대·실종 긴급',1],['119','소방','응급·화재',1],['109','자살 위기','24시간 상담'],['1388','청소년','24시간 상담'],['117','학교폭력','신고·상담'],['1366','여성폭력','가정·성폭력·스토킹'],['129','복지 위기','긴급복지 상담']];
 const callBtn=$('rnHomeCalls');if(callBtn)callBtn.onclick=()=>pop('지금 바로 전화','<p>생명·신체가 위험하면 <b>112·119가 먼저</b>입니다. 평가를 마칠 때까지 기다리지 않습니다.</p><ul class="rn-calls">'+CALLS.map(([n,l,d,red])=>'<li><a class="rn-btn'+(red?' rn-call-red':'')+'" href="tel:'+n+'" aria-label="'+esc(l)+' '+n+' 전화 걸기"><b>'+n+'</b> '+esc(l)+'</a> <span class="rn-muted">'+esc(d)+'</span></li>').join('')+'</ul>');
 /* 2026-12-23 검수: 이전 화면의 '저장 안 한 응답' 경고 복원. 결과가 있을 때만 묻는다(응답은 이 탭에 임시로 남지만 이름·서술·계획 칸은 그렇지 않다). */
 window.addEventListener('beforeunload',e=>{if(p){e.preventDefault();e.returnValue=''}});
 /* 2026-12-23 리뉴얼: 연구보고서는 추가자료 안 목록으로, 오프라인 열기는 예전 화면처럼 https에서만 등록한다(학생 응답은 보관하지 않음). */
 const repBtn=$('rnHomeReports');if(repBtn)repBtn.onclick=ev=>{ev.preventDefault();openLib();setTimeout(()=>{const r=$('rnReports');if(r)r.scrollIntoView({block:'start'})},60)};
 if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>{navigator.serviceWorker.register('../oy-sw.js',{scope:'../'}).then(()=>{const n=$('rnOffline');if(n)n.hidden=false}).catch(()=>{})});
 $('rnHomeSafety').onclick=()=>{
  try{const panel=frame.contentDocument.getElementById('safety');
   if(panel&&panel.getClientRects().length){
    const y=window.scrollY+frame.getBoundingClientRect().top+panel.getBoundingClientRect().top;
    const head=document.querySelector('.rn-head').getBoundingClientRect().height;
    window.scrollTo({top:Math.max(0,y-head-12),behavior:'auto'});
    panel.setAttribute('tabindex','-1');panel.focus({preventScroll:true});return;
   }
  }catch(_){}
  frame.scrollIntoView({block:'start'});
 };

$('rnNext').onclick=()=>{if(libOpen){closeLib();return}if(screen===1){send({type:'youth-flow-calculate-v1'});return}go(screen===6?2:screen+1)};

// Share only the classic response schema with the assessment frame.
function answerFile(data){
 const {answers,explicit,followups}=data||{};
 const signals=new Set([...frame.contentDocument.querySelectorAll('#safetyChecks input[data-urgent]')].map(el=>el.dataset.urgent));
 if(!Array.isArray(answers)||answers.length!==25||!answers.every(v=>v==='unknown'||Number.isInteger(v)&&v>=0&&v<=4)||
    !Array.isArray(explicit)||explicit.length>signals.size||!explicit.every(v=>signals.has(v))||
    !followups||typeof followups!=='object'||Array.isArray(followups)||
    !Object.entries(followups).every(([k,v])=>['4','5','12','13'].includes(k)&&['yes','no','unknown'].includes(v)))throw Error();
 /* 강점 평정(10문항 값)만 함께 담는다. 강점 메모는 서술처럼 파일에 넣지 않는다. */
 const so=window.OYStrengths?OYStrengths.clean(data.strengths&&data.strengths.ratings?{ratings:data.strengths.ratings}:null):null;
 return {format:'osan-youth-risk-backup-v1',answers,explicit,followups,...(so&&Object.keys(so.ratings).length?{strengths:{ratings:so.ratings}}:{})};
}
$('rnSaveAnswers').onclick=()=>{
 if(!p)return;
 try{
  const url=URL.createObjectURL(new Blob([JSON.stringify({...answerFile(p),savedOn:new Date().toLocaleDateString('sv-SE')},null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='osan-youth-risk-anonymous-'+new Date().toISOString().slice(0,10)+'.json';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
  $('rnTransfer').textContent='응답 파일 다운로드를 요청했습니다. 기기에서 안전하게 보관해 주세요.';
 }catch(_){$('rnTransfer').textContent='응답 형식을 확인하지 못했습니다. 평가를 다시 확인해 주세요.'}
};
$('rnLoadAnswers').onclick=()=>$('rnImportFile').click();
$('rnImportFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 const status=$('rnTransfer');let backup,keepWork=null;resumeMsg='';
 try{
  if(file.size>16000)throw Error();
  const raw=JSON.parse(await file.text());
  if(raw.format!=='osan-youth-risk-backup-v1'&&!(raw.format==='oy-rals-renewal-case'&&raw.formatVersion===1))throw Error();
  if(!frame.contentDocument.getElementById('qi24')){status.textContent='평가 화면이 열린 뒤 다시 시도해 주세요.';return}
  backup=answerFile(raw);
  keepWork=M.readWork?M.readWork(raw):null;
 }catch(_){status.textContent='불러올 수 없습니다. 16KB 이하의 OY-RALS 응답 JSON과 안전확인 항목을 확인해 주세요.';return}
 if(!confirm(keepWork?'사례 파일의 25문항·안전확인과 실무 기록(사례 코드·먼저 다룰 영역·맡을 곳·의뢰서·판정 기록·계획 칸)을 불러와 이어 씁니다. 지금 화면의 응답과 서술, 실무 기록은 파일 내용으로 바뀝니다. 계속할까요?':'파일의 25문항·안전확인·강점 평정만 불러옵니다. 현재 응답, 서술, 강점 메모, 실무 기록은 지워집니다. 필요한 기록을 따로 보관하셨나요?'))return;
 {const keepRole=work.rolePicked?{role:work.role,rolePicked:true}:{};const b=blank();work=keepWork?{...b,...keepWork,decision:{...b.decision,...keepWork.decision},scales:{...b.scales,...keepWork.scales},judge:{...b.judge,...keepWork.judge},linkage:{...b.linkage,...keepWork.linkage},...keepRole}:{...b,...keepRole}}save();rpt={};meet={};cmpPrev=null;aiAnswer='';
 p=model=ecoNodes=null;hadResult=false;dropMap();safetyBar();
 for(const id of ['rnS2','rnS3','rnS4','rnS5','rnS6'])$(id).replaceChildren();
 go(1);$('rnStatus').textContent='응답을 불러오는 중입니다. 추가 안전확인이 필요하면 해당 문항을 확인하세요.';resumeHold=!!keepWork;resumeMsg=keepWork?'사례 파일'+(keepWork.savedAt?'('+keepWork.savedAt.slice(0,10)+' 저장)':'')+'의 응답과 실무 기록을 불러와 이어 씁니다. 서술기록은 파일에 없으니 필요하면 1단계에서 다시 적어 주세요.':'';
 send({type:'youth-flow-import-v1',backup});
};
/* ---------- 응답 화면(iframe) ---------- */
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||!e.data)return;
 const t=e.data.type;
 if(mapFrame&&e.source===mapFrame.contentWindow){
  if(t==='youth-flow-size-v1'){const h=e.data.height;if(Number.isFinite(h)&&h>100&&h<200000)mapFrame.style.height=h+'px';if(Number.isFinite(e.data.keep)&&Math.abs(e.data.keep)>=1&&Math.abs(e.data.keep)<5000)window.scrollBy({top:e.data.keep,behavior:'instant'});return}
  if(t==='youth-support-request-v1'){if(!p){send({type:'youth-support-unavailable-v1'},mapFrame);return}send({...mapPayload()},mapFrame);return}
  if(t==='youth-flow-go-v1'){if(e.data.stage===1)go(1);else if(e.data.stage===3)go(4);return}
  return}
 if(e.source!==frame.contentWindow)return;
 if(t==='youth-flow-child-ready-v1'){send({type:'youth-flow-mode-v1',mode:'response'});return}
 /* 결과를 본 뒤 강점 선택 문항만 바꾼 경우: 점수·단계는 그대로 두고 강점 판단만 새로 그린다. */
 if(t==='oy-strengths-v1'){if(p&&window.OYStrengths){p={...p,strengths:OYStrengths.clean(e.data.data)};try{model=M.build(p,st())}catch(_){}if(screen>1)render(screen)}return}
 if(t==='youth-flow-size-v1'){const h=e.data.height;if(Number.isFinite(h)&&h>100&&h<200000){frame.style.height=h+'px'}if(Number.isFinite(e.data.keep)&&Math.abs(e.data.keep)>=1&&Math.abs(e.data.keep)<5000)window.scrollBy({top:e.data.keep,behavior:'instant'});return}
 if(t==='youth-flow-invalid-v1'){p=null;model=null;dropMap();$('rnStatus').textContent=hadResult?'응답이 바뀌었습니다. 다시 "응답 마치고 결과 보기"를 눌러 주세요.':'';safetyBar();nav();return}
 if(t==='youth-flow-complete-v1'&&e.data.payload&&(!window.YouthMap||YouthMap.validate(e.data.payload))){
  const d=e.data.payload;p={...d,caseContext:typeof d.caseContext==='string'?d.caseContext.slice(0,5000):'',strengths:window.OYStrengths?OYStrengths.clean(d.strengths):null};
  try{model=M.build(p,st())}catch(err){console.error(err);$('rnStatus').textContent='결과를 계산하지 못했습니다. 응답을 다시 확인해 주세요.';p=null;return}
  if(resumeHold)resumeHold=false;else resumeMsg='';
  rev++;dropMap();if(!Array.isArray(work.domains))work.domains=model.plan.defaults.slice();
  hadResult=true;ecoNodes=null;save();$('rnStatus').textContent='결과를 계산했습니다.';safetyBar();go(2);return}
 if(t==='youth-flow-go-v1'){if(p&&e.data.stage===2)go(5);else if(p&&e.data.stage===3)go(4);return}
});

/* ---------- 지역자원연계 지도(지금 사이트의 support.html을 그대로 불러온다) ---------- */
function mapPayload(){
 let d=p;try{d={...p,narrativeSafety:window.OYNarrativeInterpretation&&OYNarrativeInterpretation.safetySummary?OYNarrativeInterpretation.safetySummary(p):null}}catch(_){d=p}
 return {...d,type:'youth-support-data-v1',includedDomains:(work.domains||[]).slice(),flowRevision:rev,linkageReviewStatus:linkStatus(),renewalPilot:true};
}
/* 5단계 연계 검토 기록을 예전 화면과 같은 문구로 지도·관점 화면에 넘긴다. 후보 검토는 실제 접수·이용이 아니다. */
function linkStatus(){const s=(work.linkage||{}).status;return s==='후보 검토 완료'?'기관·접수 확인사항 검토 (연락·접수·이용 미확정)':s==='긴급 보호 우선 · 연계 보류'?'긴급 보호 우선 · 연계 검토 보류':'연계 후보 검토 전';
}
function dropMap(){if(mapFrame){mapFrame.remove();mapFrame=null;mapKey=''}}
function mountMap(){
 const host=$('rnMapArea');if(!host||!p)return;
 const key=rev+':'+(work.domains||[]).join(',');
 if(mapFrame&&mapKey===key){if(!host.contains(mapFrame))host.append(mapFrame);return}
 dropMap();mapKey=key;mapFrame=document.createElement('iframe');mapFrame.className='rn-frame rn-mapframe';mapFrame.title='지역자원연계 · 지원 연결지도';mapFrame.setAttribute('scrolling','no');
 mapFrame.src='support.html?v=20261225-more1';host.append(mapFrame);
 mapFrame.addEventListener('load',()=>{const d=mapFrame&&mapFrame.contentDocument;if(!d||!d.body)return;skin(d);try{frameZoom()}catch(_){}relabel(d.body);new MutationObserver(()=>relabel(d.body)).observe(d.body,{childList:true,subtree:true,characterData:false})});
}

/* ---------- 지금 사이트의 단계 이름을 시범 6단계 이름으로 바꿔 보이기(2026-12-21 검수 P0) ----------
   해석지·한 장·최종보고서·지원 연결지도는 지금 사이트(7단계) 문구를 그대로 낸다. 글자만 바꾸고 값은 건드리지 않는다. */
const RELABEL=[
 [/0?1부터 0?7까지/g,'1부터 6까지'],[/0?2\s?~\s?0?4/g,'3 심층분석'],
 [/0?2 척도\s?분석/g,'3 심층분석(척도)'],[/0?3 서술기록\s?분석/g,'3 심층분석(서술기록)'],[/0?[45] 통합\s?사정/g,'3 심층분석(통합사정)'],
 [/0?5 지역자원\s?(연계\s?)?지도/g,'5 지역자원 연계'],[/0?5 지역자원\s?연계/g,'5 지역자원 연계'],
 [/0?6 (기관별|학교|교육지원청|기관|복지관·기관) 개입방안/g,'6 보고서 및 의뢰서(역할별 한 장)'],[/0?7 최종\s?보고서/g,'6 보고서 및 의뢰서(최종보고서)'],
 [/0?1 (위기징후 )?선별평가/g,'1 위기징후 평가'],[/0?1·0?3·0?4 화면/g,'2 핵심 결과·3 심층분석 화면'],[/(0?[1-4]·)?0?4 화면/g,'3 심층분석 화면'],[/0?6 교육지원청/g,'6 역할별 한 장(학맞통 지원팀)'],
 [/0?5 지도/g,'5 지역자원 연계'],[/04에서 고른/g,'4 지원계획에서 고른'],[/04 선택/g,'4 지원계획 선택'],[/ · 복지관·기관의 「개입계획 수립」·「사례회의·진행관리」/g,' · 4 지원계획(기관 사례관리 계획)'],[/\bCt\b/g,'학생'],
 /* 2026-12-23 검수: 불러온 화면·공통 모듈에 남은 예전 이름(1차 결과·선별평가) */
 [/1차 응답 기반/g,'응답 기반'],[/1차 분석 근거 문항/g,'분석 근거 문항'],[/1차 결과 시각화/g,'핵심 결과 시각화'],[/1차 결과의/g,'핵심 결과의'],[/1차 평가 시작/g,'평가 시작'],[/선별평가/g,'위기징후 평가']];
function relabel(rootEl){
 if(!rootEl)return;const doc=rootEl.ownerDocument||document,w=doc.createTreeWalker(rootEl,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){const t=n.nodeValue;if(!/0[1-7]|Ct|「개입|1차 |선별평가/.test(t))continue;let v=t;for(const [re,to] of RELABEL)v=v.replace(re,to);if(v!==t)n.nodeValue=v}
}
/* 지금 사이트용 단추(자세히 · 02 척도분석 등)를 시범 화면으로 잇는다. 옛 단계 번호 → [화면, 이동할 곳]. */
const STEP_TO={'0':[1],'1':[3,'rnA1'],'9':[3,'rnA2'],'10':[3,'rnA3'],'2':[5],'3':[6,'rnRole','cwc'],'6':[6,'rnRole','edu'],'8':[6,'rnRole','team'],'7':[6,'rnFinal']};
const TAB_OF={rnA1:['s3','scale'],rnA2:['s3','narr'],rnA3:['s3','int'],rnA4:['s3','cells'],rnRole:['s6','role'],rnFinal:['s6','final'],rnContacts:['s5','contacts'],rnJson:['s6','file']};
function jump(to){
 if(!to||!p)return;const [n,id,role]=to;if(role){work.role=role;save()}
 const tb=TAB_OF[id];if(tb)ui[tb[0]]=tb[1];
 go(n);if(id&&!tb){const el=$(id);if(el){if(el.tagName==='DETAILS')el.open=true;setTimeout(()=>el.scrollIntoView({block:'start'}),60)}}
}
document.addEventListener('click',e=>{
 const t=e.target&&e.target.closest?e.target:null;if(!t||!t.closest('.rn-screen'))return;
 let to=null;const g=t.closest('[data-oy1-go]'),st=t.closest('[data-oy1-step],[data-oy-step]');
 if(g)to={score:[3,'rnA1'],narrative:[3,String(p&&p.caseContext||'').trim()?'rnA2':'rnA1'],integrated:[3,'rnA3']}[g.dataset.oy1Go];
 else if(t.closest('[data-oy1-why]'))to=[3,'rnA4'];
 else if(t.closest('[data-oy1-map]'))to=[5];
 else if(st)to=STEP_TO[st.dataset.oy1Step||st.dataset.oyStep];
 else if(t.closest('[data-oy1-json]'))to=[6,'rnJson'];
 else if(t.closest('[data-oy1-print]')){e.preventDefault();e.stopImmediatePropagation();try{window.print()}catch(_){}return}
 else return;
 e.preventDefault();e.stopImmediatePropagation();jump(to);
},true);

/* ---------- 응답 진행률(2026-12-21 검수 P1) ---------- */
function answered(){
 const d=frame.contentDocument;if(!d)return null;let done=0,first=null;
 for(let i=0;i<25;i++){const c=d.querySelector('input[name="q'+i+'"]:checked');if(c)done++;else if(first==null)first=i}
 return {done,first};
}
/* 2026-12-25 지훈 결정: 응답 임시 보관은 탭을 닫으면 지워지는 방식(session-draft-v1.js · 이 탭 sessionStorage, 이름·서술 제외).
   복구 안내가 평가지 안쪽 맨 위(첫 화면 소개 아래 수천 px)에만 있어 보이지 않았다 → 1단계 맨 위에 같은 안내를 올리고 안쪽 안내는 숨긴다. */
function draftSync(){
 let bar=null;try{bar=frame.contentDocument&&frame.contentDocument.querySelector('[data-oy-draft]')}catch(_){}
 const host=$('rnDraft');if(!bar){if(host)host.remove();return}
 bar.style.display='none';if(host)return;
 const n=((bar.querySelector('b')||{}).textContent||'').trim();
 const el=document.createElement('div');el.id='rnDraft';el.className='rn-draft';el.setAttribute('role','status');
 el.innerHTML='<p><b>'+esc(n||'이전에 작성하던 응답이 있습니다.')+'</b> 새로고침 전에 고른 응답이 이 탭에만 잠시 남아 있습니다. 서버로 보내지 않고, 탭을 닫으면 지워집니다. 이름과 서술기록은 남기지 않으니 서술은 다시 적어 주세요.</p><div class="rn-draft-act"><button type="button" class="rn-btn rn-primary" data-draft="restore">이어서 작성하기</button><button type="button" class="rn-btn rn-ghost" data-draft="discard">지우고 새로 시작</button></div>';
 const s1=document.querySelector('.rn-screen[data-screen="1"]');if(s1)s1.prepend(el);
}
function progress(){
 draftSync();
 const el=$('rnProgress');if(!el)return;const a=answered();if(!a||screen!==1){el.hidden=true;return}
 el.hidden=false;el.querySelector('b').textContent='응답 '+a.done+'/25';
 el.querySelector('i').style.width=Math.round(a.done/25*100)+'%';
 const btn=el.querySelector('button');btn.hidden=a.first==null;btn.textContent=a.first==null?'':'안 고른 문항으로 ('+(25-a.done)+'개)';
}
/* 문항을 답하는 동안 0~4점의 뜻이 멀리 위에만 있어 되돌아가 봐야 했다 → 25문항 구간에서만 머리 아래에 한 줄로 붙인다(2026-12-26). */
function legend(){
 const el=$('rnLegend');if(!el)return;let on=false;
 if(screen===1){try{const q=frame.contentDocument.getElementById('questions'),head=document.querySelector('.rn-head');if(q&&head){const r=q.getBoundingClientRect(),f=frame.getBoundingClientRect().top,b=head.getBoundingClientRect().bottom;on=f+r.top<b+20&&f+r.bottom>b+140}}catch(_){}}
 if(el.hidden===on)el.hidden=!on;
}
addEventListener('scroll',()=>requestAnimationFrame(legend),{passive:true});addEventListener('resize',legend);
function toFirstOpen(){
 const a=answered(),d=frame.contentDocument;if(!a||a.first==null||!d)return;const q=d.getElementById('qi'+a.first)||d.querySelector('input[name="q'+a.first+'"]');if(!q)return;
 const lg=$('rnLegend');let legH=0;if(lg){const h=lg.hidden;lg.hidden=false;legH=lg.offsetHeight;lg.hidden=h}
 const head=document.querySelector('.rn-head'),top=frame.getBoundingClientRect().top+window.scrollY+q.getBoundingClientRect().top-(head?head.offsetHeight:0)-legH-16;/* 점수 뜻 한 줄 높이만큼 더 띄운다 */
 window.scrollTo({top,behavior:'smooth'});
}
/* 불러온 화면(iframe)도 같은 글꼴로, 겹치는 완료 단추·이용현황은 숨긴다(완료는 아래 '응답 마치고 결과 보기'가 대신 누른다). */
function skin(d){
 if(!d||!d.head||d.getElementById('rnSkin'))return;const x=d.createElement('style');x.id='rnSkin';
 x.textContent='html .score-choice span{white-space:nowrap}html,body,body *:not(svg):not(svg *){font-family:SUIT,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif!important}.usage-stats,body>.footer,footer.footer,#complete{display:none!important}'
  /* 2026-12-23 포커스 표시: 불러온 화면 안의 각진 파란 네모(예전 공통 규칙)를 새 화면과 같은 은은한 테두리로 */
  +'html input:not([type=radio]):not([type=checkbox]):focus-visible,html select:focus-visible,html textarea:focus-visible,html input:not([type=radio]):not([type=checkbox]):focus,html select:focus,html textarea:focus{outline:0!important;outline-offset:0!important;border-color:#3b63d5!important;box-shadow:0 0 0 4px rgba(59,99,213,.2)!important}'
  +'html :is(button,a,summary,[role=button],label):focus-visible,html input:is([type=radio],[type=checkbox]):focus-visible{outline:2px solid #7d98e6!important;outline-offset:2px!important;box-shadow:0 0 0 6px rgba(59,99,213,.16)!important}'
  +'html :is(button,a,summary):focus:not(:focus-visible){outline:0!important}'
  /* 예전 7단계의 '02 · 척도 응답' 번호를 새 단계 번호로 */
  +'html #assessment .panel-head .eyebrow::before{content:"1 · "!important}'
  /* 학생 이름 칸: 새 화면은 이름을 어디에도 쓰지 않는다(이전 버전의 인쇄용 칸). 실명 입력 안내와 어긋나므로 숨긴다. */
  +'html label[for=studentName],html #studentName{display:none!important}'
  +'@media (min-width:901px){html .privacy>div:first-child:has(#studentGrade){grid-template-columns:repeat(3,minmax(0,1fr))!important}'
  +'html .privacy>div:first-child:has(#studentGrade)>label[for=studentGrade]{grid-area:1/1!important}html .privacy>div:first-child:has(#studentGrade)>#studentGrade{grid-area:2/1!important}'
  +'html .privacy>div:first-child:has(#studentGrade)>label[for=studentGender]{grid-area:1/2!important}html .privacy>div:first-child:has(#studentGrade)>#studentGender{grid-area:2/2!important}'
  +'html .privacy>div:first-child:has(#studentGrade)>label[for=studentDong]{grid-area:1/3!important}html .privacy>div:first-child:has(#studentGrade)>#studentDong{grid-area:2/3!important}'
  +'html .privacy>div:first-child:has(#studentGrade)>#studentGradeHelp{grid-row:3!important;grid-column:1/2!important}html .privacy>div:first-child:has(#studentGrade)>small:not(#studentGradeHelp){grid-row:3!important;grid-column:2/4!important}html .privacy>div:first-child:has(#studentGrade)>#welfareZoneHint{grid-row:4!important;grid-column:2/4!important}}';
 d.head.append(x);
}
frame.addEventListener('load',()=>{const d=frame.contentDocument;skin(d);try{if(d&&d.body){relabel(d.body);new MutationObserver(()=>relabel(d.body)).observe(d.body,{childList:true,subtree:true})}}catch(_){}try{frameZoom()}catch(_){}if(d){d.addEventListener('change',progress,true);d.addEventListener('click',()=>setTimeout(progress,50),true)}setTimeout(progress,500)});

/* ---------- 늘 보이는 안전 띠 ---------- */
function safetyBar(){
 const el=$('rnSafety');
 document.body.classList.toggle('rn-urgent',!!(model&&model.safety.state==='now'));
 if(!model||model.safety.state==='none'){el.hidden=true;return}
 const s=model.safety;el.hidden=false;el.className='rn-safety rn-safety-'+s.state;
 el.innerHTML='<b>'+(s.state==='now'?'오늘 안전 확인이 필요합니다':'안전 문항이 미상입니다 · 확인이 필요합니다')+'</b><span>'+esc(s.state==='now'?(s.first||'안전 관련 응답이 있습니다.'):'미상 '+s.open.map(n=>n+'번').join(', '))+'</span><button type="button" data-go-safety>연락처 보기</button>';
 el.querySelector('[data-go-safety]').onclick=()=>jump([5,'rnContacts']);
}

/* ---------- 빠른 탐색·화면 안내·현재 단계·판정 띠(2026-12-21 지훈: 이전 버전의 UI를 새 화면에도) ---------- */
const QUICK=()=>{const hasN=!!(p&&String(p.caseContext||'').trim());return [
 {s:1,t:'위기징후 평가',d:'25문항 응답'},
 {s:2,t:'핵심 결과',d:'안전 확인·지원 우선순위·세 묶음',kids:[['s2','cmp','재평가 비교']]},
 {s:3,t:'심층분석',d:'척도·서술·통합사정',kids:[['s3','scale','척도분석'],hasN?['s3','narr','서술기록 분석']:null,['s3','int','통합사정'],['s3','cells','판정 근거 6칸']].filter(Boolean)},
 {s:4,t:'종합사정 및 지원계획',d:'종합 정리·생태도·계획·학맞통',kids:[['s4','sum','종합 정리'],['s4','eco','가계도·생태도'],['s4','agency','기관 사례관리 계획'],['s4','school','학교 지원 계획'],['s4','hm','학맞통 양식']]},
 {s:5,t:'지역자원 연계',d:'연락처·기관 지도·학교에 전할 것',kids:[['s5','contacts','오늘 연락처'],['s5','map','지역자원 연계'],['s5','school','학교에 전할 것']]},
 {s:6,t:'보고서 및 의뢰서',d:'의뢰서·사례관리 서식·회의록·최종보고서·AI·ZIP',kids:[['s6','refer','기관 의뢰서'],['s6','role','역할별 한 장'],['s6','forms','사례관리 서식'],['s6','meet','사례회의 회의록'],['s6','parent','보호자 안내문'],['s6','final','최종보고서'],['s6','ai','AI 요청문'],['s6','file','내보내기 (ZIP·TXT·JSON)']]}]};
function quickRows(q){
 const rows=[];QUICK().forEach(x=>{rows.push({s:x.s,t:x.t,d:x.d,top:true});(x.kids||[]).forEach(k=>rows.push({s:x.s,t:k[2],d:x.t,key:k[0],tv:k[1]}))});
 const ql=String(q||'').trim().replace(/\s+/g,''),hit=r=>r.t.replace(/\s+/g,'').includes(ql);
 /* 이름이 맞는 화면·탭을 설명만 맞는 것보다 먼저 둔다(예: '생태도' → 가계도·생태도 탭이 첫 줄). */
 return ql?rows.filter(r=>(r.t+r.d).replace(/\s+/g,'').includes(ql)).sort((a,b)=>hit(b)-hit(a)):rows;
}
let qSel=0;
function quickList(){
 const box=$('rnQList');if(!box)return;const rows=quickRows($('rnQIn').value);qSel=Math.min(qSel,Math.max(rows.length-1,0));
 box.innerHTML=rows.length?rows.map((r,i)=>{const off=r.s>1&&!p,cur=r.top&&r.s===screen;return '<li role="option" aria-selected="'+(i===qSel)+'" class="'+(r.top?'rn-qtop':'rn-qkid')+(off?' rn-qoff':'')+'"><button type="button" data-q="'+i+'"'+(off?' disabled':'')+'>'+(r.top?'<span class="rn-qn">'+r.s+'</span>':'')+'<span class="rn-qt"><b>'+esc(r.t)+'</b>'+(r.top?'<small>'+esc(r.d)+'</small>':'')+'</span>'+(cur?'<em class="rn-qcur">현재 단계</em>':'')+(off?'<em class="rn-qlock">응답 후</em>':'')+'</button></li>'}).join(''):'<li class="rn-muted">찾는 단계가 없어요.</li>';
 const sel=box.querySelector('[aria-selected="true"]');if(sel)sel.scrollIntoView({block:'nearest'});
 box._rows=rows;
}
function quickGo(i){const r=($('rnQList')._rows||[])[i];if(!r||(r.s>1&&!p))return;closeQuick();if(r.key)ui[r.key]=r.tv;go(r.s);window.scrollTo({top:0,behavior:'instant'})}
function openQuick(){
 let d=$('rnQuick');if(!d){d=document.createElement('dialog');d.id='rnQuick';d.className='rn-dlg rn-quick';d.setAttribute('aria-label','빠른 탐색');
  d.innerHTML='<div class="rn-dlg-head"><h3>빠른 탐색</h3><button type="button" class="rn-btn rn-ghost" data-qclose aria-label="닫기">✕</button></div><label class="rn-qlab">단계·화면 이름으로 찾기<input id="rnQIn" type="search" autocomplete="off" placeholder="예: 생태도, 의뢰서, 연락처"></label><ul class="rn-qlist" id="rnQList" role="listbox"></ul><div class="rn-qfoot"><span><kbd>↑</kbd><kbd>↓</kbd> 이동 <kbd>Enter</kbd> 열기 <kbd>Esc</kbd> 닫기</span><button type="button" class="rn-btn" data-qclose>닫기</button></div>';
  document.body.append(d);
  d.addEventListener('input',e=>{if(e.target.id==='rnQIn'){qSel=0;quickList()}});
  d.addEventListener('keydown',e=>{const n=($('rnQList')._rows||[]).length;if(e.key==='ArrowDown'){e.preventDefault();qSel=(qSel+1)%Math.max(n,1);quickList()}else if(e.key==='ArrowUp'){e.preventDefault();qSel=(qSel-1+Math.max(n,1))%Math.max(n,1);quickList()}else if(e.key==='Enter'&&e.target.id==='rnQIn'){e.preventDefault();quickGo(qSel)}});
  d.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){quickGo(+b.dataset.q);return}if(e.target.closest('[data-qclose]')||e.target===d)closeQuick()});
 }
 $('rnQIn').value='';const rows=quickRows('');qSel=Math.max(0,rows.findIndex(r=>r.top&&r.s===screen));quickList();
 if(d.showModal&&!d.open)d.showModal();else d.setAttribute('open','');setTimeout(()=>$('rnQIn').focus(),0);
}
function closeQuick(){const d=$('rnQuick');if(d){if(d.close&&d.open)d.close();else d.removeAttribute('open')}}
function guidePop(){pop('화면 안내','<ol class="rn-guide">'+QUICK().map(x=>'<li><b>'+esc(x.t)+'</b> '+esc(x.d)+(x.kids?'<br><small>'+x.kids.map(k=>esc(k[2])).join(' · ')+'</small>':'')+'</li>').join('')+'</ol><p class="rn-muted">아무 화면에서나 Ctrl K(맥은 ⌘ K)로 빠른 탐색을 열 수 있어요. 본문의 문항 번호, 근거, 법 조항은 누르면 팝업으로 설명이 떠요. 같은 응답을 이전 버전 화면에서 자세히 보려면 결과 위쪽의 "이전 버전으로 자세히 보기"를 누르세요.</p>')}
function topBar(){
 const sn=$('rnStepNow');if(sn)sn.textContent='현재 단계 '+screen+'/6 · '+SCREENS[screen-1];
 const v=$('rnVerdict');if(!v)return;
 if(!p||screen<2||!model){v.innerHTML='';return}
 const s=model.safety,sp=model.support,tone=s.state==='now'?'red':s.state==='check'?'amber':'green';
 const head=s.state==='now'?'오늘 안전 확인':s.state==='check'?'안전 문항 확인 필요':'이번 응답 안전 신호 없음';
 const seg=[1,2,3,4,5].map(i=>'<i class="'+(sp.tier&&i<=sp.tier?'on':sp.range&&i>=sp.range.lo&&i<=sp.range.hi?'maybe':sp.tier&&sp.ceil&&i>sp.tier&&i<=sp.ceil.hi?'maybe':'')+'"></i>').join('');
 v.innerHTML='<section class="rn-verdict rn-v-'+tone+(screen>2?' rn-vmini':'')+'"><div class="rn-vbadge" aria-hidden="true"><b>!</b><span>판정</span></div><div class="rn-vmain"><small>결론</small><p class="rn-vhead">'+esc(head)+' <span aria-hidden="true">›</span> '+esc(sp.level)+'</p><p class="rn-vsub">지원 우선순위 '+esc(sp.title)+'</p>'+(sp.check?'<p class="rn-vnote">'+esc(sp.check)+'</p>':'')+'<div class="rn-vseg" aria-label="지원 우선순위 5단계 중 '+(sp.tier||'미확정')+(sp.ceil?', 미상 확인 시 최대 '+sp.ceil.hi:'')+'">'+seg+'</div></div><div class="rn-vacts"><button type="button" class="rn-vbtn" data-pop="cells">판정 근거 · 6칸 <span aria-hidden="true">›</span></button><button type="button" class="rn-vbtn rn-vask" data-ask aria-haspopup="dialog">궁금한 것 묻기 <span aria-hidden="true">›</span></button></div></section>'
  +(screen===2&&resumeMsg?'<p class="rn-flowline rn-resume" role="status">'+esc(resumeMsg)+'</p>':screen===2?'<p class="rn-flowline">평가 결과를 반영했습니다. 2 핵심 결과 › 3 심층분석 › 4 지원계획 › 5 자원 연계 › 6 보고서 순서로 이어 갑니다.</p>':'');
}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.altKey&&(e.key==='k'||e.key==='K')){e.preventDefault();openQuick()}});
/* ---------- 통합 검색(2026-12-22 지훈: 네이버·구글처럼 좋은 기능) ----------
   첫 화면 큰 검색창 하나로 단계 화면·탭, 25문항(뜻·확인 질문 팝업), 자료 페이지, 학맞통법 조항, 바로가기, 복지자원 검색을 찾는다.
   - 띄어쓰기를 무시하고, 초성(ㅈㅎ → 자해)으로도 찾는다. 맞는 글자는 굵게 보인다.
   - ↑↓로 고르고 Enter로 열고 Esc로 닫는다. 화면 어디서든 / 를 누르면 검색창으로 간다.
   - 검색어는 저장하지 않는다. 복지자원 검색으로 넘길 때만 그 낱말을 새 탭 주소에 실어 보낸다(사용자가 그 줄을 골랐을 때만). */
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const choOf=t=>[...String(t)].map(ch=>{const c=ch.charCodeAt(0)-0xAC00;return c>=0&&c<11172?CHO[Math.floor(c/588)]:ch}).join('');
const sNorm=t=>String(t||'').toLowerCase().replace(/\s+/g,'');
const DOCS=[['시스템 작동방법','system-method.html','작동 원리 판정 규칙 점수 계산 설명'],['척도 자료실','scale-library.html#scales','척도 자료 표준화 검사 도구 우울 불안'],['문항별 판단 기준','criteria.html','기준 채점 0점 4점 앵커 판단'],
 ['참고문헌·근거','references.html','근거 논문 문헌 출처 법령'],['검증 수준','review.html','타당도 신뢰도 한계 검증'],['검수·검증 결과','verification.html','검수 시험 결과'],['AI 이용안내','ai-guide.html','인공지능 챗GPT 제미나이 개인정보'],['빈 평가양식','oy-rals-blank-form.html','종이 양식 인쇄 다운로드 출력']];
const ACTIONS=[['긴급 안전확인으로 이동','safety','신고 학대 자해 자살 위기 112 1388 응급 긴급 전화'],['응답 파일 불러오기','load','JSON 백업 이어하기 불러오기 파일'],
 ['재평가 비교','cmp','지난 비교 변화 재평가 이전 응답'],['이전 버전 열기','classic','예전 클래식 7단계'],['의견 보내기','feedback','오류 제보 후기 건의'],['활용 방법(화면 안내)','guide','사용법 도움말 안내 처음']];
function searchRows(){
 const K=window.OYItemKnowledge,rows=[];
 QUICK().forEach(x=>{rows.push({g:'화면',t:x.s+'단계 '+x.t,d:x.d,kw:'',act:{k:'go',s:x.s}});(x.kids||[]).forEach(k=>rows.push({g:'화면',t:k[2],d:x.s+'단계 '+x.t,kw:'',act:{k:'go',s:x.s,key:k[0],tv:k[1]}}))});
 for(let n=1;n<=25;n++){const it=K&&K.item?K.item(n):null,dn=K&&K.DOMAIN_NAMES&&K.DOMAIN_OF?K.DOMAIN_NAMES[K.DOMAIN_OF[n-1]]:'';
  rows.push({g:'문항',t:n+'번 '+(it?it.topic:M.topic(n)),d:dn+(it&&it.safety?' · 안전 문항':''),kw:it?[dn,it.res,it.d,it.q].join(' '):dn,act:{k:'item',n}})}
 DOCS.forEach(x=>rows.push({g:'자료',t:x[0],d:'새 탭으로 열기',kw:x[2],act:{k:'doc',href:x[1]}}));
 Object.keys(LAWNOTE).forEach(n=>rows.push({g:'법·조항',t:'학생맞춤통합지원법 제'+n+'조',d:LAWNOTE[n].slice(0,40)+'…',kw:'학맞통 '+LAWNOTE[n],act:{k:'law',n:+n}}));
 ACTIONS.forEach(x=>rows.push({g:'바로가기',t:x[0],d:'',kw:x[2],act:{k:'do',v:x[1]}}));
 return rows;
}
function searchFind(q){
 const nq=sNorm(q);if(!nq)return [];
 const jamo=/^[ㄱ-ㅎ]+$/.test(nq),cap={'화면':5,'문항':6,'자료':3,'법·조항':3,'바로가기':3},hit=[];
 for(const r of searchRows()){
  const t=sNorm(r.t),d=sNorm(r.d),k=sNorm(r.kw);let sc=0;
  if(jamo){if(choOf(t).includes(nq))sc=3;else if(choOf(k).includes(nq))sc=1}
  else if(t.startsWith(nq)||t.replace(/^\d+(번|단계)/,'').startsWith(nq))sc=5;else if(t.includes(nq))sc=4;else if(d.includes(nq))sc=2;else if(k.includes(nq))sc=1;
  if(sc)hit.push({...r,sc});
 }
 hit.sort((a,b)=>b.sc-a.sc);const seen={},out=[];
 hit.forEach(r=>{seen[r.g]=(seen[r.g]||0)+1;if(seen[r.g]<=cap[r.g])out.push(r)});
 const order=['바로가기','화면','문항','법·조항','자료'];out.sort((a,b)=>order.indexOf(a.g)-order.indexOf(b.g)||b.sc-a.sc);
 if(!/\d{3,}|@/.test(q))out.push({g:'복지자원',t:'‘'+String(q).trim().slice(0,30)+'’ 복지자원에서 찾기',d:'오산 기관·지원사업 검색 · 새 탭',act:{k:'res',q:String(q).trim().slice(0,30)}});
 return out;
}
const markHit=(t,q)=>{const nq=sNorm(q);if(!nq||/^[ㄱ-ㅎ]+$/.test(nq))return esc(t);const i=t.replace(/\s/g,'').toLowerCase().indexOf(nq);if(i<0)return esc(t);
 let a=-1,b=-1,c=0;for(let j=0;j<t.length;j++){if(/\s/.test(t[j]))continue;if(c===i)a=j;if(c===i+nq.length-1){b=j+1;break}c++}
 return a<0||b<0?esc(t):esc(t.slice(0,a))+'<mark>'+esc(t.slice(a,b))+'</mark>'+esc(t.slice(b))};
let sRes=[],sSel=-1;
function searchDraw(){
 const inp=$('rnSearch'),ul=$('rnSearchList');if(!inp||!ul)return;
 const q=inp.value;$('rnSearchClear').hidden=!q;sRes=searchFind(q);
 if(!q.trim()||!sRes.length){ul.hidden=true;inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant');return}
 if(sSel>=sRes.length)sSel=sRes.length-1;
 let last='';ul.innerHTML=sRes.map((r,i)=>{const head=r.g!==last?'<li class="rn-sg" role="presentation">'+esc(r.g)+'</li>':'';last=r.g;
  const off=r.act.k==='go'&&r.act.s>1&&!p;
  return head+'<li role="option" id="rnSo'+i+'" data-si="'+i+'" aria-selected="'+(i===sSel)+'"'+(off?' aria-disabled="true"':'')+'><span class="rn-st">'+markHit(r.t,q)+'</span>'+(r.d||off?'<small>'+esc(off?'평가를 마치면 열립니다':r.d)+'</small>':'')+'</li>'}).join('');
 ul.hidden=false;inp.setAttribute('aria-expanded','true');
 if(sSel>=0)inp.setAttribute('aria-activedescendant','rnSo'+sSel);else inp.removeAttribute('aria-activedescendant');
}
function searchGo(i){
 const r=sRes[i];if(!r)return;const a=r.act,note=$('rnSearchNote');
 const close=()=>{$('rnSearchList').hidden=true;$('rnSearch').setAttribute('aria-expanded','false')};
 if(a.k==='go'){if(a.s>1&&!p){note.textContent='‘'+r.t+'’ 화면은 평가를 마친 뒤 열립니다. 아래에서 25문항부터 응답해 주세요.';return}close();if(a.key)ui[a.key]=a.tv;go(a.s);return}
 if(a.k==='item'){close();itemPop(a.n);return}
 if(a.k==='law'){close();lawPop(a.n);return}
 if(a.k==='doc'){close();if(/^scale-library\.html/.test(a.href)){openLib();return}window.open(a.href,'_blank','noopener');return}
 if(a.k==='res'){close();window.open('../?q='+encodeURIComponent(a.q)+'#searchArea','_blank','noopener');note.textContent='복지자원 검색을 새 탭에서 열었습니다. 학생 응답은 보내지 않았습니다.';return}
 if(a.k==='do'){close();const v=a.v;
  if(v==='safety')$('rnHomeSafety').click();else if(v==='load')$('rnLoadAnswers').click();else if(v==='guide')$('rnGuideBtn').click();
  else if(v==='classic')location.href='classic.html';else if(v==='feedback'){const f=$('oyFeedback');if(f)f.scrollIntoView({block:'start'})}
  else if(v==='cmp'){if(p){ui.s2='cmp';go(2)}else note.textContent='재평가 비교는 평가를 마친 뒤 2단계 핵심 결과에서 지난 응답 파일을 골라 씁니다.'}}
}
(()=>{const inp=$('rnSearch');if(!inp)return;
 inp.addEventListener('input',()=>{sSel=-1;searchDraw()});
 inp.addEventListener('focus',()=>{if(inp.value.trim())searchDraw()});
 inp.addEventListener('keydown',e=>{const n=sRes.length;
  if(e.key==='ArrowDown'&&n){e.preventDefault();sSel=(sSel+1)%n;searchDraw()}
  else if(e.key==='ArrowUp'&&n){e.preventDefault();sSel=sSel<=0?n-1:sSel-1;searchDraw()}
  else if(e.key==='Enter'){e.preventDefault();if(n)searchGo(sSel<0?0:sSel)}
  else if(e.key==='Escape'){if(!$('rnSearchList').hidden){e.preventDefault();$('rnSearchList').hidden=true;inp.setAttribute('aria-expanded','false')}else inp.value='',searchDraw()}});
 $('rnSearchList').addEventListener('mousedown',e=>e.preventDefault());
 $('rnSearchList').addEventListener('click',e=>{const li=e.target.closest('[data-si]');if(li)searchGo(+li.dataset.si)});
 $('rnSearchClear').onclick=()=>{inp.value='';sSel=-1;searchDraw();inp.focus()};
 inp.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==inp){$('rnSearchList').hidden=true;inp.setAttribute('aria-expanded','false')}},120));
 document.querySelector('.rn-search-hot').addEventListener('click',e=>{const b=e.target.closest('[data-hot]');if(!b)return;inp.value=b.dataset.hot;sSel=-1;inp.focus();searchDraw()});
 document.addEventListener('keydown',e=>{if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target,tag=(t&&t.tagName)||'';
  if(/INPUT|TEXTAREA|SELECT/.test(tag)||(t&&t.isContentEditable)||screen!==1||document.querySelector('dialog[open]'))return;
  e.preventDefault();inp.scrollIntoView({block:'center'});inp.focus()});
})();
/* ---------- 이전 버전으로 자세히 보기(2026-12-21 지훈: 새 화면을 메인으로 올리며) ----------
   classic.html을 새 창으로 열고, 그 창이 요청하면 같은 응답만 postMessage로 건넨다(저장소·주소에 남기지 않음).
   이전 버전 엔진이 점수·판정을 다시 계산해 척도분석·서술기록·통합사정을 자세히 보여 준다. */
let legacyWin=null;
function openLegacy(){
 const m=$('rnLegacyMsg');if(!p){if(m)m.textContent='응답을 마친 뒤에 열 수 있어요.';return}
 legacyWin=window.open('classic.html#from-renewal','oyLegacy');
 if(m)m.textContent=legacyWin?'새 창에서 이전 버전을 열었어요. 이 창은 닫지 마세요.':'새 창이 막혔어요. 브라우저에서 팝업을 허용해 주세요.';
}
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||!legacyWin||e.source!==legacyWin||!e.data||e.data.type!=='oy-legacy-request-v1'||!p)return;
 legacyWin.postMessage({type:'oy-legacy-data-v1',answers:p.answers.slice(),explicit:(p.explicit||[]).slice(),followups:{...(p.followups||{})},student:{...(p.student||{})},caseContext:String(p.caseContext||'')},location.origin);
});
/* 휴대폰에서 4칸 이상 표는 칸이 좁아 한 줄에 두세 글자씩 길게 늘어졌다(지원계획 표 4,288px).
   화면에서만 줄마다 카드처럼 쌓아 '칸 이름: 내용'으로 읽게 한다. 인쇄·넓은 화면은 표 그대로(2026-12-25 고도화 3차). */
function stackTables(root){if(!root)return;root.querySelectorAll('table.rn-hmt').forEach(t=>{const hs=[...t.querySelectorAll('thead th')].map(h=>h.textContent.trim());if(hs.length<4)return;t.classList.add('rn-stack');t.querySelectorAll('tbody tr').forEach(tr=>[...tr.children].forEach((c,i)=>{if(hs[i])c.setAttribute('data-l',hs[i])}))})}
/* ---------- 화면별 그리기 ---------- */
function render(n){
 model=M.build(p,st());safetyBar();topBar();
 requestAnimationFrame(headH);
 if(n===2){$('rnS2').innerHTML=s2();if(ui.s2==='cmp'){ui.s2='';requestAnimationFrame(()=>{const b=$('rnCmp');if(b)b.scrollIntoView({block:'start'})})}}
 if(n===3)$('rnS3').innerHTML=s3();
 if(n===4)$('rnS4').innerHTML=s4();
 if(n===5){if(mapFrame&&mapFrame.parentNode)mapFrame.remove();$('rnS5').innerHTML=s5();if(ui.s5==='map')mountMap()}
 if(n===6)$('rnS6').innerHTML=s6();
 relabel($('rnS'+n));
 stackTables($('rnS'+n));
 /* 휴대폰에서 탭 줄은 한 줄 가로 넘김이라, 고른 탭이 보이게 가운데로 옮긴다(2026-12-25 고도화). */
 requestAnimationFrame(()=>document.querySelectorAll('.rn-tabbar').forEach(bar=>{const b=bar.querySelector('[aria-selected="true"]');if(b&&bar.scrollWidth>bar.clientWidth)bar.scrollTo({left:Math.max(0,b.offsetLeft-bar.offsetLeft-(bar.clientWidth-b.offsetWidth)/2),behavior:'instant'})}));
 if(n===3)after3();if(n>=2&&n<=5)enrich($('rnS'+n));if(n===4&&ui.s4==='eco')ecoDraw();if(n===6&&ui.s6==='final')renderFinal();if(n===6&&ui.s6==='ai')aiShow();
}
const list=(a,empty)=>a.length?'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'<p class="rn-muted">'+esc(empty)+'</p>';
const itemList=(ns,empty)=>list(ns.map(n=>{const v=p.answers[n-1];return n+'번 '+M.topic(n)+' · '+(v==='unknown'?'미상':v+'점')}),empty);

/* 2026-12-21 4차(디자인): 핵심 결과를 대시보드처럼. 값은 그대로, 보이는 모양만 바꾼다. */
const pips=v=>'<span class="rn-pips" aria-label="'+v+'점 / 4점">'+[1,2,3,4].map(k=>'<i'+(k<=v?' class="on"':'')+'></i>').join('')+'</span>';
function groupCol(cls,title,sub,nums,extra){
 const rows=(extra||[]).map(x=>'<li class="rn-gx"><span class="rn-gn">!</span><span class="rn-gt">'+esc(x)+'</span></li>').join('')
  +nums.map(n=>{const v=p.answers[n-1];return '<li><span class="rn-gn">'+n+'</span><span class="rn-gt">'+esc(M.topic(n))+'</span>'+(typeof v==='number'?pips(v):'<span class="rn-gu">미상</span>')+'</li>'}).join('');
 const count=nums.length+(extra||[]).length;
 return '<section class="rn-gcol rn-g-'+cls+'"><header><h4>'+title+'</h4><span class="rn-gc">'+count+'</span></header><p class="rn-gsub">'+sub+'</p>'+(count?'<ul>'+rows+'</ul>'+(cls==='watch'&&count>6?'<button type="button" class="rn-link rn-gmore" data-gmore aria-expanded="false">나머지 '+(count-5)+'개 보기</button>':''):'<p class="rn-gnone">해당 없음</p>')+'</section>';
}
/* 휴대폰에서 '지켜보기'(1~2점)는 5개만 먼저 보이고 단추로 편다. 안전·조치 필요 묶음은 접지 않는다. */
document.addEventListener('click',e=>{const b=e.target.closest('[data-gmore]');if(!b)return;const on=b.parentElement.classList.toggle('rn-gall');b.setAttribute('aria-expanded',String(on));b.textContent=on?'5개만 보기':'나머지 '+(b.parentElement.querySelectorAll('li').length-5)+'개 보기'});
/* 담임교사용 3분 보기(2026-12-25). 역할을 '교사'로 골랐으면 나머지 결과를 접은 채로 연다. 판정·값은 그대로. */
function quickCard(){
 if(!M.quick3)return '';let q;try{q=M.quick3(p,model.R)}catch(_){return ''}
 const brief=briefMode(),tone=q.safety==='now'?'red':q.safety==='check'?'amber':'green';
 return '<section class="rn-card rn-quick3 rn-q3-'+tone+'" aria-labelledby="rnQ3Title"><div class="rn-cardhead"><h3 id="rnQ3Title">담임교사용 3분 보기</h3><button type="button" class="rn-btn rn-ghost" data-brief aria-expanded="'+(!brief)+'" aria-controls="rnS2Full">'+(brief?'결과 전체 보기':'3분 보기만')+'</button></div>'
  +'<dl class="rn-q3"><div><dt>안전</dt><dd><b>'+esc(q.safetyText)+'</b></dd></div><div><dt>지원 우선순위</dt><dd>'+esc(q.tier)+'</dd></div><div><dt>넘길 곳</dt><dd>'+esc(q.handTo||'교육복지사·학교 담당과 상의')+(q.contact?'<br><small>'+esc(q.contact.name)+(q.contact.note?' · '+esc(q.contact.note):'')+'</small>':'')+'</dd></div></dl>'
  +(q.parent?'<p class="rn-q3-parent rn-q3p-'+q.parent.mode+'"><b>보호자 연락</b> '+esc(q.parent.t)+(q.parent.mode==='letter'?' <button type="button" class="rn-link" data-parent-go>보호자 안내문 만들기 →</button>':'')+'</p>':'')
  +'<h4>이번 주 할 일</h4><ol class="rn-q3-todo">'+q.todo.map(x=>'<li class="rn-q3-'+x.k+'">'+esc(x.t)+'</li>').join('')+'</ol>'
  +'<p class="rn-muted">이미 나온 판정에서 담임이 바로 할 일만 골랐습니다. 혼자 판단하지 말고 넘길 곳과 함께 정하세요.'+(q.unknown?' 미상 '+q.unknown+'개는 아래 「미상 먼저 확인할 순서」에 있습니다.':'')+'</p></section>';
}
function briefMode(){return work.brief==='brief'||(work.brief!=='full'&&!!work.rolePicked&&work.role==='teacher')}
function s2(){
 const m=model,s=m.safety,sp=m.support,g=m.groups,f=m.firstLink,T=s.tally;
 const tone=s.state==='now'?'red':s.state==='check'?'amber':'green';
 const q1=s.state==='now'?['오늘 확인 필요',s.first]:s.state==='check'?['확인 필요 · 미상','안전 문항 '+s.open.join('·')+'번이 미상입니다.']:['지금 응답으로는 아님','안전 문항 4개 모두 0점입니다.'];
 const tierTone=sp.tier==null?'amber':sp.tier>=4?'red':sp.tier>=3?'amber':'blue';
 const meter='<span class="rn-meter" aria-hidden="true">'+[1,2,3,4,5].map(k=>'<i'+(sp.tier&&k<=sp.tier?' class="on"':'')+'></i>').join('')+'</span>';
 const stat=(n,label,cls)=>'<div class="rn-stat rn-st-'+cls+'"><b>'+n+'</b><span>'+label+'</span></div>';
 const fl=f?(f.kind==='existing'?'<p>이미 다니는 곳: <b>'+esc(f.name)+'</b> · 새 기관보다 먼저 이야기해 보세요.</p>':'<p>먼저 알아볼 곳: <b>'+esc(f.name)+'</b>'+(f.domain?' <span class="rn-tag">'+esc(f.domain)+'</span>':'')+'</p>'+(f.regionTag?'<p class="rn-muted">'+esc(f.regionTag)+'</p>':'')+(f.ageNote?'<p class="rn-muted">'+esc(f.ageNote)+'</p>':'')):'<p class="rn-muted">추천할 기관 후보가 없습니다. 지역자원 연계에서 찾아보세요.</p>';
 const c=m.core3,c1=c[0],c2=c[1],c3=c[2];
 const sc=c1.score,pct=sc&&sc.max?Math.round(sc.sum/sc.max*100):0;
 const core='<div class="rn-core3">'
  +'<article class="rn-tile"><h4><span class="rn-num">1</span>척도로 본 모습</h4>'+(sc?'<div class="rn-score"><b>'+sc.sum+'</b><span>/ '+sc.max+'점</span><span class="rn-bar"><i style="width:'+pct+'%"></i></span></div>':'')
  +(c1.keys.length?'<p class="rn-muted">두드러진 어려움</p><div class="rn-chiprow">'+c1.keys.map(k=>'<span class="rn-tag">'+esc(k)+'</span>').join('')+'</div>':'<p>두드러진 어려움이 보고되지 않았습니다.</p>')+'</article>'
  +'<article class="rn-tile"><h4><span class="rn-num">2</span>척도와 서술 비교</h4>'+(c2.hasN?'<div class="rn-stats">'+stat(c2.counts.agree,'같이 가리킴','blue')+stat(c2.counts.narrative,'서술에만','amber')+stat(c2.counts.scale,'척도에만','gray')+(c2.counts.conflict?stat(c2.counts.conflict,'서로 다름','red'):'')+'</div>':'<p>서술기록이 없어 척도 응답만으로 읽었습니다.</p>')+'</article>'
  +'<article class="rn-tile"><h4><span class="rn-num">3</span>판정과 진행</h4>'+(c3.pathway?'<p class="rn-path">'+esc(c3.pathway).replace(/ → /g,' <i>→</i> ')+'</p>':'')+(c3.lead?'<p class="rn-muted">주관: '+esc(c3.lead)+'</p>':'')+'</article>'
  +'</div>';
 return quickCard()+'<div id="rnS2Full"'+(briefMode()?' hidden':'')+'><div class="rn-hero">'
  +'<section class="rn-verdict rn-v-'+tone+'"><p class="rn-vq">지금 안전 확인이 필요한가요?</p><p class="rn-va">'+esc(q1[0])+'</p><p class="rn-vs">'+esc(q1[1])+'</p><div class="rn-stats">'+stat(T.signal.length,'안전 신호','red')+stat(T.unknown.length,'미상','amber')+stat(T.zero.length,'0점 확인','green')+'</div></section>'
  +'<section class="rn-verdict rn-v-'+tierTone+'"><p class="rn-vq">어떤 지원이 먼저인가요?</p><p class="rn-va">'+esc(sp.title)+'</p>'+meter+'<p class="rn-vs">'+esc(sp.why)+'</p><p class="rn-muted">개입 수준: '+esc(sp.level)+(sp.pending.length?' · 확인할 것 '+sp.pending.length+'개':'')+'</p></section>'
  +strengthVerdict(stat)
  +'</div>'+(cmpPrev?cmpCard():'')
  +'<section class="rn-card"><div class="rn-cardhead"><h3>문항 세 묶음</h3><span class="rn-muted">보기 편하게 나눈 것이고 판정에는 쓰지 않습니다.</span></div><div class="rn-groups">'
  +groupCol('now','즉시 확인','안전 문항 1점 이상·긴급 체크',g.now,g.explicit.map(x=>'긴급 체크: '+x))
  +groupCol('act','조치 필요','그 밖의 3~4점',g.act)+groupCol('watch','지켜보기','그 밖의 1~2점',g.watch)
  +'</div>'+(g.unknown.length?'<p class="rn-unk"><b>미상 '+g.unknown.length+'개</b> '+esc(g.unknown.map(n=>n+'번').join(' · '))+' · 0점으로 채우지 않았습니다.</p>':'')+'</section>'
  +unknownCard()
  +'<section class="rn-card"><div class="rn-cardhead"><h3>분석 핵심 세 줄</h3><button type="button" class="rn-link" data-jump="3">심층분석 전체 보기 →</button></div>'+core+'</section>'
  +strengthCard()
  +'<div class="rn-two">'
  +'<section class="rn-card"><div class="rn-cardhead"><h3>영역별 응답</h3><span>'+popBtn('barsinfo','막대 읽는 법')+' <button type="button" class="rn-popbtn" data-figbars>그림 저장 (PNG)</button></span></div>'+barsHtml()+'</section>'
  +'<div><section class="rn-card rn-first"><h3>연결 첫걸음</h3><label class="rn-field">이미 다니는 기관이 있나요?<input id="rnExisting" value="'+esc(work.existing)+'" placeholder="예: ○○청소년상담복지센터"></label>'+fl+'</section></div>'
  +'</div>'+(cmpPrev?'':cmpCard())+'</div>';
}
/* ---------- 미상 먼저 확인할 순서(2026-12-25) ----------
   미상 문항을 안전 문항 → 단계에 미치는 영향이 큰 순으로 세우고, 문항별 면담 질문·관찰 단서를 붙인다.
   '이 문항만 확인되면' 단계는 다른 미상을 0점으로 둔 비교용 가정이며 판정에 쓰지 않는다. 미상은 0점이 아니다. */
function unknownCard(){
 if(!M.unknownPlan)return '';let rows=[];try{rows=M.unknownPlan(p)}catch(_){rows=[]}
 if(!rows.length)return '';
 const sp=model.support,top=rows.slice(0,8);
 const head=sp.tier==null?(sp.range?'미상을 확인하면 '+(sp.range.lo===sp.range.hi?sp.range.lo+'단계로':sp.range.lo+'~'+sp.range.hi+'단계 사이에서')+' 정해집니다.':'미상을 확인해야 단계를 정합니다.'):sp.ceil?'지금은 '+sp.tier+'단계이지만 미상을 확인하면 최대 '+sp.ceil.hi+'단계까지 오를 수 있습니다.':'미상을 확인해도 지금 단계('+sp.tier+'단계)는 낮아지지 않습니다.';
 const li=r=>{const move=r.safety?'안전 문항 · 직접 확인 전에는 안전하다고 보지 않음':r.gap>0?'이 문항만 높게 확인되면 '+r.lo+'단계 → 최대 '+r.hi+'단계':'이 문항만으로는 단계 변화 없음';
  return '<li data-unk="'+r.n+'"><div class="rn-uk-h"><b>'+esc(r.n+'번 '+r.topic)+'</b><span class="rn-badge rn-bd-'+(r.safety?'red':r.gap>0?'amber':'gray')+'">'+esc(move)+'</span></div>'
   +(r.q?'<p class="rn-uk-q"><small>물어볼 말</small>'+esc(r.q)+'</p>':'')
   +(r.d?'<p class="rn-uk-d"><small>살펴볼 것</small>'+esc(r.d)+'</p>':'')
   +'<button type="button" class="rn-link" data-unk-go="'+r.n+'">확인했으면 '+r.n+'번 응답 고치기 →</button></li>'};
 return '<section class="rn-card rn-unkplan" aria-labelledby="rnUnkTitle"><div class="rn-cardhead"><h3 id="rnUnkTitle">미상 먼저 확인할 순서</h3><span class="rn-muted">미상 '+rows.length+'개'+(rows.length>top.length?' 중 먼저 볼 '+top.length+'개':'')+'</span></div>'
  +'<p>'+esc(head)+'</p><ol class="rn-uk-list">'+top.map(li).join('')+'</ol>'
  +'<p class="rn-muted">순서는 안전 문항, 그다음 단계에 미치는 영향이 큰 문항입니다. 영향은 다른 미상을 0점으로 둔 비교용 가정이며 판정에 쓰지 않습니다. 확인한 뒤 1단계에서 응답을 고치면 판정을 다시 받습니다.</p></section>';
}
/* ---------- 재평가 비교 카드(2026-12-22) ---------- */
const cmpVal=v=>typeof v==='number'?pips(v):'<span class="rn-gu">미상</span>';
function cmpCard(){
 const intro='<p class="rn-muted">지난번 평가 때 저장한 <b>응답 파일(JSON)</b>을 고르면 지난번과 이번 응답을 나란히 보여 줍니다. 파일은 이 화면에서만 읽고 어디에도 저장하지 않습니다.</p>';
 let c=null;try{c=cmpNow()}catch(e){console.warn(e)}
 if(!c)return '<section class="rn-card rn-cmp" id="rnCmp"><div class="rn-cardhead"><h3>재평가 비교</h3><span class="rn-tag">선택</span></div>'+intro
  +'<div class="rn-cmp-empty"><button type="button" class="rn-btn rn-ghost" data-cmp="pick">지난 응답 파일 고르기</button><span class="rn-muted">응답 파일은 화면 아래 ‘자료 보관’에서 저장합니다.</span></div><p class="rn-muted" id="rnCmpMsg" role="status"></p></section>';
 const head=M.compareHead(c),tone=c.explicitAdded.length||c.safetyNew.length?'red':c.tierMove==='up'?'amber':c.tierMove==='down'?'green':'blue';
 const pair=(label,a,b,move)=>'<div class="rn-cmp-pair"><small>'+label+'</small><p><span>'+a+'</span><i aria-label="에서">→</i><b>'+b+'</b>'+(move?'<em class="rn-badge rn-bd-'+move[0]+'">'+move[1]+'</em>':'')+'</p></div>';
 const tm={up:['amber','높아짐'],down:['green','낮아짐'],same:['blue','같음'],open:null}[c.tierMove];
 const sig=x=>x.length?x.join('·')+'번':'없음';
 const stat=(n,label,cls)=>'<div class="rn-stat rn-st-'+cls+'"><b>'+n+'</b><span>'+label+'</span></div>';
 const doms=c.domains.map(d=>{const w=(o)=>o.max?Math.round(o.sum/o.max*100):0;
  const chg=!d.comparable?'<span class="rn-muted">미상 있어 비교 안 함</span>':d.delta>0?'<span class="rn-badge rn-bd-red">+'+d.delta+'</span>':d.delta<0?'<span class="rn-badge rn-bd-green">'+d.delta+'</span>':'<span class="rn-muted">같음</span>';
  return '<tr'+(d.comparable&&d.delta?' class="rn-cmp-on"':'')+'><th scope="row">'+esc(d.name)+'</th><td><span class="rn-cmp-bar"><i style="width:'+w(d.before)+'%"></i></span><small>'+(d.before.max?d.before.sum+'/'+d.before.max:'–')+'</small></td><td><span class="rn-cmp-bar rn-now"><i style="width:'+w(d.after)+'%"></i></span><small>'+(d.after.max?d.after.sum+'/'+d.after.max:'–')+'</small></td><td>'+chg+'</td></tr>'}).join('');
 const rows=(arr,cls,title)=>arr.length?'<section class="rn-cmp-grp rn-g-'+cls+'"><h4>'+title+' <span class="rn-gc">'+arr.length+'</span></h4><ul>'+arr.map(x=>'<li><span class="rn-gn">'+x.n+'</span><span class="rn-gt">'+esc(x.topic)+(x.safety?' <span class="rn-badge rn-bd-red">안전</span>':'')+(x.big?' <span class="rn-badge rn-bd-amber">2점 이상</span>':'')+'</span><span class="rn-cmp-v">'+cmpVal(x.before)+'<i>→</i>'+cmpVal(x.after)+'</span></li>').join('')+'</ul></section>':'';
 return '<section class="rn-card rn-cmp rn-cmp-has" id="rnCmp"><div class="rn-cardhead"><h3>재평가 비교 <small>지난 평가 '+(cmpPrev.date?esc(cmpPrev.date):'(날짜 없음)')+' → 이번</small></h3>'
  +'<div class="rn-cmp-tools"><button type="button" class="rn-btn rn-primary" data-copy="rnCmpTxt">변화 요약 복사</button><button type="button" class="rn-btn rn-ghost" data-cmp="pick">다른 파일</button><button type="button" class="rn-btn rn-ghost" data-cmp="clear">비교 닫기</button></div></div>'
  +'<p class="rn-cmp-head rn-cmp-'+tone+'">'+esc(head)+'</p>'
  +'<div class="rn-cmp-pairs">'+pair('지원 우선순위',esc(c.before.support.title),esc(c.after.support.title),tm)
  +pair('안전 문항 1점 이상',sig(c.before.signal),sig(c.after.signal),c.safetyNew.length?['red','새 신호']:null)
  +pair('미상 문항',c.before.unknown+'개',c.after.unknown+'개',null)+'</div>'
  +(c.explicitAdded.length?'<p class="rn-cmp-alert">새로 체크된 긴급 안전확인: '+esc(c.explicitAdded.join(' / '))+'</p>':'')
  +(c.narrDiffers?'<p class="rn-muted">비교는 두 번 모두 문항 응답만으로 계산했습니다. 이번 화면 판정은 서술기록을 함께 읽어 <b>'+esc(c.nowTitle)+'</b>입니다.</p>':'')
  +'<div class="rn-stats">'+stat(c.counts.worse,'어려움 늘어남','red')+stat(c.counts.better,'어려움 줄어듦','green')+stat(c.counts.resolved,'미상 → 확인','blue')+stat(c.counts.lost,'확인 → 미상','amber')+'</div>'
  +'<div class="rn-cmp-cols">'+rows(c.worse,'now','어려움이 늘어난 문항')+rows(c.better,'good','어려움이 줄어든 문항')+rows(c.resolved,'watch','미상에서 확인된 문항')+rows(c.lost,'act','이번에 미상인 문항')+'</div>'
  +(c.counts.worse+c.counts.better+c.counts.resolved+c.counts.lost===0?'<p>25문항 응답이 지난번과 같습니다.</p>':'')
  +'<details class="rn-cmp-dom"><summary>영역별 합계 비교 ('+c.domains.filter(d=>d.comparable&&d.delta).length+'개 영역 변화)</summary><div class="rn-tblwrap"><table class="rn-cmp-tbl"><thead><tr><th scope="col">영역</th><th scope="col">지난번</th><th scope="col">이번</th><th scope="col">변화</th></tr></thead><tbody>'+doms+'</tbody></table></div></details>'
  +'<p class="rn-muted">두 번의 선별 응답을 나란히 둔 것이며 변화의 원인이나 효과를 단정하지 않습니다. 1점 차이는 관찰 시점·응답자 차이일 수 있습니다. 6단계 AI 요청문에도 이 요약이 함께 들어갑니다.</p>'
  +'<pre class="rn-pre" id="rnCmpTxt" hidden>'+esc(M.compareText(c,cmpPrev.date))+'</pre><p class="rn-muted" id="rnCmpMsg" role="status"></p></section>';
}
const cmpInput=document.createElement('input');cmpInput.type='file';cmpInput.accept='.json,application/json';cmpInput.hidden=true;cmpInput.id='rnCmpFile';document.body.append(cmpInput);
cmpInput.onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 const say=t=>{const m=$('rnCmpMsg');if(m)m.textContent=t};
 let prev=null;
 try{if(f.size>16000)throw Error('size');prev=M.readPrev(JSON.parse(await f.text()))}catch(_){prev=null}
 if(prev){try{const ok=new Set([...frame.contentDocument.querySelectorAll('#safetyChecks input[data-urgent]')].map(el=>el.dataset.urgent));if(ok.size&&!prev.explicit.every(v=>ok.has(v)))prev=null}catch(_){}}
 if(!prev){say('읽을 수 없는 파일입니다. ‘자료 보관’에서 저장한 16KB 이하의 OY-RALS 응답 파일인지 확인해 주세요.');return}
 if(!prev.date&&f.lastModified){const d=new Date(f.lastModified);if(!isNaN(d))prev.date=d.toLocaleDateString('sv-SE')+' (파일 날짜)'}
 cmpPrev=prev;if(screen===2)render(2);const box=$('rnCmp');if(box)box.scrollIntoView({block:'start'});say('지난 응답을 불러와 비교했습니다. 이 탭을 닫으면 사라집니다.');
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-cmp]');if(!b)return;if(b.dataset.cmp==='pick'){cmpInput.click();return}if(b.dataset.cmp==='clear'){cmpPrev=null;if(screen===2)render(2);const box=$('rnCmp');if(box)box.scrollIntoView({block:'start'})}});
/* ---------- 강점 종합 판단(2026-12-22) ----------
   평가 화면 25문항 아래 선택 문항에서 온 평정으로 종합한다. 위험 단계·안전 판정은 바꾸지 않는다. */
const STR_TONE={rich:'green',some:'green',build:'amber',partial:'blue',none:'blue'};
function strengthVerdict(stat){
 const so=model.strengths;if(!so)return '';const k=so.level.k,c=so.counts;
 const va=k==='none'?'강점 평정 전':so.level.t;
 const vs=k==='none'?'평가 화면 25문항 아래 강점·보호요인 10문항(선택)을 고르면 지원 방향에 함께 반영합니다.':so.approach;
 return '<section class="rn-verdict rn-v-'+STR_TONE[k]+'" id="rnStrVerdict"><p class="rn-vq">무엇으로 도울 수 있나요?</p><p class="rn-va">'+esc(va)+'</p><p class="rn-vs">'+esc(vs)+'</p>'
  +(k==='none'?'<p><button type="button" class="rn-link" data-str-go>강점 문항 고르러 가기 →</button></p>':'<div class="rn-stats">'+stat(c.clear,'뚜렷함','green')+stat(c.some,'있음','blue')+stat(c.weak,'아직 약함','amber')+(c.unknown?stat(c.unknown,'미상','gray'):'')+'</div>')+'</section>';
}
function strengthCard(){
 const so=model.strengths;if(!so)return '';
 const other=(model.map3.good||[]).filter(x=>!/^실무자 확인: /.test(x));
 const head='<div class="rn-cardhead"><h3>강점 종합 판단</h3>'+popBtn('strinfo','판단 근거')+'</div>';
 /* 강점을 고르지 않았으면 위 '무엇으로 도울 수 있나요?' 칸이 같은 말을 하므로 되풀이하지 않는다(서술에서 보인 강점이 있을 때만). */
 if(so.level.k==='none'&&!other.length)return '';
 if(so.level.k==='none')return '<section class="rn-card rn-strsum" id="rnStrSum">'+head+'<p>강점·보호요인 선택 문항을 고르지 않았습니다. 1 평가 화면 25문항 아래에서 고르면 지원 방향·계획·보고서에 함께 들어갑니다.</p>'
  +(other.length?'<h4>서술·척도에서 보인 강점</h4>'+list(other,''):'')+'<p class="rn-muted">'+esc(so.guard)+'</p></section>';
 const side=(name,o)=>{const n=o.clear+o.some;return '<div class="rn-strside"><span>'+esc(name)+'</span><span class="rn-strpips" aria-hidden="true">'+[0,1,2,3,4].map(i=>'<i class="'+(i<o.clear?'c':i<n?'s':'')+'"></i>').join('')+'</span><b>'+n+'/5</b></div>'};
 const tag={diff:['amber','어려움도 함께'],same:['green','척도와 같은 방향'],mixed:['blue','가벼운 어려움 함께'],unk:['gray','관련 문항 미상']};
 const lev=so.leverage.map(x=>'<li><b>'+esc(x.t)+'</b> <span class="rn-tag">'+esc(x.label)+'</span>'+(tag[x.tone]?' <span class="rn-badge rn-bd-'+tag[x.tone][0]+'">'+tag[x.tone][1]+'</span>':'')+'<span class="rn-muted">'+esc(x.use)+(x.tone==='diff'?' · '+esc(x.say):'')+'</span></li>').join('');
 const gap=so.gaps.map(x=>'<li><b>'+esc(x.t)+'</b>'+(x.tone==='gap'?' <span class="rn-badge rn-bd-red">먼저</span>':'')+'<span class="rn-muted">'+esc(x.build)+'</span></li>').join('');
 const ask=so.ask.map(x=>'<li><b>'+esc(x.t)+'</b><span class="rn-muted">'+esc(x.q)+'</span></li>').join('');
 return '<section class="rn-card rn-strsum" id="rnStrSum">'+head
  +'<p class="rn-strlead"><span class="rn-badge rn-bd-'+STR_TONE[so.level.k]+'">'+esc(so.level.t)+'</span> '+esc(so.approach)+'</p>'
  +'<div class="rn-strbal">'+side('관계·환경',so.ext)+side('학생 자신',so.int)+'</div>'
  +(so.balance?'<p>'+esc(so.balance)+'</p>':'')+(so.key?'<p class="rn-strkey"><b>핵심 보호요인</b> '+esc(so.key)+'</p>':'')
  +'<div class="rn-strcols">'
  +'<div><h4>쓸 강점</h4>'+(lev?'<ul class="rn-strlist">'+lev+'</ul>':'<p class="rn-muted">아직 쓸 수 있는 강점이 확인되지 않았습니다.</p>')+'</div>'
  +'<div><h4>키울 강점</h4>'+(gap?'<ul class="rn-strlist">'+gap+'</ul>':'<p class="rn-muted">아직 약하다고 고른 강점이 없습니다.</p>')
  +(ask?'<h4>면담에서 물어볼 강점</h4><ul class="rn-strlist">'+ask+'</ul>':'')+'</div></div>'
  +compHtml(so)
  +(other.length?'<h4>서술·척도에서 보인 강점</h4>'+list(other,''):'')
  +(String(so.memo||'').trim()?'<p class="rn-muted">학생이 말한 강점·바람 메모가 있습니다. 6 기록하기의 AI 요청문에는 서술기록 포함을 고를 때만 들어갑니다.</p>':'')
  +'<p class="rn-muted">'+esc(so.guard)+'</p></section>';
}
/* 2026-12-24 강점 보완 값: 응답이 있는 영역마다 받쳐 줄 강점과 보완 후 지원 필요를 보인다. 단계·안전 판정과 무관. */
function compHtml(so){
 const c=so&&so.complement;if(!c)return '';const rows=c.rows.filter(r=>r.risk>0&&r.state!=='na');if(!rows.length)return '';
 const B={held:['green','뚜렷이 받침'],some:['blue','일부 받침'],thin:['red','받침 약함'],open:['gray','확인 전']};
 return '<h4>영역별 강점 보완</h4><table class="rn-comp"><thead><tr><th scope="col">영역</th><th scope="col">응답</th><th scope="col">보완 후</th><th scope="col">받쳐 줄 강점</th></tr></thead><tbody>'
  +c.order.map(i=>rows.find(r=>r.i===i)).filter(Boolean).map(r=>'<tr><th scope="row">'+esc(r.name)+(r.safety?' <em>안전</em>':'')+'</th><td>'+Math.round(r.risk*100)+'%</td><td>'+Math.round(r.net*100)+'%</td><td><span class="rn-badge rn-bd-'+B[r.state][0]+'">'+B[r.state][1]+'</span> '+esc(r.say.replace(/^받쳐 줄 강점 (뚜렷함|일부): /,''))+'</td></tr>').join('')
  +'</tbody></table><p class="rn-muted">위에서부터 먼저 다룰 순서입니다. '+esc(c.guard)+'</p>';
}
/* 3 심층분석: 평정한 강점과 반대 방향 25문항을 나란히 본다(보여 주기용, 판정과 무관). */
function crossCard(){
 const so=model.strengths;const c=so?so.items.filter(x=>x.v!=null&&x.v!=='unknown'):[];if(!c.length)return '';
 const tag={diff:['amber','어려움도 함께'],unk:['gray','미상과 함께'],same:['green','같은 방향'],mixed:['blue','함께 있음'],gap:['red','먼저 키울 것'],weak:['gray','아직 약함']};
 return '<section class="rn-card rn-cross"><h3>강점 × 척도 교차</h3><ul>'+c.map(x=>'<li><span class="rn-badge rn-bd-'+tag[x.tone][0]+'">'+tag[x.tone][1]+'</span><b>'+esc(x.t)+' · '+esc(x.label)+'</b><span class="rn-muted">'+esc(x.say)+'</span></li>').join('')+'</ul><p class="rn-muted">다른 신호는 틀린 것이 아니라 면담에서 확인할 지점입니다.</p></section>';
}
/* ---------- 탭·장 나누기 도우미 ---------- */
function headH(){const h=document.querySelector('.rn-head');if(h)document.documentElement.style.setProperty('--rn-head-h',h.offsetHeight+'px')}
addEventListener('resize',()=>requestAnimationFrame(headH));
const tabbar=(key,items)=>'<div class="rn-sticky"><div class="rn-tabbar" role="tablist">'+items.map(([id,label])=>'<button type="button" role="tab" data-tab="'+key+'" data-tv="'+id+'" aria-selected="'+(ui[key]===id)+'">'+esc(label)+'</button>').join('')+'</div><div class="rn-chapslot"></div></div>';
const fix=(key,items)=>{if(!items.some(x=>x[0]===ui[key]))ui[key]=items[0][0]};
/* 긴 해석지의 장·절을 하나씩 보게 나눈다. items는 장 요소, title은 장 이름을 꺼내는 함수. */
function sectioned(box,sel,title,key){
 if(!box)return;const items=[...box.querySelectorAll(sel)];if(items.length<2)return;
 if(ui[key]>=items.length)ui[key]=0;
 const nav=document.createElement('div');nav.className='rn-chapters';nav.setAttribute('role','tablist');
 nav.innerHTML=items.map((el,k)=>'<button type="button" data-chap="'+key+'" data-ci="'+k+'" aria-selected="'+(ui[key]===k)+'">'+esc(title(el,k))+'</button>').join('')+'<button type="button" data-chap="'+key+'" data-ci="-1" aria-selected="'+(ui[key]===-1)+'">모두 보기</button>';
 const slot=document.querySelector('.rn-screen[data-screen="'+screen+'"] .rn-chapslot');(slot||box).append(nav);items.forEach((el,k)=>{el.hidden=!(ui[key]===-1||ui[key]===k)});
}
/* 통합사정·사례개념화처럼 한 문단에 문장이 몰린 곳을 두세 문장씩 나눈다(글자만, 내용 그대로). */
function paragraphs(box){
 if(!box)return;box.querySelectorAll('p').forEach(el=>{
  if(el.children.length||el.textContent.length<160)return;
  const parts=el.textContent.split(/(?<=[다요]\.)\s+(?=\S)/);if(parts.length<3)return;
  const frag=document.createDocumentFragment();for(let k=0;k<parts.length;k+=2){const q=document.createElement('p');q.className=el.className;q.textContent=parts.slice(k,k+2).join(' ');frag.append(q)}
  el.replaceWith(frag);
 });
}
const titleOf=(el,sel)=>{const h=el.querySelector(sel);return h?h.textContent.replace(/^\s*\d+\s*/,'').trim().slice(0,24):''};
function after3(){
 if(ui.s3==='scale'){
  /* 안전 신호가 있으면 해석지 맨 위 제목을 '안전 확인 우선'으로 두고, 패턴 이름은 가설로 아래에 적는다(2026-12-21 검수 7번). */
  const h=$('rnScale')&&$('rnScale').querySelector('.odi-head h2');
  if(h&&model.safety.state==='now'&&!h.dataset.rn){const pat=h.textContent.trim();h.dataset.rn='1';h.textContent='안전 확인 우선';const q=document.createElement('p');q.className='rn-muted';q.textContent='함께 보이는 응답 패턴(가설): '+pat;h.after(q)}
  sectioned($('rnScale'),'.odi-page',(el,k)=>titleOf(el,'.odi-open h2,h2')||((k+1)+'장'),'s3scale');
 }
 if(ui.s3==='int'){const b=$('rnInt');paragraphs(b);sectioned(b&&b.querySelector('.oy-deep-report')||b,':scope > .odi-sec',(el,k)=>titleOf(el,'h3')||((k+1)+'절'),'s3int')}
 if(ui.s3==='narr')paragraphs($('rnNarr'));
}
/* 최종보고서는 A4 모양을 그대로 두고, 위에 항목 목록을 달아 눌러서 내려가게 한다. */
function reportToc(box){
 if(!box)return;const old=document.querySelector('.rn-screen[data-screen="6"] .rn-toc2');if(old)old.remove();
 const label=h=>{const c=h.cloneNode(true);c.querySelectorAll('span,small').forEach(x=>x.remove());return (c.textContent.trim()||h.textContent.trim()).slice(0,20)};
 const hs=[...box.querySelectorAll('h2,h3')].filter(h=>h.offsetParent!==null&&h.textContent.trim().length>1);if(hs.length<3)return;
 const pages=[...box.querySelectorAll('.ofr-rep')],seen=new Set(),groups=new Map();
 hs.forEach((h,k)=>{const t=label(h);if(seen.has(t))return;seen.add(t);h.id=h.id||'rnRep'+k;const pg=pages.findIndex(x=>x.contains(h));const g=pg>=0?(pg+1)+'쪽':'차례';if(!groups.has(g))groups.set(g,[]);groups.get(g).push('<a href="#'+h.id+'">'+esc(t)+'</a>')});
 const nav=document.createElement('nav');nav.className='rn-chapters rn-toc2';nav.setAttribute('aria-label','최종보고서 차례');
 nav.innerHTML=[...groups].map(([g,a])=>'<div class="rn-tocrow"><b>'+g+'</b>'+a.join('')+'</div>').join('');
 const slot=document.querySelector('.rn-screen[data-screen="6"] .rn-chapslot');(slot||box).append(nav);tocSpy(nav);
}
/* 휴대폰에서 보고서 차례가 여덟 줄로 쌓여 본문을 가렸다(지훈 2026-12-25 사진). 차례는 한 줄 가로 넘김으로 두고,
   지금 읽는 곳의 단추를 표시해 한 줄 안에서 보이게 옮긴다. */
let tocOff=null;
/* 위에 붙는 줄(머리+탭·차례)이 다 붙었을 때의 아래 끝: 아직 안 붙은 맨 위에서도 같은 값을 쓴다. */
const stuckBottom=nav=>{const sticky=nav.closest('.rn-sticky');return (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rn-head-h'))||0)+(sticky?sticky.offsetHeight:0)};
function tocSpy(nav){if(tocOff)tocOff();const links=[...nav.querySelectorAll('a[href^="#"]')];if(!links.length)return;let raf=0,cur=null,pin=null,pinT=0;
 const tick=()=>{raf=0;if(!nav.isConnected){off();return}const lim=stuckBottom(nav)+40;let on=links[0];
  for(const a of links){const h=document.getElementById(a.getAttribute('href').slice(1));if(h&&h.getBoundingClientRect().top<=lim)on=a}
  if(pin&&performance.now()-pinT<600)on=pin;else pin=null;/* 넓은 화면은 두 단이라 같은 높이 제목이 있어, 누른 차례를 잠깐 우선한다. */
  if(on===cur)return;if(cur)cur.removeAttribute('aria-current');cur=on;on.setAttribute('aria-current','true');
  if(nav.scrollWidth>nav.clientWidth+2){const r=on.getBoundingClientRect(),b=nav.getBoundingClientRect();if(r.left<b.left||r.right>b.right)nav.scrollTo({left:nav.scrollLeft+(r.left-b.left)-(b.width-r.width)/2,behavior:'instant'})}};
 const on=()=>{if(!raf)raf=requestAnimationFrame(tick)},off=()=>{removeEventListener('scroll',on);tocOff=null};
 /* 보고서 쪽은 축소(scale)돼 있어 기본 앵커 이동이 제목을 위에 붙은 줄 아래로 정확히 못 맞췄다 → 직접 맞춘다. */
 nav.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=document.getElementById(a.getAttribute('href').slice(1));if(!h)return;e.preventDefault();
  const top=stuckBottom(nav)+16;pin=a;pinT=performance.now();scrollTo({top:Math.max(0,scrollY+h.getBoundingClientRect().top-top),behavior:'instant'});on()});
 addEventListener('scroll',on,{passive:true});tocOff=off;on()}
/* 참고 창: 다른 화면의 도식을 이 자리에서 띄워 본다. */
/* 가계도·생태도: 응답·서술에서 읽은 초안에 실무자가 사람·기관을 바로 더하고 고친다(2026-12-21 지훈 5차).
   관계 정보라 저장하지 않는다. 새로고침하면 처음 초안으로 돌아간다. */
let ecoMeta={studentSex:'U',parents:'확인 전'};
function ecoSeed(){
 if(ecoNodes&&ecoRev===rev)return ecoNodes;ecoRev=rev;ecoMeta={studentSex:'U',parents:'확인 전'};
 try{const a=window.OYModelGateway&&OYModelGateway.analyze?OYModelGateway.analyze(p):null;ecoNodes=a&&window.OYRelations?OYRelations.seed(a):[]}catch(e){console.warn(e);ecoNodes=[]}
 return ecoNodes;
}
/* 2026-12-23 지훈 "가계도 생태도 제대로": 표준 표기법 가계도(세대·성별·부부선·동거 테두리)와 생태도(가운데 원·관계선·자원 흐름)를 따로 그린다(oy-geno-eco-v1.js).
   이전 버전 화면은 relations-v88.js의 관계도를 그대로 쓴다. 생태도 양옆 사정 정보는 판정 모델의 영역 이름·강점 이름만 쓴다(점수·서술 원문 없음). */
function ecoInfo(){
 if(!model)return {};
 const concerns=(model.bars||[]).filter(b=>b&&b.max&&(b.ratio>=.5||(b.safety&&b.ratio>0))).sort((a,b)=>(b.safety?1:0)-(a.safety?1:0)||b.ratio-a.ratio).map(b=>b.name).slice(0,4);
 const so=model.strengths,strengths=so&&so.leverage?so.leverage.map(x=>x.t).slice(0,4):[];
 /* 2026-12-23 지훈 "거주동과 연결하여 복지자원 추천된 기관들이 나오게": 5단계 지역자원 연계와 같은 추천(거주 행정동·먼저 다룰 영역)을 영역마다 2곳까지.
    추천은 연결 전 후보라 생태도에서 점선 원·'추천'으로 따로 보인다. 실무자가 목록에서 더하면 실제 연결로 바뀐다. */
 const doms=(Array.isArray(work.domains)&&work.domains.length?work.domains:(model.plan&&model.plan.defaults)||[]),seen=new Set(),recommend=[];
 for(const i of doms){let c=[];try{c=M.candidates(p,i)||[]}catch(_){}
  const d=((model.plan&&model.plan.plans)||[]).find(x=>x.domain&&x.domain.i===i);
  for(const r of c.slice(0,2)){const name=String(r['기관명']||r.name||'').trim();if(!name||seen.has(name))continue;seen.add(name);recommend.push({label:name,domain:d?d.domain.name:''})}
  if(recommend.length>=5)break}
 const dong=(p.student&&p.student.dong)||'';
 return {concerns,strengths,recommend:recommend.slice(0,5),dongNote:'추천 기준: '+(dong&&dong!=='미확인'?dong:'거주 동 미선택(오산 전체)')+' · 먼저 다룰 영역 '+doms.length+'곳 · 5단계와 같은 추천'};
}
function ecomap(){
 try{
  if(!window.OYGenoEco)return window.OYRelations?OYRelations.svg(ecoSeed(),true):'';
  const n=ecoSeed();
  return '<figure class="rn-geno"><div class="rn-figscroll">'+OYGenoEco.genogram(n,ecoMeta)+'</div></figure><figure class="rn-ecofig"><div class="rn-figscroll">'+OYGenoEco.ecomap(n,ecoMeta,ecoInfo())+'</div></figure>';
 }catch(e){console.warn(e);return ''}
}
const ECO_FAM=['어머니','아버지','보호자','할머니','할아버지','형제자매','동생','언니·누나','오빠·형'];
const ECO_SVC=[['담임교사','학교'],['학교 상담교사(Wee)','학교'],['교육복지사','학교'],['사회복지관','복지기관'],['청소년상담복지센터','복지기관'],['정신건강복지센터','공공기관'],['행정복지센터','공공기관'],['친구','비공식 지지인']];
const ECO_STR=['미확인','강한 지지','보통 지지','약한 지지','갈등','단절'];
const ECO_SEX=[['','자동'],['M','남'],['F','여'],['U','확인 전']],ECO_FLOW=[['','흐름 없음'],['in','기관 → 학생'],['out','학생 → 기관'],['both','서로 주고받음']],ECO_SIDE=[['','확인 전'],['father','아버지 쪽'],['mother','어머니 쪽']];
const ecoOpt=(list,v)=>list.map(([k,t])=>'<option value="'+k+'"'+((v||'')===k?' selected':'')+'>'+t+'</option>').join('');
function ecoEditor(){
 const n=ecoSeed();
 const G=window.OYGenoEco,isGrand=x=>G&&G.classify(x.label).role==='grand';
 const row=(x,i)=>'<li><b>'+esc(x.label)+'</b><span class="rn-muted">'+(x.kind==='family'?'가족':esc(x.sector||'기관'))+'</span><label>연결<select data-eco="'+i+'.strength">'+ECO_STR.map(v=>'<option'+((x.strength||'미확인')===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label>'
  +(x.kind==='family'&&G?'<label>성별<select data-eco="'+i+'.sex">'+ecoOpt(ECO_SEX,x.sex)+'</select></label>'+(isGrand(x)?'<label>쪽<select data-eco="'+i+'.side">'+ecoOpt(ECO_SIDE,x.side)+'</select></label>':'')
   +'<label class="rn-check"><input type="checkbox" data-eco="'+i+'.dead"'+(x.event==='사망'?' checked':'')+'> 사망</label>':'')
  +(x.kind!=='family'&&G?'<label>자원 흐름<select data-eco="'+i+'.flow">'+ecoOpt(ECO_FLOW,x.flow)+'</select></label>':'')
  +(x.kind==='family'?'<label class="rn-check"><input type="checkbox" data-eco="'+i+'.cohabit"'+(x.cohabit?' checked':'')+'> 동거 확인</label>':'')
  +'<label class="rn-check"><input type="checkbox" data-eco="'+i+'.ok"'+(x.status==='실무자 확인'?' checked':'')+'> 실무자 확인</label><button type="button" class="rn-btn rn-ghost" data-eco-del="'+i+'">빼기</button></li>';
 return '<section class="rn-card rn-eco"><h3>가계도·생태도 (바로 고치기)</h3><p class="rn-muted">응답에서 읽은 초안에 사람·기관을 더하면 가계도와 생태도가 바로 바뀝니다. 오른쪽 목록의 연결·성별·동거·자원 흐름을 고르면 선과 기호가 바뀝니다. 실명 대신 관계명을 쓰세요. 저장되지 않습니다.</p>'
  +(window.OYGenoEco?'<div class="rn-ecometa"><label>대상 학생 성별<select data-ecometa="studentSex">'+ecoOpt(ECO_SEX.slice(1),ecoMeta.studentSex)+'</select></label><label>부모 관계<select data-ecometa="parents">'+['확인 전','혼인·함께 삶','별거','이혼'].map(v=>'<option'+(ecoMeta.parents===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label></div>':'')
  +'<div class="rn-ecoadd"><p><b>가족 더하기</b></p><div class="rn-chips">'+ECO_FAM.map(v=>'<button type="button" data-eco-add="family" data-v="'+esc(v)+'">+ '+esc(v)+'</button>').join('')+'</div>'
  +(()=>{const r=ecoInfo().recommend||[];return r.length?'<p><b>거주 동 추천 기관 더하기</b> <span class="rn-muted">5단계 지역자원 연계와 같은 추천입니다. 더하면 생태도에서 실제 연결로 바뀝니다.</span></p><div class="rn-chips">'+r.filter(x=>!ecoSeed().some(n=>n.label===x.label)).map(x=>'<button type="button" data-eco-add="service" data-sec="추천 기관" data-v="'+esc(x.label)+'">+ '+esc(x.label)+(x.domain?' · '+esc(x.domain):'')+'</button>').join('')+'</div>':''})()
  +'<p><b>기관·지지인 더하기</b></p><div class="rn-chips">'+ECO_SVC.map(([v,sec])=>'<button type="button" data-eco-add="service" data-sec="'+esc(sec)+'" data-v="'+esc(v)+'">+ '+esc(v)+'</button>').join('')+'</div>'
  +'<div class="rn-ecofree"><select id="rnEcoKind"><option value="family">가족</option><option value="service">기관·지지인</option></select><input id="rnEcoLabel" maxlength="30" placeholder="직접 적기 (예: 이모, 지역아동센터)"><select id="rnEcoStr">'+ECO_STR.map(v=>'<option>'+v+'</option>').join('')+'</select><button type="button" class="rn-btn" data-eco-add="free">더하기</button></div></div>'
  +'<div class="rn-ecogrid"><div id="rnEcoSvg"></div><div><h4>그림에 있는 사람·기관 ('+n.length+')</h4>'+(n.length?'<ul class="rn-ecolist">'+n.map(row).join('')+'</ul>':'<p class="rn-muted">아직 없습니다. 위에서 더해 주세요.</p>')+'</div></div></section>';
}
function ecoDraw(){const b=$('rnEcoSvg');if(b)b.innerHTML=ecomap()||'<p class="rn-muted">그림을 만들 자료가 없습니다.</p>'}
function ecoAdd(kind,label,sector,strength){
 label=String(label||'').trim().slice(0,30);if(!label)return;const n=ecoSeed();
 n.push({kind,label,status:'실무자 확인',cohabit:false,source:'실무자 입력',sector:kind==='family'?'':(sector||'기타'),strength:strength||'미확인',relationship:kind==='family'?'가족관계':'지지관계'});
 render(4);
}
function pop(title,html){
 let d=$('rnDlg');if(!d){d=document.createElement('dialog');d.id='rnDlg';d.className='rn-dlg';document.body.append(d)}
 d.innerHTML='<div class="rn-dlg-head"><h3>'+esc(title)+'</h3><button type="button" class="rn-btn rn-ghost" data-dlg-close>닫기</button></div><div class="rn-dlg-body">'+html+'</div>';
 relabel(d);if(d.showModal)d.showModal();else d.setAttribute('open','');
}
/* ---------- 7차(2026-12-21 지훈): 묶고, 누르면 팝업으로 ----------
   · 관점별 해석(임상심리·사례관리 등)은 관점마다 접히는 묶음 카드로 보인다(첫 묶음만 펼침).
   · "관련 근거" 단추는 새 창 대신 팝업으로 해설(무엇의 근거인지)·서지·원문 링크를 보인다.
   · 본문 속 "n번" 문항과 학맞통 양식의 "제n조"는 눌러서 팝업으로 문항 뜻·확인 질문, 조항 쓰임을 본다.
   글자·판정 값은 바꾸지 않고 감싸기만 한다. */
const LAWNOTE={2:'학생맞춤통합지원이 필요한 어려움(학습·정서·행동·복지 등)의 뜻을 정하는 조항입니다. 신청서의 "법과 맞닿는 부분"이 여기에 기대요.',8:'교육지원청에 두는 학생맞춤통합지원센터의 일을 정하는 조항입니다. 학교 안 지원만으로 어려울 때 센터에 요청하는 근거예요.',10:'지원 대상 학생을 신청받고 학교장이 정하는 절차, 센터에 도움을 요청하는 절차를 다루는 조항입니다. 신청서와 연계 의뢰서가 여기에 기대요.',11:'지원의 종류, 학교 안 협의, 학생·보호자 의견과 동의를 다루는 조항입니다. 회의록과 동의 칸이 여기에 기대요.',12:'지원 계획을 세우고 학생을 관찰·관리하는 조항입니다. 지원계획·성장기록 양식이 여기에 기대요.',15:'지방자치단체, 아동보호전문기관, 청소년상담복지센터 같은 지역 기관과 협력체계를 만드는 조항입니다. 학교 밖 연계가 여기에 기대요.',17:'학생맞춤통합지원 정보시스템을 다루는 조항입니다.',18:'지원에 필요한 정보를 관계 기관에 요청하는 조항입니다. 정보 공유는 동의 범위 안에서 합니다.'};
const LAWURL='https://www.law.go.kr/법령/학생맞춤통합지원법';
function enrich(root){
 if(!root)return;
 // 1) 관점별 해석 묶기
 root.querySelectorAll('section.oxl-sec:not([data-grp])').forEach((sec,i)=>{
  const h=sec.querySelector('h2,h3,h4');if(!h)return;sec.dataset.grp='1';
  const lines=sec.querySelectorAll('.oxl-lines > li').length,refs=sec.querySelectorAll('.oxl-ref').length;
  const det=document.createElement('details');det.className='rn-grp';if(i===0)det.open=true;
  const sum=document.createElement('summary');sum.innerHTML=h.innerHTML+'<span class="rn-grpn">해석 '+lines+(refs?' · 근거 '+refs:'')+'</span>';
  det.append(sum);h.remove();while(sec.firstChild)det.append(sec.firstChild);sec.append(det);
 });
 // 2) 본문 속 문항 번호·조항을 누를 수 있게
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('a,button,summary,textarea,input,select,option,script,style,svg,.rn-iref,.rn-lref,h1,h2,h3,h4')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 const hits=[];let n;while((n=w.nextNode()))if(/(?:^|[^\d.·~-])(?:[1-9]|1\d|2[0-5])번(?![지째])|제\d{1,2}조|\b[EVKX]\d{2}\b/.test(n.nodeValue))hits.push(n);
 const inHm=t=>!!t.parentElement.closest('#rnHm,[class^="oysl"],[class*=" oysl"]');
 hits.forEach(t=>{
  const re=/((?:^|[^\d.·~-]))((?:[1-9]|1\d|2[0-5]))번(?![지째])|(제(\d{1,2})조(?:\s?[①-⑩])?)|\b([EVKX]\d{2})\b/g,v=t.nodeValue,frag=document.createDocumentFragment();let last=0,m,changed=false;
  while((m=re.exec(v))){
   if(m[2]){const st0=m.index+m[1].length;frag.append(v.slice(last,st0));const b=document.createElement('button');b.type='button';b.className='rn-iref';b.dataset.item=m[2];b.textContent=m[2]+'번';frag.append(b);last=st0+m[2].length+1;changed=true}
   else if(m[5]&&refKnown(m[5])){frag.append(v.slice(last,m.index));const b=document.createElement('button');b.type='button';b.className='rn-eref';b.dataset.ref=m[5];b.textContent=m[5];frag.append(b);last=m.index+m[5].length;changed=true}
   else if(m[3]&&inHm(t)&&LAWNOTE[+m[4]]){frag.append(v.slice(last,m.index));const b=document.createElement('button');b.type='button';b.className='rn-lref';b.dataset.law=m[4];b.textContent=m[3];frag.append(b);last=m.index+m[3].length;changed=true}
  }
  if(changed){frag.append(v.slice(last));t.replaceWith(frag)}
 });
}
function refSource(id){const X=window.OYCrossLens,E=window.OYEvidence;return (X&&X.SOURCES&&X.SOURCES.find(x=>x.id===id))||(E&&E.byId&&E.byId[id])||null}
const refKnown=id=>!!refSource(id);
function itemPop(n){
 const K=window.OYItemKnowledge,k=K&&K.item?K.item(n):null,v=p?p.answers[n-1]:null,sc=typeof v==='number'?v:null;
 const row=(t,x)=>x?'<div class="rn-prow"><b>'+esc(t)+'</b><span>'+esc(x)+'</span></div>':'';
 pop(n+'번 · '+M.topic(n),'<p class="rn-pophead">이번 응답 <b>'+esc(v==='unknown'?'미상 (아직 확인 못 함)':v==null?(p?'응답 없음':'아직 평가 전'):v+'점')+'</b>'+(k&&k.safety?' · <span class="rn-tag-red">안전 문항</span>':'')+'</p>'
  +(k?row('이 점수의 뜻',sc!=null&&K.anchor?K.anchor(n,sc):'')+row('해석',sc&&K.reading?K.reading(n,sc):'')+row('일상에서 보이는 모습',k.d)+row('확인 질문',k.q)+row('관련 기관',k.res)+(sc==null&&Array.isArray(k.a)?'<h4>0~4점 기준</h4><ol class="rn-anchors" start="0">'+k.a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':''):'')
  +'<p class="rn-muted">점수는 실무자 응답이며 진단이 아닙니다. 미상은 0점으로 보지 않습니다.</p>');
}
function refPop(id,href,title){
 const E=window.OYEvidence,s=refSource(id);
 if(!href&&s&&s.url&&s.url!=='https://www.law.go.kr/')href=s.url;
 const kinds=(E&&E.KINDS)||{},kind=s&&kinds[s.kind]?kinds[s.kind]:'';
 pop((kind?kind+' · ':'')+(s&&s.short?s.short:(id||'근거')),
  (s&&s.use?'<h4>이 근거가 말하는 것</h4><p>'+esc(s.use)+'</p>':'')+'<h4>출처</h4><p>'+esc((s&&s.ref)||title||'')+'</p>'
  +(href?'<p><a class="rn-btn" href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">원문 열기 ↗</a></p>':'')
  +(s&&s.kind==='law'?'<p class="rn-muted">법적 판단은 관할 기관이 합니다. 조문은 원문에서 확인해 주세요.</p>':''));
}
function lawPop(n){
 pop('학생맞춤통합지원법 제'+n+'조','<p>'+esc(LAWNOTE[n]||'')+'</p><p class="rn-muted">위 설명은 이 시스템이 양식 칸을 잡을 때 쓴 요약입니다. 정확한 조문은 원문에서 확인해 주세요.</p><p><a class="rn-btn" href="'+LAWURL+'" target="_blank" rel="noopener noreferrer">법 원문 열기 (국가법령정보센터) ↗</a></p>');
}
const POPS={eco:['가계도·생태도 (초안)',()=>'<p class="rn-muted">응답에서 읽어 낸 관계·동거·이용 상태로 그린 초안입니다. 4단계 지원계획의 「가계도·생태도」에서 고칠 수 있습니다. 면담으로 확인해 고쳐 주세요.</p>'+(ecomap()||'<p class="rn-muted">그림을 만들 자료가 없습니다.</p>')],
 cells:['판정 근거 6칸',()=>cellsHtml()],
 bars:['영역별 응답',()=>barsHtml()],
 strinfo:['강점 종합 판단 근거',()=>strInfo()],
 barsinfo:['막대 읽는 법',()=>'<p>막대와 구간은 응답한 문항 점수 합이 만점의 몇 %인지 봅니다. 25% 미만 낮음, 50% 미만 주의, 75% 미만 상승, 그 이상 현저입니다.</p><p>막대 아래 줄은 그 영역에서 가장 높게 응답한 한 문항의 점수 기준이라 막대 구간과 다를 수 있습니다. 예를 들어 합이 42%(주의)여도 3점 문항이 있으면 상승으로 읽습니다.</p>']};
function strInfo(){
 const S=window.OYStrengths;if(!S)return '';
 return '<p><b>평정</b> 10문항을 뚜렷함(지금 계획에 쓸 수 있음)·있음(키우면 도움)·아직 약함(키울 목표)·미상으로 고릅니다. CANS 강점 문항처럼 "계획에 쓸 수 있는가"를 묻습니다.</p>'
  +'<p><b>수준</b> 미상을 뺀 평정이 5개 미만이면 <b>강점 확인 중</b>입니다. 뚜렷함이 3개 이상이고 관계·환경과 학생 자신 양쪽에 뚜렷함이 하나씩 있으면 <b>강점 기반 뚜렷함</b>, 뚜렷함과 있음을 합쳐 4개 이상이면 <b>강점 있음</b>, 그보다 적으면 <b>강점 보강 필요</b>입니다.</p>'
  +'<p><b>지원 방향</b> 시스템이 정한 지원 단계(1~2·3·4~5단계)와 강점 수준을 함께 읽어 문장을 고릅니다. 단계 자체는 바꾸지 않습니다.</p>'
  +'<p><b>핵심 보호요인</b> 믿고 이야기하는 어른은 따로 봅니다. 안전 신호가 있으면 그 어른을 안전계획의 연락 대상으로 넣고, 없으면 오늘 함께 찾도록 안내합니다.</p>'
  +'<p><b>교차 확인</b> 강점마다 반대 방향을 묻는 25문항을 맞대 봅니다. 강점이 있는데 관련 어려움이 2점 이상이면 "어려움도 함께"로 표시해 장면을 나눠 확인하게 합니다.</p>'
  +'<h4>근거 자료</h4><ul class="rn-srclist">'+S.SOURCES.map(x=>'<li>'+esc(x.ref)+(x.url?' <a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">원문 ↗</a>':'')+'<br><span class="rn-muted">'+esc(x.use)+'</span></li>').join('')+'</ul>';
}
const popBtn=(k,label)=>'<button type="button" class="rn-popbtn" data-pop="'+k+'">'+esc(label)+'</button>';
const cellsHtml=()=>'<div class="rn-cells">'+model.cells.map(c=>'<div><small>'+esc(c.name)+'</small><b>'+esc(c.value)+'</b><p>'+esc(c.why)+'</p></div>').join('')+'</div>';
function barsHtml(){
 const BAND=r=>r==null?'':r<.25?'낮음':r<.5?'주의':r<.75?'상승':'현저';
 return '<ul class="rn-bars">'+model.bars.map(b=>{const pct=b.ratio==null?null:Math.round(b.ratio*100);return '<li class="rn-b-'+({낮음:'low',주의:'mid',상승:'up',현저:'high'}[BAND(b.ratio)]||'none')+'"><span class="rn-bn">'+esc(b.name)+(b.safety?' <em>안전</em>':'')+'</span><span class="rn-bar"><i style="width:'+(pct||0)+'%"></i></span><span class="rn-bv">'+(b.max?b.sum+'/'+b.max+' · '+pct+'% '+BAND(b.ratio)+' 구간':'응답 없음')+(b.unknown?' · 미상 '+b.unknown:'')+'</span><span class="rn-bp">가장 높은 문항 기준: '+esc(b.label||'')+'</span>'+(b.comp?'<span class="rn-bs rn-bs-'+b.comp.state+'">강점 보완 '+(b.comp.shift>0?'+':'')+b.comp.shift+'%p · '+esc(b.comp.say)+'</span>':'')+'</li>'}).join('')+'</ul>';
}

function s3(){
 const R=model.R,hasN=!!String(p.caseContext||'').trim();
 const items=[['scale','척도분석'],hasN&&['narr','서술기록 분석'],['int','통합사정'],['cells','판정 근거 6칸']].filter(Boolean);fix('s3',items);
 let body='';
 if(ui.s3==='scale')body='<div id="rnScale" class="rn-block">'+safe(()=>OYDeepInterpretation.html(R.deep,{screen:true}))+'</div>';
 if(ui.s3==='narr')body='<div id="rnNarr" class="rn-block">'+safe(()=>OYNarrativeInterpretation.narrativeHtml(OYNarrativeInterpretation.narrative(p),{screen:true}))+'</div>';
 if(ui.s3==='int')body='<p class="rn-hedge"><b>읽는 법</b> 아래 패턴·사례개념화는 함께 나타난 응답과 서술에서 세운 <b>가설</b>입니다. 원인을 증명하지 않으니 면담·관찰로 확인해 주세요. 표시: 척도 = 평가에서 응답됨 · 서술 = 기록에서 확인됨 · 해석 = 확인이 필요한 가설.</p>'+crossCard()+'<div class="rn-refs">'+popBtn('eco','가계도·생태도 보기')+popBtn('bars','영역별 응답 보기')+popBtn('cells','판정 근거 6칸 보기')+'</div><div id="rnInt" class="rn-block">'+safe(()=>OYNarrativeInterpretation.integratedHtml(R.integrated,{screen:true}))+'</div>';
 if(ui.s3==='cells')body='<div class="rn-block"><p class="rn-muted">시스템 판정이 어떤 근거로 나왔는지 여섯 칸으로 봅니다.</p>'+cellsHtml()+'</div>';
 return tabbar('s3',items)+body;
}
/* 4단계와 5단계가 같은 영역 선택을 쓴다(2026-12-21 6차: 4↔5 맞추기). */
function domPicker(){
 const plans=model.plan.plans,sel=work.domains||[];
 return '<div class="rn-checks">'+(plans.length?plans.map(x=>'<label><input type="checkbox" data-dom="'+x.domain.i+'"'+(sel.includes(x.domain.i)?' checked':'')+'> '+esc(x.domain.name)+' <small>최고 '+esc(x.domain.peak)+'점'+(x.domain.safety?' · 안전':'')+'</small></label>').join(''):'<p class="rn-muted">다룰 영역이 없습니다.</p>')+'</div>';
}
/* 다음 확인 날짜를 달력 파일(.ics)로(2026-12-25). 고른 때가 있을 때만 단추가 보인다. 이름·서술은 넣지 않는다. */
function icsRow(d){
 if(!d.when||!M.dueDate)return '<p class="rn-muted">다음 확인 때를 고르면 휴대폰·PC 달력에 넣을 수 있는 파일(.ics)을 내려받을 수 있습니다.</p>';
 const due=M.dueDate(d.when),txt=due?due.toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'short'}):'';
 return '<p class="rn-ics"><button type="button" class="rn-btn rn-ghost" data-ics>달력에 넣기 (.ics)</button> <span class="rn-muted">'+esc(txt)+' 하루 일정 · 하루 전 알림 · 사례 코드·지원 우선순위·확인할 것만 들어가고 학생 이름·서술은 넣지 않습니다.</span></p><p class="rn-muted" id="rnIcsMsg" role="status"></p>';
}
function s4(){
 const items=[['sum','종합 정리'],['eco','가계도·생태도'],['agency','기관 사례관리 계획'],['school','학교 지원 계획'],['hm','학맞통 양식']];fix('s4',items);
 let body='';
 if(ui.s4==='sum'){
  const m=model.map3,plans=model.plan.plans,sel=work.domains||[],d=work.decision||{};
  const chips=(key,arr)=>'<div class="rn-chips">'+arr.map(x=>'<button type="button" data-chip="'+key+'" data-v="'+esc(x)+'" aria-pressed="'+(d[key]===x)+'">'+esc(x)+'</button>').join('')+'</div>';
  const row=(k,v)=>v?'<div class="rn-prow"><b>'+k+'</b><span>'+esc(v)+'</span></div>':'';
  const pe=i=>(work.planEdits||{})[i]||{};
  /* 2026-12-25 고도화 2차: 영역별 계획이 휴대폰에서 5,000px 넘게 펼쳐지던 것을 영역마다 접는다.
     첫 영역·안전 영역·이미 적은 영역만 펼치고, 접혀도 영역 이름·목표·맡을 사람이 한 줄에 보인다. */
  const planCards=plans.filter(x=>sel.includes(x.domain.i)).map((x,k)=>{const e=pe(x.domain.i),filled=!!(e.who||e.due||e.check),open=k===0||x.domain.safety||filled;
   return '<details class="rn-plan" data-plan="'+x.domain.i+'"'+(open?' open':'')+'><summary><span class="rn-plan-h"><b>'+esc(x.domain.name)+'</b> <small>최고 '+esc(x.domain.peak)+'점'+(x.domain.safety?' · 안전':'')+'</small></span><span class="rn-plan-goal">'+esc(x.goal||'')+'</span><span class="rn-badge '+(filled?'rn-bd-blue':'rn-bd-gray')+'">'+(filled?esc(e.who||'맡을 사람 미정')+(e.due?' · '+esc(e.due):''):'맡을 사람·기한 미정')+'</span></summary>'+row('지금 상태',x.baseline)+row('목표',x.goal)+row('할 일',x.task)+row('확인 방법',x.measure)
   +'<div class="rn-pedit"><label>맡을 사람<input data-pe="'+x.domain.i+'.who" value="'+esc(e.who||'')+'" placeholder="예: 담임·교육복지사"></label><label>기한<input data-pe="'+x.domain.i+'.due" value="'+esc(e.due||'')+'" placeholder="예: 1월 말"></label><label>점검 주기<input data-pe="'+x.domain.i+'.check" value="'+esc(e.check||'')+'" placeholder="예: 2주마다"></label></div></details>'}).join('');
  body='<p class="rn-lead">결과를 보고 눌러서 정합니다. 자세한 사례개념화·목표·서비스계획은 옆 탭의 기관 사례관리 계획과 학교 지원 계획에 있습니다.</p>'
  +'<div class="rn-three rn-map"><section class="rn-card"><h3>걱정되는 것</h3>'+list(m.worry,'두드러진 걱정이 없습니다.')+'</section><section class="rn-card"><h3>잘하고 있는 것</h3>'+list(m.good,'면담에서 함께 찾아보세요.')+'</section><section class="rn-card"><h3>필요한 것</h3>'+list(m.need,'회의에서 정해 주세요.')+'</section></div>'
  +(m.unknown.length?'<section class="rn-card"><h3>아직 모르는 것</h3>'+list(m.unknown,'')+'</section>':'')
  +'<section class="rn-card"><h3>먼저 다룰 영역</h3><p class="rn-muted">시스템이 먼저 고른 영역에 표시해 두었습니다. 누르면 바뀌고, 5단계 지역자원 연계의 기관 후보도 따라 바뀝니다. 5단계에서 바꿔도 여기에 같이 반영됩니다.</p>'+domPicker()+'</section>'
  +'<section class="rn-card"><h3>얼마나 오래된 어려움인가요?</h3><label class="rn-check"><input type="checkbox" data-w="chronic"'+(work.chronic?' checked':'')+'> 6개월 이상 이어진 어려움이에요 (실무자 확인)</label>'+(work.chronic?'<label class="rn-field">언제부터, 무엇이<input data-w="chronicNote" value="'+esc(work.chronicNote)+'" placeholder="예: 작년 2학기부터 결석과 돌봄 공백이 이어짐"></label>':'')+'<p class="rn-muted">단계는 바뀌지 않습니다. 회의 안건, 의뢰서, AI 요청문에 장기 계획이 필요하다고 들어갑니다.</p></section>'+(planCards?'<section class="rn-card"><div class="rn-cardhead"><h3>영역별 지원계획 (초안)</h3><button type="button" class="rn-btn rn-ghost" data-plan-all>모두 펼치기</button></div><p class="rn-muted">고른 영역마다 시스템이 만든 목표와 할 일입니다. 영역을 누르면 펼쳐지고, 회의에서 확인해 고쳐 쓰세요.</p><div class="rn-plans">'+planCards+'</div></section>':'')
  +'<section class="rn-card"><h3>먼저 맡을 곳</h3>'+chips('lead',LEADS)+'<h3>다음 확인</h3>'+chips('when',WHENS)+icsRow(d)+'</section>'
  +'<details class="rn-card"><summary>메모 남기기 (선택)</summary><label class="rn-field">정한 내용<textarea data-w="decision.text" rows="2" placeholder="학생 이름 없이 적어 주세요">'+esc(d.text||'')+'</textarea></label></details>';
 }
 if(ui.s4==='eco')body=ecoEditor();
 if(ui.s4==='hm')body=hmHtml();
 if(ui.s4==='agency')body='<div class="rn-block rn-persp">'+safe(()=>OYPerspective.render('agency',mapPayload()))+'</div>';
 if(ui.s4==='school')body='<div class="rn-block rn-persp">'+safe(()=>OYPerspective.render('school',mapPayload()))+'</div>';
 return tabbar('s4',items)+body;
}
/* 학맞통 양식(2026-12-21 지훈 5차). 경남교육청 「2026 학생맞춤통합지원 안내서 · 지원 도구 및 양식」의 서식 이름
   (신청서·연계 의뢰서·회의록·학생성장기록지)과 학생맞춤통합지원법 제10~12조를 따라 칸을 잡은 초안이다. 원본 hwp의 칸과 다를 수 있다.
   적은 내용은 실무 기록처럼 이 브라우저 탭에만 남긴다(학생 이름 없이). */
function hmHtml(){
 const L=safe(()=>OYSchoolLink.build(p),null),H=work.hm||{},plans=model.plan.plans.filter(x=>(work.domains||[]).includes(x.domain.i)),pe=i=>(work.planEdits||{})[i]||{};
 const inp=(k,label,ph)=>'<label class="rn-field">'+label+'<input data-w="hm.'+k+'" value="'+esc(H[k]||'')+'" placeholder="'+esc(ph||'')+'"></label>';
 const ta=(k,label,ph,r)=>'<label class="rn-field">'+label+'<textarea data-w="hm.'+k+'" rows="'+(r||2)+'" placeholder="'+esc(ph||'')+'">'+esc(H[k]||'')+'</textarea></label>';
 const chk=(k,label)=>'<label class="rn-check"><input type="checkbox" data-w="hm.'+k+'"'+(H[k]?' checked':'')+'> '+esc(label)+'</label>';
 const sup=(L&&L.supports)||[],supOf=name=>sup.find(x=>x.area===name)||{};
 const sf=model.safety,R=model.R;
 const sheet=(code,title,sub,body)=>'<section class="rn-hm"><header><span class="rn-hmcode">'+code+'</span><h3>'+esc(title)+'</h3><p class="rn-muted">'+esc(sub)+'</p></header>'+body+'</section>';
 const h1=sheet('H-1','학생맞춤통합지원 신청서 (학교용)','담임 등이 학교장에게 지원을 요청할 때 · 법 제10조 ②',
  '<div class="rn-two">'+inp('school','학교 · 학년 반','예: ○○중 2-3')+inp('applicant','신청자 (직위)','예: 담임교사')+'</div><div class="rn-two">'+inp('date','신청일','예: 2026-12-21')+'<label class="rn-field">사례 코드<input data-w="caseCode" value="'+esc(work.caseCode)+'" placeholder="학생 이름 대신"></label></div>'
  +'<h4>지원이 필요한 어려움</h4>'+(L&&L.lawHits&&L.lawHits.length?'<p><b>법 제2조와 맞닿는 부분</b> '+esc(L.lawHits.join(' · '))+'</p>':'')
  +'<ul>'+model.groups.now.concat(model.groups.act,model.groups.watch.filter(n=>p.answers[n-1]>=2)).map(n=>'<li>'+esc(n+'번 '+M.topic(n)+' · '+p.answers[n-1]+'점')+'</li>').join('')+'</ul>'
  +'<p><b>안전 확인</b> '+esc(sf.state==='now'?'안전 신호 있음 · 학맞통 선정을 기다리지 않고 오늘 학교 보호 절차(신고의무 포함)부터':sf.state==='check'?'안전 문항 미상 · 확인 필요':'안전 문항 응답 없음')+'</p>'
  +ta('observed','관찰된 사실 (언제·어디서·얼마나)','진단·원인 추정 없이 본 것만 적습니다',3)
  +'<h4>희망하는 지원 종류 (법 제11조 ①)</h4>'+(sup.length?'<table class="rn-hmt"><thead><tr><th>어려운 영역</th><th>지원 종류</th><th>학교 안 담당</th><th>학교 밖 연계</th></tr></thead><tbody>'+sup.map(x=>'<tr><td>'+esc(x.area)+'</td><td>'+esc(x.kind)+'</td><td>'+esc(x.school)+'</td><td>'+esc(x.outside)+'</td></tr>').join('')+'</tbody></table>':'<p class="rn-muted">2점 이상 영역이 없습니다.</p>')
  +'<h4>학생·보호자 동의 (법 제11조 ③)</h4><div class="rn-checks">'+chk('cStudent','학생 의견 확인')+chk('cCarer','보호자 동의')+chk('cLegal','만 14세 미만 법정대리인 동의 확인')+'</div>');
 const h2=sheet('H-2','학생맞춤통합지원 연계 의뢰서 (학교 → 교육지원청)','학교 안 지원만으로 어려울 때 지역 학생맞춤통합지원센터에 요청 · 법 제8조 ② · 제10조 ④',
  '<p><b>제안 경로</b> '+esc(L?L.head:'')+'</p><h4>요청 사유</h4>'+list((L&&L.reasons)||[],'센터에 요청할 뚜렷한 사유가 없습니다.')
  +ta('already','학교에서 이미 한 지원','예: 담임 상담 2회, Wee클래스 연계 대기')
  +'<h4>요청하는 지원</h4><div class="rn-checks">'+chk('rDx','심층 진단·평가')+chk('rRes','지역 자원 연계')+chk('rMeet','사례회의 참여')+chk('rVisit','가정방문 동행')+'</div>'
  +inp('share','정보 공유 범위','예: 보호자 동의 · 센터와 복지관만'));
 const h3=sheet('H-3','지원계획 · 학생성장기록','지원 목표와 점검을 한 장에 · 법 제12조(지원 계획과 관찰·관리)',
  (plans.length?'<div class="rn-tw"><table class="rn-hmt"><thead><tr><th>영역</th><th>지원 종류</th><th>목표 (3개월)</th><th>할 일</th><th>맡을 사람</th><th>기한</th><th>점검</th></tr></thead><tbody>'+plans.map(x=>'<tr><td>'+esc(x.domain.name)+'</td><td>'+esc(supOf(x.domain.name).kind||'—')+'</td><td>'+esc(x.goal)+'</td><td>'+esc(x.task)+'</td><td>'+esc(pe(x.domain.i).who||'(정하기)')+'</td><td>'+esc(pe(x.domain.i).due||'(정하기)')+'</td><td>'+esc(pe(x.domain.i).check||x.measure)+'</td></tr>').join('')+'</tbody></table></div><p class="rn-muted">맡을 사람·기한·점검은 종합 정리 탭의 영역별 지원계획 칸에서 고치면 여기도 바뀝니다.</p>':'<p class="rn-muted">종합 정리 탭에서 먼저 다룰 영역을 골라 주세요.</p>')
  +'<h4>성장 기록 (점검할 때마다)</h4><div class="rn-tw"><table class="rn-hmt rn-hmlog"><thead><tr><th>날짜</th><th>본 변화 (사실)</th><th>다음 조치</th></tr></thead><tbody>'+[0,1,2,3].map(k=>'<tr><td><input data-w="hm.d'+k+'" value="'+esc(H['d'+k]||'')+'"></td><td><input data-w="hm.c'+k+'" value="'+esc(H['c'+k]||'')+'"></td><td><input data-w="hm.n'+k+'" value="'+esc(H['n'+k]||'')+'"></td></tr>').join('')+'</tbody></table></div>');
 const ag=[...(work.chronic?['6개월 이상 이어진 어려움(실무자 확인)'+(work.chronicNote?': '+work.chronicNote:'')+' · 단기 연계보다 장기 사례관리와 기관 공동 관리를 논의합니다.']:[]),...(R.agenda||[]).map(a=>a&&a.t).filter(Boolean),...model.support.pending].filter((x,i,a)=>a.indexOf(x)===i).slice(0,6);
 const h4=sheet('H-4','학생맞춤통합지원 협의회 회의록','학교 안 논의(법 제11조 ②) · 학교장 선정(제10조 ③) 자료',
  '<div class="rn-two">'+inp('meetDate','회의 일시')+inp('members','참석','예: 교감, 담임, 교육복지사, 상담교사')+'</div><h4>안건 (시스템 제안)</h4>'+list(ag,'안건을 적어 주세요.')
  +ta('decision','결정 사항 (선정 여부 포함)','')+ta('roles','역할 분담','예: 담임 - 관찰기록, 교육복지사 - 복지관 연계')+inp('next','다음 점검일'));
 return '<div id="rnHm"><section class="rn-card rn-explain"><h3>학맞통 양식으로 옮겨 쓰기</h3><p>경남교육청 「2026 학생맞춤통합지원 안내서 · 지원 도구 및 양식」의 서식 이름(신청서, 연계 의뢰서, 회의록, 학생성장기록지)과 학생맞춤통합지원법 제10~12조를 따라 칸을 잡은 초안입니다. 원본 양식의 칸과 다를 수 있으니 소속 교육지원청 양식에 옮겨 쓰세요. 학생 이름은 적지 않습니다.</p><button type="button" class="rn-btn" data-print="rnHm">이 양식 4장 인쇄·PDF</button></section>'+h1+h2+h3+h4+'</div>';
}
/* 오늘 연락처: 위험 종류별로 묶고, 한 줄에 한 곳씩 보인다(2026-12-21 지훈 3차 의견). */
function contactsHtml(){
 const s=model.safety,list2=s.contacts||[];
 if(!list2.length)return '<section class="rn-card"><p class="rn-muted">이 응답에는 오늘 바로 연락할 안전 연락처가 나오지 않았습니다. 지역자원 연계 탭에서 기관을 찾아보세요.</p></section>';
 const tone=h=>/자해|자살/.test(h)?'red':/학대|방임|위해/.test(h)?'amber':/성/.test(h)?'purple':'blue';
 const nums=t=>[...new Set((String(t).match(/\d{2,4}-\d{3,4}-\d{4}|\d{4}-\d{4}|(?<![\d-])1\d{2}(?![\d-])/g)||[]))];
 return '<p class="rn-lead">위험 종류별로 묶었습니다. 지금 위험하면 112·119가 먼저입니다.</p><div class="rn-contacts">'+list2.map(c=>'<section class="rn-cgroup rn-c-'+tone(c.h)+'"><h3>'+esc(c.h)+'</h3><ul>'+(c.rows||[]).map(r=>{
  const parts=String(r.t||'').split(' · ').filter(Boolean),ns=nums((r.b||'')+' '+(r.t||''));
  return '<li><div class="rn-cname">'+esc(r.b)+'</div>'+(parts.length>1?'<ul class="rn-cparts">'+parts.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':parts.length?'<div class="rn-cdesc">'+esc(parts[0])+'</div>':'')+(ns.length?'<div class="rn-ctels">'+ns.map(n=>'<a class="rn-ctel" href="tel:'+esc(n.replace(/-/g,''))+'">전화 '+esc(n)+'</a>').join('')+'</div>':'')+'</li>'}).join('')+'</ul></section>').join('')+'</div>';
}
/* 연계 검토 기록(예전 05단계 '검토 완료·긴급 보호 우선 보류'를 담당자·확인일과 함께 남긴다). 6단계 서식과 ZIP에 들어간다. */
function linkageCard(){
 const L=work.linkage||{},F=window.OYRenewalForms,opts=F?F.LINK_REVIEW:['검토 전','후보 검토 완료','긴급 보호 우선 · 연계 보류'],cur=opts.includes(L.status)?L.status:'검토 전';
 return '<section class="rn-card rn-linkrec"><h3>연계 검토 기록</h3><p class="rn-muted">기관 후보를 살펴본 뒤 표시해 두세요. 후보를 검토했다고 실제 문의·접수·이용이 된 것은 아닙니다. 6단계 진행·점검 기록과 내보내기 파일에 들어갑니다.</p>'
  +'<div class="rn-chips">'+opts.map(o=>'<button type="button" data-lrev="'+esc(o)+'" aria-pressed="'+(o===cur)+'">'+esc(o)+'</button>').join('')+'</div>'
  +'<div class="rn-two"><label class="rn-field">검토한 사람<input data-w="linkage.who" value="'+esc(L.who||'')+'" placeholder="예: 사례관리 담당"></label><label class="rn-field">확인일<input data-w="linkage.date" value="'+esc(L.date||'')+'" placeholder="예: 2026-12-23"></label></div>'
  +'<label class="rn-field">연락한 곳·결과 (선택)<input data-w="linkage.note" value="'+esc(L.note||'')+'" placeholder="예: 청소년상담복지센터 문의, 1월 첫 주 접수 상담"></label></section>';
}
function s5(){
 const items=[['contacts','오늘 연락처'],['map','지역자원 연계'],['school','학교에 전할 것']];fix('s5',items);
 let body='';
 if(ui.s5==='contacts')body=contactsHtml();
 if(ui.s5==='map')body=(work.existing?'<section class="rn-card"><h3>이미 다니는 곳</h3><p><b>'+esc(work.existing)+'</b> · 새 기관보다 먼저 이야기해 보세요.</p></section>':'')
  +'<details class="rn-card rn-dompick"'+((work.domains||[]).length?'':' open')+'><summary>먼저 다룰 영역 ('+((work.domains||[]).length?(work.domains||[]).map(i=>{const x=model.plan.plans.find(z=>z.domain.i===i);return x?x.domain.name:''}).filter(Boolean).join(' · '):'고르지 않음')+') · 바꾸기</summary><p class="rn-muted">4단계 지원계획과 같은 선택입니다. 여기서 바꾸면 4단계 영역별 지원계획과 학맞통 양식도 같이 바뀝니다.</p>'+domPicker()+'</details>'
  +'<div class="rn-cardhead rn-mapbar"><p class="rn-lead">영역별 기관, 지도와 목록, 접수 확인을 여기서 봅니다.</p><span><button type="button" class="rn-btn" data-mapact="printMap">지도·기관 카드 인쇄·PDF</button> <button type="button" class="rn-btn" data-mapact="saveMap">지도 그림 PNG 저장</button></span></div><p class="rn-muted" id="rnMapMsg" role="status"></p><div id="rnMapArea" class="rn-maparea"></div>'+linkageCard();
 if(ui.s5==='school')body='<p class="rn-lead">학교(담임교사·교육복지사)에 전할 내용을 따로 모았습니다.</p><div class="rn-block">'+safe(()=>OYSchoolLink.html(OYSchoolLink.build(p)))+'</div>';
 return tabbar('s5',items)+body;
}
function refRows(txt){
 const lines=txt.split('\n'),head=lines.shift(),foot=lines.pop();
 return '<table class="rn-reftable"><caption>'+esc(head)+'</caption><tbody>'+lines.map(l=>{const k=l.indexOf(': ');return k>0?'<tr'+(l.startsWith('보내기 전 확인')?' class="rn-refgate"':'')+'><th>'+esc(l.slice(0,k))+'</th><td>'+esc(l.slice(k+2))+'</td></tr>':'<tr><td colspan="2">'+esc(l)+'</td></tr>'}).join('')+'</tbody></table><p class="rn-muted">'+esc(foot)+'</p>';
}
/* 궁금한 것 묻기(2026-12-23 지훈 "남은 두 가지도"): 예전 'AI에 묻기' 빠른 답을 모든 단계의 판정 띠에서 연다.
   답은 OYAskModel이 심층분석 해석지(R.deep)와 판정 사슬(R)에서 그대로 가져오며 새 문장을 만들지 않는다.
   AI에 더 묻기 요청문은 서술기록 없이 다시 만든 해석지로 만든다(학생 이름·서술 제외). */
function askAnswer(id,deep){try{const a=OYAskModel.answer(deep||model.R.deep,id,model.R);return a&&a.text?a.text:String(a||'')}catch(e){console.warn(e);return ''}}
function askPop(id){
 if(!window.OYAskModel||!model)return;const A=OYAskModel,f=A.FAQ.find(x=>x.id===id)||A.FAQ[0],txt=askAnswer(f.id);
 pop('궁금한 것 묻기','<p class="rn-muted">이 학생의 결과로 자주 묻는 질문에 바로 답합니다. 답은 3단계 심층분석 해석지에서 가져오며, 판정은 바꾸지 않습니다.</p>'
  +'<div class="rn-chips rn-askq">'+A.FAQ.map(x=>'<button type="button" data-askq="'+x.id+'" aria-pressed="'+(x.id===f.id)+'">'+esc(x.label)+'</button>').join('')+'</div>'
  +'<section class="rn-askans"><div class="rn-cardhead"><h4>'+esc(f.label)+'</h4><button type="button" class="rn-btn" data-copy="rnAskTxt">답 복사</button></div><pre class="rn-pre" id="rnAskTxt">'+esc(txt||'이 질문은 지금 결과로 답할 내용이 없습니다.')+'</pre></section>'
  +'<section class="rn-askai"><h4>AI에 더 묻기</h4><p class="rn-muted">더 궁금한 것을 적으면 위 답과 판정을 붙인 요청문을 만들어 복사합니다. 학생 이름과 서술기록은 넣지 않습니다.</p><label class="rn-field">질문 (선택)<textarea id="rnAskQ" rows="2" data-askid="'+f.id+'" placeholder="예: 보호자 연락이 위험할 때 학교는 무엇부터 하나요?"></textarea></label>'
  +'<p class="rn-aiopen"><button type="button" class="rn-btn rn-primary" data-askai="copy">요청문 복사</button>'+AI_SITES.map(([k,n])=>'<button type="button" class="rn-btn" data-askai="'+k+'">복사하고 '+n+' 열기 ↗</button>').join('')+'</p><p class="rn-muted" id="rnAskMsg" role="status"></p></section>');
}
function askAi(kind){
 const A=window.OYAskModel,q=$('rnAskQ'),msg=$('rnAskMsg');if(!A||!q)return;const say=x=>{if(msg)msg.textContent=x};
 const id=q.dataset.askid,f=A.FAQ.find(x=>x.id===id)||A.FAQ[0];
 let deep=model.R.deep;if(String(p.caseContext||'').trim()){try{deep=M.build({...p,caseContext:''},st()).R.deep}catch(_){}}
 let text='';try{text=A.prompt({r:deep,chain:model.R,sectionTitle:f.label,sectionText:askAnswer(f.id,deep),question:q.value.slice(0,1000)})}catch(e){console.warn(e);say('요청문을 만들지 못했습니다.');return}
 const job=navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject(),site=AI_SITES.find(x=>x[0]===kind);
 if(site)window.open(site[2],'_blank','noopener');
 job.then(()=>say('요청문을 복사했습니다.'+(site?' '+site[1]+' 입력창에 붙여 넣어 주세요.':'')),()=>say('복사하지 못했습니다. 브라우저의 클립보드 권한을 확인해 주세요.'));
}
/* 단계별 그림 고해상도 저장: 화면에 그려진 큰 그림(가계도·생태도, 관점별 그림, 척도 그림 등)마다 저장 단추를 붙인다. */
let figSeq=0;
function figButtons(){
 if(!window.OYRenewalFigures)return;
 document.querySelectorAll('.rn-figsave [data-figsvg]').forEach(x=>{if(!document.querySelector('svg[data-fig="'+x.dataset.figsvg+'"]'))x.parentNode.remove()});
 document.querySelectorAll('.rn-screen svg:not([data-fig])').forEach(svg=>{
  if(svg.closest('#rnFinalBody,button,.rn-verdict,.rn-nav,.rn-figsave'))return;const w=OYRenewalFigures.sizeOf(svg).w;if(w<300){svg.dataset.fig='skip';return}
  const id='f'+(++figSeq);svg.dataset.fig=id;const head=svg.closest('section,details,.rn-card,.rn-block');const h=head&&head.querySelector('h3,h4,summary');
  const name=(svg.getAttribute('aria-label')||(h&&h.textContent)||'그림').replace(/\s+/g,' ').trim().slice(0,40);
  const b=document.createElement('p');b.className='rn-figsave';b.innerHTML='<button type="button" class="rn-popbtn" data-figsvg="'+id+'" data-name="'+esc(name)+'">그림 저장 (PNG)</button>';
  (svg.parentNode&&svg.parentNode.children.length===1&&svg.parentNode.tagName!=='MAIN'?svg.parentNode:svg).after(b);
 });
}
new MutationObserver(()=>{clearTimeout(figButtons.t);figButtons.t=setTimeout(figButtons,200)}).observe(document.body,{childList:true,subtree:true});
/* 6단계 기관 사례회의 회의록(2026-12-25 지훈: 서술기록이 있어야 쓸 수 있게 · 화면·인쇄만).
   입력값은 이 화면의 메모리(meet)에만 둔다. 브라우저 저장·사례 파일·ZIP에 넣지 않는다. */
let meet={};
function meetHtml(){
 const s=safe(()=>M.minutes(p,model.R,st()),false);
 if(!s)return '<p class="rn-muted">회의록을 만들지 못했습니다.</p>';
 if(s.blocked)return '<section class="rn-card rn-meet-block"><h3>서술기록을 먼저 적어 주세요</h3><p>'+esc(s.why)+'</p><p class="rn-muted">사례회의는 척도 점수만이 아니라 학생·보호자·학교가 말한 상황을 함께 읽고 정합니다. 1단계 입력 화면의 서술기록 칸에 학생 이름 없이 상황을 적으면 회의록이 열립니다.</p><button type="button" class="rn-btn rn-primary" data-jump="1">1단계 서술기록 적으러 가기</button></section>';
 const v=k=>esc(meet[k]||''),inp=(k,label,ph)=>'<label class="rn-field">'+label+'<input data-m="'+k+'" value="'+v(k)+'" placeholder="'+esc(ph||'')+'"></label>';
 const ta=(k,label,ph,r)=>'<label class="rn-field">'+label+'<textarea data-m="'+k+'" rows="'+(r||2)+'" placeholder="'+esc(ph||'')+'">'+v(k)+'</textarea></label>';
 const sel=(k,label,opts)=>'<label class="rn-field">'+label+'<select data-m="'+k+'"><option value="">고르기</option>'+opts.map(o=>'<option'+(meet[k]===o?' selected':'')+'>'+esc(o)+'</option>').join('')+'</select></label>';
 const roles=[0,1,2,3].map(k=>{const r=s.roles[k]||{};return '<tr><td><input data-m="rw'+k+'" value="'+v('rw'+k)+'" placeholder="'+esc(r.who||'기관')+'" aria-label="역할 '+(k+1)+' 기관"></td><td><input data-m="rt'+k+'" value="'+v('rt'+k)+'" placeholder="'+esc(r.what||'할 일')+'" aria-label="역할 '+(k+1)+' 할 일"></td><td><input data-m="rd'+k+'" value="'+v('rd'+k)+'" placeholder="예: 1월 2주" aria-label="역할 '+(k+1)+' 기한"></td></tr>'}).join('');
 const tone=s.safety==='now'?'red':s.safety==='check'?'amber':'blue';
 return '<section class="rn-card rn-explain"><h3>기관 사례회의 회의록</h3><p>판정 결과와 안건은 시스템이 채우고, 논의·결정·역할은 회의에서 적습니다. <b>이 화면에서 쓰고 인쇄만 합니다.</b> 새로고침하거나 탭을 닫으면 적은 내용이 지워지고, 사례 파일과 ZIP에도 들어가지 않습니다. 학생 이름과 서술 원문은 적지 않습니다.</p></section>'
  +'<div class="rn-formbar"><button type="button" class="rn-btn rn-primary" data-print="rnMeet">인쇄·PDF 저장</button><button type="button" class="rn-btn" data-copy="rnMeetTxt">글로 복사</button></div>'
  +'<div id="rnMeet" class="rn-meet">'
  +'<section class="rn-card"><h3>1. 회의 정보</h3><div class="rn-two">'+(s.code?'<p class="rn-field">사례 코드<b>'+esc(s.code)+'</b></p>':inp('code','사례 코드 (학생 이름 대신)','예: 2026-세교-07'))+inp('date','일시','예: 2026-12-29 14:00')+'</div><div class="rn-two">'+inp('place','장소','예: 복지관 2층 회의실')+sel('kind','회의 구분',s.kinds)+'</div>'+inp('who','참석 기관·직위','예: 담임교사, 교육복지사, 복지관 사례관리 담당')+inp('writer','작성','예: 복지관 사례관리 담당')+'</section>'
  +'<section class="rn-card"><h3>2. 시스템 정리 <span class="rn-muted">판단은 회의에서 합니다</span></h3><dl class="rn-meet-sum"><dt>지원 우선순위</dt><dd>'+esc(s.tier)+'</dd><dt>개입 수준</dt><dd>'+esc(s.level)+'</dd><dt>안전</dt><dd><span class="rn-badge rn-bd-'+tone+'">'+esc(s.safetyText)+'</span></dd><dt>척도</dt><dd>'+esc(s.profile)+'</dd><dt>서술과 척도</dt><dd>'+esc(s.narr)+'</dd><dt>통합사례관리 제안</dt><dd>'+esc(s.selection.label)+(s.selection.why?' <span class="rn-muted">('+esc(s.selection.why)+')</span>':'')+'</dd></dl></section>'
  +'<section class="rn-card"><h3>3. 안건과 논의</h3><ol class="rn-meet-ag">'+s.agenda.map((a,i)=>'<li data-meet-ag="'+esc(a.k)+'"><p>'+esc(a.t)+'</p>'+ta('a'+i,'논의 내용','사실과 참석자 의견을 나눠 적기')+sel('r'+i,'결과',s.results)+'</li>').join('')+'</ol></section>'
  +'<section class="rn-card"><h3>4. 결정</h3>'+sel('pick','사례 선정',s.picks)+ta('pickWhy','결정 이유','예: 가족·돌봄과 학교생활 두 개입체계가 함께 필요함')+'<p class="rn-muted">통합사례관리 선정 기준: 최소 2개 이상 기관의 전문적 개입이 필요한 경우입니다. 위기 영역이 있으면 2개 이상 기관 공동 개입 대상이고, 학교와 Wee는 하나의 개입체계로 셉니다.</p></section>'
  +'<section class="rn-card"><h3>5. 역할 분담</h3><div class="rn-tw"><table class="rn-hmt rn-meet-roles"><thead><tr><th>기관</th><th>할 일</th><th>기한</th></tr></thead><tbody>'+roles+'</tbody></table></div><p class="rn-muted">흐린 글씨는 시스템 제안입니다. 회의에서 정한 대로 적어 주세요.</p></section>'
  +'<section class="rn-card"><h3>6. 다음 회의</h3><div class="rn-two">'+inp('next','일시','예: 2027-01-26')+inp('nextWhat','그때까지 확인할 것','예: 미상 문항 면담 결과, 첫 상담 접수')+'</div></section>'
  +'</div><pre id="rnMeetTxt" hidden>'+esc(M.minutesText(s,meet))+'</pre>';
}
/* 6단계 사례관리 서식(예전 기관 실무자료를 새 판정 모델에서 바로 만든다). */
/* 6단계 보호자 안내문(2026-12-25, 문구는 지훈 검토 전 초안). 학대·방임 신호가 있으면 만들지 않고 신고·보호 절차를 먼저 보인다. */
function parentHtml(){
 let L;try{L=M.parentLetter(p,model.R,st())}catch(_){L=null}
 if(!L)return '<p class="rn-muted">안내문을 만들지 못했습니다.</p>';
 const intro='<section class="rn-card rn-explain"><h3>보호자 안내문</h3><p>보호자에게 지원을 안내하고 정보 공유 동의를 구하는 쉬운 말 한 장입니다. 점수·단계·문항 번호는 넣지 않습니다. 인쇄해 손으로 채우거나 글로 복사해 쓰세요. 저장되지 않습니다.</p></section>';
 if(L.blocked)return intro+'<section class="rn-card rn-parent-block" role="alert"><h3>이 사례는 보호자 안내문을 쓰지 않습니다</h3><ul>'+L.why.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p><b>보호자에게 먼저 알리면 학생이 더 위험해질 수 있습니다.</b> 신고의무자는 의심만으로도 아동학대 신고(112)를 하고, 학교·기관의 아동학대 대응 담당과 함께 보호 절차를 먼저 진행합니다. 보호자 연락의 때와 방법은 아동보호전문기관·아동학대전담공무원과 정합니다.</p><p><button type="button" class="rn-btn" data-jump="5">5단계 오늘 연락처 보기 →</button></p></section>';
 const pr=work.parent||{};
 return intro+(L.warn.length?'<section class="rn-card rn-parent-warn" role="note"><h3>보내기 전에 확인</h3><ul>'+L.warn.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></section>':'')
  +'<section class="rn-card"><h3>보내는 곳</h3><div class="rn-two"><label class="rn-field">학교·기관 이름<input data-w="parent.org" value="'+esc(pr.org||'')+'" placeholder="예: ○○중학교"></label><label class="rn-field">담당자 (직위)<input data-w="parent.who" value="'+esc(pr.who||'')+'" placeholder="예: 담임교사 ○○○"></label></div><label class="rn-field">학교·기관 연락처<input data-w="parent.tel" value="'+esc(pr.tel||'')+'" placeholder="예: 031-000-0000 (학교 대표번호)"></label><p class="rn-muted">받는 곳은 1단계 기관 의뢰서의 「받는 곳」, 없으면 4단계 「먼저 맡을 곳」을 씁니다. 학생 이름은 인쇄한 종이에 손으로 적습니다.</p></section>'
  +'<div class="rn-formbar"><button type="button" class="rn-btn rn-primary" data-print="rnParent">인쇄·PDF 저장</button><button type="button" class="rn-btn" data-copy="rnParentTxt">글로 복사</button></div>'
  +'<section class="rn-card rn-form rn-parent" id="rnParent"><pre class="rn-parent-text" id="rnParentTxt">'+esc(L.text)+'</pre></section>';
}
function formsHtml(){
 const F=window.OYRenewalForms;if(!F)return '<p class="rn-muted">서식을 불러오지 못했습니다. 새로고침해 주세요.</p>';
 const kind=F.KINDS.some(k=>k[0]===ui.s6f)?ui.s6f:'assess',f=safe(()=>F.build(kind,p,model,st()),null);
 return '<section class="rn-card rn-explain"><h3>사례관리 서식</h3><p>2~5단계 결과와 4·5단계에 적은 칸으로 복지관 사례관리 서식 초안을 만듭니다. 빈 칸은 "(적어 주세요)"로 남고, 인쇄한 뒤 손으로 채워도 됩니다. 학생 이름과 서술기록은 들어가지 않습니다.</p>'
  +'<div class="rn-chips">'+F.KINDS.map(([k,n])=>'<button type="button" data-form="'+k+'" aria-pressed="'+(k===kind)+'">'+esc(n)+'</button>').join('')+'</div><p class="rn-muted">통합 사례보고서는 옆 탭 최종보고서(A4 2쪽)를 씁니다.</p></section>'
  +(f?'<div class="rn-formbar"><button type="button" class="rn-btn rn-primary" data-print="rnForm">인쇄·PDF 저장</button><button type="button" class="rn-btn" data-copy="rnFormTxt">글로 복사</button></div><section class="rn-card rn-form" id="rnForm">'+F.html(f)+'</section><pre id="rnFormTxt" hidden>'+esc(F.text(f))+'</pre>':'<p class="rn-muted">서식을 만들지 못했습니다.</p>');
}
const AI_SITES=[['chatgpt','ChatGPT','https://chatgpt.com/'],['claude','Claude','https://claude.ai/new'],['gemini','Gemini','https://gemini.google.com/app']];
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'});
function dl(name,blob){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)}
function aiNow(){const pur=M.AI_PURPOSE[work.aiPurpose]?work.aiPurpose:'plan';return M.aiPrompt(p,model.R,{includeNarrative:false,purpose:pur,state:st()})}
function exportFiles(){
 const F=window.OYRenewalForms,s=st(),day=today();
 return F.files(p,model,s,{day,referral:M.referral(p,model.R,s),ai:aiNow(),json:JSON.stringify(M.exportState(p,{...work,savedAt:new Date().toISOString()}),null,2)});
}
function fileName(ext){const c=String(work.caseCode||'').trim().replace(/[^\w\-가-힣]+/g,'-').slice(0,40);return 'OY-RALS-'+(c||'case')+'-'+today()+'.'+ext}
function s6(){
 const items=[['refer','기관 의뢰서'],['role','역할별 한 장'],['forms','사례관리 서식'],['meet','사례회의 회의록'],['parent','보호자 안내문'],['final','최종보고서'],['ai','AI 요청문'],['file','내보내기']];fix('s6',items);
 const sp=model.support,role=ROLE_KEYS.includes(work.role)?work.role:'teacher';
 let body='';
 if(ui.s6==='refer'){
  const tiers=M.NAMES.map((x,i)=>'<option value="'+(i+1)+'단계 '+x+'"'+(work.finalTier===(i+1)+'단계 '+x?' selected':'')+'>'+(i+1)+'단계 '+x+'</option>').join('');
  const ref=M.referral(p,model.R,st());
  const ext=work.referMode==='external';
  body='<section class="rn-card rn-explain"><h3>의뢰서는 무엇인가요?</h3><p>이 학생을 다른 팀이나 기관에 맡기거나 함께 지원해 달라고 부탁할 때 보내는 한 장 요약입니다. 아래 칸 몇 개만 채우면 표가 완성되고, 복사해서 공문·메일·메신저에 붙여 보내면 됩니다. 학생 이름과 서술기록은 들어가지 않습니다.</p>'
  +'<div class="rn-chips rn-rmode"><button type="button" data-rmode="internal" aria-pressed="'+(!ext)+'">내부 연계 (같은 기관 안)</button><button type="button" data-rmode="external" aria-pressed="'+ext+'">외부 의뢰 (다른 기관)</button></div>'
  +'<p class="rn-muted">'+(ext?'외부 의뢰서는 꼭 필요한 정보만 담습니다. 평가자·검토자 기록과 내부 담당 배정은 빠지고, 동의를 확인하기 전이면 맨 위에 확인 줄이 붙습니다.':'내부 연계는 같은 기관의 다른 팀(예: 사례관리팀, 아동청소년팀)에 넘길 때 씁니다. 판정 기록과 먼저 맡을 곳이 함께 들어갑니다.')+'</p></section>'
  +'<section class="rn-card"><h3>1. 받는 곳과 요청</h3><div class="rn-two"><label class="rn-field">'+(ext?'받는 기관':'받는 팀')+'<input data-w="referTo" value="'+esc(work.referTo)+'" placeholder="'+(ext?'예: 오산시청소년상담복지센터':'예: 복지관 사례관리팀')+'"></label><label class="rn-field">사례 코드 (학생 이름 대신)<input data-w="caseCode" value="'+esc(work.caseCode)+'" placeholder="예: 2026-세교-07"></label></div><label class="rn-field">부탁할 일<input data-w="referAsk" value="'+esc(work.referAsk)+'" placeholder="예: 개인상담 연계, 가정방문 동행"></label>'+(model.safety.state==='now'?'<label class="rn-field">안전 확인 결과<input data-w="safetyDone" value="'+esc(work.safetyDone)+'" placeholder="누가 언제 확인했는지"></label>':'')+''+(ext?'<label class="rn-check"><input type="checkbox" data-w="consentOk"'+(work.consentOk?' checked':'')+'> 학생·보호자 정보 공유 동의를 확인했어요 (만 14세 미만은 법정대리인)</label>':'')+'<label class="rn-field">'+(ext?'정보 공유 동의 범위':'내부 공유 범위 (선택)')+'<input data-w="consent" value="'+esc(work.consent)+'" placeholder="'+(ext?'예: 보호자 동의 · 학교와 상담센터만':'예: 사례관리팀만')+'"></label></section>'
  +'<section class="rn-card"><h3>2. 실무자 확인 판정</h3><p>시스템 판정: <b>'+esc(sp.title)+'</b></p><label class="rn-field">실무자 확인<select data-w="finalTier"><option value="">시스템 판정과 같음</option>'+tiers+'</select></label>'+(work.finalTier?'<label class="rn-field">다르게 본 이유 (필수)<textarea data-w="finalWhy" rows="2" placeholder="예: 면담에서 현재 안전 확인됨, 보호자 협조">'+esc(work.finalWhy)+'</textarea></label>':'')+'<h4>판정 기록</h4><div class="rn-two"><label class="rn-field">평가자 (직위)<input data-w="judge.by" value="'+esc(work.judge.by)+'" placeholder="예: 담임교사"></label><label class="rn-field">검토자 (직위)<input data-w="judge.reviewer" value="'+esc(work.judge.reviewer)+'" placeholder="예: 교육복지사"></label></div><div class="rn-two"><label class="rn-field">판정일<input data-w="judge.date" value="'+esc(work.judge.date)+'" placeholder="예: 2026-12-21"></label><label class="rn-field">사례회의 결정<input data-w="judge.meeting" value="'+esc(work.judge.meeting)+'" placeholder="예: 집중 사례관리로 선정"></label></div></section>'
  +'<section class="rn-card"><h3>3. 보낼 의뢰서</h3><div id="rnRefView">'+refRows(ref)+'</div><pre class="rn-pre" id="rnRef" hidden>'+esc(ref)+'</pre><button type="button" class="rn-btn rn-primary" data-copy="rnRef">의뢰서 복사</button></section>';
 }
 if(ui.s6==='role')body='<section class="rn-card" id="rnRole"><h3>역할별 한 장</h3><p class="rn-muted">회의에서 역할마다 나눠 볼 한 장입니다.</p><div class="rn-tabs">'+ROLE_KEYS.filter(k=>OYOnePage.SCOPE&&OYOnePage.SCOPE[k]).map(k=>'<button type="button" data-role="'+k+'" aria-pressed="'+(k===role)+'">'+esc(roleName(k))+'</button>').join('')+'</div>'+safe(()=>OYOnePage.html(OYOnePage.model(p,role),role))+'</section>';
 if(ui.s6==='final')body='<section class="rn-card" id="rnFinal"><div class="rn-cardhead"><h3>최종보고서 (A4 2쪽)</h3><button type="button" class="rn-btn rn-primary" data-final-print>인쇄·PDF 저장</button></div><p class="rn-muted">위 항목을 누르면 그 부분으로 내려갑니다. 휴대폰에서는 읽기 좋게 한 줄로 보이고, 인쇄는 A4 2쪽으로 나옵니다.</p><div id="rnFinalBody"></div></section>';
 if(ui.s6==='ai'){const pur=M.AI_PURPOSE[work.aiPurpose]?work.aiPurpose:'plan',ai=M.aiPrompt(p,model.R,{includeNarrative:!!work.aiNarr,purpose:pur,state:st()});
  const rptCard=pur==='report'?'<section class="rn-card rn-rpt"><h3>사례보고서에 넣을 확인 정보 (선택)</h3><p class="rn-muted">복지관 원양식 칸을 채울 때 쓰는 자료입니다. 아는 것만 적으면 요청문에 바로 들어가고, 빈 칸은 AI가 "확인 필요"로 남깁니다. 이 칸은 저장되지 않고, 이름·연락처·주소는 적지 않습니다. 가계도·생태도 칸과 4단계 지원계획 칸에 적은 내용도 함께 들어갑니다.</p><div class="rn-rptgrid">'+M.RPT_FIELDS.map(([k,t])=>'<label class="rn-field">'+esc(t)+'<textarea data-rpt="'+k+'" rows="2">'+esc(rpt[k]||'')+'</textarea></label>').join('')+'</div></section>':'';
  body='<section class="rn-card"><h3>1. 무엇을 받을까요?</h3><div class="rn-chips">'+Object.keys(M.AI_PURPOSE).map(k=>'<button type="button" data-aip="'+k+'" aria-pressed="'+(k===pur)+'">'+esc(M.AI_PURPOSE[k].name)+'</button>').join('')+'</div><p class="rn-muted">요청문에는 판정 값, 영역별 합계, 1~4점·미상 문항, 고른 강점, 지킬 규칙, 답 모양(제목과 표)이 들어갑니다. 학생 이름은 들어가지 않고, 서술기록은 고른 경우에만 넣습니다.</p><label class="rn-check"><input type="checkbox" data-w="aiNarr"'+(work.aiNarr?' checked':'')+'> 서술기록도 넣기 (기관 AI 사용 규정 확인)</label></section>'+rptCard
  +'<section class="rn-card"><div class="rn-cardhead"><h3>2. 요청문 복사</h3><button type="button" class="rn-btn rn-primary" data-copy="rnAi">요청문 복사</button></div><p class="rn-aiopen"><span class="rn-muted">복사하고 바로 열기</span>'+AI_SITES.map(([k,n])=>'<button type="button" class="rn-btn" data-aiopen="'+k+'">'+n+' ↗</button>').join('')+'</p><p class="rn-muted" id="rnAiOpenMsg" role="status"></p><pre class="rn-pre" id="rnAi">'+esc(ai)+'</pre></section>'
  +'<section class="rn-card"><h3>3. AI 답 붙여넣기</h3><p class="rn-muted">ChatGPT·Gemini·Claude 등에서 받은 답을 붙여 넣으면 표와 제목을 정리해 보여 주고, 화면 판정과 다른 단계가 있는지 살펴봅니다. 저장되지 않습니다.</p><textarea id="rnAiIn" rows="6" placeholder="AI 답을 여기에 붙여 넣으세요">'+esc(aiAnswer)+'</textarea><div id="rnAiOut"></div></section>';}
 if(ui.s6==='forms')body=formsHtml();
 if(ui.s6==='parent')body=parentHtml();
 if(ui.s6==='meet')body=meetHtml();
 if(ui.s6==='file')body='<section class="rn-card"><h3>한 번에 보관 (ZIP)</h3><p class="rn-muted">사례사정지·서비스계획서·사례회의 안건·진행·점검 기록·종결·사후 점검표(HTML), 기관 의뢰서, AI 요청문, 25문항 응답(CSV), 다시 불러올 JSON을 한 파일로 내려받습니다. 학생 이름과 서술기록은 넣지 않습니다.</p><button type="button" class="rn-btn rn-primary" id="rnZip">ZIP 내려받기</button></section>'
  +'<section class="rn-card"><h3>글자만 (TXT)</h3><p class="rn-muted">서식 다섯 가지와 의뢰서를 글자만 담은 파일 하나로 내려받습니다. 메일이나 기관 문서에 붙여 쓰기 좋습니다.</p><button type="button" class="rn-btn" id="rnTxt">결과 TXT 내려받기</button></section>'
  +'<section class="rn-card"><h3>다시 불러오기용 (JSON)</h3><p class="rn-muted">문항 응답과 실무 기록을 JSON으로 내려받습니다. 서술기록과 학생 이름은 넣지 않습니다.</p><button type="button" class="rn-btn" id="rnJson">JSON 내려받기</button></section><p class="rn-muted" id="rnFileMsg" role="status"></p>';
 return tabbar('s6',items)+body;
}

/* 최종보고서: 쪽 채우기(fill)를 거쳐야 1·2쪽 보조 블록이 겹치지 않는다(2026-12-21 검수 1번). 좁은 화면은 읽기용 한 줄 보기. */
const narrow=()=>matchMedia('(max-width: 720px)').matches;
function renderFinal(){
 const host=$('rnFinalBody');if(!host||!window.OYFinalReport)return;
 let k;try{k=OYFinalReport.model(p,{})}catch(e){console.warn(e);host.innerHTML='<p class="rn-muted">보고서를 만들지 못했습니다.</p>';return}
 if(narrow()){host.className='ofr-pages ofr-read';host.innerHTML=OYFinalReport.readHtml(k)}
 else{host.className='ofr-pages rn-sheets';host.innerHTML=OYFinalReport.sheetsHtml(k);try{OYFinalReport.fill(host)}catch(e){console.warn(e)}fitSheets(host)}
 relabel(host);reportToc(host);
}
function fitSheets(host){
 const w=Math.min(host.clientWidth||794,900),sc=w/794;
 host.querySelectorAll('.ofr-sheet-box').forEach(b=>{b.style.width=w+'px';b.style.height=(1123*sc)+'px';const x=b.querySelector('.ofr-scale');if(x)x.style.transform='scale('+sc+')'});
}
addEventListener('resize',()=>{if(screen===6&&ui.s6==='final'&&p){clearTimeout(fitSheets.t);fitSheets.t=setTimeout(renderFinal,250)}});
function printFinal(){
 if(!p||!window.OYFinalReport)return;const old=$('ofr-print-root');if(old)old.remove();
 const box=document.createElement('section');box.id='ofr-print-root';box.className='ofr-print';box.innerHTML=OYFinalReport.sheetsHtml(OYFinalReport.model(p,{}));
 document.body.append(box);try{OYFinalReport.fill(box)}catch(_){}relabel(box);document.body.classList.add('ofr-printing');
 const done=()=>{box.remove();document.body.classList.remove('ofr-printing');removeEventListener('afterprint',done)};addEventListener('afterprint',done);try{window.print()}catch(_){done()}
}
/* 한 구역만 인쇄(학맞통 양식 등) */
function printPart(id){
 const el=$(id);if(!el)return;const box=document.createElement('section');box.id='rn-print-root';box.innerHTML=el.innerHTML;
 /* 입력한 값은 복사본의 속성에 없으므로 원본 칸에서 읽는다(2026-12-25: 회의록·학맞통 양식에 친 글이 인쇄에 빠지던 문제). */
 const src=[...el.querySelectorAll('input,textarea,select')];
 box.querySelectorAll('input,textarea,select').forEach((x,i)=>{const o=src[i]||x;const v=o.type==='checkbox'?(o.checked?'☑':'☐'):o.tagName==='SELECT'?(o.value?o.options[o.selectedIndex].text:''):o.value;const sp=document.createElement('span');sp.className='rn-pv';sp.textContent=v||' ';x.replaceWith(sp)});
 box.querySelectorAll('[data-print]').forEach(x=>x.remove());document.body.append(box);document.body.classList.add('rn-printing');
 const done=()=>{box.remove();document.body.classList.remove('rn-printing');removeEventListener('afterprint',done)};addEventListener('afterprint',done);try{window.print()}catch(_){done()}
}
/* AI 답을 읽기 좋게: 제목·표·목록만 다루는 작은 변환(HTML은 모두 글자로 바꾼다). */
function md(t){
 const lines=String(t||'').replace(/\r/g,'').split('\n'),out=[];let i=0;
 const inl=x=>esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
 while(i<lines.length){const l=lines[i].trim();
  if(!l){i++;continue}
  if(/^\|/.test(l)){const rows=[];while(i<lines.length&&/^\|/.test(lines[i].trim())){const r=lines[i].trim();if(!/^\|[\s:|-]+\|$/.test(r))rows.push(r.replace(/^\||\|$/g,'').split('|').map(c=>c.trim()));i++}
   out.push('<div class="rn-tw"><table class="rn-hmt">'+rows.map((r,k)=>'<tr>'+r.map(c=>k?'<td>'+inl(c)+'</td>':'<th>'+inl(c)+'</th>').join('')+'</tr>').join('')+'</table></div>');continue}
  if(/^#{1,4}\s/.test(l)){out.push('<h4>'+inl(l.replace(/^#+\s*/,''))+'</h4>');i++;continue}
  if(/^([-*•]|\d+[.)])\s/.test(l)){const it=[];while(i<lines.length&&/^([-*•]|\d+[.)])\s/.test(lines[i].trim())){it.push('<li>'+inl(lines[i].trim().replace(/^([-*•]|\d+[.)])\s/,''))+'</li>');i++}out.push('<ul>'+it.join('')+'</ul>');continue}
  out.push('<p>'+inl(l)+'</p>');i++}
 return out.join('');
}
function aiShow(){
 const o=$('rnAiOut');if(!o)return;if(!aiAnswer.trim()){o.innerHTML='';return}
 const w=M.aiCheck(aiAnswer,model.R,{purpose:work.aiPurpose,state:st()});
 o.innerHTML=(w.length?'<div class="rn-warn">'+w.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div>':'')+'<article class="rn-aiout"><p class="rn-muted">AI가 쓴 초안입니다. 실무자가 확인하기 전에는 기록·의뢰에 그대로 쓰지 않습니다.</p>'+md(aiAnswer)+'</article>';
}
/* ---------- 입력 반영 ---------- */
const setPath=(path,val)=>{const k=path.split('.');if(k.length===2)work[k[0]]={...work[k[0]],[k[1]]:val};else work[k[0]]=val};
document.addEventListener('change',e=>{
 const t=e.target;if(!p||!t.closest('.rn-screen'))return;
 if(t.dataset.dom!=null){const i=+t.dataset.dom,set=new Set(work.domains||[]);t.checked?set.add(i):set.delete(i);work.domains=[...set];save();dropMap();if(screen===5||screen===4){const keep=!!t.closest('details.rn-dompick[open]');render(screen);if(keep){const d=document.querySelector('.rn-dompick');if(d)d.open=true}}return}
 if(t.dataset.link){const L={...(work.links[t.dataset.link]||{})};L[t.dataset.lk]=t.dataset.lk==='status'?(+t.value<0?undefined:+t.value):t.value;work.links={...work.links,[t.dataset.link]:L};save();return}
 if(t.dataset.pe){const [i,k]=t.dataset.pe.split('.');work.planEdits={...work.planEdits,[i]:{...(work.planEdits[i]||{}),[k]:t.value}};save();const bd=document.querySelector('details.rn-plan[data-plan="'+i+'"] summary .rn-badge'),e=work.planEdits[i]||{},f=!!(e.who||e.due||e.check);if(bd){bd.className='rn-badge '+(f?'rn-bd-blue':'rn-bd-gray');bd.textContent=f?(e.who||'맡을 사람 미정')+(e.due?' · '+e.due:''):'맡을 사람·기한 미정'}return}
 if(t.dataset.m!=null){meet[t.dataset.m]=t.value.slice(0,2000);const pre=$('rnMeetTxt');if(pre){const ms=safe(()=>M.minutes(p,model.R,st()),false);if(ms)pre.textContent=M.minutesText(ms,meet)}return}
 if(t.dataset.ecometa){ecoMeta[t.dataset.ecometa]=t.value;ecoDraw();return}
 if(t.dataset.eco){const [i,k]=t.dataset.eco.split('.'),n=ecoSeed()[+i];if(n){if(k==='ok')n.status=t.checked?'실무자 확인':'관계 언급·미확인';else if(k==='cohabit')n.cohabit=t.checked;else if(k==='dead')n.event=t.checked?'사망':'';else n[k]=t.value;ecoDraw()}return}
 if(t.dataset.w){setPath(t.dataset.w,t.type==='checkbox'?t.checked:t.value);save();if(screen===4&&t.dataset.w==='chronic'){render(4);return}if(screen===6&&['finalTier','aiNarr'].includes(t.dataset.w))render(6);else if(screen===6&&$('rnRef')){const r=M.referral(p,model.R,st());$('rnRef').textContent=r;$('rnRefView').innerHTML=refRows(r)}return}
 if(t.id==='rnExisting'){work.existing=t.value.trim();save();render(2)}
});
document.addEventListener('input',e=>{const t=e.target;
 if(p&&t.dataset&&t.dataset.m!=null){meet[t.dataset.m]=t.value.slice(0,2000);const pre=$('rnMeetTxt');if(pre){const ms=safe(()=>M.minutes(p,model.R,st()),false);if(ms)pre.textContent=M.minutesText(ms,meet)}return}
 if(t.dataset&&t.dataset.rpt){rpt[t.dataset.rpt]=t.value.slice(0,1500);clearTimeout(aiShow.r);aiShow.r=setTimeout(()=>{const pre=$('rnAi');if(pre&&model){const pur=M.AI_PURPOSE[work.aiPurpose]?work.aiPurpose:'plan';pre.textContent=M.aiPrompt(p,model.R,{includeNarrative:!!work.aiNarr,purpose:pur,state:st()});aiShow()}},300);return}
 if(t.id==='rnAiIn'){aiAnswer=t.value.slice(0,30000);clearTimeout(aiShow.t);aiShow.t=setTimeout(aiShow,200);return}
 if(p&&t.dataset&&t.dataset.pe&&t.tagName==='INPUT'){const [i,k]=t.dataset.pe.split('.');work.planEdits={...work.planEdits,[i]:{...(work.planEdits[i]||{}),[k]:t.value}};save();return}
 if(p&&t.dataset&&t.dataset.w&&t.tagName!=='SELECT'&&t.type!=='checkbox'){setPath(t.dataset.w,t.value);save();if(screen===6&&$('rnParentTxt')){try{$('rnParentTxt').textContent=M.parentLetter(p,model.R,st()).text}catch(_){}}if(screen===6&&$('rnRef')){const r=M.referral(p,model.R,st());$('rnRef').textContent=r;$('rnRefView').innerHTML=refRows(r)}}});
document.addEventListener('click',e=>{
 if(e.target.closest('[data-parent-go]')&&p){ui.s6='parent';go(6);return}
 const pa=e.target.closest('[data-plan-all]');if(pa){const ds=[...document.querySelectorAll('#rnS4 details.rn-plan')],open=!ds.every(d=>d.open);ds.forEach(d=>d.open=open);pa.textContent=open?'모두 접기':'모두 펼치기';return}
 const dr=e.target.closest('[data-draft]');if(dr){let d=null;try{d=frame.contentDocument}catch(_){}const b=d&&d.querySelector(dr.dataset.draft==='restore'?'[data-oy-draft-restore]':'[data-oy-draft-discard]');if(b)b.click();const host=$('rnDraft');if(host)host.remove();setTimeout(()=>{progress();if(dr.dataset.draft==='restore')toFirstOpen()},350);return}
 const la=e.target.closest('a[href^="scale-library.html"]');if(la&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();openLib();return}
 if(e.target.closest('#rnLegacy')){openLegacy();return}
 if(e.target.closest('#rnQuickBtn')){openQuick();return}
 if(e.target.closest('#rnGuideBtn')){guidePop();return}
 const rm=e.target.closest('[data-rmode]');if(rm&&p){work.referMode=rm.dataset.rmode==='external'?'external':'internal';save();render(screen);return}
 /* 탭·장을 바꾸면 화면 맨 위로(새 탭 첫머리가 고정 머리글에 가리지 않게, 2026-12-21 검수 12번) */
 const tb=e.target.closest('[data-tab]');if(tb&&p){ui[tb.dataset.tab]=tb.dataset.tv;render(screen);window.scrollTo({top:0,behavior:'instant'});return}
 const ch2=e.target.closest('[data-chap]');if(ch2&&p){ui[ch2.dataset.chap]=+ch2.dataset.ci;render(screen);window.scrollTo({top:0,behavior:'instant'});return}
 const ea=e.target.closest('[data-eco-add]');if(ea&&p){const k=ea.dataset.ecoAdd;if(k==='free')ecoAdd($('rnEcoKind').value,$('rnEcoLabel').value,'기타',$('rnEcoStr').value);else ecoAdd(k,ea.dataset.v,ea.dataset.sec);return}
 const ed=e.target.closest('[data-eco-del]');if(ed&&p){ecoSeed().splice(+ed.dataset.ecoDel,1);render(4);return}
 if(e.target.closest('[data-ask]')&&p){askPop('first');return}
 const aq=e.target.closest('[data-askq]');if(aq&&p){askPop(aq.dataset.askq);return}
 const aa=e.target.closest('[data-askai]');if(aa&&p){askAi(aa.dataset.askai);return}
 if(e.target.closest('[data-figbars]')&&p){const F=window.OYRenewalFigures;if(F)F.png(F.barsSvg(model.bars,{title:'영역별 응답 · OY-RALS',sub:'지원 우선순위 '+model.support.title+' · '+model.support.level}),'OY-RALS-영역별-응답');return}
 const fg=e.target.closest('[data-figsvg]');if(fg){const F=window.OYRenewalFigures,svg=document.querySelector('svg[data-fig="'+fg.dataset.figsvg+'"]');if(F&&svg){fg.disabled=true;F.png(svg,'OY-RALS-'+(fg.dataset.name||'그림')).then(ok=>{fg.disabled=false;fg.textContent=ok?'저장했습니다 · 다시 저장':'저장하지 못했습니다 · 다시 시도'})}return}
 const ap=e.target.closest('[data-aip]');if(ap&&p){work.aiPurpose=ap.dataset.aip;save();render(6);return}
 if(e.target.closest('[data-final-print]')){printFinal();return}
 const ma=e.target.closest('[data-mapact]');if(ma){let b=null;try{b=mapFrame&&mapFrame.contentDocument&&mapFrame.contentDocument.getElementById(ma.dataset.mapact)}catch(_){}if(b)b.click();else{const m=$('rnMapMsg');if(m)m.textContent='지도가 아직 열리지 않았습니다. 지도가 보인 뒤 다시 눌러 주세요.'}return}
 const pr=e.target.closest('[data-print]');if(pr){printPart(pr.dataset.print);return}
 const er=e.target.closest('.rn-eref');if(er&&p){refPop(er.dataset.ref,'','');return}
 const ir=e.target.closest('.rn-iref');if(ir&&p){itemPop(+ir.dataset.item);return}
 const lr=e.target.closest('.rn-lref');if(lr&&p){lawPop(+lr.dataset.law);return}
 const rf=e.target.closest('a.oxl-ref');if(rf&&p&&rf.closest('.rn-screen')){e.preventDefault();refPop(rf.dataset.ref||'',rf.getAttribute('href'),rf.title);return}
 const pb=e.target.closest('[data-pop]');if(pb&&p&&POPS[pb.dataset.pop]){const [t,f]=POPS[pb.dataset.pop];pop(t,f());return}
 if(e.target.closest('[data-dlg-close]')){const d=$('rnDlg');if(d){if(d.close)d.close();else d.removeAttribute('open')}return}
 if(e.target.closest('[data-ics]')&&p){const msg=$('rnIcsMsg');try{const t=M.ics(p,model.R,st());if(!t)throw Error('no');dl(fileName('ics'),new Blob([t],{type:'text/calendar;charset=utf-8'}));if(msg)msg.textContent='달력 파일을 내려받았습니다. 파일을 열면 기기 달력에 추가됩니다.'}catch(_){if(msg)msg.textContent='달력 파일을 만들지 못했습니다. 다음 확인 때를 다시 골라 주세요.'}return}
 if(e.target.closest('[data-brief]')&&p){work.brief=briefMode()?'full':'brief';save();render(2);const b=document.querySelector('[data-brief]');if(b)b.focus();return}
 const ug=e.target.closest('[data-unk-go]');if(ug){const n=+ug.dataset.unkGo;go(1);setTimeout(()=>{try{const el=frame.contentDocument.getElementById('qi'+(n-1));if(el){const hh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rn-head-h'))||110;window.scrollTo({top:Math.max(0,frame.getBoundingClientRect().top+window.scrollY+el.getBoundingClientRect().top-hh-12),behavior:'smooth'});const r=el.querySelector('input[type=radio]');if(r)r.focus({preventScroll:true})}}catch(_){}},60);return}
 const sg=e.target.closest('[data-str-go]');if(sg){go(1);setTimeout(()=>{try{const el=frame.contentDocument.getElementById('oyStrengths');if(el){const hh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rn-head-h'))||110;window.scrollTo({top:Math.max(0,frame.getBoundingClientRect().top+window.scrollY+el.getBoundingClientRect().top-hh-12),behavior:'smooth'})}}catch(_){}},60);return}
 const j=e.target.closest('[data-jump]');if(j){go(+j.dataset.jump);return}
 const ch=e.target.closest('[data-chip]');if(ch&&p){const k=ch.dataset.chip,v=ch.dataset.v;work.decision={...work.decision,[k]:work.decision[k]===v?'':v};save();render(4);return}
 const r=e.target.closest('[data-role]');if(r){work.role=r.dataset.role;save();render(6);return}
 const fm=e.target.closest('[data-form]');if(fm&&p){ui.s6f=fm.dataset.form;render(6);return}
 const lv=e.target.closest('[data-lrev]');if(lv&&p){work.linkage={...(work.linkage||{}),status:lv.dataset.lrev};save();lv.parentNode.querySelectorAll('[data-lrev]').forEach(b=>b.setAttribute('aria-pressed',String(b===lv)));if(mapFrame)try{send({...mapPayload()},mapFrame)}catch(_){}return}
 const ao=e.target.closest('[data-aiopen]');if(ao&&p){const site=AI_SITES.find(x=>x[0]===ao.dataset.aiopen),pre=$('rnAi'),msg=$('rnAiOpenMsg');if(!site||!pre)return;
  /* 복사를 먼저 시작하고(이 창에 초점이 있을 때), 새 창은 누른 그 순간에 연다(팝업 차단 방지). */
  const say=x=>{if(msg)msg.textContent=x},job=navigator.clipboard?navigator.clipboard.writeText(pre.textContent):Promise.reject();
  window.open(site[2],'_blank','noopener');
  job.then(()=>say('요청문을 복사했습니다. '+site[1]+' 입력창에 붙여 넣어 주세요.'),()=>say('복사하지 못했습니다. 위 "요청문 복사"를 누르거나 글을 길게 눌러 복사해 주세요.'));return}
 if(e.target.id==='rnZip'&&p){const msg=$('rnFileMsg');try{if(!window.YouthBundle||!window.OYRenewalForms)throw Error('no');dl(fileName('zip'),new Blob([YouthBundle.zip(exportFiles())],{type:'application/zip'}));if(msg)msg.textContent='ZIP을 내려받았습니다. 기관 보관 규정에 맞춰 보관해 주세요.'}catch(err){console.warn(err);if(msg)msg.textContent='ZIP을 만들지 못했습니다. TXT나 JSON으로 내려받아 주세요.'}return}
 if(e.target.id==='rnTxt'&&p){const msg=$('rnFileMsg');try{const s=st();dl(fileName('txt'),new Blob(['\ufeff'+OYRenewalForms.summaryText(p,model,s,{day:today(),referral:M.referral(p,model.R,s)})],{type:'text/plain;charset=utf-8'}));if(msg)msg.textContent='결과 TXT를 내려받았습니다.'}catch(err){console.warn(err);if(msg)msg.textContent='TXT를 만들지 못했습니다.'}return}
 const c=e.target.closest('[data-copy]');if(c){const txt=$(c.dataset.copy).textContent;(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>{c.textContent='복사했습니다'},()=>{c.textContent='복사하지 못했습니다. 글을 길게 눌러 복사해 주세요'});return}
 if(e.target.id==='rnJson'){const data=M.exportState(p,{...work,savedAt:new Date().toISOString()});const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='oy-rals-renewal-'+(work.caseCode||'case')+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
});

/* ---------- 글자 크기·고대비 ---------- */
const root=document.documentElement;
const applyView=()=>{let v={};try{v=JSON.parse(localStorage.getItem('oy-renewal-view')||'{}')}catch(_){}root.dataset.rnSize=v.size||'m';root.dataset.rnContrast=v.contrast?'1':'0';
 $('rnView').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.size?b.dataset.size===root.dataset.rnSize:!!v.contrast)));
 headH();frameZoom()};
/* 글자 크기(가+·가++)를 불러온 평가 화면·자원 지도에도 같은 비율로 적용한다(2026-12-22 지훈 '글자크기 살펴보기'). */
function frameZoom(){const z={l:'1.12',xl:'1.25'}[document.documentElement.dataset.rnSize]||'';for(const f of [frame,mapFrame]){try{const d=f&&f.contentDocument;if(d&&d.documentElement){if(z)d.documentElement.style.setProperty('zoom',z);else d.documentElement.style.removeProperty('zoom')}}catch(_){}}}
$('rnView').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;let v={};try{v=JSON.parse(localStorage.getItem('oy-renewal-view')||'{}')}catch(_){}
 if(b.dataset.size)v.size=b.dataset.size;if(b.dataset.contrast!=null)v.contrast=!v.contrast;try{localStorage.setItem('oy-renewal-view',JSON.stringify(v))}catch(_){}applyView()});
$('rnReset').onclick=()=>{if(!confirm('이 탭에 적은 실무 기록(지원계획 칸, 의뢰서, 판정 기록, 학맞통 양식)을 모두 지웁니다. 지운 내용은 되돌릴 수 없습니다. 지울까요?'))return;work=blank();meet={};if(model)work.domains=model.plan.defaults.slice();save();if(screen>1)render(screen)};
$('rnToOpen').onclick=toFirstOpen;
applyView();nav();
if(window.ResizeObserver){
 const layout=new ResizeObserver(()=>{headH();root.style.setProperty('--rn-bottom-h',document.querySelector('.rn-bottom').offsetHeight+'px')});
 layout.observe(document.querySelector('.rn-head'));layout.observe(document.querySelector('.rn-bottom'));
}
if(/[#&]scales\b/.test(location.hash||''))openLib();
})();
/* 2026-12-25 고도화 2차: 접힌 영역별 지원계획도 인쇄에는 모두 나오게 한다. */
(function(){let shut=[];addEventListener('beforeprint',()=>{shut=[...document.querySelectorAll('details.rn-plan:not([open])')];shut.forEach(d=>d.open=true)});addEventListener('afterprint',()=>{shut.forEach(d=>d.open=false);shut=[]})})();
