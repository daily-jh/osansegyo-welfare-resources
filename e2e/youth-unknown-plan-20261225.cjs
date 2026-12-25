'use strict';
/* 2026-12-25 미상 확인 순서 카드·상한 표시·다음 확인 달력(.ics)을 실제 화면에서(가상 응답만).
   1280·390: 2단계 판정 띠와 '어떤 지원이 먼저인가요'에 '미상 확인 시 최대 5단계', 미상 카드 순서(2→13→20),
   '응답 고치기'가 1단계 해당 문항으로, 4단계 다음 확인을 고르면 .ics 내려받기, 6단계 의뢰서에 상한. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const out=path.join(process.cwd(),'artifacts','unknown-plan-20261225');fs.mkdirSync(out,{recursive:true});
const U='unknown',ANS=[0,U,0,0,0,0,1,0,0,0,0,0,U,0,0,1,1,0,0,U,0,0,0,0,1];
async function run(browser,W){
 const mob=W<600,ctx=await browser.newContext({viewport:{width:W,height:mob?844:900},isMobile:mob,hasTouch:mob,acceptDownloads:true}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.dismiss());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete');
 const fr=page.frameLocator('#rnFrame');
 const pick=async loc=>{await loc.waitFor({state:'attached',timeout:12000});for(let k=0;k<3;k++){await loc.evaluate(el=>el.click());if(await loc.isChecked())return;await page.waitForTimeout(300)}assert.fail('문항을 고르지 못함')};
 for(let i=0;i<25;i++)await pick(fr.locator('#qi'+i+' input[type="radio"][value="'+ANS[i]+'"]'));
 const fk=await page.evaluate(()=>[...document.getElementById('rnFrame').contentDocument.querySelectorAll('#safetyFollowups input[value="no"][data-item]')].filter(n=>n.getClientRects().length).map(n=>n.dataset.item));
 for(const k of fk)await pick(fr.locator('#safetyFollowups input[data-item="'+k+'"][value="no"]'));
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 assert.match(await page.locator('#rnVerdict').innerText(),/2단계 초기주의 · 미상 확인 시 최대 5단계/,W+' 판정 띠 상한');
 assert.equal(await page.locator('#rnVerdict .rn-vseg i.maybe').count(),3,W+' 3~5단계 칸 흐리게');
 const card=page.locator('.rn-unkplan');await card.waitFor();
 assert.deepEqual(await card.locator('.rn-uk-list > li').evaluateAll(l=>l.map(x=>x.dataset.unk)),['2','13','20'],W+' 확인 순서');
 assert.match(await card.innerText(),/최대 5단계까지 오를 수/);assert.match(await card.innerText(),/물어볼 말/);
 await card.scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,'미상확인순서-'+W+'.png')});
 await card.locator('[data-unk-go="13"]').click();await page.locator('.rn-screen[data-screen="1"]').waitFor({state:'visible'});
 await page.waitForFunction(()=>{const f=document.getElementById('rnFrame'),r=f.contentDocument.getElementById('qi12').getBoundingClientRect(),t=f.getBoundingClientRect().top+r.top;return t>=0&&t<innerHeight/2},null,{timeout:6000}).catch(()=>assert.fail(W+' 13번 문항으로 이동'));
 await page.locator('#rnNav [data-go="4"]').click();await page.locator('.rn-screen[data-screen="4"]').waitFor({state:'visible'});
 assert.equal(await page.locator('[data-ics]').count(),0,W+' 때를 고르기 전에는 단추 없음');
 await page.locator('[data-chip="when"][data-v="2주 뒤"]').click();await page.locator('[data-ics]').waitFor();
 const [dl]=await Promise.all([page.waitForEvent('download'),page.locator('[data-ics]').click()]);
 assert.match(dl.suggestedFilename(),/^OY-RALS-.*\.ics$/);const body=fs.readFileSync(await dl.path(),'utf8');
 assert.match(body,/BEGIN:VEVENT[\s\S]*DTSTART;VALUE=DATE:\d{8}/);assert.match(await page.locator('#rnIcsMsg').innerText(),/내려받았습니다/);
 await page.locator('.rn-ics').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,'다음확인-달력-'+W+'.png')});
 await page.locator('#rnNav [data-go="6"]').click();await page.locator('.rn-screen[data-screen="6"]').waitFor({state:'visible'});
 assert.match(await page.locator('#rnS6').innerText(),/2단계 초기주의 · 미상 확인 시 최대 5단계/,W+' 의뢰서 상한');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),W+' 가로 넘침 없음');
 assert.deepEqual(errors,[]);console.log('PASS 미상 확인 순서·상한·달력 '+W+'px');await ctx.close();
}
(async()=>{const b=await chromium.launch();try{await run(b,1280);await run(b,390)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
