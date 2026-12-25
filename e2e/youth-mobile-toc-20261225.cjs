'use strict';
/* 2026-12-25 지훈 휴대폰 사진(가상 응답만): 6단계 최종보고서 차례 단추가 여덟 줄로 쌓여 위에 붙은 채 본문을 가렸다.
   휴대폰에서는 위에 붙는 줄(탭+차례)이 낮고 차례는 한 줄 가로 넘김, 누르면 제목이 붙은 줄 바로 아래로 오고 지금 읽는 곳이 표시된다.
   넓은 화면은 쪽별 줄 그대로. 다른 단계의 위에 붙는 줄도 한 줄인지 함께 본다. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const A=[0,'unknown',3,2,2,3,1,2,4,3,2,1,2,3,2,2,3,3,2,3,2,2,1,0,1];
async function run(b,W){
 const mob=W<600,ctx=await b.newContext({viewport:{width:W,height:mob?844:900},isMobile:mob,hasTouch:mob}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await page.route(u=>!/^http:\/\/127\.0\.0\.1/.test(u.href),r=>r.abort());
 await page.goto(base,{waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete');
 const fr=page.frameLocator('#rnFrame');for(let i=0;i<25;i++)await fr.locator('#qi'+i+' input[type="radio"][value="'+A[i]+'"]').evaluate(e=>e.click());
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 // 3단계부터 휴대폰은 판정 띠를 한 줄 요약으로(2단계는 크게). 판정 문구는 같아야 한다.
 const vd=()=>page.locator('#rnVerdict .rn-verdict').evaluate(v=>({mini:v.classList.contains('rn-vmini'),h:v.offsetHeight,head:v.querySelector('.rn-vhead').textContent,btn:[...v.querySelectorAll('.rn-vbtn')].filter(b=>b.offsetHeight>0).length,legacy:(()=>{const l=document.getElementById('rnLegacyBar');return l&&l.offsetHeight>0})()}));
 const v2=await vd();assert.equal(v2.mini,false,W+' 2단계 판정 띠는 크게');
 await page.locator('#rnNav [data-go="4"]').click();const v4=await vd();assert.equal(v4.mini,true);assert.equal(v4.head,v2.head,W+' 판정 문구 같음');assert.equal(v4.btn,2,W+' 근거·묻기 단추');
 if(mob){assert.ok(v4.h<150,W+' 판정 띠 요약 '+v4.h+' (2단계 '+v2.h+')');assert.equal(v4.legacy,false,W+' 이전 버전 단추는 위 안내 띠 링크로')}else{assert.equal(v4.legacy,true)}
 const top4=await page.evaluate(()=>{scrollTo(0,0);return Math.round(document.querySelector('.rn-screen[data-screen="4"] h2').getBoundingClientRect().top)});if(mob)assert.ok(top4<480,W+' 4단계 제목이 첫 화면 위쪽 '+top4);
 // 다른 단계: 위에 붙는 줄 높이
 const tall=[];
 for(const n of [3,4,5,6]){await page.locator('#rnNav [data-go="'+n+'"]').click();const tvs=await page.locator('.rn-screen[data-screen="'+n+'"] .rn-tabbar [data-tv]').evaluateAll(x=>x.map(e=>e.dataset.tv));
  for(const tv of tvs){await page.locator('.rn-screen[data-screen="'+n+'"] [data-tv="'+tv+'"]').evaluate(e=>e.click());if(tv==='final')await page.locator('.rn-toc2 a').first().waitFor({timeout:25000});
   const h=await page.locator('.rn-screen[data-screen="'+n+'"] .rn-sticky').evaluate(e=>e.offsetHeight);if(mob&&h>100)tall.push(n+'/'+tv+' '+h)}}
 assert.deepEqual(tall,[],W+' 위에 붙는 줄이 두 줄을 넘음');
 await page.locator('[data-tab="s6"][data-tv="final"]').evaluate(e=>e.click());await page.locator('.rn-toc2 a').first().waitFor({timeout:25000});await page.evaluate(()=>scrollTo(0,0));
 const nav=page.locator('.rn-toc2'),links=nav.locator('a');const n=await links.count();assert.ok(n>=8,W+' 차례 '+n);
 const h=await nav.evaluate(e=>e.offsetHeight);
 if(mob){assert.ok(h<=50,W+' 차례 한 줄 '+h);assert.ok(await nav.evaluate(e=>e.scrollWidth>e.clientWidth),W+' 가로 넘김')}
 else assert.ok(h>50,W+' 넓은 화면은 쪽별 줄 '+h);
 for(const k of [1,Math.floor(n/2),n-2]){
  const a=links.nth(k),txt=(await a.innerText()).trim();await a.click();await page.waitForTimeout(300);
  const r=await page.evaluate(k=>{const a=document.querySelectorAll('.rn-toc2 a')[k],h=document.getElementById(a.getAttribute('href').slice(1)),s=document.querySelector('.rn-screen[data-screen="6"] .rn-sticky').getBoundingClientRect();
   const t=h.getBoundingClientRect().top,max=document.documentElement.scrollHeight-innerHeight;return {t,sb:s.bottom,end:scrollY>=max-2,cur:(document.querySelector('.rn-toc2 a[aria-current]')||{}).textContent||'',vis:(()=>{const r=a.getBoundingClientRect(),b=a.parentElement.closest('nav').getBoundingClientRect();return r.left>=b.left-1&&r.right<=b.right+1})()}},k);
  assert.ok(r.t>=r.sb-1,W+' 제목이 붙은 줄에 가려짐 '+txt+' '+JSON.stringify(r));
  if(!r.end){assert.ok(r.t<=r.sb+40,W+' 제목이 붙은 줄 바로 아래 '+txt+' '+JSON.stringify(r));assert.equal(r.cur.trim(),txt,W+' 지금 읽는 곳 표시');if(mob)assert.ok(r.vis,W+' 고른 차례 단추가 보임')}}
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),W+' 넘침 없음');
 console.log('PASS 보고서 차례 '+W+'px · 차례 '+n+'개 · 높이 '+h+'px');assert.deepEqual(errors,[]);await ctx.close()}
(async()=>{const b=await chromium.launch();try{await run(b,1280);await run(b,390)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
