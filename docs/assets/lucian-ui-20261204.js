/* UI-only: existing navigation is the source of truth; does not read assessment data. */
(() => {
  'use strict';
  const jump = document.getElementById('luSearchReturn');
  if (jump) jump.addEventListener('click', event => {
    const input = document.getElementById('keyword');
    if (!input) return;
    event.preventDefault();
    input.focus({preventScroll:true});
    input.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });
  const nav = document.querySelector('.oy-nav5');
  const stage = document.getElementById('luStageLabel');
  if (!nav || !stage) return;
  const steps = {0:1,1:2,2:3,3:4,6:4,8:4,7:5};
  const names = ['','선별평가','결과해석','지역자원연계','기관별 개입방안','최종보고서'];
  const bars = [...document.querySelectorAll('.lu-stage-rail i')];
  const sync = () => {
    const lib = nav.querySelector('[data-oy-lib][aria-pressed="true"]');
    const current = nav.querySelector('[data-oy-step][aria-current="step"]');
    const n = lib ? undefined : current ? steps[current.dataset.oyStep] : undefined;
    const label = lib ? '추가자료 · 평가 단계 외' : n ? '현재 단계 '+n+'/5 · '+names[n] : '추가 작업 · 평가 단계 외';
    if (stage.textContent !== label) stage.textContent = label;
    bars.forEach((bar,i)=>bar.classList.toggle('is-current',i===n-1));
  };
  new MutationObserver(sync).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-current','aria-pressed']});
  sync();
})();
