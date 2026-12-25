'use strict';
/* 2026-12-25 응답 임시 보관(지훈 결정: 탭을 닫으면 지워지는 방식). 새로고침 뒤 1단계 맨 위에 복구 안내가 보이고,
   이어서 작성하면 응답이 돌아오며, 서술기록은 남지 않는다. 새 탭(새 세션)에는 남지 않는다. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
async function run(browser,W){
 const mob=W<600,ctx=await browser.newContext({viewport:{width:W,height:mob?844:900},isMobile:mob,hasTouch:mob}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 const load=async pg=>{await pg.goto(base,{waitUntil:'networkidle'});await pg.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete')};
 await load(page);const fr=page.frameLocator('#rnFrame');
 const ANS=[1,0,2,'unknown',3,0,0,2];
 for(let i=0;i<ANS.length;i++)await fr.locator('#qi'+i+' input[type="radio"][value="'+ANS[i]+'"]').evaluate(el=>el.click());
 await fr.locator('#oyCaseContextText').fill('가상 서술-5531 결석이 잦음');await page.waitForTimeout(600);
 const ss=await page.evaluate(()=>JSON.stringify(Object.fromEntries(Object.keys(sessionStorage).map(k=>[k,sessionStorage.getItem(k)]))));
 assert.equal(ss.includes('5531'),false,W+' 서술은 임시 보관에 없음');
 await page.reload({waitUntil:'networkidle'});await page.evaluate(()=>scrollTo(0,0));
 const bar=page.locator('#rnDraft');await bar.waitFor({state:'visible',timeout:8000});
 assert.match(await bar.innerText(),/8문항/);assert.match(await bar.innerText(),/탭을 닫으면 지워집니다/);
 if(process.env.SHOT)await page.screenshot({path:'/tmp/draftbar-'+W+'.png'});const top=(await bar.boundingBox()).y;assert.ok(top<(mob?844:900),W+' 첫 화면에서 보임 ('+top+')');
 assert.equal(await fr.locator('[data-oy-draft]').evaluate(e=>getComputedStyle(e).display),'none',W+' 안쪽 안내는 숨김');
 await bar.locator('[data-draft="restore"]').click();await page.waitForTimeout(700);
 assert.equal(await page.locator('#rnDraft').count(),0);
 for(let i=0;i<ANS.length;i++)assert.equal(await fr.locator('#qi'+i+' input[value="'+ANS[i]+'"]').isChecked(),true,W+' '+(i+1)+'번 복구');
 assert.equal(await fr.locator('#oyCaseContextText').inputValue(),'',W+' 서술은 복구하지 않음');
 assert.match(await page.locator('#rnProgress b').innerText(),/응답 8\/25/);
 // 지우고 새로 시작
 await page.reload({waitUntil:'networkidle'});await page.locator('#rnDraft').waitFor({state:'visible',timeout:8000});
 await page.locator('[data-draft="discard"]').click();await page.waitForTimeout(400);
 assert.equal(await page.evaluate(()=>sessionStorage.getItem('oyDraftV1')),null,W+' 지우면 보관 없음');
 await page.reload({waitUntil:'networkidle'});await page.waitForTimeout(1200);assert.equal(await page.locator('#rnDraft').count(),0,W+' 지운 뒤 안내 없음');
 // 다른 탭(새 컨텍스트)에는 남지 않음
 for(let i=0;i<3;i++)await fr.locator('#qi'+i+' input[value="2"]').evaluate(el=>el.click());await page.waitForTimeout(500);
 const ctx2=await browser.newContext(),p2=await ctx2.newPage();await p2.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());await load(p2);await p2.waitForTimeout(1200);
 assert.equal(await p2.locator('#rnDraft').count(),0,W+' 새 탭엔 없음');await ctx2.close();
 assert.deepEqual(errors,[]);console.log('PASS 응답 임시 보관 복구 '+W+'px');await ctx.close();
}
(async()=>{const b=await chromium.launch();try{await run(b,1280);await run(b,390)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
