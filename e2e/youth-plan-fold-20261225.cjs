'use strict';
/* 2026-12-25 고도화 2차(가상 응답만): 4단계 영역별 지원계획을 영역마다 접는다.
   첫 영역·안전 영역만 펼치고, 접힌 영역도 이름·목표·맡을 사람이 보이며, 적으면 요약이 바로 바뀌고, 인쇄에는 모두 펼쳐진다. */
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
 await page.locator('#rnNav [data-go="4"]').click();await page.locator('.rn-screen[data-screen="4"]').waitFor({state:'visible'});
 const ds=page.locator('#rnS4 details.rn-plan');const n=await ds.count();assert.ok(n>=3,W+' 영역 '+n);
 const st=await ds.evaluateAll(x=>x.map(d=>({open:d.open,safety:/· 안전/.test(d.querySelector('.rn-plan-h small').textContent),goal:d.querySelector('.rn-plan-goal').textContent.length})));
 assert.equal(st[0].open,true,W+' 첫 영역 펼침');assert.ok(st.some(x=>!x.open),W+' 접힌 영역 있음');st.forEach((x,i)=>{if(x.safety)assert.equal(x.open,true,W+' 안전 영역 펼침');assert.ok(x.goal>0,W+' 접혀도 목표')});
 const card=page.locator('#rnS4 .rn-plans');const h=(await card.boundingBox()).height;
 await page.locator('[data-plan-all]').click();const h2=(await card.boundingBox()).height;assert.ok(h2>h*1.3,W+' 모두 펼치면 길어짐 '+Math.round(h)+'→'+Math.round(h2));
 assert.equal(await ds.evaluateAll(x=>x.every(d=>d.open)),true);await page.locator('[data-plan-all]').click();assert.equal(await ds.evaluateAll(x=>x.every(d=>!d.open)),true,W+' 모두 접기');
 // 접힌 영역 펼쳐 적으면 요약이 바뀐다
 const last=ds.last();await last.locator('summary').click();const inp=last.locator('[data-pe$=".who"]');await inp.fill('가상 교육복지사');await inp.dispatchEvent('change');
 assert.match(await last.locator('summary .rn-badge').innerText(),/가상 교육복지사/);
 // 인쇄 직전엔 모두 펼침, 끝나면 되돌림
 await page.evaluate(()=>{dispatchEvent(new Event('beforeprint'))});assert.equal(await ds.evaluateAll(x=>x.every(d=>d.open)),true,W+' 인쇄 때 모두 펼침');
 await page.evaluate(()=>{dispatchEvent(new Event('afterprint'))});assert.equal(await ds.evaluateAll(x=>x.filter(d=>d.open).length),1,W+' 인쇄 뒤 되돌림');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),W+' 넘침 없음');
 console.log('PASS 지원계획 접기 '+W+'px · 접힘 '+Math.round(h)+'px / 펼침 '+Math.round(h2)+'px');assert.deepEqual(errors,[]);await ctx.close()}
(async()=>{const b=await chromium.launch();try{await run(b,1280);await run(b,390)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
