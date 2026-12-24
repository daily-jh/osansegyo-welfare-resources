'use strict';
/* 2026-12-24 지훈 검수 요청: OY-RALS 문항을 "실제 마우스·손가락 클릭"으로 누르는 시험(el.click()이 아님). 가상 응답만 씀.
   넓은 화면(1280)·휴대폰(390, 터치)에서
   1) 사람처럼 휠로 내려 라벨 가운데를 눌러 25문항(미상 포함)이 모두 반영되고 누른 문항이 제자리에 있는지
   2) Tab으로 옮겨 다닐 때 초점이 고정 머리·하단 바 밑에 숨지 않는지
   3) 안전 추가확인 안내의 「안전 확인으로 이동」이 안전 칸을 머리 밑에 숨기지 않는지
   4) 미응답 찾기 목록이 답할 때마다 사라지지 않고 남은 문항으로 이어지는지
   5) 강점 10문항 실제 클릭, 25/25 뒤 다음 → 핵심 결과 → 보고서 화면까지 */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const ANS=[0,0,0,0,2,3,0,1,2,3,'unknown',0,0,0,2,2,1,0,0,0,0,2,1,0,0],SKIP=[12,20];
async function run(browser,W){
 const H=W<600?844:900,mob=W<600,ctx=await browser.newContext({viewport:{width:W,height:H},hasTouch:mob,isMobile:mob}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.dismiss());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete');await page.waitForTimeout(1200);
 const tap=async(x,y)=>{if(mob)await page.touchscreen.tap(x,y);else await page.mouse.click(x,y)};
 const box=sel=>page.evaluate(sel=>{const f=document.getElementById('rnFrame'),fr=f.getBoundingClientRect(),e=f.contentDocument.querySelector(sel);if(!e||!e.getClientRects().length)return null;const r=(e.closest('label')||e).getBoundingClientRect();return {x:fr.left+r.left+r.width/2,y:fr.top+r.top+r.height/2+scrollY,vy:fr.top+r.top,vb:fr.top+r.bottom}},sel);
 const bars=()=>page.evaluate(()=>({head:document.querySelector('.rn-head').getBoundingClientRect().bottom,foot:document.querySelector('.rn-bottom').getBoundingClientRect().top}));
 const press=async sel=>{const p=await box(sel);assert.ok(p,W+' 찾음 '+sel);const sy0=await page.evaluate(()=>scrollY);await page.mouse.wheel(0,p.y-H/2-sy0);await page.waitForTimeout(250);const sy=await page.evaluate(()=>scrollY);await tap(p.x,p.y-sy);await page.waitForTimeout(400)};
 const top=i=>page.evaluate(i=>{const f=document.getElementById('rnFrame');return f.getBoundingClientRect().top+f.contentDocument.getElementById('qi'+i).getBoundingClientRect().top},i);
 // 1) 실제 클릭 25문항(두 문항은 비워 둠)
 for(let i=0;i<25;i++){if(SKIP.includes(i))continue;const v=String(ANS[i]);const p=await box('#qi'+i+' input[type=radio][value="'+v+'"]');const sy0=await page.evaluate(()=>scrollY);await page.mouse.wheel(0,p.y-H/2-sy0);await page.waitForTimeout(250);
  const t0=await top(i),sy=await page.evaluate(()=>scrollY);await tap(p.x,p.y-sy);await page.waitForTimeout(400);
  const st=await page.evaluate(i=>document.getElementById('rnFrame').contentDocument.getElementById('qs'+i).textContent,i);
  assert.ok(v==='unknown'?/미상/.test(st):st.includes(v+'점'),W+' '+(i+1)+'번 실제 클릭 반영: '+st);assert.ok(Math.abs((await top(i))-t0)<=4,W+' '+(i+1)+'번 누른 뒤 제자리')}
 // 2) Tab 초점이 고정 바에 숨지 않음
 await page.evaluate(()=>scrollTo(0,0));await page.frameLocator('#rnFrame').locator('#qi0 input').first().focus();
 for(let k=0;k<30;k++){await page.keyboard.press('Tab');await page.waitForTimeout(40);
  const r=await page.evaluate(()=>{const f=document.getElementById('rnFrame'),a=f.contentDocument.activeElement;if(!a||a===f.contentDocument.body)return null;const y=f.getBoundingClientRect().top+a.getBoundingClientRect().top+a.getBoundingClientRect().height/2;return {y,el:a.name||a.id||a.tagName}});
  if(r){const b=await bars();assert.ok(r.y>=b.head-1&&r.y<=b.foot+1,W+' Tab 초점이 고정 바 밑: '+r.el+' y='+Math.round(r.y))}}
 // 3) 안전 추가확인 안내 → 안전 칸이 머리 밑에 숨지 않음
 await press('#qi3 input[type=radio][value="2"]');const go=await box('.safety-followup-note button');assert.ok(go,W+' 안전 추가확인 안내');
 {const sy0=await page.evaluate(()=>scrollY);await page.mouse.wheel(0,go.y-H/2-sy0);await page.waitForTimeout(250);const sy=await page.evaluate(()=>scrollY);await tap(go.x,go.y-sy);await page.waitForTimeout(1200)}
 {const s=await box('#safety'),b=await bars();assert.ok(s.vy>=b.head-2,W+' 안전 칸 위가 머리 밑에 숨음: '+Math.round(s.vy)+' < '+Math.round(b.head))}
 const fk=await page.evaluate(()=>[...document.getElementById('rnFrame').contentDocument.querySelectorAll('#safetyFollowups input[value="no"][data-item]')].filter(n=>n.getClientRects().length).map(n=>n.dataset.item));assert.ok(fk.includes('4'),W+' 4번 추가확인');
 for(const k of fk)await press('#safetyFollowups input[data-item="'+k+'"][value="no"]');
 // 4) 미응답 찾기 목록이 이어짐
 await press('#findPending');
 for(const q of SKIP){const p=await box('#pendingList [data-question="'+q+'"]');assert.ok(p,W+' 미응답 목록에 '+(q+1)+'번 남아 있음');const b=await bars();
  if(p.vy<b.head||p.vb>b.foot){const sy0=await page.evaluate(()=>scrollY);await page.mouse.wheel(0,p.y-H/2-sy0);await page.waitForTimeout(250)}
  const sy=await page.evaluate(()=>scrollY);await tap(p.x,p.y-sy);await page.waitForTimeout(700);const c=await box('#qi'+q),b2=await bars();
  assert.ok(c.vy>=b2.head-2&&c.vb<=b2.foot+2,W+' '+(q+1)+'번으로 이동해 다 보임');await press('#qi'+q+' input[type=radio][value="0"]')}
 // 5) 강점 실제 클릭, 다음 → 핵심 결과 → 보고서
 const R={adult:2,carer:1,peer:0,school:2,service:2,interest:1,voice:0,ask:'unknown',routine:1,hope:2};
 for(const [k,v] of Object.entries(R)){await press('input[name="oyStr-'+k+'"][data-v="'+v+'"]');assert.ok(await page.evaluate(([k,v])=>!!document.getElementById('rnFrame').contentDocument.querySelector('input[name="oyStr-'+k+'"][data-v="'+v+'"]:checked'),[k,v]),W+' 강점 '+k)}
 assert.equal(await page.evaluate(()=>[...document.getElementById('rnFrame').contentDocument.querySelectorAll('.question')].filter(q=>q.dataset.answerState!=='pending').length),25);
 const nb=await page.locator('#rnNext').boundingBox();await tap(nb.x+nb.width/2,nb.y+nb.height/2);await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 await page.locator('#rnNav [data-go="6"]').click();await page.locator('.rn-screen[data-screen="6"]').waitFor({state:'visible'});
 assert.deepEqual(errors,[]);console.log('PASS 실제 클릭 '+W+'px'+(mob?' 터치':' 마우스')+': 25문항·Tab 초점·안전 확인 이동·미응답 목록·강점·보고서');
 await ctx.close();
}
(async()=>{const browser=await chromium.launch();try{await run(browser,1280);await run(browser,390)}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
