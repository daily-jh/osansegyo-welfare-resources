// A user-initiated walkthrough. The assessment and filter state are read-only.
(() => {
  const trigger = document.querySelector('[data-screen-guide]');
  if (!trigger) return;
  const resource = Boolean(document.querySelector('#keyword'));
  const steps = resource ? [
    ['#keyword', '복지자원 검색', '기관명, 사업명 또는 필요한 도움을 입력하세요.'],
    ['#resultCount', '검색 결과', '현재 조건에 맞는 기관 수입니다. 기관명을 선택하면 연락처와 사업을 살펴볼 수 있습니다.'],
    ['.quick-open', '빠른 탐색', '기관 상세창을 바로 열 수 있습니다. 키보드에서는 Ctrl 또는 ⌘와 K를 함께 누르세요.']
  ] : [
    ['[data-oy-step="0"]', '선별평가', '25개 문항에 응답합니다. 확인하기 어려운 항목은 미상으로 구분하세요.'],
    ['#luStageLabel', '현재 단계', '현재 보고 있는 평가 단계를 표시합니다.'],
    ['[data-oy-lib]', '추가자료', '문항과 척도에 관한 자료는 평가를 시작하기 전에도 열 수 있습니다.']
  ];
  const panel = document.createElement('dialog');
  panel.className = 'wf-guide';
  panel.setAttribute('aria-labelledby','wf-guide-title');
  panel.innerHTML = '<div class="wf-guide-frame" aria-hidden="true"></div><section><div aria-live="polite"><small></small><h2 id="wf-guide-title"></h2><p></p></div><footer><button type="button" data-dismiss>닫기</button><button type="button" data-back>이전</button><button type="button" data-next>다음</button></footer></section>';
  document.body.append(panel);
  const frame = panel.querySelector('.wf-guide-frame');
  const card = panel.querySelector('section');
  const next = panel.querySelector('[data-next]');
  const back = panel.querySelector('[data-back]');
  let index = 0, active = [], originY = 0;
  function position() {
    if (!panel.open) return;
    const bounds = active[index].element.getBoundingClientRect();
    Object.assign(frame.style,{left:bounds.left-4+'px',top:bounds.top-4+'px',width:bounds.width+8+'px',height:bounds.height+8+'px'});
    const h=card.getBoundingClientRect().height;
    const below=bounds.bottom+12;
    card.style.top=Math.max(8,Math.min(innerHeight-h-8,below+h<=innerHeight?below:bounds.top-h-12))+'px';
  }
  function show() {
    const {element,title,description}=active[index];
    element.scrollIntoView({block:'center',behavior:'instant'});
    panel.querySelector('small').textContent=(index+1)+' / '+active.length;
    panel.querySelector('h2').textContent=title;
    panel.querySelector('p').textContent=description;
    back.disabled=index===0;
    next.textContent=index===active.length-1?'마치기':'다음';
    position();
  }
  trigger.onclick=()=>{
    active=steps.map(([selector,title,description])=>({element:document.querySelector(selector),title,description})).filter(step=>step.element?.getClientRects().length);
    if(!active.length)return;
    originY=scrollY;index=0;panel.showModal();show();next.focus({preventScroll:true});
  };
  next.onclick=()=>{if(index===active.length-1)panel.close();else {index++;show();}};
  back.onclick=()=>{if(index>0){index--;show();}};
  panel.querySelector('[data-dismiss]').onclick=()=>panel.close();
  panel.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
      event.preventDefault();
      panel.close();
    }
  });
  panel.addEventListener('close',()=>{window.scrollTo({top:originY,behavior:'instant'});trigger.focus({preventScroll:true});});
  window.addEventListener('resize',position);
  window.addEventListener('scroll',position,{passive:true});
})();
