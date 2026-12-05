// Practitioner review marks are scoped to this open page and to the current assessment.
(() => {
  const reviews = new Map();
  const tasks = ['담당 권역과 이용 대상 대조', '신청 조건과 필요 서류 검토', '현재 접수 여부를 확인할 창구 검토'];
  class ReferralReview extends HTMLElement {
    connectedCallback() {
      const key = this.getAttribute('resource-key');
      if (!key || this.firstElementChild) return;
      const selected = reviews.get(key) || new Set();
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      const count = document.createElement('span');
      summary.append('기관연계 검토 ', count);
      const list = document.createElement('fieldset');
      const legend = document.createElement('legend');
      legend.textContent = '의뢰 전 검토 항목';
      list.append(legend);
      function updateCount() {
        count.textContent = selected.size + ' / ' + tasks.length;
      }
      tasks.forEach((text, index) => {
        const label = document.createElement('label');
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = selected.has(index);
        box.onchange = () => {
          if (box.checked) selected.add(index); else selected.delete(index);
          if (selected.size) reviews.set(key, selected); else reviews.delete(key);
          updateCount();
        };
        label.append(box, text);
        list.append(label);
      });
      updateCount();
      details.append(summary, list);
      this.append(details);
    }
  }
  customElements.define('referral-review', ReferralReview);
  window.addEventListener('referral-review-reset', () => reviews.clear());
})();
