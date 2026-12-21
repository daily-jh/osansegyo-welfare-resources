'use strict';
/* OY-RALS 결과 7단계(2026-12-16) 안내 문장 회귀 시험과 확인용 화면 캡처.
   가상 응답으로 서술기록이 없는 사례와 있는 사례를 각각 끝까지 눌러 보고,
   02 척도분석 안내가 서술 유무에 맞게 바뀌는지, 같은 안내가 두 번 나오지 않는지 확인한다.
   02~07 각 단계 화면은 artifacts/youth-stage-browser/flow7/ 에 남는다(CI 화면 묶음에 포함). */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const out=path.join(process.cwd(),'artifacts','youth-stage-browser','flow7');fs.mkdirSync(out,{recursive:true});
const ANSWERS=[0,0,2,3,1,2,3,0,2,3,1,0,2,3,2,1,0,3,2,1,2,3,2,1,0];
const NOTE='가상 서술: 담임교사 관찰로 최근 한 달 동안 지각이 잦고 수업 중 엎드려 있는 일이 많다. 보호자 통화에서 집안 형편이 어렵다고 들었다. 학생은 동생을 돌보느라 숙제를 못 한다고 말했다.';
const STEPS=[['1','02-척도분석'],['9','03-서술기록분석'],['10','04-통합사정'],['2','05-지역자원연계'],['6','06-학교'],['8','06-교육지원청'],['3','06-복지관기관'],['7','07-최종보고서']];
async function run(browser,narr){
 const tag=narr?'서술있음':'서술없음';
 const page=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.dismiss());
 // 시험 방문이 운영 이용현황에 잡히지 않게 막는다.
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));
 await page.route('https://osan-youth-usage.daily-89.workers.dev/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:'{}'}));
 await page.goto(base+'classic.html',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>document.getElementById('assessmentFrame').contentDocument?.readyState==='complete',null,{timeout:20000});
 if(await page.locator('#startAssessment').isVisible().catch(()=>false))await page.locator('#startAssessment').click();
 const frame=page.frameLocator('#assessmentFrame');
 const pick=async loc=>{try{await loc.check({force:true,timeout:12000})}catch(e){if(!/did not change its state/.test(String(e)))throw e;await page.waitForTimeout(400);await loc.check({force:true,timeout:12000})}};
 for(let i=0;i<25;i++)await pick(frame.locator('#qi'+i+' input[type="radio"][value="'+ANSWERS[i]+'"]'));
 if(narr)await frame.locator('#oyCaseContextText').fill(NOTE);
 await frame.locator('#complete').click();
 await page.locator('#journey88 .j88-result-pane').first().waitFor({state:'visible',timeout:25000});

 // 02 척도분석: 단계 안내 한 줄만 두고, 서술 유무에 맞는 말을 한다.
 const lead=await page.locator('#oyStepLead').innerText(),status=await page.locator('#flowStatus').innerText();
 if(narr){
  assert.match(lead,/서술기록까지 합친 결론/,tag+' 02 안내');
  assert.match(status,/03 서술기록 분석/,tag+' 순서 안내에 03 포함');
 }else{
  assert.doesNotMatch(lead,/서술기록까지 합친/,tag+' 02 안내가 없는 서술을 말하지 않음');
  assert.match(lead,/서술기록이 없어 03 서술기록 분석은 건너뛰고/,tag+' 02 안내');
  assert.doesNotMatch(status,/03 서술기록 분석/,tag+' 순서 안내에서 03 생략');
 }
 assert.equal(await page.locator('#journey88 .j88-result-pane > .j88-view-note').count(),0,tag+' 02 안에 단계 안내를 되풀이하는 회색 상자 없음');

 for(const [step,name] of STEPS){
  const btn=page.locator('.flow-nav [data-oy-step="'+step+'"]');
  if(!(await btn.isEnabled())){assert.equal(step,'9',tag+' 03만 생략될 수 있음');assert.ok(!narr,tag+' 서술이 있으면 03이 열림');continue;}
  await btn.click();await page.waitForTimeout(1200);
  await page.evaluate(()=>document.getElementById('assessmentFlow').scrollIntoView({block:'start'}));await page.waitForTimeout(300);
  if(step==='10'){
   await page.locator('#oyOnePage .oy1-how').waitFor({state:'visible',timeout:20000});
   const how=await page.locator('#oyOnePage .oy1-how').innerText();
   if(narr)assert.match(how,/03 서술기록 분석/,tag+' 04 보는 방법');else assert.match(how,/서술기록 없음/,tag+' 04 보는 방법');
  }
  await page.screenshot({path:path.join(out,tag+'-'+name+'.png')});
 }
 assert.deepEqual(errors,[],tag+' 화면 오류 없음');
 await page.close();
 console.log('PASS 7단계 안내 · '+tag);
}
(async()=>{const browser=await chromium.launch({headless:true});try{await run(browser,false);await run(browser,true);}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
