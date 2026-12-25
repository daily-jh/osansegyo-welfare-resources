'use strict';
/* 2026-12-25 고도화 3차(가상 응답만): 휴대폰에서 지나치게 길던 두 곳을 줄인다.
   ① 5단계 지역자원 지도: 연계기관 후보는 3곳만 먼저 보이고 "다른 후보 N곳 더 보기"로 편다(넓은 화면·인쇄는 모두).
   ② 4단계 학맞통 양식: 4칸 이상 표는 휴대폰 화면에서 줄마다 '칸 이름: 내용' 카드로 쌓는다(넓은 화면·인쇄는 표). */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const A=[0,'unknown',3,2,2,3,1,2,4,3,2,1,2,3,2,2,3,3,2,3,2,2,1,0,1];
async function run(b,W){
 const mob=W<600,ctx=await b.newContext({viewport:{width:W,height:mob?844:900},isMobile:mob,hasTouch:mob}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete');
 const fr=page.frameLocator('#rnFrame');for(let i=0;i<25;i++)await fr.locator('#qi'+i+' input[type="radio"][value="'+A[i]+'"]').evaluate(e=>e.click());
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 // 휴대폰에서 4단계 탭마다 화면 전체가 옆으로 밀리지 않는다(가계도 그림·12칸 계획표는 칸 안에서만 가로 넘김).
 await page.locator('#rnNav [data-go="4"]').click();
 for(const tv of ['sum','eco','agency','school','hm']){await page.locator('[data-tab="s4"][data-tv="'+tv+'"]').evaluate(e=>e.click());await page.waitForTimeout(400);
  const sw=await page.evaluate(()=>document.documentElement.scrollWidth);assert.ok(sw<=W+1,W+' 4단계 '+tv+' 화면 넓어짐 '+sw)}
 if(mob){const t12=await page.locator('[data-tab="s4"][data-tv="agency"]').evaluate(e=>e.click()).then(()=>page.locator('table.oyp-plan12').first().evaluate(t=>({w:t.offsetWidth,box:t.parentElement.clientWidth})));assert.ok(t12.w>=1000&&t12.box<W,W+' 12칸 계획표는 칸 안 가로 넘김 '+JSON.stringify(t12))}
 // ② 학맞통 표
 await page.locator('#rnNav [data-go="4"]').click();await page.locator('[data-tab="s4"][data-tv="hm"]').evaluate(e=>e.click());
 const t=page.locator('#rnS4 table.rn-stack').first();await t.waitFor({state:'attached'});
 const info=await t.evaluate(x=>({disp:getComputedStyle(x).display,thead:x.querySelector('thead').getBoundingClientRect().height,labels:[...x.querySelectorAll('tbody td')].filter(c=>c.dataset.l).length,cells:x.querySelectorAll('tbody td').length,before:getComputedStyle(x.querySelector('tbody td[data-l]'),'::before').content}));
 assert.ok(info.labels>0&&info.labels===info.cells,W+' 칸 이름 '+JSON.stringify(info));
 if(mob){assert.equal(info.disp,'block',W+' 카드로 쌓임');assert.ok(info.thead<=1,W+' 머리줄 숨김');assert.notEqual(info.before,'none',W+' 칸 이름 보임')}
 else{assert.equal(info.disp,'table',W+' 넓은 화면은 표');assert.equal(info.before,'none')}
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),W+' 넘침 없음(4단계)');
 // ① 지역자원 지도 후보
 await page.locator('#rnNav [data-go="5"]').click();await page.locator('[data-tab="s5"][data-tv="map"]').evaluate(e=>e.click());
 await page.waitForSelector('.rn-mapframe');const sf=await (await page.$('.rn-mapframe')).contentFrame();
 await sf.locator('#serviceCards .service-card').first().waitFor({timeout:25000});
 const cnt=()=>sf.locator('#serviceCards').evaluate(g=>({all:g.querySelectorAll('.service-card').length,shown:[...g.querySelectorAll('.service-card')].filter(c=>c.offsetHeight>0).length}));
 const c0=await cnt();assert.ok(c0.all>3,W+' 후보 '+c0.all);
 const btn=sf.locator('[data-cards-more]');await page.waitForTimeout(1200);const h0=await page.locator('.rn-mapframe').evaluate(f=>f.offsetHeight);
 if(mob){
  assert.equal(c0.shown,3,W+' 3곳만 먼저');assert.match(await btn.innerText(),new RegExp('다른 후보 '+(c0.all-3)+'곳 더 보기'));
  await btn.click();const c1=await cnt();assert.equal(c1.shown,c1.all,W+' 더 보기 뒤 모두');assert.equal(await btn.getAttribute('aria-expanded'),'true');
  await page.waitForTimeout(1200);
  const h1=await page.locator('.rn-mapframe').evaluate(f=>f.offsetHeight);
  assert.ok(h1>h0+3000,W+' 더 보기로 길어짐 '+h0+'→'+h1);
  await btn.click();assert.equal((await cnt()).shown,3,W+' 다시 접기');await page.waitForTimeout(1200);const h2=await page.locator('.rn-mapframe').evaluate(f=>f.offsetHeight);assert.ok(h2<h0+200,W+' 접으면 다시 짧아짐 '+h2);
  console.log('PASS 휴대폰 줄이기 '+W+'px · 지도 '+h0+'px(후보 3) / '+h1+'px(모두 '+c1.all+')');
 }else{assert.equal(c0.shown,c0.all,W+' 넓은 화면은 모두');assert.equal(await btn.isVisible(),false);console.log('PASS 넓은 화면 '+W+'px · 후보 '+c0.all+'곳 모두, 표 그대로')}
 // 인쇄에선 모든 후보가 보임
 await page.emulateMedia({media:'print'});assert.equal(await sf.locator('#serviceCards').evaluate(g=>[...g.querySelectorAll('.service-card')].every(c=>getComputedStyle(c).display!=='none')),true,W+' 인쇄 때 모두');await page.emulateMedia({media:'screen'});
 assert.deepEqual(errors,[]);await ctx.close()}
(async()=>{const b=await chromium.launch();try{await run(b,1280);await run(b,390)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
