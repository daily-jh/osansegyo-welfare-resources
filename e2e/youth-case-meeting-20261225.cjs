'use strict';
/* 2026-12-25 기관 사례회의 회의록(가상 응답만). 서술기록이 짧거나 없으면 막히고, 적으면 열린다.
   적은 내용은 화면·인쇄에만 쓰이고 브라우저 저장·사례 파일에 들어가지 않는다. */
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const ANS=[0,0,2,1,2,3,0,1,2,3,2,1,2,3,2,1,3,1,2,1,2,1,1,0,0];
async function run(browser,W){
 const mob=W<600,ctx=await browser.newContext({viewport:{width:W,height:mob?844:900},isMobile:mob,hasTouch:mob,acceptDownloads:true}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.dismiss());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete');
 const fr=page.frameLocator('#rnFrame');
 const pick=async loc=>{await loc.waitFor({state:'attached',timeout:12000});for(let k=0;k<3;k++){await loc.evaluate(el=>el.click());if(await loc.isChecked())return;await page.waitForTimeout(300)}assert.fail('pick')};
 for(let i=0;i<25;i++)await pick(fr.locator('#qi'+i+' input[type="radio"][value="'+ANS[i]+'"]'));
 await fr.locator('#oyCaseContextText').fill('가상 서술: 지각이 잦다.');
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 await page.locator('#rnNav [data-go="6"]').click();await page.locator('.rn-screen[data-screen="6"]').waitFor({state:'visible'});
 await page.locator('[data-tab="s6"][data-tv="meet"]').click();
 const block=page.locator('.rn-meet-block');await block.waitFor();assert.match(await block.innerText(),/20자 이상/,W+' 짧은 서술은 막힘');
 assert.equal(await page.locator('#rnMeet').count(),0,W+' 회의록 칸 없음');
 await block.locator('[data-jump="1"]').click();await page.locator('.rn-screen[data-screen="1"]').waitFor({state:'visible'});
 const NARR='가상 서술: 최근 한 달 지각과 결석이 잦고, 저녁을 혼자 먹는 날이 많다고 학생이 말함. 담임은 수업 중 엎드린 모습을 관찰함.';
 await fr.locator('#oyCaseContextText').fill(NARR);
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 await page.locator('#rnNav [data-go="6"]').click();await page.locator('.rn-screen[data-screen="6"]').waitFor({state:'visible'});
 await page.locator('[data-tab="s6"][data-tv="meet"]').click();await page.locator('#rnMeet').waitFor();
 assert.equal(await page.locator('.rn-meet-block').count(),0);
 const ag=await page.locator('.rn-meet-ag>li').count();assert.ok(ag>=1,W+' 안건');
 await page.locator('[data-m="date"]').fill('2026-12-29 14:00');await page.locator('[data-m="kind"]').selectOption('통합 사례회의');
 await page.locator('[data-m="a0"]').fill('가상 논의 메모-7731');await page.locator('[data-m="pick"]').selectOption('통합사례관리 선정');
 await page.locator('[data-m="rw0"]').fill('복지관');await page.locator('[data-m="rt0"]').fill('가정방문');await page.locator('[data-m="rd0"]').fill('1월 2주');
 const txt=await page.locator('#rnMeetTxt').textContent();
 assert.match(txt,/가상 논의 메모-7731/);assert.match(txt,/사례 선정: 통합사례관리 선정/);assert.match(txt,/- 복지관 · 가정방문 · 1월 2주/);assert.match(txt,/회의 구분: 통합 사례회의/);
 assert.equal(txt.includes('엎드린'),false,W+' 서술 원문 없음');
 const ss=await page.evaluate(()=>JSON.stringify(Object.fromEntries(Object.keys(sessionStorage).map(k=>[k,sessionStorage.getItem(k)]))));
 assert.equal(ss.includes('7731'),false,W+' 브라우저 저장에 없음');
 // 인쇄: 입력값이 글자로 들어간다
 await page.evaluate(()=>{window.__pr='';window.print=()=>{const r=document.getElementById('rn-print-root');window.__pr=r?r.innerText:''}});
 await page.locator('[data-print="rnMeet"]').click();const pr=await page.evaluate(()=>window.__pr);
 assert.match(pr,/가상 논의 메모-7731/,W+' 인쇄에 논의');assert.match(pr,/통합사례관리 선정/);
 // 넘침 없음
 const over=await page.evaluate(()=>{const m=document.getElementById('rnMeet'),w=document.documentElement.clientWidth;return [...m.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>w+1}).map(e=>e.className||e.tagName).slice(0,5)});
 assert.deepEqual(over,[],W+' 넘침');
 if(process.env.SHOT)await page.locator('#rnMeet').screenshot({path:'/tmp/meet-'+W+'.png'});
 // 다른 탭 갔다 와도 화면 메모리에는 남는다
 await page.locator('[data-tab="s6"][data-tv="refer"]').click();await page.locator('[data-tab="s6"][data-tv="meet"]').click();
 assert.equal(await page.locator('[data-m="a0"]').inputValue(),'가상 논의 메모-7731');
 // 사례 파일(JSON)에 없음
 await page.locator('[data-tab="s6"][data-tv="file"]').click();await page.locator('#rnJson').waitFor();
 const [dl]=await Promise.all([page.waitForEvent('download'),page.locator('#rnJson').click()]);
 assert.equal(fs.readFileSync(await dl.path(),'utf8').includes('7731'),false,W+' 사례 파일에 없음');
 assert.deepEqual(errors,[]);console.log('PASS 기관 사례회의 회의록 '+W+'px');await ctx.close();
}
(async()=>{const b=await chromium.launch();try{await run(b,1280);await run(b,390)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
