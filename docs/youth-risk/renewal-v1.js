/* OY-RALS 리뉴얼 시범(6화면) 화면 · 2026-12-20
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
const blank=()=>({caseCode:'',existing:'',domains:null,decision:{text:'',owner:'',next:'',lead:'',when:''},links:{},finalTier:'',finalWhy:'',referTo:'',referAsk:'',consent:'',safetyDone:'',scales:{now:'',goal:''},role:'teacher',aiNarr:false});
let work=blank();
try{const s=JSON.parse(sessionStorage.getItem(KEY)||'null');if(s&&typeof s==='object')work={...blank(),...s,decision:{...blank().decision,...(s.decision||{})},scales:{...blank().scales,...(s.scales||{})}}}catch(_){}
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(work))}catch(_){}};
const frame=$('rnFrame');
let mapFrame=null,mapKey='',rev=0;
const send=(m,f)=>{try{(f||frame).contentWindow.postMessage(m,location.origin)}catch(_){}};
const LEADS=['학교','복지관','청소년상담복지센터','교육지원청','정신건강복지센터'],WHENS=['1주 뒤','2주 뒤','1달 뒤'];
const safe=(f,fallback)=>{try{return f()}catch(e){console.warn('[renewal]',e);return fallback==null?'<p class="rn-muted">이 부분을 불러오지 못했습니다.</p>':fallback}};

/* ---------- 내비게이션 ---------- */
function nav(){
 $('rnNav').innerHTML=SCREENS.map((n,i)=>'<button type="button" data-go="'+(i+1)+'" aria-current="'+(screen===i+1?'step':'false')+'"'+(i&&!p?' disabled':'')+'><b>'+(i+1)+'</b><span>'+SHORT[i]+'</span></button>').join('');
 $('rnPrev').disabled=screen===1;
 $('rnNow').textContent=screen+'/6 · '+SCREENS[screen-1];
 $('rnNext').textContent=screen===1?'응답 마치고 결과 보기':screen===6?'처음 화면으로':'다음: '+SCREENS[screen];
}
function go(n){
 if(n>1&&!p){n=1}
 screen=n;document.querySelectorAll('.rn-screen').forEach(s=>s.hidden=+s.dataset.screen!==n);
 nav();progress();if(n>1)render(n);
 const h=document.querySelector('.rn-screen[data-screen="'+n+'"] h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}
 window.scrollTo({top:0,behavior:'instant'});
}
$('rnNav').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&!b.disabled)go(+b.dataset.go)});
$('rnPrev').onclick=()=>go(Math.max(1,screen-1));
$('rnNext').onclick=()=>{if(screen===1){send({type:'youth-flow-calculate-v1'});return}go(screen===6?2:screen+1)};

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
 if(t==='youth-flow-size-v1'){const h=e.data.height;if(Number.isFinite(h)&&h>100&&h<200000){frame.style.height=h+'px'}if(Number.isFinite(e.data.keep)&&Math.abs(e.data.keep)>=1&&Math.abs(e.data.keep)<5000)window.scrollBy({top:e.data.keep,behavior:'instant'});return}
 if(t==='youth-flow-invalid-v1'){p=null;model=null;dropMap();$('rnStatus').textContent='응답이 바뀌었습니다. 다시 "응답 마치고 결과 보기"를 눌러 주세요.';safetyBar();nav();return}
 if(t==='youth-flow-complete-v1'&&e.data.payload&&(!window.YouthMap||YouthMap.validate(e.data.payload))){
  const d=e.data.payload;p={...d,caseContext:typeof d.caseContext==='string'?d.caseContext.slice(0,5000):''};
  try{model=M.build(p,work)}catch(err){console.error(err);$('rnStatus').textContent='결과를 계산하지 못했습니다. 응답을 다시 확인해 주세요.';p=null;return}
  rev++;dropMap();if(!Array.isArray(work.domains))work.domains=model.plan.defaults.slice();
  save();$('rnStatus').textContent='결과를 계산했습니다.';safetyBar();go(2);return}
 if(t==='youth-flow-go-v1'){if(p&&e.data.stage===2)go(5);else if(p&&e.data.stage===3)go(4);return}
});

