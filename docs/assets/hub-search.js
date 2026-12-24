/* © 2026 오산세교종합사회복지관 김지훈 팀장. 메인 화면 통합 검색(답 카드·초성·오타·다른 안내)과 기관 창의 함께 보는 서비스.
 * 검색어는 이 화면 안에서만 쓰고 어디에도 보내거나 저장하지 않는다. */
(function(){'use strict';
const H=window.HubSearch,A=(window.HubAnswers||{}).ANSWERS||[],D=window.WELFARE_DATA,S=window.ResourceSearch,C=window.CARE_DATA,W=window.WelfareTools;
const panel=document.getElementById('hubPanel');
if(!H||!D||!S||!panel)return;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const telOf=n=>String(n).replace(/[^0-9]/g,'');
const sits=W&&W.SITUATIONS||[];
const index=H.buildIndex({care:C,situations:sits});
let vocab=null;const words=()=>vocab||(vocab=H.vocabulary({data:D,care:C,answers:A,situations:sits}));
const regionOf=o=>(o.scope&&o.scope!=='민간'?o.scope:o.tier==='national-public'?'전국 공공':o.level==='민간'?'전국 민간':o.level||'')+(o.tierCity&&o.scope==='인근 시'?' · '+String(o.tierCity).replace(/시$/,''):'');
const qButton=w=>'<button type="button" class="hub-word" data-hub-query="'+esc(w)+'">'+esc(w)+'</button>';

function answerHTML(a,q){
 const extra=H.answerExtras?H.answerExtras(a,q):[],seen=new Set(a.phones.map(p=>p[0]));
 const phones=a.phones.concat(extra.flatMap(m=>m.phones||[]).filter(p=>!seen.has(p[0])&&seen.add(p[0])));
 return '<article class="hub-answer'+(a.urgent?' urgent':'')+'" aria-label="'+esc(a.title)+' 안내"><h3>'+esc(a.title)+'</h3><p>'+esc(a.what)+'</p>'+
  (a.who?'<p><b>대상</b> '+esc(a.who)+'</p>':'')+(a.where?'<p><b>어디서</b> '+esc(a.where)+'</p>':'')+
  extra.map(m=>'<p><b>함께 확인</b> '+esc(m.text)+'</p>').join('')+
  '<div class="hub-calls">'+phones.map(([n,l])=>'<a href="tel:'+esc(telOf(n))+'"><b>'+esc(n)+'</b><small>'+esc(l)+'</small></a>').join('')+'</div>'+
  '<div class="hub-links">'+(a.links||[]).map(([l,h])=>'<a href="'+esc(h)+'">'+esc(l)+' →</a>').join('')+'</div>'+
  '<small class="hub-note">자격을 판정하지 않습니다. 이 사이트에 실린 안내를 한 장으로 모은 것이니 기준은 창구에 확인해 주세요.</small></article>';
}
function itemHTML(x){
 const attrs=x.download?' download':'';
 return '<li><a href="'+esc(x.href)+'"'+attrs+'>'+esc(x.title)+'</a>'+(x.note?'<small>'+esc(x.note)+'</small>':'')+'</li>';
}
function render(keyword,count){
 const q=String(keyword||'').trim();
 if(!q){panel.hidden=true;panel.innerHTML='';return}
 const parts=[];
 const answer=H.answerFor(A,q);if(answer)parts.push(answerHTML(answer,q));
 const ask=H.clarify&&!answer?H.clarify(q):null;if(ask)parts.push('<div class="hub-fix"><strong>'+esc(ask.ask)+'</strong>'+ask.options.map(qButton).join('')+'</div>');
 if(H.isChosung(q)){const hit=H.chosungMatches(words(),q);parts.push('<div class="hub-fix"><strong>초성 「'+esc(q)+'」으로 찾은 말</strong>'+(hit.length?hit.map(qButton).join(''):'<span>맞는 말이 없습니다. 두 글자 이상 적어 주세요.</span>')+'</div>')}
 else if(!count&&!ask){const w=H.didYouMean(words(),q);if(w)parts.push('<div class="hub-fix"><strong>이 말을 찾으셨나요?</strong>'+qButton(w)+'</div>')}
 const groups=H.search(index,q,S.queryMatch);
 if(groups.length)parts.push('<div class="hub-groups"><h3>사이트 안의 다른 안내</h3>'+groups.map(g=>'<section class="hub-group"><h4>'+esc(g.label)+' <small>'+g.total+'건</small></h4><ul>'+g.items.map(itemHTML).join('')+'</ul></section>').join('')+'</div>');
 if(!parts.length){panel.hidden=true;panel.innerHTML='';return}
 panel.innerHTML='<h2 class="visually-hidden">통합 검색 결과</h2>'+parts.join('')+(count?'<p class="hub-more">기관·서비스 결과는 아래에 이어집니다.</p>':'');
 panel.hidden=false;
}
panel.addEventListener('click',e=>{const b=e.target.closest('[data-hub-query]');if(!b)return;const input=document.getElementById('keyword'),form=document.getElementById('searchForm');if(!input||!form)return;
 input.value=b.dataset.hubQuery;if(typeof form.requestSubmit==='function')form.requestSubmit();else form.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))});
document.addEventListener('owr:search',e=>render(e.detail&&e.detail.keyword,e.detail&&e.detail.count));
// app.js가 먼저 그렸을 수 있으므로 지금 검색어로 한 번 그린다.
const empty=document.getElementById('emptyState');
render((document.getElementById('keyword')||{}).value,empty&&!empty.hidden?0:1);

// 기관 창: 함께 보는 서비스
document.addEventListener('owr:org-open',e=>{
 const id=e.detail&&e.detail.id,body=document.getElementById('orgDialogBody');if(!id||!body)return;
 const list=H.related(D,id);if(!list.length)return;
 const box=document.createElement('section');box.className='hub-related';box.setAttribute('aria-label','함께 보는 서비스');
 box.innerHTML='<h3>함께 보는 서비스</h3><p class="hub-note">같은 종류 기관과 분류가 겹치는 다른 기관 서비스입니다. 이용 기록은 모으지 않습니다.</p><ul>'+
  list.map(x=>'<li><a href="#org='+encodeURIComponent(x.o.id)+'">'+esc(x.o.name)+'</a><span class="hub-tier">'+esc(regionOf(x.o))+'</span><small>'+esc(x.s.name)+' · '+esc(x.why)+'</small></li>').join('')+'</ul>';
 body.appendChild(box);
});
})();
