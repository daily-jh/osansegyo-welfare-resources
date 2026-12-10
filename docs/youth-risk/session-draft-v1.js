/* OY-RALS 작성 중 임시 복구(sessionStorage). 새로고침으로 25문항 응답이 사라지는 일을 막는다.
   - 저장 위치: 이 탭의 sessionStorage뿐. 서버로 보내지 않으며 탭을 닫으면 브라우저가 지운다.
   - 저장 항목: 25문항 응답, 안전 체크, 추가확인 답, 학년·성별·거주지.
   - 저장하지 않는 것: 이름, 사례 정보 서술(자유 기록). 서술에는 식별정보가 들어갈 수 있어 복구 대상에서 뺐다.
   - 판정은 복구한 응답을 평소처럼 다시 입력한 것과 똑같이 계산한다(점수·단계 산식은 건드리지 않는다). */
(function(root){'use strict';
const KEY='oyDraftV1',VERSION='1.0.0-20261210';
const doc=root.document;
const store={get(){try{return root.sessionStorage.getItem(KEY)}catch(_){return null}},set(v){try{root.sessionStorage.setItem(KEY,v);return true}catch(_){return false}},del(){try{root.sessionStorage.removeItem(KEY)}catch(_){}}};
const SELECTS=['studentGrade','studentGender','studentDong'];
function collect(){
  const a=Array(25).fill(null);
  doc.querySelectorAll('input[type="radio"][name^="q"]:checked').forEach(n=>{const i=Number(n.name.slice(1));if(Number.isInteger(i)&&i>=0&&i<25)a[i]=n.value});
  const urgent=[...doc.querySelectorAll('#safetyChecks input[data-urgent]')].map((n,i)=>n.checked?i:-1).filter(i=>i>=0);
  const follow={};doc.querySelectorAll('#safetyFollowups input:checked').forEach(n=>{follow[n.dataset.item]=n.value});
  const sel={};SELECTS.forEach(id=>{const e=doc.getElementById(id);if(e&&e.value)sel[id]=e.value});
  return {v:VERSION,a,urgent,follow,sel};
}
function answered(d){return d&&Array.isArray(d.a)&&d.a.some(x=>x!=null)}
function save(){const d=collect();if(answered(d)||d.urgent.length)store.set(JSON.stringify(d));else store.del()}
function valid(d){return d&&Array.isArray(d.a)&&d.a.length===25&&d.a.every(x=>x==null||x==='unknown'||/^[0-4]$/.test(x))}
function restore(d){
  d.a.forEach((v,i)=>{if(v==null)return;const n=doc.querySelector('input[type="radio"][name="q'+i+'"][value="'+v+'"]');if(n)n.click()});
  const boxes=[...doc.querySelectorAll('#safetyChecks input[data-urgent]')];(d.urgent||[]).forEach(i=>{if(boxes[i]&&!boxes[i].checked)boxes[i].click()});
  Object.entries(d.follow||{}).forEach(([item,val])=>{const n=doc.querySelector('#safetyFollowups input[data-item="'+item+'"][value="'+val+'"]');if(n)n.click()});
  SELECTS.forEach(id=>{const e=doc.getElementById(id),v=d.sel&&d.sel[id];if(e&&v&&[...e.options].some(o=>o.value===v)){e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))}});
}
function banner(d){
  const n=d.a.filter(x=>x!=null).length;
  const el=doc.createElement('div');el.className='oy-draft-bar';el.setAttribute('role','status');el.setAttribute('data-oy-draft','');
  el.innerHTML='<p><b>이전에 작성하던 응답 '+n+'문항이 있습니다.</b> 이 탭에만 임시로 남아 있고 서버로 보내지 않으며, 탭을 닫으면 지워집니다. 이름과 서술 기록은 저장하지 않습니다.</p><div><button type="button" class="btn btn-primary" data-oy-draft-restore>이전 작성 내용 복구하기</button> <button type="button" class="btn" data-oy-draft-discard>지우고 새로 시작</button></div>';
  el.addEventListener('click',e=>{
    if(e.target.closest('[data-oy-draft-restore]')){restore(d);el.remove();const s=doc.getElementById('flowStatus')||null;if(s)s.textContent='임시 저장된 응답을 복구했습니다. 이름과 서술 기록은 다시 입력해 주세요.'}
    else if(e.target.closest('[data-oy-draft-discard]')){store.del();el.remove()}
  });
  const host=doc.querySelector('main')||doc.body;host.prepend(el);
}
function boot(){
  if(!doc||!doc.getElementById('safetyChecks'))return;
  const raw=store.get();let d=null;try{d=raw?JSON.parse(raw):null}catch(_){d=null}
  const already=collect();
  if(valid(d)&&answered(d)&&!answered(already))banner(d);
  let t=0;const later=()=>{clearTimeout(t);t=setTimeout(save,250)};
  doc.addEventListener('change',e=>{if(e.target&&e.target.matches&&e.target.matches('input,select'))later()},true);
  const reset=doc.getElementById('reset');if(reset)reset.addEventListener('click',()=>setTimeout(()=>{if(!answered(collect()))store.del()},0));
}
if(doc){if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0));else setTimeout(boot,0)}
const api=Object.freeze({KEY,VERSION,collect,restore});if(typeof module!=='undefined')module.exports=api;else root.OYSessionDraft=api;
})(typeof window!=='undefined'?window:globalThis);
