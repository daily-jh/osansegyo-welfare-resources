'use strict';
/* 2026-12-26 고도화 4차(가상 응답만).
   1단계: 25문항을 답하는 동안 0~4점·미상의 뜻이 머리 아래 한 줄로 보이고, 문항 구간 밖에서는 사라지며, 첫 문항을 가리지 않는다.
          임시 보관 안내가 실제 동작(새로고침 뒤 이 탭에 남음)과 같다.
   2단계: 재평가 비교는 맨 아래로, 강점을 안 골랐으면 같은 말을 되풀이하지 않고, 휴대폰의 1~2점 묶음은 5개 먼저. 안전·조치 필요 문항은 접지 않는다. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const A=[0,'unknown',3,2,2,3,1,2,4,3,2,1,2,3,2,2,3,3,2,3,2,2,1,0,1];
async function run(b,W,big){
 const mob=W<600,tag=W+(big?' 큰 글자':''),ctx=await b.newContext({viewport:{width:W,height:mob?800:900},isMobile:mob,hasTouch:mob}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.querySelector('#qi24 input'));
 if(big)await page.locator('.rn-head button',{hasText:'가++'}).click();
 const leg=page.locator('#rnLegend');assert.equal(await leg.isVisible(),false,tag+' 맨 위에서는 숨김');
 await page.locator('#rnToOpen').click();await leg.waitFor({state:'visible',timeout:5000});await page.waitForTimeout(1000);
 assert.match((await leg.innerText()).replace(/\s+/g,' '),/0 없음.*1 가벼움.*2 반복.*3 자주.*4 큰 어려움.*미상 모름/,tag+' 점수 뜻');
 const g=await page.evaluate(()=>{const f=document.getElementById('rnFrame'),t=f.getBoundingClientRect().top,q=f.contentDocument.getElementById('qi0').getBoundingClientRect();return {q:t+q.top,l:document.getElementById('rnLegend').getBoundingClientRect().bottom,sw:document.documentElement.scrollWidth,help:f.contentDocument.querySelector('.privacy-summary').textContent}});
 assert.ok(g.q>=g.l-1,tag+' 첫 문항을 가리지 않음 '+JSON.stringify(g));assert.ok(g.sw<=W+1,tag+' 1단계 넘침 '+g.sw);
 assert.doesNotMatch(g.help,/새로고침하면 사라집니다/);assert.match(g.help,/이 탭에는 잠시 남고, 탭을 닫으면 지워집니다/);
 await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await leg.waitFor({state:'hidden',timeout:5000});
 const fr=page.frameLocator('#rnFrame');for(let i=0;i<25;i++)await fr.locator('#qi'+i+' input[type="radio"][value="'+A[i]+'"]').evaluate(e=>e.click());
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 assert.equal(await leg.isVisible(),false,tag+' 2단계에서는 숨김');
 const s=await page.evaluate(()=>{const f=document.getElementById('rnS2Full'),vis=q=>[...f.querySelectorAll(q)].filter(e=>e.offsetHeight).length,all=q=>f.querySelectorAll(q).length;return {lastCmp:f.lastElementChild.id,str:!!document.getElementById('rnStrSum'),strV:!!document.getElementById('rnStrVerdict'),now:[vis('.rn-g-now li'),all('.rn-g-now li')],act:[vis('.rn-g-act li'),all('.rn-g-act li')],watch:[vis('.rn-g-watch li'),all('.rn-g-watch li')],sw:document.documentElement.scrollWidth}});
 assert.equal(s.lastCmp,'rnCmp',tag+' 재평가 비교는 맨 아래');assert.equal(s.str,false);assert.equal(s.strV,true,tag+' 강점 안내는 한 번');
 assert.equal(s.now[0],s.now[1]);assert.ok(s.now[1]>=2);assert.equal(s.act[0],s.act[1],tag+' 조치 필요는 모두');assert.ok(s.sw<=W+1,tag+' 2단계 넘침 '+s.sw);
 const more=page.locator('[data-gmore]');
 if(mob){assert.equal(s.watch[0],5,tag+' 지켜보기 5개 먼저');assert.match(await more.innerText(),new RegExp('나머지 '+(s.watch[1]-5)+'개 보기'));await more.click();
  assert.equal(await page.evaluate(()=>[...document.querySelectorAll('.rn-g-watch li')].every(e=>e.offsetHeight>0)),true,tag+' 펼치면 모두');assert.equal(await more.getAttribute('aria-expanded'),'true');await more.click();
  await page.emulateMedia({media:'print'});assert.equal(await page.evaluate(()=>[...document.querySelectorAll('.rn-g-watch li')].every(e=>getComputedStyle(e).display!=='none')),true,tag+' 인쇄는 모두');await page.emulateMedia({media:'screen'})}
 else{assert.equal(s.watch[0],s.watch[1]);assert.equal(await more.isVisible(),false)}
 await page.locator('.rn-tools button',{hasText:'화면 안내'}).click();assert.doesNotMatch(await page.locator('dialog[open] .rn-guide li').first().innerText(),/^\s*1\./,tag+' 번호 한 번만');
 assert.deepEqual(errors,[]);console.log('PASS 답하기·핵심 결과 '+tag+'px');await ctx.close()}
(async()=>{const b=await chromium.launch();try{await Promise.all([run(b,1280),run(b,390),run(b,320,true)])}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
