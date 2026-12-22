/* 값은 data-v에서 읽는다: app.js init()이 화면의 모든 input value를 비우기 때문(2026-12-22 CI에서 확인).
   평가 화면(assessment.html) 25문항 아래의 강점·보호요인 선택 문항 (2026-12-22).
   응답은 메모리에만 두고 저장소(localStorage·sessionStorage)에 쓰지 않는다. 평가 완료 때 snapshot().strengths로 함께 넘긴다. */
(function(){
'use strict';
const S=window.OYStrengths;if(!S)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let box=null;
function rowHtml(x,i){
 return '<div class="oy-str-row" id="oyStr-'+x.id+'" data-state="pending"><div class="oy-str-q"><span class="oy-str-no">'+String.fromCharCode(65+i)+'</span><div><b id="oyStrT-'+x.id+'">'+esc(x.t)+'</b><small>'+esc(x.q)+'</small></div></div>'+
  '<div class="oy-str-opts" role="radiogroup" aria-labelledby="oyStrT-'+x.id+'">'+S.RATE.map(r=>'<label class="oy-str-opt'+(r.v==='unknown'?' is-unk':'')+'" title="'+esc(r.hint)+'"><input type="radio" name="oyStr-'+x.id+'" value="'+r.v+'" data-v="'+r.v+'" data-str-item="'+x.id+'"><span>'+esc(r.t)+'</span></label>').join('')+'</div></div>';
}
function render(){
 const act=document.querySelector('#assessment .eval-actions');if(!act||document.getElementById('oyStrengths'))return;
 box=document.createElement('section');box.className='oy-str';box.id='oyStrengths';box.setAttribute('aria-labelledby','oyStrTitle');
 const grp=g=>S.ITEMS.map((x,i)=>({x,i})).filter(o=>o.x.g===g);
 box.innerHTML='<div class="oy-str-head"><span class="oy-str-tag">선택 문항</span><h3 id="oyStrTitle">강점·보호요인 <span>10문항</span></h3>'+
  '<p>학생이 가진 힘을 함께 봅니다. 결과에서 <b>무엇으로 도울지</b>를 정하는 데 쓰고, 25문항 점수·지원 단계·안전 판정은 바꾸지 않습니다. 모르면 미상, 건너뛰어도 됩니다.</p>'+
  '<dl class="oy-str-legend">'+S.RATE.map(r=>'<div><dt>'+esc(r.t)+'</dt><dd>'+esc(r.hint)+'</dd></div>').join('')+'</dl></div>'+
  ['ext','int'].map(g=>'<h4 class="oy-str-group">'+esc(S.GROUP[g])+'</h4>'+grp(g).map(o=>rowHtml(o.x,o.i)).join('')).join('')+
  '<label class="oy-str-memo" for="oyStrMemo">학생이 말한 강점·바람 <span>(선택 · 이름·연락처 없이)</span></label>'+
  '<textarea id="oyStrMemo" maxlength="'+S.MEMO_MAX+'" rows="3" spellcheck="false" placeholder="예: 그림 그릴 때 시간 가는 줄 모른다고 함. 담임 선생님과는 이야기한다고 함."></textarea>'+
  '<p class="oy-str-count" id="oyStrCount" aria-live="polite"></p>'+
  '<details class="oy-str-why"><summary>이 문항을 둔 근거</summary><ul>'+S.SOURCES.map(s=>'<li>'+esc(s.ref)+' <small>'+esc(s.use)+'</small></li>').join('')+'</ul></details>';
 act.parentNode.insertBefore(box,act);
 box.addEventListener('change',e=>{if(e.target.dataset.strItem){mark();changed()}});
 let t=0;box.addEventListener('input',e=>{if(e.target.id==='oyStrMemo'){clearTimeout(t);t=setTimeout(changed,400)}});
 mark();
}
function get(){
 if(!box)return null;const ratings={};
 box.querySelectorAll('input[data-str-item]:checked').forEach(n=>{ratings[n.dataset.strItem]=n.dataset.v==='unknown'?'unknown':+n.dataset.v});
 return S.clean({ratings,memo:(document.getElementById('oyStrMemo')||{}).value||''});
}
function mark(){
 if(!box)return;let n=0;
 S.ITEMS.forEach(x=>{const on=!!box.querySelector('input[name="oyStr-'+x.id+'"]:checked');if(on)n++;const r=document.getElementById('oyStr-'+x.id);if(r)r.dataset.state=on?'done':'pending'});
 const c=document.getElementById('oyStrCount');if(c)c.textContent=n?n+'/10 선택함 · 결과의 강점 종합 판단에 반영됩니다':'아직 고르지 않음 · 선택 문항입니다';
}
function changed(){
 if(window.parent!==window)window.parent.postMessage({type:'oy-strengths-v1',data:get()},location.origin);
}
function set(data){
 if(!box)render();if(!box)return;const d=S.clean(data);
 box.querySelectorAll('input[data-str-item]').forEach(n=>{n.checked=!!(d&&Object.prototype.hasOwnProperty.call(d.ratings,n.dataset.strItem)&&String(d.ratings[n.dataset.strItem])===n.dataset.v)});
 const m=document.getElementById('oyStrMemo');if(m)m.value=d?d.memo:'';
 mark();
}
function reset(){set(null)}
window.OYStrengthsField=Object.freeze({get,set,reset});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
})();
