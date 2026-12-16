/* Lucian Labs interaction concepts #008, #019, #027, #039, #042, #044, #092, #028. Independent implementation; no scoring or privacy logic changes. */
(() => {
  'use strict';
  const jump=document.getElementById('luSearchReturn'), reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(jump)jump.addEventListener('click',e=>{const input=document.getElementById('keyword');if(!input)return;e.preventDefault();input.focus({preventScroll:true});input.scrollIntoView({block:'center',behavior:reduced()?'auto':'smooth'})});
  const nav=document.querySelector('.oy-nav5'),stage=document.getElementById('luStageLabel');
  if(nav&&stage){
    const steps={0:1,1:2,9:3,10:4,2:5,3:6,6:6,8:6,7:7},target=[0,1,9,10,2,3,7],names=['','선별평가','척도분석','서술기록 분석','통합사정','지역자원연계','기관별 개입방안','최종보고서'],rail=document.querySelector('.lu-stage-rail'),buttons=[...rail.querySelectorAll('button')];
    const original=i=>nav.querySelector('[data-oy-step="'+target[i]+'"]');
    const sync=()=>{const lib=nav.querySelector('[data-oy-lib][aria-pressed="true"]'),current=nav.querySelector('[data-oy-step][aria-current="step"]'),n=lib?undefined:current?steps[current.dataset.oyStep]:undefined;
      stage.textContent=lib?'추가자료 · 평가 단계 외':n?'현재 단계 '+n+'/7 · '+names[n]:'추가 작업 · 평가 단계 외';
      rail.style.setProperty('--lu-progress',n?String((n-1)/6):'0');
      buttons.forEach((b,i)=>{b.disabled=!original(i)||original(i).disabled;if(i===n-1)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
    };
    buttons.forEach((b,i)=>b.addEventListener('click',()=>{const current=nav.querySelector('[data-oy-step][aria-current="step"]');const t=i===5&&[3,6,8].includes(Number(current?.dataset.oyStep))?current:original(i);if(t&&!t.disabled)t.click()}));
    new MutationObserver(sync).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-current','aria-pressed','disabled']});sync();
  }
  // #039: moving selection pill, also when the existing result renderer replaces the tab DOM.
  let prior=null,raf=0;
  function tabs(){raf=0;const group=document.querySelector('.j88-result-tabs');if(!group||!group.getClientRects().length){prior=null;return}
    const active=group.querySelector('button[aria-pressed="true"],button[aria-selected="true"]');if(!active)return;
    const gr=group.getBoundingClientRect(),ar=active.getBoundingClientRect(),next=[ar.left-gr.left+group.scrollLeft,ar.top-gr.top+group.scrollTop,ar.width,ar.height];
    let pill=group.querySelector('.lu-tab-pill');const pos=(v)=>{pill.style.transform='translate('+v[0]+'px,'+v[1]+'px)';pill.style.width=v[2]+'px';pill.style.height=v[3]+'px'};
    if(!pill){pill=document.createElement('span');pill.className='lu-tab-pill';pill.setAttribute('aria-hidden','true');group.prepend(pill);pos(prior||next);void pill.offsetWidth}
    pos(next);prior=next;
  }
  const schedule=()=>{if(!raf)raf=requestAnimationFrame(tabs)};
  if(nav){const root=document.querySelector('#journey88')||document.querySelector('#assessmentFlow');if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','aria-selected','hidden']});window.addEventListener('resize',schedule);schedule()}
  document.addEventListener('keydown',e=>{const t=e.target.closest?.('.j88-result-tabs button');if(!t||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const bs=[...t.parentElement.querySelectorAll('button:not(:disabled)')],i=bs.indexOf(t);if(i<0)return;e.preventDefault();const next=e.key==='Home'?bs[0]:e.key==='End'?bs.at(-1):bs[(i+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length],key=next.dataset.j88ResultTab;next.click();[...document.querySelectorAll('.j88-result-tabs button')].find(b=>b.dataset.j88ResultTab===key)?.focus({preventScroll:true})});
  // #044: preserve independent safety disclosures; keyboard movement across adjacent disclosures.
  document.addEventListener('keydown',e=>{const s=e.target.closest?.('details > summary');if(!s||!['ArrowUp','ArrowDown'].includes(e.key))return;const siblings=[...s.parentElement.parentElement.children].filter(el=>el.matches('details')).map(el=>el.querySelector('summary')).filter(Boolean);if(siblings.length<2)return;e.preventDefault();siblings[(siblings.indexOf(s)+(e.key==='ArrowDown'?1:-1)+siblings.length)%siblings.length].focus()});
  // #028: editable draft input, no storage/telemetry. Native field-sizing where supported.
  if(nav&&!CSS.supports('field-sizing','content')){const resize=t=>{if(!t.matches('textarea[data-draft]:not([readonly])')||!t.getClientRects().length)return;t.style.height='auto';t.style.height=Math.min(480,Math.max(88,t.scrollHeight+4))+'px'};
    document.addEventListener('input',e=>{if(e.target.matches?.('textarea[data-draft]'))resize(e.target)});document.addEventListener('focusin',e=>{if(e.target.matches?.('textarea[data-draft]'))resize(e.target)})}
  const copy=document.getElementById('copyAll'),status=document.getElementById('copyStatus');
  if(copy&&status){let timer;const label=copy.textContent;new MutationObserver(()=>{if(!status.textContent.includes('요청문을 복사했습니다')){clearTimeout(timer);copy.textContent=label;copy.classList.remove('lu-copied');return}clearTimeout(timer);copy.textContent='✓ 복사 완료';copy.classList.add('lu-copied');timer=setTimeout(()=>{copy.textContent=label;copy.classList.remove('lu-copied')},2200)}).observe(status,{childList:true,subtree:true,characterData:true})}
})();
