/* 이전 버전 화면(classic.html)으로 새 화면의 응답을 넘겨받아 같은 응답으로 결과를 다시 보이는 다리.
   2026-12-21 지훈: 새 화면을 메인으로 올리고, 결과 위쪽 "이전 버전으로 자세히 보기"로 같은 응답을
   이전 버전의 척도분석·서술기록·통합사정으로 해석해 볼 수 있게 한다.
   · 새 화면이 이 창을 열 때만(#from-renewal, 같은 출처의 opener) 동작한다.
   · 응답은 창끼리 postMessage로만 건너오고 저장소(sessionStorage·localStorage·주소)에는 남기지 않는다.
   · 넘겨받은 값으로 평가 화면(assessment.html)의 문항 단추를 직접 눌러 채우고, 평소처럼 "평가 완료"를 누른다.
     점수·판정은 이전 버전 엔진이 그대로 다시 계산한다. */
(function(){'use strict';
if(location.hash!=='#from-renewal')return;
const origin=location.origin,opener=window.opener;
const msg=t=>{const m=document.getElementById('oyHandoffMsg');if(m)m.textContent=t?' · '+t:''};
try{history.replaceState(null,'',location.pathname+location.search)}catch(_){}
if(!opener||opener.closed){msg('새 화면 창을 찾지 못했습니다. 새 화면에서 다시 눌러 주세요.');return}
let done=false;
const frameDoc=()=>{const f=document.getElementById('assessmentFrame');try{return f&&f.contentDocument}catch(_){return null}};
const ready=d=>!!(d&&d.readyState==='complete'&&d.querySelector('#qi24 input[type="radio"]'));
function waitFrame(cb,tries){const d=frameDoc();if(ready(d))return cb(d);if((tries||0)>150){msg('평가 화면을 불러오지 못했습니다.');return}setTimeout(()=>waitFrame(cb,(tries||0)+1),100)}
const click=el=>{if(el&&!el.checked)el.click()};
function setSelect(d,id,v){const s=d.getElementById(id);if(!s||v==null||v==='')return;if([...s.options].some(o=>o.value===v)){s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}}
function fill(d,data){
 const ans=Array.isArray(data.answers)?data.answers:[];
 ans.forEach((v,i)=>{const val=v==='unknown'?'unknown':String(v);click(d.querySelector('#qi'+i+' input[type="radio"][value="'+val.replace(/"/g,'')+'"]'))});
 (data.explicit||[]).forEach(x=>{d.querySelectorAll('[data-urgent]').forEach(n=>{if(n.getAttribute('data-urgent')===x)click(n)})});
 const st=data.student||{};setSelect(d,'studentGrade',st.grade);setSelect(d,'studentGender',st.gender);setSelect(d,'studentDong',st.dong);
 Object.entries(data.followups||{}).forEach(([n,v])=>click(d.querySelector('#safetyFollowups input[data-item="'+String(n).replace(/\D/g,'')+'"][value="'+String(v).replace(/"/g,'')+'"]')));
 const t=d.getElementById('oyCaseContextText');if(t&&typeof data.caseContext==='string'&&data.caseContext){t.value=data.caseContext.slice(0,5000);t.dispatchEvent(new Event('input',{bubbles:true}))}
 const got=ans.filter((v,i)=>{const val=v==='unknown'?'unknown':String(v),el=d.querySelector('#qi'+i+' input[type="radio"][value="'+val+'"]');return el&&el.checked}).length;
 return got;
}
window.addEventListener('message',e=>{
 if(done||e.origin!==origin||e.source!==opener||!e.data||e.data.type!=='oy-legacy-data-v1')return;
 done=true;const data=e.data;
 if(!Array.isArray(data.answers)||data.answers.length!==25){msg('넘겨받은 응답이 올바르지 않습니다.');return}
 msg('새 화면의 응답을 채우는 중…');
 waitFrame(d=>{
  const got=fill(d,data);
  if(got!==25){msg('응답 '+got+'/25개만 채웠습니다. 빈 문항을 확인해 주세요.');return}
  // 안전 추가확인 단추는 문항 응답 뒤에 생기므로 한 번 더 채운다.
  setTimeout(()=>{fill(d,data);const next=document.getElementById('nextStep');if(next)next.click();
   msg('새 화면에서 넘겨받은 응답입니다(저장되지 않음). 점수·판정은 이 화면에서 다시 계산했습니다.');document.body.dataset.handoff='done'},300);
 });
});
opener.postMessage({type:'oy-legacy-request-v1'},origin);
setTimeout(()=>{if(!done)msg('새 화면에서 응답을 받지 못했습니다. 새 화면 창을 닫지 말고 다시 눌러 주세요.')},6000);
})();
