'use strict';
/* 첫 화면 AI 추천·수 일치 실제 브라우저 확인(2026-12-24 이음 검수 WR-01~05).
   가상 문장만 쓴다(실명·실제 연락처 없음). 이용현황 집계 주소는 가로채서 가상 수치를 돌려준다. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/';
const STATS='https://osan-youth-usage.daily-89.workers.dev/';
(async()=>{
 const browser=await chromium.launch();
 try{for(const [w,h] of [[1280,900],[390,844]]){
  const page=await browser.newPage({viewport:{width:w,height:h}}),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  await page.route(STATS+'**',route=>route.fulfill({status:200,headers:{'Access-Control-Allow-Origin':'*','Content-Type':'application/json'},body:JSON.stringify({visitsToday:1,visitsTotal:2,day:'2026-12-24',since:'2026-12-16',combinedVisitsTotal:3,combinedSince:'2026-10-21'})}));
  // WR-04: 다른 화면에서 넘어온 ?q= 는 읽되 주소창에서 지운다.
  await page.goto(base+'?q=%ED%96%89%EC%A0%95%EB%B3%B5%EC%A7%80%EC%84%BC%ED%84%B0',{waitUntil:'networkidle'});
  assert.equal(await page.inputValue('#keyword'),'행정복지센터',`${w}: incoming keyword is read`);
  assert.ok(!(await page.evaluate(()=>location.search)).includes('q='),`${w}: keyword removed from the address bar`);
  await page.fill('#keyword','가상검색어 테스트');await page.waitForTimeout(500);
  assert.ok(!(await page.evaluate(()=>location.search)).includes('q='),`${w}: typed keyword never reaches the address bar`);
  await page.fill('#keyword','');await page.waitForTimeout(500);
  // WR-02: 모집사업을 합친 뒤 욕구 카드 수와 조건 필터 수가 같다.
  await page.waitForFunction(()=>document.querySelectorAll('#needBento [data-bento-need]').length>=6);
  const pairs=await page.evaluate(()=>[...document.querySelectorAll('#needBento [data-bento-need]')].map(b=>{const t=b.dataset.bentoNeed,f=document.querySelector(`#categoryFilters [data-need="${t}"] .facet-n`);return [t,parseInt(b.querySelector('small').textContent,10),f?parseInt(f.textContent,10):NaN]}));
  console.log(w,'bento vs filter',JSON.stringify(pairs));
  for(const [t,a,b] of pairs)assert.equal(a,b,`${w}: ${t} bento ${a} = filter ${b}`);
  // WR-01: 중학생 문장에서 초등 입학축하금이 나오지 않는다.
  await page.fill('#aiRecText','오산 중학생이 주거 상담과 학교 적응 지원을 원합니다.');await page.click('#aiRecRun');
  const A=await page.$$eval('#aiRecResult .ai-rec-svc',els=>els.map(e=>e.textContent));
  console.log(w,'A',JSON.stringify(A));
  assert.ok(A.length>=3&&A.every(n=>!/초등학교 입학축하금|초등|어린이집/.test(n)),`${w}: no elementary programs for a middle schooler`);
  const promptA=await page.inputValue('#aiRecPrompt');assert.ok(promptA.includes('오산 중학생이 주거 상담'));
  // WR-05: 긴 소개 글은 말줄임과 전체 보기.
  const cut=await page.$$eval('#aiRecResult li p, #aiRecResult li summary',els=>els.map(e=>e.textContent));
  assert.ok(cut.every(t=>!/[가-힣A-Za-z0-9]$/.test(t.trim())||t.length<120),`${w}: no mid-word cut`);
  // WR-03: 글을 바꾸면 이전 추천·동의·요청문이 지워지고, 다시 누르면 새 글과 새 후보가 맞는다.
  await page.evaluate(()=>{document.querySelector('#aiRecAi').open=true});
  await page.check('#aiRecOk');
  assert.equal(await page.isDisabled('[data-ai="copy"]'),false,`${w}: copy enabled after consent`);
  await page.fill('#aiRecText','80대 어르신이 혼자 사시는데 식사를 거르세요');
  assert.equal(await page.isHidden('#aiRecResult'),true,`${w}: old result hidden after editing`);
  assert.equal(await page.inputValue('#aiRecPrompt'),'',`${w}: old prompt cleared`);
  assert.equal(await page.isChecked('#aiRecOk'),false,`${w}: consent reset`);
  assert.equal(await page.isDisabled('[data-ai="copy"]'),true,`${w}: copy disabled until re-run`);
  await page.click('#aiRecRun');
  const promptB=await page.inputValue('#aiRecPrompt');
  assert.ok(promptB.includes('80대 어르신')&&!promptB.includes('중학생'),`${w}: prompt follows the new text`);
  // WR-04: 개인정보로 보이는 글(가상 번호)은 요청문을 만들지 않는다.
  await page.fill('#aiRecText','어르신 도와주세요 010-0000-0000');await page.click('#aiRecRun');
  assert.equal(await page.inputValue('#aiRecPrompt'),'',`${w}: no prompt built with a phone-like number`);
  assert.equal(await page.isHidden('#aiRecAi'),true,`${w}: prompt panel hidden`);
  assert.match(await page.textContent('#aiRecWarn'),/전화번호/);
  await page.screenshot({path:`/tmp/home-recommend-fit-${w}.png`,fullPage:false});
  assert.deepEqual(errors,[],`${w}: no page errors`);
  await page.close();
 }}finally{await browser.close()}
 console.log('home-recommend-fit ok');
})().catch(e=>{console.error(e);process.exit(1)});
