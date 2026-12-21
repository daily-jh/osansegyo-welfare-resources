'use strict';
/* 다관점 교차 해석(2026-12-16) 실제 브라우저 확인과 화면 캡처.
   가상 응답과 가상 서술로 끝까지 눌러 보고, 02 척도분석의 「다관점 교차 해석」 장과
   04 통합사정의 요약·교차검토 해석에 근거 버튼이 붙는지, 버튼이 새 창으로 안전하게 열리는지 확인한다.
   넓은 화면(1280)과 휴대폰(390) 화면을 artifacts/youth-stage-browser/cross-lens/ 에 남긴다. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const out=path.join(process.cwd(),'artifacts','youth-stage-browser','cross-lens');fs.mkdirSync(out,{recursive:true});
const ANSWERS=[0,0,2,3,1,2,3,0,2,3,1,0,2,3,2,1,0,3,2,1,2,3,2,1,0];
const NOTE='가상 서술: 담임교사 관찰로 최근 한 달 동안 지각이 잦고 수업 중 엎드려 있는 일이 많다. 보호자 통화에서 집안 형편이 어렵다고 들었다. 학생은 동생을 돌보느라 숙제를 못 한다고 말했다.';
async function run(browser,w,h,tag){
 const page=await browser.newPage({viewport:{width:w,height:h}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.dismiss());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));
 await page.route('https://osan-youth-usage.daily-89.workers.dev/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:'{}'}));
 await page.goto(base+'classic.html',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>document.getElementById('assessmentFrame').contentDocument?.readyState==='complete',null,{timeout:20000});
 if(await page.locator('#startAssessment').isVisible().catch(()=>false))await page.locator('#startAssessment').click();
 const frame=page.frameLocator('#assessmentFrame');
 const pick=async loc=>{try{await loc.check({force:true,timeout:12000})}catch(e){if(!/did not change its state/.test(String(e)))throw e;await page.waitForTimeout(400);await loc.check({force:true,timeout:12000})}};
 for(let i=0;i<25;i++)await pick(frame.locator('#qi'+i+' input[type="radio"][value="'+ANSWERS[i]+'"]'));
 await frame.locator('#oyCaseContextText').fill(NOTE);
 await frame.locator('#complete').click();
 await page.locator('#journey88 .j88-result-pane').first().waitFor({state:'visible',timeout:25000});
 assert.ok(await page.evaluate(()=>!!window.OYCrossLens),tag+' 모듈 로드');

 // 02 척도분석: 첫 장의 점수 프로파일 해석과 「다관점 교차 해석」 장.
 const shape=page.locator('#journey88 .odi-s-shape').first();
 await shape.waitFor({state:'attached',timeout:15000});
 const lens=page.locator('#journey88 .odi-page-lens').first();
 await lens.waitFor({state:'attached',timeout:15000});
 // 해석지는 한 번에 한 장만 보이므로, 이 장이 들어 있는 해석지의 넘김 점으로 장을 옮긴다.
 const art=page.locator('#journey88 article.oy-deep-report').filter({has:page.locator('.odi-page-lens')}).first();
 const dots=art.locator('.odi-dots [role="tab"]');
 const idx=await art.evaluate(a=>[...a.querySelectorAll(':scope > .odi-pagetrack > .odi-page')].findIndex(p=>p.classList.contains('odi-page-lens')));
 if(await dots.count()>idx&&idx>=0){await dots.nth(idx).click().catch(()=>{});await page.waitForTimeout(700)}
 await lens.scrollIntoViewIfNeeded();await page.waitForTimeout(300);
 const btns=lens.locator('a.oxl-ref');
 assert.ok(await btns.count()>=15,tag+' 근거 버튼 '+(await btns.count()));
 for(const a of await btns.all()){
  const href=await a.getAttribute('href');
  assert.ok(/^https:\/\//.test(href)||/^references\.html#[A-Za-z0-9-]+$/.test(href),tag+' 버튼 주소 '+href);
  assert.equal(await a.getAttribute('target'),'_blank');assert.match(await a.getAttribute('rel'),/noopener/);
 }
 const txt=await lens.innerText();
 for(const want of ['임상심리','사례관리','가족복지','관련법','아동발달','관점 수렴','해석의 한계'])assert.ok(txt.includes(want),tag+' 02 '+want);
 assert.ok(!/\d+번|\d점/.test(txt),tag+' 02 본문에 번호·점수 없음');
 await lens.screenshot({path:path.join(out,tag+'-02-다관점교차해석.png')});
 // 점수 프로파일 해석은 첫 장에 있으므로 첫 장으로 돌아가서 찍는다.
 if(await dots.count()>0){await dots.nth(0).click().catch(()=>{});await page.waitForTimeout(700)}
 await shape.waitFor({state:'visible',timeout:10000});
 await shape.scrollIntoViewIfNeeded();await shape.screenshot({path:path.join(out,tag+'-02-점수프로파일해석.png')});

 // 04 통합사정: 교차검토 해석과 요약.
 await page.locator('.flow-nav [data-oy-step="10"]').click();await page.waitForTimeout(1500);
 const sum=page.locator('.onr-integrated .odi-s-lens').first();
 await sum.waitFor({state:'attached',timeout:20000});await sum.scrollIntoViewIfNeeded();
 assert.ok(await sum.locator('.oxl-conv li').count()>=1,tag+' 04 관점 수렴');
 await sum.screenshot({path:path.join(out,tag+'-04-다관점요약.png')});
 const rd=page.locator('.onr-integrated .onr-cmp-reading').first();
 await rd.waitFor({state:'attached',timeout:10000});await rd.scrollIntoViewIfNeeded();
 assert.ok(await rd.locator('a.oxl-ref').count()>=1,tag+' 04 교차검토 근거 버튼');
 await rd.screenshot({path:path.join(out,tag+'-04-교차검토해석.png')});
 assert.deepEqual(errors,[],tag+' 화면 오류 없음');
 await page.close();
 console.log('PASS 다관점 교차 해석 · '+tag);
}
async function refs(browser){
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 await page.goto(base+'references.html#X02',{waitUntil:'networkidle'});
 await page.locator('#lensList li#X02').waitFor({state:'attached',timeout:10000});
 assert.equal(await page.locator('#lensList > li').count(),16,'근거 목록 X01~X16');
 await page.locator('#evidence-lens').scrollIntoViewIfNeeded();
 await page.screenshot({path:path.join(out,'참고문헌-X목록.png')});
 await page.close();console.log('PASS 참고문헌 X01~X16');
}
(async()=>{const browser=await chromium.launch({headless:true});try{await run(browser,1280,900,'넓은화면');await run(browser,390,844,'휴대폰');await refs(browser);}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1);});
