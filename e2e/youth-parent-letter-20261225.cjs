'use strict';
/* 2026-12-25 6단계 보호자 안내문(가상 응답만). 1280·390:
   - 학대·방임 신호가 없으면 안내문이 보이고, 기관 이름을 적으면 바로 반영, 점수·단계·문항 번호 없음
   - 1번에 응답하면 안내문 대신 신고·보호 절차 안내가 뜸 */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const out=path.join(process.cwd(),'artifacts','parent-letter-20261225');fs.mkdirSync(out,{recursive:true});
async function run(browser,W,ans,blocked){
 const mob=W<600,ctx=await browser.newContext({viewport:{width:W,height:mob?844:900},isMobile:mob,hasTouch:mob}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.dismiss());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete');
 const fr=page.frameLocator('#rnFrame');
 const pick=async loc=>{await loc.waitFor({state:'attached',timeout:12000});for(let k=0;k<3;k++){await loc.evaluate(el=>el.click());if(await loc.isChecked())return;await page.waitForTimeout(300)}assert.fail('pick')};
 for(let i=0;i<25;i++)await pick(fr.locator('#qi'+i+' input[type="radio"][value="'+ans[i]+'"]'));
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 await page.locator('#rnNav [data-go="6"]').click();await page.locator('.rn-screen[data-screen="6"]').waitFor({state:'visible'});
 await page.locator('#rnS6 button').filter({hasText:'보호자 안내문'}).first().click();
 if(blocked){const b=page.locator('.rn-parent-block');await b.waitFor();assert.match(await b.innerText(),/보호자 안내문을 쓰지 않습니다[\s\S]*1번 보호자에 의한 위해[\s\S]*112/);assert.equal(await page.locator('#rnParentTxt').count(),0)}
 else{const t=page.locator('#rnParentTxt');await t.waitFor();await page.locator('[data-w="parent.org"]').fill('가상중학교');
  assert.match(await t.innerText(),/안녕하십니까\. 가상중학교입니다/,W+' 기관 이름 바로 반영');assert.doesNotMatch(await t.innerText(),/단계|위기|\d+번|\d점/,W+' 점수·단계 없음')}
 await page.waitForTimeout(600);await page.screenshot({path:path.join(out,(blocked?'막힘-':'안내문-')+W+'.png')});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),W+' 가로 넘침 없음');
 assert.deepEqual(errors,[]);console.log('PASS 보호자 안내문 '+W+'px'+(blocked?' 막힘':''));await ctx.close();
}
const OK=[0,0,1,0,0,2,0,0,3,1,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0],BAD=[1,...OK.slice(1)];
(async()=>{const b=await chromium.launch();try{await run(b,1280,OK,false);await run(b,390,OK,false);await run(b,1280,BAD,true)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
