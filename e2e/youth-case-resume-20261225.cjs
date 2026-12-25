'use strict';
/* 2026-12-25 사례 파일로 이어 쓰기(가상 응답만). 6단계에서 JSON을 내려받고 새 창에서 불러오면
   25문항과 함께 실무 기록(사례 코드·먼저 맡을 곳·다음 확인·받는 팀·부탁할 일)이 되살아나는지. 서술은 파일에 없다. */
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const ANS=[0,0,1,0,0,2,0,0,3,1,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0];
async function open(browser,W){const mob=W<600,ctx=await browser.newContext({viewport:{width:W,height:mob?844:900},isMobile:mob,hasTouch:mob,acceptDownloads:true}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete');return {ctx,page,errors}}
async function run(browser,W){
 let {ctx,page,errors}=await open(browser,W);page.on('dialog',d=>d.dismiss());
 const fr=page.frameLocator('#rnFrame');
 const pick=async loc=>{await loc.waitFor({state:'attached',timeout:12000});for(let k=0;k<3;k++){await loc.evaluate(el=>el.click());if(await loc.isChecked())return;await page.waitForTimeout(300)}assert.fail('pick')};
 for(let i=0;i<25;i++)await pick(fr.locator('#qi'+i+' input[type="radio"][value="'+ANS[i]+'"]'));
 await fr.locator('#oyCaseContextText').fill('가상 서술: 지각이 잦다.');
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 await page.locator('#rnNav [data-go="4"]').click();await page.locator('[data-chip="lead"][data-v="복지관"]').click();await page.locator('[data-chip="when"][data-v="1주 뒤"]').click();
 await page.locator('#rnNav [data-go="6"]').click();await page.locator('.rn-screen[data-screen="6"]').waitFor({state:'visible'});
 await page.locator('[data-w="caseCode"]').first().fill('가상-0725');await page.locator('[data-w="referTo"]').first().fill('사례관리팀');await page.locator('[data-w="referAsk"]').first().fill('가정 방문 상담');
 await page.locator('[data-w="referAsk"]').first().blur();
 await page.evaluate(()=>document.getElementById('rnJson')||[...document.querySelectorAll('[role=tab],button')].find(b=>/내보내기/.test(b.textContent))?.click());
 await page.locator('#rnJson').waitFor();const [dl]=await Promise.all([page.waitForEvent('download'),page.locator('#rnJson').click()]);
 const raw=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));assert.equal(raw.format,'oy-rals-renewal-case');assert.equal(raw.work.caseCode,'가상-0725');
 assert.equal(JSON.stringify(raw).includes('지각이 잦다'),false,W+' 서술은 파일에 없음');
 assert.deepEqual(errors,[]);await ctx.close();
 // 새 창에서 이어 쓰기
 ({ctx,page,errors}=await open(browser,W));let msg='';page.on('dialog',d=>{msg=d.message();d.accept()});
 await page.locator('#rnImportFile').setInputFiles({name:'case.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(raw))});
 await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 assert.match(msg,/실무 기록.*이어 씁니다/,W+' 확인 문구');assert.match(await page.locator('.rn-resume').innerText(),/실무 기록을 불러와 이어 씁니다/);
 await page.locator('#rnNav [data-go="4"]').click();
 assert.equal(await page.locator('[data-chip="lead"][data-v="복지관"]').getAttribute('aria-pressed'),'true',W+' 먼저 맡을 곳');
 assert.equal(await page.locator('[data-chip="when"][data-v="1주 뒤"]').getAttribute('aria-pressed'),'true',W+' 다음 확인');
 await page.locator('#rnNav [data-go="6"]').click();await page.locator('.rn-screen[data-screen="6"]').waitFor({state:'visible'});
 await page.locator('[role=tab],button').filter({hasText:'기관 의뢰서'}).first().click().catch(()=>{});
 assert.equal(await page.locator('[data-w="referTo"]').first().inputValue(),'사례관리팀');assert.equal(await page.locator('[data-w="referAsk"]').first().inputValue(),'가정 방문 상담');
 assert.match(await page.locator('#rnS6').innerText(),/가상-0725/,W+' 사례 코드');
 for(const [i,v] of [[5,2],[8,3],[15,2]])assert.equal(await page.frameLocator('#rnFrame').locator('#qi'+i+' input[value="'+v+'"]').isChecked(),true,W+' '+(i+1)+'번 응답');
 assert.deepEqual(errors,[]);console.log('PASS 사례 파일로 이어 쓰기 '+W+'px');await ctx.close();
}
(async()=>{const b=await chromium.launch();try{await run(b,1280);await run(b,390)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
