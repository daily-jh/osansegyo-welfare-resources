'use strict';
/* 2026-12-25 고도화(가상 응답만): ① 휴대폰 탭 줄은 한 줄 가로 넘김이고 고른 탭이 화면 안에 보인다
   ② 담임 3분 보기 「보호자 연락」: 신호 없으면 안내문 바로가기, 1번 응답이면 먼저 알리지 말라는 안내 */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
async function open(browser,W,ans){
 const mob=W<600,ctx=await browser.newContext({viewport:{width:W,height:mob?844:900},isMobile:mob,hasTouch:mob}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete');
 const fr=page.frameLocator('#rnFrame');for(let i=0;i<25;i++)await fr.locator('#qi'+i+' input[type="radio"][value="'+ans[i]+'"]').evaluate(e=>e.click());
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});return {ctx,page,errors}}
const OK=[0,0,2,1,2,3,0,1,2,3,2,1,2,3,2,1,3,1,2,1,2,1,1,0,0],HOLD=[1,...OK.slice(1)];
(async()=>{const b=await chromium.launch();try{
 for(const W of [1280,390]){const {ctx,page,errors}=await open(b,W,OK);
  const pl=page.locator('.rn-q3-parent');await pl.waitFor();assert.match(await pl.innerText(),/안내문/);
  await pl.locator('[data-parent-go]').click();await page.locator('.rn-screen[data-screen="6"]').waitFor({state:'visible'});await page.locator('#rnParentTxt').waitFor();
  assert.equal(await page.locator('[data-tab="s6"][data-tv="parent"]').getAttribute('aria-selected'),'true',W+' 보호자 안내문 탭');
  const bar=page.locator('.rn-screen[data-screen="6"] .rn-tabbar');const bb=await bar.boundingBox();
  if(W<600){assert.ok(bb.height<60,W+' 탭 줄 한 줄 ('+bb.height+')');
   const sel=await page.locator('[data-tab="s6"][data-tv="parent"]').boundingBox();assert.ok(sel.x>=0&&sel.x+sel.width<=W+1,W+' 고른 탭이 보임');
   await page.locator('[data-tab="s6"][data-tv="file"]').evaluate(e=>e.click());await page.waitForTimeout(300);
   const f=await page.locator('[data-tab="s6"][data-tv="file"]').boundingBox();assert.ok(f.x>=0&&f.x+f.width<=W+1,W+' 끝 탭도 보임');}
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),W+' 넘침 없음');
  assert.deepEqual(errors,[]);console.log('PASS 고도화 '+W+'px');await ctx.close()}
 {const {ctx,page,errors}=await open(b,390,HOLD);const pl=page.locator('.rn-q3-parent');await pl.waitFor();
  assert.match(await pl.innerText(),/먼저 알리지 마세요/);assert.equal(await pl.locator('[data-parent-go]').count(),0);
  assert.deepEqual(errors,[]);console.log('PASS 고도화 보호자 위해 응답 390px');await ctx.close()}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
