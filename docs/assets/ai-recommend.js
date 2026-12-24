/* © 2026 오산세교종합사회복지관 김지훈 팀장. 첫 화면 「AI 추천」(2026-12-22).
 * 적은 상황은 이 화면 안에서만 쓰고 저장하거나 보내지 않는다. AI 요청문은 사용자가 직접 복사해 붙여 넣는다. */
(function(){'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https:\/\/[^\s"'<>]+$/.test(String(u||''))?u:'';
const AI={chatgpt:'https://chatgpt.com/',claude:'https://claude.ai/new',gemini:'https://gemini.google.com/'};
function ready(fn){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',fn):fn()}
ready(function(){
  const box=$('aiRecommend'),text=$('aiRecText'),run=$('aiRecRun'),warn=$('aiRecWarn'),out=$('aiRecResult'),more=$('aiRecAi'),promptBox=$('aiRecPrompt'),ok=$('aiRecOk'),status=$('aiRecStatus');
  if(!box||!window.AIRecommend||!window.WELFARE_DATA)return;
  const M=window.AIRecommend,D=window.WELFARE_DATA;
  let last=null,lastText='';
  // 2026-12-24 이음 검수: 글을 고치면 이전 추천·동의·요청문을 바로 지운다(WR-03). 개인정보로 보이면 요청문을 만들지 않는다(WR-04).
  const SHORT=110;
  const cut=t=>{t=String(t||'').replace(/\s+/g,' ').trim();if(t.length<=SHORT)return {s:t,more:false};const c=t.slice(0,SHORT),sp=c.lastIndexOf(' ');return {s:(sp>SHORT-25?c.slice(0,sp):c).replace(/[\s,·(]+$/,'')+'…',more:true}};
  function clearAll(msg){last=null;lastText='';out.innerHTML='';out.hidden=true;promptBox.value='';more.hidden=true;more.open=false;ok.checked=false;status.textContent='';warn.textContent=msg||'';setButtons()}
  function setButtons(){const blocked=!last||text.value.trim()!==lastText||M.privacy(text.value).length>0;box.querySelectorAll('[data-ai]').forEach(b=>{b.disabled=blocked||!ok.checked})}
  function render(){
    const t=text.value.trim();warn.textContent='';status.textContent='';
    if(t.length<4){clearAll('어떤 도움이 필요한지 한두 문장으로 적어 주세요.');return}
    const pv=M.privacy(t);
    last=M.recommend(D,t,{limit:6});lastText=t;ok.checked=false;
    const d=last.detected;
    const chips=[...(d.region?['사는 곳 '+d.region]:[]),...d.targets,...d.needs].map(x=>'<span class="ai-rec-chip">'+esc(x)+'</span>').join('');
    let html='';
    if(d.disaster)html+='<p class="ai-rec-urgent"><b>불이 나고 있거나 구조·응급처치가 필요하면 119에 먼저 신고하세요.</b> 대피 후 머물 곳·구호물품은 오산시청 031-8036-8036(이재민 구호 담당 연결), 긴급복지 상담은 129(24시간)입니다.</p>';
    else if(d.urgent)html+='<p class="ai-rec-urgent"><b>지금 위험하면 먼저 전화하세요.</b> 112(범죄·학대·폭력), 119(응급), 109(자살예방 상담, 24시간)</p>';
    html+='<p class="ai-rec-read">'+(chips?'읽은 내용: '+chips:'대상·도움 종류를 읽지 못해 적은 말로만 찾았습니다.')+'</p>';
    if(!last.items.length){html+='<p class="ai-rec-empty">맞는 서비스를 찾지 못했습니다. 다른 말로 적거나 아래 「조건으로 좁혀 보기」를 써 보세요.</p>'}
    else html+='<ol class="ai-rec-list">'+last.items.map(r=>{
      const o=r.org,s=r.service,src=safeUrl(s.source||o.source||o.site);
      return '<li><div class="ai-rec-org">'+esc(o.name)+' <small>'+esc(o.level||'')+(o.tierCity?' '+esc(o.tierCity):'')+'</small></div>'+
        '<b class="ai-rec-svc">'+esc(s.name)+'</b>'+(r.fit==='check'?'<p class="ai-rec-fit"><b>대상 확인 필요</b> '+esc((r.fitNotes||[]).join(' · '))+'</p>':'')+
        (()=>{const c=cut(s.description);return c.more?'<details class="ai-rec-desc"><summary>'+esc(c.s)+' <span>전체 보기</span></summary><p>'+esc(String(s.description).trim())+'</p></details>':'<p>'+esc(c.s)+'</p>'})()+
        '<div class="ai-rec-meta">'+(o.phone?'<a href="tel:'+esc(String(o.phone).replace(/[^0-9]/g,''))+'">☎ '+esc(o.phone)+'</a>':'')+
        '<button type="button" class="ai-rec-open" data-org="'+esc(o.name)+'">기관 보기</button>'+
        (src?'<a href="'+esc(src)+'" target="_blank" rel="noopener noreferrer">공식 안내 ↗</a>':'')+'</div></li>'}).join('')+'</ol>';
    html+='<p class="ai-rec-note">이 사이트 등록 자료에서 고른 후보입니다.'+(d.region&&d.region!=='오산시'?' '+esc(d.region)+' 자원과 경기도·전국 자원을 먼저 보여 주고, 오산시민 대상 자원은 뒤로 뺐습니다.':'')+' 자격·접수 여부는 기관에 확인해 주세요.</p>';
    out.innerHTML=html;out.hidden=false;
    // 개인정보로 보이는 글은 요청문을 만들지 않는다(미리보기 칸에도 넣지 않음).
    if(pv.length){promptBox.value='';more.hidden=true;more.open=false;warn.textContent=pv.join('·')+'로 보이는 내용이 있습니다. 지우고 다시 눌러 주세요. 지우기 전에는 AI 요청문을 만들지 않습니다.';}
    else{promptBox.value=M.prompt(t,last,{date:D.date});more.hidden=false}
    setButtons();
  }
  run.addEventListener('click',render);
  text.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();render()}});
  text.addEventListener('input',()=>{if(last&&text.value.trim()!==lastText)clearAll('글이 바뀌어 이전 추천과 요청문을 지웠습니다. 「추천 받기」를 다시 눌러 주세요.');else setButtons()});
  ok.addEventListener('change',setButtons);
  out.addEventListener('click',e=>{const b=e.target.closest('.ai-rec-open');if(!b)return;const kw=document.getElementById('keyword');if(!kw)return;kw.value=b.dataset.org;kw.dispatchEvent(new Event('input',{bubbles:true}));setTimeout(()=>document.getElementById('searchArea')?.scrollIntoView({block:'start'}),350)});
  box.querySelectorAll('[data-ai]').forEach(b=>b.addEventListener('click',()=>{
    if(b.disabled||!last)return;
    if(text.value.trim()!==lastText){clearAll('글이 바뀌어 이전 추천과 요청문을 지웠습니다. 「추천 받기」를 다시 눌러 주세요.');return}
    if(M.privacy(text.value).length){status.textContent='개인정보로 보이는 내용을 지운 뒤 다시 눌러 주세요.';return}
    const p=M.prompt(lastText,last,{date:D.date});promptBox.value=p;
    const done=()=>{status.textContent=b.dataset.ai==='copy'?'요청문을 복사했습니다. AI 화면에 붙여 넣어 주세요.':'요청문을 복사했습니다. 새 탭의 AI 화면에 붙여 넣어 주세요.'};
    const open=()=>{const u=AI[b.dataset.ai];if(u)window.open(u,'_blank','noopener')};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(p).then(()=>{done();open()},()=>{promptBox.select();status.textContent='자동 복사가 막혔습니다. 요청문을 직접 복사해 주세요.';open()});
    else{promptBox.select();status.textContent='요청문을 직접 복사해 주세요.';open()}
  }));
});
})();