/* ---------- 지역자원연계 지도(지금 사이트의 support.html을 그대로 불러온다) ---------- */
function mapPayload(){
 let d=p;try{d={...p,narrativeSafety:window.OYNarrativeInterpretation&&OYNarrativeInterpretation.safetySummary?OYNarrativeInterpretation.safetySummary(p):null}}catch(_){d=p}
 return {...d,type:'youth-support-data-v1',includedDomains:(work.domains||[]).slice(),flowRevision:rev,linkageReviewStatus:'연계 후보 검토 전'};
}
function dropMap(){if(mapFrame){mapFrame.remove();mapFrame=null;mapKey=''}}
function mountMap(){
 const host=$('rnMapArea');if(!host||!p)return;
 const key=rev+':'+(work.domains||[]).join(',');
 if(mapFrame&&mapKey===key){if(!host.contains(mapFrame))host.append(mapFrame);return}
 dropMap();mapKey=key;mapFrame=document.createElement('iframe');mapFrame.className='rn-frame rn-mapframe';mapFrame.title='지역자원연계 · 지원 연결지도';mapFrame.setAttribute('scrolling','no');
 mapFrame.src='support.html?v=20261221-renewal';host.append(mapFrame);
 mapFrame.addEventListener('load',()=>{const d=mapFrame&&mapFrame.contentDocument;if(!d||!d.body)return;relabel(d.body);new MutationObserver(()=>relabel(d.body)).observe(d.body,{childList:true,subtree:true,characterData:false})});
}

/* ---------- 지금 사이트의 단계 이름을 시범 6단계 이름으로 바꿔 보이기(2026-12-21 검수 P0) ----------
   해석지·한 장·최종보고서·지원 연결지도는 지금 사이트(7단계) 문구를 그대로 낸다. 글자만 바꾸고 값은 건드리지 않는다. */
const RELABEL=[
 [/0?1부터 0?7까지/g,'1부터 6까지'],[/0?2\s?~\s?0?4/g,'3 심층분석'],
 [/0?2 척도\s?분석/g,'3 심층분석(척도)'],[/0?3 서술기록\s?분석/g,'3 심층분석(서술기록)'],[/0?[45] 통합\s?사정/g,'3 심층분석(통합사정)'],
 [/0?5 지역자원\s?(연계\s?)?지도/g,'5 지역자원 연계'],[/0?5 지역자원\s?연계/g,'5 지역자원 연계'],
 [/0?6 (기관별|학교|교육지원청|기관|복지관·기관) 개입방안/g,'6 보고서 및 의뢰서(역할별 한 장)'],[/0?7 최종\s?보고서/g,'6 보고서 및 의뢰서(최종보고서)'],
 [/0?1 (위기징후 )?선별평가/g,'1 위기징후 평가'],[/(0?[1-4]·)?0?4 화면/g,'3 심층분석 화면'],[/0?6 교육지원청/g,'6 역할별 한 장(학맞통 지원팀)']];
