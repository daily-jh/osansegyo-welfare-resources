// Lucian 046. Commands use the current page's actions and never persist queries.
// 2026-12-16 OY-RALS 7단계: 청소년 화면(.oy-nav7)에서는 번호·이름·설명을 나눠 보이고,
// 06 하위 항목을 묶고, 현재·생략·잠김 상태를 표시한다. 복지자원 찾기 홈은 예전 모양 그대로 둔다.
(() => {
  const trigger = document.querySelector('.quick-open');
  if (!trigger) return;
  const keyword = document.querySelector('#keyword');
  const stepNav = keyword ? null : document.querySelector('.oy-nav7');
  const dialog = document.createElement('dialog');
  dialog.className = 'quick-navigation' + (stepNav ? ' qn-steps' : '');
  dialog.setAttribute('aria-label', '빠른 탐색');
  dialog.innerHTML = stepNav
    ? '<div class="qn-head"><p class="qn-title">빠른 탐색</p><button type="button" class="qn-x" data-close aria-label="닫기">×</button></div>'
      + '<label class="qn-search"><span class="qn-search-label">기능·기관 빠른 탐색</span><input type="search" placeholder="단계·기관 이름으로 찾기" autocomplete="off" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="quick-results"></label>'
      + '<div id="quick-results" role="listbox" aria-label="이동할 단계"></div>'
      + '<p class="qn-foot"><span class="qn-keys" aria-hidden="true"><kbd>↑</kbd><kbd>↓</kbd> 이동 <kbd>Enter</kbd> 열기 <kbd>Esc</kbd> 닫기</span><button type="button" class="qn-close" data-close>닫기</button></p>'
    : '<label class="wf-floating"><input type="search" placeholder=" " autocomplete="off" aria-controls="quick-results"><span>기능·기관 빠른 탐색</span></label><div id="quick-results"></div><button type="button" data-close>닫기</button>';
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('#quick-results');
  let commands = [];
  let active = -1;

  // 검색어가 들어 있는 부분을 <mark>로 감싼 글 조각을 만든다.
  function marked(text, term) {
    const frag = document.createDocumentFragment();
    const at = term ? text.indexOf(term) : -1;
    if (at < 0) { frag.append(text); return frag; }
    const mark = document.createElement('mark');
    mark.textContent = term;
    frag.append(text.slice(0, at), mark, text.slice(at + term.length));
    return frag;
  }

  function renderPlain(term) {
    const matches = commands.filter(item => item.label.includes(term)).slice(0, 12);
    for (const item of matches) {
      const button = document.createElement('button');
      button.type = 'button';
      button.append(marked(item.label, term));
      button.onclick = () => { dialog.close(); item.run(); };
      results.append(button);
    }
    if (!matches.length) results.textContent = '일치하는 항목이 없습니다.';
  }

  function options() { return [...results.querySelectorAll('[role=option]:not([aria-disabled=true])')]; }
  function setActive(index) {
    const list = options();
    list.forEach(el => el.removeAttribute('data-active'));
    if (!list.length) { active = -1; input.removeAttribute('aria-activedescendant'); return; }
    active = (index + list.length) % list.length;
    const el = list[active];
    el.setAttribute('data-active', '');
    input.setAttribute('aria-activedescendant', el.id);
    el.scrollIntoView({block: 'nearest'});
  }

  function renderSteps(term) {
    const hit = item => !term || [item.num, item.name, item.desc, item.group].join(' ').includes(term);
    const matches = commands.filter(hit);
    let lastGroup = null, n = 0;
    for (const item of matches) {
      if (item.group && item.group !== lastGroup) {
        const head = document.createElement('div');
        head.className = 'qn-group';
        head.setAttribute('role', 'presentation');
        const b = document.createElement('b'); b.textContent = item.groupNum;
        const s = document.createElement('span'); s.append(marked(item.groupName, term));
        head.append(b, s);
        results.append(head);
      }
      lastGroup = item.group || null;
      const tagText = {current: '현재 단계', skip: '생략', locked: '평가 후 열림'}[item.state];
      const row = document.createElement('div');
      row.id = 'quick-opt-' + (n++);
      row.className = 'qn-item' + (item.group ? ' qn-sub' : '') + (item.key ? ' qn-key' : '') + (item.num === '+' ? ' qn-extra' : '');
      row.setAttribute('role', 'option');
      row.dataset.state = item.state;
      row.setAttribute('aria-selected', String(item.state === 'current'));
      if (item.state === 'skip' || item.state === 'locked') row.setAttribute('aria-disabled', 'true');
      const num = document.createElement('span');
      num.className = 'qn-num';
      num.textContent = item.group ? '' : item.num;
      num.setAttribute('aria-hidden', 'true');
      const text = document.createElement('span');
      text.className = 'qn-text';
      const name = document.createElement('strong');
      name.append(marked(item.name, term));
      text.append(name);
      if (item.desc) {
        const desc = document.createElement('small');
        desc.append(marked(item.desc, term));
        text.append(desc);
      }
      row.append(num, text);
      if (tagText) {
        const tag = document.createElement('em');
        tag.className = 'qn-tag';
        tag.textContent = tagText;
        row.append(tag);
      }
      // 화면 읽기 프로그램에는 번호와 이름을 띄어 읽힌다.
      row.setAttribute('aria-label', [item.group ? item.groupName : item.num, item.name, item.desc, tagText].filter(Boolean).join(', '));
      if (item.state !== 'skip' && item.state !== 'locked') {
        row.addEventListener('click', () => { dialog.close(); item.run(); });
        row.addEventListener('pointermove', () => { const i = options().indexOf(row); if (i !== active) setActive(i); });
      }
      results.append(row);
    }
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'qn-empty';
      empty.textContent = '일치하는 항목이 없습니다.';
      results.append(empty);
    }
    const cur = options().findIndex(el => el.dataset.state === 'current');
    setActive(term ? 0 : Math.max(cur, 0));
  }

  function render() {
    const term = input.value.trim();
    results.replaceChildren();
    active = -1;
    if (stepNav) renderSteps(term); else renderPlain(term);
  }

  function stepCommands() {
    const list = [];
    const read = (button, extra) => {
      const num = button.querySelector('b')?.textContent.trim() || '';
      const name = button.querySelector('span')?.textContent.trim() || button.textContent.trim();
      const desc = button.querySelector('small')?.textContent.trim() || '';
      const current = button.getAttribute('aria-current') === 'step' || button.getAttribute('aria-pressed') === 'true';
      const skip = button.classList.contains('oy-nav-skip');
      const state = current ? 'current' : skip ? 'skip' : button.disabled ? 'locked' : 'open';
      list.push({num, name, desc, state, key: button.classList.contains('oy-nav-key'), ...extra,
        run: () => { button.click(); button.focus(); }});
    };
    for (const child of stepNav.children) {
      if (child.matches('button')) read(child, {});
      else if (child.classList.contains('oy-nav-group')) {
        const label = child.querySelector('p');
        const groupNum = label?.querySelector('b')?.textContent.trim() || '';
        const groupName = label?.querySelector('span')?.textContent.trim() || '';
        for (const sub of child.querySelectorAll('button')) read(sub, {group: groupNum + ' ' + groupName, groupNum, groupName});
      }
    }
    return list;
  }

  let returnFocus = trigger;
  function dismiss() {
    dialog.close();
    returnFocus.focus({preventScroll: true});
  }
  function open() {
    if (document.querySelector('dialog[open]')) return;
    returnFocus = document.activeElement === document.body ? trigger : document.activeElement;
    commands = [];
    if (keyword) {
      commands.push({label: '기관·서비스 검색', run: () => keyword.focus()});
      for (const org of window.WELFARE_DATA?.organizations || []) {
        if (['중단', '폐지'].includes(org.status)) continue;
        commands.push({label: org.name, run: () => {
          window.dispatchEvent(new CustomEvent('resource-open-organization', {detail: org.id}));
        }});
      }
    } else if (stepNav) {
      commands = stepCommands();
    } else {
      for (const button of document.querySelectorAll('.oy-nav5 button:not(:disabled)')) {
        commands.push({label: button.textContent.trim(), run: () => { button.click(); button.focus(); }});
      }
    }
    input.value = '';
    dialog.showModal();
    render();
    input.focus();
  }
  trigger.addEventListener('click', () => { trigger.focus(); open(); });
  input.addEventListener('input', render);
  dialog.querySelectorAll('[data-close]').forEach(button => { button.onclick = dismiss; });
  // 창 바깥(어두운 배경)을 누르면 닫는다.
  dialog.addEventListener('click', event => {
    if (!stepNav || event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dismiss();
  });
  dialog.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      dismiss();
      return;
    }
    if (stepNav) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (event.target !== input) input.focus();
        setActive(active + (event.key === 'ArrowDown' ? 1 : -1));
      } else if (event.key === 'Enter' && event.target === input) {
        event.preventDefault();
        options()[active]?.click();
      } else if ((event.key === 'Home' || event.key === 'End') && event.target === input && !input.value) {
        event.preventDefault();
        setActive(event.key === 'Home' ? 0 : -1);
      }
      return;
    }
    const buttons = [...results.querySelectorAll('button')];
    if (!buttons.length) return;
    if (event.key === 'Enter' && event.target === input) {
      event.preventDefault();
      buttons[0].click();
    } else if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      const index = buttons.indexOf(event.target);
      const next = event.key === 'ArrowDown' ? index + 1 : index < 0 ? -1 : index - 1;
      buttons[(next + buttons.length) % buttons.length].focus();
    }
  });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) dismiss(); else open();
    }
  });
})();
