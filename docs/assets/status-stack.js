// Only short action confirmations are supplied by the caller.
(() => {
  let region, timer;
  function schedule() {
    clearTimeout(timer);
    if (!region?.children.length || region.matches(':hover,:focus-within')) return;
    timer=setTimeout(()=>{region.lastElementChild?.remove();schedule();},4200);
  }
  function show(message) {
    const parent=document.querySelector('dialog:modal')||document.body;
    if (!region) {
      region=document.createElement('div');
      region.className='wf-notices';
      region.setAttribute('aria-label','작업 알림');
      region.addEventListener('pointerenter',()=>clearTimeout(timer));
      region.addEventListener('pointerleave',schedule);
      region.addEventListener('focusin',()=>clearTimeout(timer));
      region.addEventListener('focusout',()=>requestAnimationFrame(schedule));
    }
    if(region.parentElement!==parent)parent.append(region);
    const item=document.createElement('div');
    item.className='wf-notice';
    const text=document.createElement('span');
    text.textContent=message;
    const dismiss=document.createElement('button');
    dismiss.type='button';dismiss.setAttribute('aria-label','알림 닫기');dismiss.textContent='×';
    dismiss.onclick=()=>{const fallback=region.parentElement?.querySelector('[data-close]');item.remove();if(!region.children.length)fallback?.focus();schedule();};
    item.append(text,dismiss);
    region.prepend(item);
    while(region.children.length>3)region.lastElementChild.remove();
    schedule();
  }
  window.WelfareStatus=Object.freeze({show});
})();
