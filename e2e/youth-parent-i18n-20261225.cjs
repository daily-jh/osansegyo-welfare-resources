'use strict';
/* 2026-12-25 보호자 안내문 다국어(가상 응답만). 1280·390: 언어를 고르면 그 언어 안내문 + 한국어가 함께 나오고,
   번역 초안 확인 안내가 뜨며, 한국어 빼기·기관 이름 반영·인쇄가 된다. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const OK=[0,0,1,0,0,2,0,0,3,1,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0];
async function run(browser,W,lang,title){
 const mob=W<600,ctx=await browser.newContext({viewport:{width:W,height:mob?844:900},isMobile:mob,hasTouch:mob}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.dismiss());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete');
 const fr=page.frameLocator('#rnFrame');
 const pick=async loc=>{await loc.waitFor({state:'attached',timeout:12000});for(let k=0;k<3;k++){await loc.evaluate(el=>el.click());if(await loc.isChecked())return;await page.waitForTimeout(300)}assert.fail('pick')};
 for(let i=0;i<25;i++)await pick(fr.locator('#qi'+i+' input[type="radio"][value="'+OK[i]+'"]'));
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 await page.locator('#rnNav [data-go="6"]').click();await page.locator('.rn-screen[data-screen="6"]').waitFor({state:'visible'});
 await page.locator('[data-tab="s6"][data-tv="parent"]').click();await page.locator('#rnParentTxt').waitFor();
 assert.equal(await page.locator('.rn-parent-review').count(),0,W+' 한국어엔 번역 안내 없음');
 await page.locator('[data-w="parent.org"]').fill('가상중학교');
 await page.locator('[data-w="parent.lang"]').selectOption(lang);await page.locator('.rn-parent-review').waitFor();
 const t=page.locator('#rnParentTxt');assert.equal(await t.getAttribute('lang'),lang);
 let txt=await t.innerText();assert.ok(txt.startsWith(title),W+' '+lang+' 제목');assert.ok(txt.includes('가상중학교'),W+' 기관 이름');
 assert.match(txt,/한국어 \(Korean\)[\s\S]*보호자님께 드리는 안내/,W+' 한국어 함께');assert.match(await page.locator('.rn-parent-review').innerText(),/1577-1366/);
 await page.locator('[data-w="parent.both"]').uncheck();await page.waitForFunction(()=>!document.getElementById('rnParentTxt').textContent.includes('보호자님께'));
 txt=await t.innerText();assert.doesNotMatch(txt,/단계|위기|미상|\d+번|\d점/,W+' 판정 낱말 없음');
 await page.evaluate(()=>{window.__pr='';window.print=()=>{const r=document.getElementById('rn-print-root');window.__pr=r?r.innerText:''}});
 await page.locator('[data-print="rnParent"]').click();assert.ok((await page.evaluate(()=>window.__pr)).includes(title),W+' 인쇄');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),W+' 가로 넘침 없음');
 if(process.env.SHOT)await page.locator('#rnS6').screenshot({path:'/tmp/i18n-'+W+'.png'});
 assert.deepEqual(errors,[]);console.log('PASS 보호자 안내문 다국어 '+lang+' '+W+'px');await ctx.close();
}
(async()=>{const b=await chromium.launch();try{await run(b,1280,'vi','Thư gửi quý phụ huynh');await run(b,390,'zh','致家长的说明');await run(b,390,'ru','Информация для родителей')}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
