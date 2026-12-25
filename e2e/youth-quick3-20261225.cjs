'use strict';
/* 2026-12-25 담임교사용 3분 보기(가상 응답만). 1280·390:
   - 역할을 고르지 않으면 3분 카드가 맨 위에 있고 전체 결과도 보임
   - 역할을 '교사'로 고르면 전체 결과가 접힌 채 열리고 '결과 전체 보기'로 펼침, 다시 '3분 보기만'으로 접힘
   - 할 일 3가지: 안전 → 안전 문항 → 점수 높은 문항, 넘길 곳·연락처 */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const out=path.join(process.cwd(),'artifacts','quick3-20261225');fs.mkdirSync(out,{recursive:true});
const ANS=[2,0,3,3,2,3,0,2,4,3,2,1,2,3,2,2,3,1,2,3,2,2,1,0,0];
async function run(browser,W,teacher){
 const mob=W<600,ctx=await browser.newContext({viewport:{width:W,height:mob?844:900},isMobile:mob,hasTouch:mob}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.dismiss());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete');
 if(teacher)await page.locator('.rn-rolecard[data-homerole="teacher"]').click();
 const fr=page.frameLocator('#rnFrame');
 const pick=async loc=>{await loc.waitFor({state:'attached',timeout:12000});for(let k=0;k<3;k++){await loc.evaluate(el=>el.click());if(await loc.isChecked())return;await page.waitForTimeout(300)}assert.fail('pick')};
 for(let i=0;i<25;i++)await pick(fr.locator('#qi'+i+' input[type="radio"][value="'+ANS[i]+'"]'));
 const fk=await page.evaluate(()=>[...document.getElementById('rnFrame').contentDocument.querySelectorAll('#safetyFollowups input[value="no"][data-item]')].filter(n=>n.getClientRects().length).map(n=>n.dataset.item));
 for(const k of fk)await pick(fr.locator('#safetyFollowups input[data-item="'+k+'"][value="no"]'));
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 const q=page.locator('.rn-quick3');await q.waitFor();
 assert.equal(await page.evaluate(()=>document.querySelector('#rnS2').firstElementChild.classList.contains('rn-quick3')),true,W+' 맨 위');
 const txt=await q.innerText();assert.match(txt,/오늘 안전 확인/);assert.match(txt,/4단계 다기관 집중개입/);assert.match(txt,/아동학대전담공무원/);assert.match(txt,/112/);
 const todo=await q.locator('.rn-q3-todo li').allInnerTexts();assert.equal(todo.length,3,W+' 할 일 3');
 assert.match(todo[0],/보호자에 의한 위해/);assert.match(todo[1],/^1번/);assert.match(todo[2],/^9번 등교·출결 감소\(4점\)/);
 const full=page.locator('#rnS2Full');
 assert.equal(await full.isVisible(),!teacher,W+(teacher?' 교사는 접힘':' 기본은 펼침'));
 await page.waitForTimeout(1200);await q.scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,(teacher?'교사-':'기본-')+W+'.png')});
 await q.locator('[data-brief]').click();assert.equal(await page.locator('#rnS2Full').isVisible(),teacher,W+' 단추로 바뀜');
 await page.locator('[data-brief]').click();assert.equal(await page.locator('#rnS2Full').isVisible(),!teacher,W+' 다시 누르면 돌아감');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),W+' 가로 넘침 없음');
 assert.deepEqual(errors,[]);console.log('PASS 담임 3분 보기 '+W+'px'+(teacher?' 교사 선택':''));await ctx.close();
}
(async()=>{const b=await chromium.launch();try{await run(b,1280,false);await run(b,1280,true);await run(b,390,true)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