function relabel(rootEl){
 if(!rootEl)return;const doc=rootEl.ownerDocument||document,w=doc.createTreeWalker(rootEl,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){const t=n.nodeValue;if(!/0[1-7]/.test(t))continue;let v=t;for(const [re,to] of RELABEL)v=v.replace(re,to);if(v!==t)n.nodeValue=v}
}
/* 지금 사이트용 단추(자세히 · 02 척도분석 등)를 시범 화면으로 잇는다. 옛 단계 번호 → [화면, 이동할 곳]. */
const STEP_TO={'0':[1],'1':[3,'rnA1'],'9':[3,'rnA2'],'10':[3,'rnA3'],'2':[5],'3':[6,'rnRole','cwc'],'6':[6,'rnRole','edu'],'8':[6,'rnRole','team'],'7':[6,'rnFinal']};
function jump(to){
 if(!to||!p)return;const [n,id,role]=to;if(role){work.role=role;save()}
 go(n);if(id){const el=$(id);if(el){if(el.tagName==='DETAILS')el.open=true;setTimeout(()=>el.scrollIntoView({block:'start'}),60)}}
}
document.addEventListener('click',e=>{
 const t=e.target&&e.target.closest?e.target:null;if(!t||!t.closest('.rn-screen'))return;
 let to=null;const g=t.closest('[data-oy1-go]'),st=t.closest('[data-oy1-step],[data-oy-step]');
 if(g)to={score:[3,'rnA1'],narrative:[3,String(p&&p.caseContext||'').trim()?'rnA2':'rnA1'],integrated:[3,'rnA3']}[g.dataset.oy1Go];
 else if(t.closest('[data-oy1-why]'))to=[3,'rnA4'];
 else if(t.closest('[data-oy1-map]'))to=[5];
 else if(st)to=STEP_TO[st.dataset.oy1Step||st.dataset.oyStep];
 else if(t.closest('[data-oy1-json]')){e.preventDefault();e.stopImmediatePropagation();go(6);setTimeout(()=>{const b=$('rnJson');b&&b.scrollIntoView({block:'center'})},60);return}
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
function progress(){
 const el=$('rnProgress');if(!el)return;const a=answered();if(!a||screen!==1){el.hidden=true;return}
 el.hidden=false;el.querySelector('b').textContent='응답 '+a.done+'/25';
 el.querySelector('i').style.width=Math.round(a.done/25*100)+'%';
 const btn=el.querySelector('button');btn.hidden=a.first==null;btn.textContent=a.first==null?'':'안 고른 문항으로 ('+(25-a.done)+'개)';
}
function toFirstOpen(){
 const a=answered(),d=frame.contentDocument;if(!a||a.first==null||!d)return;const q=d.getElementById('qi'+a.first)||d.querySelector('input[name="q'+a.first+'"]');if(!q)return;
 const head=document.querySelector('.rn-head'),top=frame.getBoundingClientRect().top+window.scrollY+q.getBoundingClientRect().top-(head?head.offsetHeight:0)-16;
 window.scrollTo({top,behavior:'smooth'});
}
frame.addEventListener('load',()=>{const d=frame.contentDocument;if(d){d.addEventListener('change',progress,true);d.addEventListener('click',()=>setTimeout(progress,50),true)}setTimeout(progress,500)});

/* ---------- 늘 보이는 안전 띠 ---------- */
function safetyBar(){
 const el=$('rnSafety');
 if(!model||model.safety.state==='none'){el.hidden=true;return}
 const s=model.safety;el.hidden=false;el.className='rn-safety rn-safety-'+s.state;
 el.innerHTML='<b>'+(s.state==='now'?'오늘 안전 확인이 필요합니다':'안전 문항이 미상입니다 · 확인이 필요합니다')+'</b><span>'+esc(s.state==='now'?(s.first||'안전 관련 응답이 있습니다.'):'미상 '+s.open.map(n=>n+'번').join(', '))+'</span><button type="button" data-go-safety>연락처 보기</button>';
 el.querySelector('[data-go-safety]').onclick=()=>go(5);
}

/* ---------- 화면별 그리기 ---------- */
function render(n){
 model=M.build(p,work);safetyBar();
 requestAnimationFrame(()=>{const h=document.querySelector('.rn-head');if(h)root.style.setProperty('--rn-toc-top',h.offsetHeight+'px')});
 if(n===2)$('rnS2').innerHTML=s2();
 if(n===3)$('rnS3').innerHTML=s3();
 if(n===4)$('rnS4').innerHTML=s4();
 if(n===5){if(mapFrame&&mapFrame.parentNode)mapFrame.remove();$('rnS5').innerHTML=s5();mountMap()}
 if(n===6)$('rnS6').innerHTML=s6();
 relabel($('rnS'+n));
}
const list=(a,empty)=>a.length?'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'<p class="rn-muted">'+esc(empty)+'</p>';
const itemList=(ns,empty)=>list(ns.map(n=>{const v=p.answers[n-1];return n+'번 '+M.topic(n)+' · '+(v==='unknown'?'미상':v+'점')}),empty);

function s2(){
 const m=model,s=m.safety,sp=m.support,g=m.groups,f=m.firstLink;
 const q1=s.state==='now'?'<p class="rn-ans rn-red">네, 오늘 확인이 필요합니다.</p><p>'+esc(s.first)+'</p>':s.state==='check'?'<p class="rn-ans rn-amber">아직 모릅니다.</p><p>안전 문항 '+esc(s.open.join('·'))+'번이 미상이라 확인이 필요합니다.</p>':'<p class="rn-ans">지금 응답으로는 아닙니다.</p><p>안전 문항 4개 모두 0점으로 응답했습니다.</p>';
 const T=s.tally,tl='<ul class="rn-tally"><li><b>'+T.signal.length+'</b> 안전 신호 보고'+(T.signal.length?' ('+T.signal.join('·')+'번)':'')+'</li><li><b>'+T.unknown.length+'</b> 미상 · 확인 필요'+(T.unknown.length?' ('+T.unknown.join('·')+'번)':'')+'</li><li><b>'+T.zero.length+'</b> 0점 · 신호 없음 확인</li></ul>';
 const q2='<p class="rn-ans">'+esc(sp.title)+'</p><p>'+esc(sp.why)+'</p><p class="rn-muted">개입 수준: '+esc(sp.level)+(sp.pending.length?' · 확인할 것 '+sp.pending.length+'개':'')+'</p>';
 const fl=f?(f.kind==='existing'?'<p>이미 다니는 곳: <b>'+esc(f.name)+'</b>. 새 기관보다 이곳과 먼저 이야기해 보세요.</p>':'<p>먼저 알아볼 곳: <b>'+esc(f.name)+'</b>'+(f.domain?' ('+esc(f.domain)+')':'')+'</p>'+(f.regionTag?'<p class="rn-muted">'+esc(f.regionTag)+'</p>':'')+(f.ageNote?'<p class="rn-muted">'+esc(f.ageNote)+'</p>':'')):'<p class="rn-muted">추천할 기관 후보가 없습니다. 연결하기 화면에서 직접 적을 수 있습니다.</p>';
 const BAND=r=>r==null?'':r<.25?'낮음':r<.5?'주의':r<.75?'상승':'현저';
 const bars=m.bars.map(b=>{const pct=b.ratio==null?null:Math.round(b.ratio*100);return '<li><span class="rn-bn">'+esc(b.name)+(b.safety?' <em>안전</em>':'')+'</span><span class="rn-bar"><i style="width:'+(pct||0)+'%"></i></span><span class="rn-bv">'+(b.max?b.sum+'/'+b.max+' · '+pct+'% '+BAND(b.ratio)+' 구간':'응답 없음')+(b.unknown?' · 미상 '+b.unknown:'')+'</span><span class="rn-bp">가장 높은 문항 기준: '+esc(b.label||'')+'</span></li>'}).join('');
 return '<div class="rn-two"><section class="rn-card"><h3>지금 안전 확인이 필요한가요?</h3>'+q1+'<p class="rn-muted">안전 문항 4개(1·2·7·25번)</p>'+tl+'</section><section class="rn-card"><h3>어떤 지원이 먼저인가요?</h3>'+q2+'</section></div>'
 +'<section class="rn-card rn-first"><h3>연결 첫걸음</h3><label class="rn-field">이미 다니는 기관이 있나요? <input id="rnExisting" value="'+esc(work.existing)+'" placeholder="예: ○○청소년상담복지센터"></label>'+fl+'</section>'
 +'<section class="rn-card"><h3>문항 세 묶음</h3><p class="rn-muted">보기 편하게 나눈 것이고 판정에는 쓰지 않습니다.</p><div class="rn-three"><div><h4 class="rn-red">즉시 확인</h4>'+(g.explicit.length?list(g.explicit.map(x=>'긴급 체크: '+x),''):'')+itemList(g.now,g.explicit.length?'':'없음')+'</div><div><h4 class="rn-amber">조치 필요 (3~4점)</h4>'+itemList(g.act,'없음')+'</div><div><h4>지켜보기 (1~2점)</h4>'+itemList(g.watch,'없음')+'</div></div>'+(g.unknown.length?'<p class="rn-muted">미상 '+g.unknown.length+'개: '+esc(g.unknown.join(', '))+'번 · 0점으로 채우지 않았습니다.</p>':'')+'</section>'
 +'<section class="rn-card"><h3>분석 핵심 세 줄</h3><ol class="rn-core">'+m.core3.map(c=>'<li>'+esc(c.t)+'</li>').join('')+'</ol><button type="button" class="rn-link" data-jump="3">분석 전체 읽기</button></section>'
 +'<section class="rn-card"><h3>영역별 응답</h3><p class="rn-muted">막대와 구간은 응답한 문항 점수 합이 만점의 몇 %인지 봅니다(25% 미만 낮음, 50% 미만 주의, 75% 미만 상승, 그 이상 현저). 아랫줄은 그 영역에서 가장 높게 응답한 한 문항 기준이라 다를 수 있습니다. 예를 들어 합이 42%(주의)여도 3점 문항이 있으면 상승으로 읽습니다.</p><ul class="rn-bars">'+bars+'</ul></section>'
 +'<section class="rn-card"><h3>잘하고 있는 것</h3>'+list(m.map3.good,'응답으로 드러난 강점이 아직 없습니다. 면담에서 함께 찾아보세요.')+'</section>';
}
function s3(){
 const R=model.R,hasN=!!String(p.caseContext||'').trim();
 const toc=[['rnA1','척도 분석'],hasN&&['rnA2','서술기록 분석'],['rnA3','통합 사정'],['rnA4','판정 근거 6칸']].filter(Boolean);
 return '<nav class="rn-toc">'+toc.map(t=>'<a href="#'+t[0]+'">'+t[1]+'</a>').join('')+'</nav>'
 +'<section id="rnA1" class="rn-block"><h3>척도 분석</h3>'+safe(()=>OYDeepInterpretation.html(R.deep,{screen:true}))+'</section>'
 +(hasN?'<section id="rnA2" class="rn-block"><h3>서술기록 분석</h3>'+safe(()=>OYNarrativeInterpretation.narrativeHtml(OYNarrativeInterpretation.narrative(p),{screen:true}))+'</section>':'')
 +'<section id="rnA3" class="rn-block"><h3>통합 사정</h3>'+safe(()=>OYNarrativeInterpretation.integratedHtml(R.integrated,{screen:true}))+'</section>'
 +'<section id="rnA4" class="rn-block"><h3>판정 근거 6칸</h3><div class="rn-cells">'+model.cells.map(c=>'<div><small>'+esc(c.name)+'</small><b>'+esc(c.value)+'</b><p>'+esc(c.why)+'</p></div>').join('')+'</div></section>';
}
function s4(){
 const m=model.map3,plans=model.plan.plans,sel=work.domains||[],d=work.decision||{};
 const chips=(key,arr)=>'<div class="rn-chips">'+arr.map(x=>'<button type="button" data-chip="'+key+'" data-v="'+esc(x)+'" aria-pressed="'+(d[key]===x)+'">'+esc(x)+'</button>').join('')+'</div>';
 return '<p class="rn-lead">적을 것 없이 결과를 보고 눌러서 정하면 됩니다.</p>'
 +'<div class="rn-three rn-map"><section class="rn-card"><h3>걱정되는 것</h3>'+list(m.worry,'두드러진 걱정이 없습니다.')+'</section><section class="rn-card"><h3>잘하고 있는 것</h3>'+list(m.good,'면담에서 함께 찾아보세요.')+'</section><section class="rn-card"><h3>필요한 것</h3>'+list(m.need,'회의에서 정해 주세요.')+'</section></div>'
 +(m.unknown.length?'<section class="rn-card"><h3>아직 모르는 것</h3>'+list(m.unknown,'')+'</section>':'')
 +'<section class="rn-card"><h3>먼저 다룰 영역</h3><p class="rn-muted">시스템이 먼저 고른 영역에 표시해 두었습니다. 누르면 바뀌고, 연결하기의 기관 후보도 따라 바뀝니다.</p><div class="rn-checks">'
 +(plans.length?plans.map(x=>'<label><input type="checkbox" data-dom="'+x.domain.i+'"'+(sel.includes(x.domain.i)?' checked':'')+'> '+esc(x.domain.name)+' <small>최고 '+esc(x.domain.peak)+'점'+(x.domain.safety?' · 안전':'')+'</small></label>').join(''):'<p class="rn-muted">다룰 영역이 없습니다.</p>')+'</div></section>'
 +'<section class="rn-card"><h3>먼저 맡을 곳</h3>'+chips('lead',LEADS)+'<h3>다음 확인</h3>'+chips('when',WHENS)+'</section>'
 +'<details class="rn-card"><summary>메모 남기기 (선택)</summary><label class="rn-field">정한 내용<textarea data-w="decision.text" rows="2" placeholder="학생 이름 없이 적어 주세요">'+esc(d.text||'')+'</textarea></label></details>';
}
function s5(){
 return (work.existing?'<section class="rn-card"><h3>이미 다니는 곳</h3><p><b>'+esc(work.existing)+'</b> · 새 기관보다 먼저 이야기해 보세요.</p></section>':'')
 +'<p class="rn-lead">지금 사이트의 지역자원연계 화면을 그대로 씁니다. 안전 연락처, 영역별 기관, 지도와 목록, 접수 확인이 모두 여기 있습니다.</p>'
 +'<div id="rnMapArea" class="rn-maparea"></div>'
 +'<details class="rn-card"><summary>학교에 전할 것</summary>'+safe(()=>OYSchoolLink.html(OYSchoolLink.build(p)))+'</details>';
}
function s6(){
 const sp=model.support,role=ROLE_KEYS.includes(work.role)?work.role:'teacher';
 const tiers=M.NAMES.map((x,i)=>'<option value="'+(i+1)+'단계 '+x+'"'+(work.finalTier===(i+1)+'단계 '+x?' selected':'')+'>'+(i+1)+'단계 '+x+'</option>').join('');
 const ref=M.referral(p,model.R,work),ai=M.aiPrompt(p,model.R,{includeNarrative:!!work.aiNarr});
 return '<section class="rn-card"><h3>실무자 확인 판정</h3><p>시스템: <b>'+esc(sp.title)+'</b></p><label class="rn-field">실무자 확인<select data-w="finalTier"><option value="">시스템 판정과 같음</option>'+tiers+'</select></label>'
 +(work.finalTier?'<label class="rn-field">다르게 본 이유 (필수)<textarea data-w="finalWhy" rows="2">'+esc(work.finalWhy)+'</textarea></label>':'')+'</section>'
 +'<section class="rn-card"><h3>의뢰 요약</h3><div class="rn-two"><label class="rn-field">받는 곳<input data-w="referTo" value="'+esc(work.referTo)+'"></label><label class="rn-field">사례 코드<input data-w="caseCode" value="'+esc(work.caseCode)+'" placeholder="이름 대신 코드"></label></div><label class="rn-field">요청 사항<input data-w="referAsk" value="'+esc(work.referAsk)+'"></label>'+(model.safety.state==='now'?'<label class="rn-field">안전 확인 결과<input data-w="safetyDone" value="'+esc(work.safetyDone)+'" placeholder="누가 언제 확인했는지"></label>':'')+'<pre class="rn-pre" id="rnRef">'+esc(ref)+'</pre><button type="button" class="rn-btn" data-copy="rnRef">의뢰 요약 복사</button></section>'
 +'<section class="rn-card" id="rnRole"><h3>역할별 한 장</h3><div class="rn-tabs">'+ROLE_KEYS.filter(k=>OYOnePage.SCOPE&&OYOnePage.SCOPE[k]).map(k=>'<button type="button" data-role="'+k+'" aria-pressed="'+(k===role)+'">'+esc(roleName(k))+'</button>').join('')+'</div>'+safe(()=>OYOnePage.html(OYOnePage.model(p,role),role))+'</section>'
 +'<details class="rn-card" id="rnFinal"><summary>최종보고서 (A4 2쪽)</summary>'+safe(()=>OYFinalReport.sheetsHtml(OYFinalReport.model(p,{})))+'</details>'
 +'<section class="rn-card"><h3>AI 요청문</h3><p class="rn-muted">0점 문항은 번호만 넣어 짧게 만들었습니다. 서술기록은 고른 경우에만 들어갑니다.</p><label class="rn-check"><input type="checkbox" data-w="aiNarr"'+(work.aiNarr?' checked':'')+'> 서술기록도 넣기</label><pre class="rn-pre" id="rnAi">'+esc(ai)+'</pre><button type="button" class="rn-btn" data-copy="rnAi">AI 요청문 복사</button></section>'
 +'<section class="rn-card"><h3>파일로 남기기</h3><p class="rn-muted">문항 응답과 실무 기록을 JSON으로 내려받습니다. 서술기록과 학생 이름은 넣지 않습니다.</p><button type="button" class="rn-btn" id="rnJson">JSON 내려받기</button></section>';
}

/* ---------- 입력 반영 ---------- */
const setPath=(path,val)=>{const k=path.split('.');if(k.length===2)work[k[0]]={...work[k[0]],[k[1]]:val};else work[k[0]]=val};
document.addEventListener('change',e=>{
 const t=e.target;if(!p||!t.closest('.rn-screen'))return;
 if(t.dataset.dom!=null){const i=+t.dataset.dom,set=new Set(work.domains||[]);t.checked?set.add(i):set.delete(i);work.domains=[...set];save();dropMap();return}
 if(t.dataset.link){const L={...(work.links[t.dataset.link]||{})};L[t.dataset.lk]=t.dataset.lk==='status'?(+t.value<0?undefined:+t.value):t.value;work.links={...work.links,[t.dataset.link]:L};save();return}
 if(t.dataset.w){setPath(t.dataset.w,t.type==='checkbox'?t.checked:t.value);save();if(screen===6&&['finalTier','aiNarr'].includes(t.dataset.w))render(6);else if(screen===6){$('rnRef').textContent=M.referral(p,model.R,work)}return}
 if(t.id==='rnExisting'){work.existing=t.value.trim();save();render(2)}
});
document.addEventListener('input',e=>{const t=e.target;if(p&&t.dataset&&t.dataset.w&&t.tagName!=='SELECT'&&t.type!=='checkbox'){setPath(t.dataset.w,t.value);save();if(screen===6&&$('rnRef'))$('rnRef').textContent=M.referral(p,model.R,work)}});
document.addEventListener('click',e=>{
 const j=e.target.closest('[data-jump]');if(j){go(+j.dataset.jump);return}
 const ch=e.target.closest('[data-chip]');if(ch&&p){const k=ch.dataset.chip,v=ch.dataset.v;work.decision={...work.decision,[k]:work.decision[k]===v?'':v};save();render(4);return}
 const r=e.target.closest('[data-role]');if(r){work.role=r.dataset.role;save();render(6);return}
 const c=e.target.closest('[data-copy]');if(c){const txt=$(c.dataset.copy).textContent;(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>{c.textContent='복사했습니다'},()=>{c.textContent='복사하지 못했습니다. 글을 길게 눌러 복사해 주세요'});return}
 if(e.target.id==='rnJson'){const data=M.exportState(p,{...work,savedAt:new Date().toISOString()});const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='oy-rals-renewal-'+(work.caseCode||'case')+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
});

/* ---------- 글자 크기·고대비 ---------- */
const root=document.documentElement;
const applyView=()=>{let v={};try{v=JSON.parse(localStorage.getItem('oy-renewal-view')||'{}')}catch(_){}root.dataset.rnSize=v.size||'m';root.dataset.rnContrast=v.contrast?'1':'0'};
$('rnView').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;let v={};try{v=JSON.parse(localStorage.getItem('oy-renewal-view')||'{}')}catch(_){}
 if(b.dataset.size)v.size=b.dataset.size;if(b.dataset.contrast!=null)v.contrast=!v.contrast;try{localStorage.setItem('oy-renewal-view',JSON.stringify(v))}catch(_){}applyView()});
$('rnReset').onclick=()=>{work=blank();if(model)work.domains=model.plan.defaults.slice();save();if(screen>1)render(screen)};
$('rnToOpen').onclick=toFirstOpen;
applyView();nav();
})();
