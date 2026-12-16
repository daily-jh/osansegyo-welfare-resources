// 오산 복지자원 찾기 하단 이용현황. OY-RALS(youth-risk/usage.js)와 같은 집계 Worker를 쓰되,
// 평가 페이지 수치와 섞이지 않도록 별도 경로(/site, site=resources)로 보낸다.
// 보내는 값: 사이트 구분과 중복 방지용 임시 난수뿐. 검색어·기관·쿠키·브라우저 저장소는 쓰지 않는다.
(function(){
"use strict";
var SITE="resources",base=window.YOUTH_USAGE_ENDPOINT||"";
function el(id){return document.getElementById(id)}
function status(text){var s=el("siteUsageStatus");if(s)s.textContent=text}
function display(data){var keys=["visitsToday","visitsTotal"];if(!data||!keys.every(function(k){return Number.isSafeInteger(data[k])&&data[k]>=0})||!/^\d{4}-\d{2}-\d{2}$/.test(data.day)||!/^\d{4}-\d{2}-\d{2}$/.test(data.since))throw Error("Invalid counts");keys.forEach(function(k){var d=el("site"+k.charAt(0).toUpperCase()+k.slice(1));if(d)d.textContent=data[k].toLocaleString("ko-KR")+"회"});var c=el("siteCombinedTotal");if(c&&Number.isSafeInteger(data.combinedVisitsTotal)&&data.combinedVisitsTotal>=data.visitsTotal)c.textContent=data.combinedVisitsTotal.toLocaleString("ko-KR")+"회";status("한국시간 "+data.day+" 기준 · 첫 화면은 "+data.since+"부터 집계"+(/^\d{4}-\d{2}-\d{2}$/.test(data.combinedSince||"")?" · 두 화면 합계는 "+data.combinedSince+"부터":""))}
async function send(id){var url=new URL("site",base);if(url.protocol!=="https:")throw Error("HTTPS required");var r=await fetch(url.href,{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"application/json"},body:JSON.stringify({site:SITE,id:id}),signal:AbortSignal.timeout(8000)});if(r.status===404||r.status===400){status("이용현황 집계를 준비하고 있습니다. 연결되면 이 자리에 방문 횟수가 표시됩니다.");return}if(!r.ok)throw Error("Unavailable");display(await r.json())}
function start(){if(!el("siteUsageStatus"))return;if(!base){status("이용현황 집계 연결을 준비하고 있습니다.");return}var id;try{id=crypto.randomUUID()}catch(e){status("이 기기에서는 익명 집계를 이용할 수 없습니다. 검색은 계속 이용할 수 있습니다.");return}return send(id).catch(function(){status("집계 연결을 확인할 수 없습니다. 검색은 계속 이용할 수 있습니다.")})}
window.siteUsageHome={start:start};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
