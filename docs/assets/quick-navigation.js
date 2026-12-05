// Lucian 046. Commands use the current page's actions and never persist queries.
(() => {
  const trigger = document.querySelector('.quick-open');
  if (!trigger) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'quick-navigation';
  dialog.setAttribute('aria-label', '빠른 탐색');
  dialog.innerHTML = '<label class="wf-floating"><input type="search" placeholder=" " autocomplete="off" aria-controls="quick-results"><span>기능·기관 빠른 탐색</span></label><div id="quick-results"></div><button type="button" data-close>닫기</button>';
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('#quick-results');
  const keyword = document.querySelector('#keyword');
  let commands = [];
  function render() {
    const term = input.value.trim();
    results.replaceChildren();
    const matches = commands.filter(item => item.label.includes(term)).slice(0, 12);
    for (const item of matches) {
      const button = document.createElement('button');
      button.type = 'button';
      const offset = item.label.indexOf(term);
      const mark = document.createElement('mark');
      mark.textContent = term;
      button.append(item.label.slice(0, offset), mark, item.label.slice(offset + term.length));
      button.onclick = () => { dialog.close(); item.run(); };
      results.append(button);
    }
    if (!matches.length) results.textContent = '일치하는 항목이 없습니다.';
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
    } else {
      for (const button of document.querySelectorAll('.oy-nav5 button:not(:disabled)')) {
        commands.push({label: button.textContent.trim(), run: () => { button.click(); button.focus(); }});
      }
    }
    input.value = '';
    render();
    dialog.showModal();
    input.focus();
  }
  trigger.addEventListener('click', () => { trigger.focus(); open(); });
  input.addEventListener('input', render);
  dialog.querySelector('[data-close]').onclick = dismiss;
  dialog.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      dismiss();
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
