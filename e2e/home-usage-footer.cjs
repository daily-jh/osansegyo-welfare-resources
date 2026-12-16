'use strict';
/* 오산 복지자원 찾기 첫 화면 하단 '사이트 이용현황' 확인과 화면 캡처(2026-12-16).
   집계 주소는 가로채서 가상 수치를 돌려준다(실제 집계에 방문이 쌓이지 않음).
   연결된 상태와 '준비 중' 상태를 넓은 화면·휴대폰 폭에서 찍어 artifacts/home-usage/ 에 남긴다. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/';
const out=path.join(process.cwd(),'artifacts','home-usage');fs.mkdirSync(out,{recursive:true});
const STATS='https://osan-youth-usage.daily-89.workers.dev/';
async function shot(browser,width,mode){
 const page=await browser.newPage({viewport:{width,height:900}}),errors=[],sent=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.route(STATS+'**',async route=>{const req=route.request();sent.push({url:req.url(),body:req.postData()});
  const cors={'Access-Control-Allow-Origin':'*','Content-Type':'application/json'};
  if(mode==='ready')await route.fulfill({status:404,headers:cors,body:'{"error":"Not found"}'});
  else await route.fulfill({status:200,headers:cors,body:JSON.stringify({visitsToday:37,visitsTotal:128,day:'2026-12-16',since:'2026-12-16',combinedVisitsTotal:12973,combinedSince:'2026-10-21'})});});
 await page.goto(base,{waitUntil:'domcontentloaded'});
 const box=page.locator('.site-usage');await box.waitFor();
 await page.waitForFunction(m=>{const s=document.getElementById('siteUsageStatus').textContent;return m==='ready'?/준비/.test(s):/기준/.test(s)},mode);
 assert.equal(sent.length,1,'방문은 한 번만 보냄');assert.ok(sent[0].url.endsWith('/site'),sent[0].url);
 assert.deepEqual(Object.keys(JSON.parse(sent[0].body)).sort(),['id','site']);
 if(mode==='live'){assert.equal(await page.textContent('#siteVisitsToday'),'37회');assert.equal(await page.textContent('#siteVisitsTotal'),'128회');assert.equal(await page.textContent('#siteCombinedTotal'),'12,973회');}
 else assert.equal(await page.textContent('#siteVisitsTotal'),'—');
 const usageTop=await box.evaluate(e=>e.getBoundingClientRect().top+scrollY),footTop=await page.locator('footer.site-footer').evaluate(e=>e.getBoundingClientRect().top+scrollY);
 assert.ok(usageTop<footTop,'이용현황은 꼬리말 위');
 const bw=await box.evaluate(e=>e.getBoundingClientRect().width);assert.ok(bw<=width,'가로로 넘치지 않음');
 await box.scrollIntoViewIfNeeded();await page.evaluate(()=>window.scrollBy(0,180));
 const name=`home-usage-${mode==='live'?'연결됨':'준비중'}-${width}.png`;await page.screenshot({path:path.join(out,name)});
 assert.deepEqual(errors,[]);await page.close();console.log('captured',name);
}
(async()=>{const browser=await chromium.launch();try{for(const w of [1280,390])for(const m of ['live','ready'])await shot(browser,w,m)}finally{await browser.close()}
 console.log('PASS: 홈 하단 이용현황 — 연결됨·준비 중, 1280·390 폭');})().catch(e=>{console.error(e);process.exit(1)});
