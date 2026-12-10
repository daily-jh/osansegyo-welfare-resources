'use strict';
/* 2026-12-10 외부 검수 보완 브라우저 확인(가상 응답, 실제 사례 아님):
   ① 새로고침 뒤 임시 복구(이름·서술은 저장 안 함, 탭 sessionStorage만) ② 복구한 응답으로 같은 판정 ③ 연계 시트 링크·CSV. */
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const base='http://127.0.0.1:8765/';
const out=path.join(__dirname,'../artifacts/oy-gemini-review');fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch();
 for(const width of [1280,390]){
  const ctx=await browser.newContext({viewport:{width,height:900},acceptDownloads:true});
  const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e).slice(0,250)));
  await page.route('https://osan-youth-usage.daily-89.workers.dev/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:'{}'}));
  page.on('dialog',d=>d.dismiss());
  await page.goto(base+'youth-risk/assessment.html',{waitUntil:'load'});
  await page.waitForSelector('#qi0 input[type=radio]');await page.waitForTimeout(600);
  assert.equal(await page.locator('[data-oy-draft]').count(),0,'no banner on a fresh tab');
  await page.fill('#studentName','가상이름');
  for(const [i,v] of [[0,'0'],[5,'4'],[10,'unknown'],[24,'2']])await page.locator('#qi'+i+' input[value="'+v+'"]').check({force:true});
  await page.selectOption('#studentGrade','중2');await page.selectOption('#studentDong','세마동');
  await page.waitForTimeout(700);
  const raw=await page.evaluate(()=>sessionStorage.getItem('oyDraftV1'));assert.ok(raw,'draft saved');
  assert.ok(!/가상이름/.test(raw),'name is never stored');assert.ok(!/studentName|caseContext|narrative/i.test(raw),'no narrative keys');
  await page.reload({waitUntil:'load'});await page.waitForSelector('[data-oy-draft]',{timeout:8000});
  assert.match(await page.locator('[data-oy-draft]').innerText(),/탭을 닫으면 지워집니다/);
  await page.screenshot({path:path.join(out,'draft-banner-'+width+'.png')});
  await page.click('[data-oy-draft-restore]');await page.waitForTimeout(500);
  for(const [i,v] of [[0,'0'],[5,'4'],[10,'unknown'],[24,'2']])assert.ok(await page.locator('#qi'+i+' input[value="'+v+'"]').isChecked(),'restored q'+i);
  assert.equal(await page.inputValue('#studentGrade'),'중2');assert.equal(await page.inputValue('#studentName'),'','name must be re-entered');
  assert.equal(await page.locator('[data-oy-draft]').count(),0);
  // 지우고 새로 시작
  await page.reload({waitUntil:'load'});await page.waitForSelector('[data-oy-draft]');await page.click('[data-oy-draft-discard]');
  assert.equal(await page.evaluate(()=>sessionStorage.getItem('oyDraftV1')),null);
  const wide=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);assert.ok(wide<=1,'no horizontal scroll '+wide);
  assert.deepEqual(errors,[],'page errors '+errors.join('|'));
  // 연계 시트 링크·CSV (메인)
  const home=await ctx.newPage();await home.goto(base+'index.html',{waitUntil:'load'});await home.waitForSelector('[data-action="select"]');
  const ids=await home.evaluate(()=>[...document.querySelectorAll('[data-action="select"]')].slice(0,2).map(x=>x.dataset.id));
  for(const id of ids)await home.evaluate(id=>document.querySelector('[data-action="select"][data-id="'+id+'"]').click(),id);
  await home.click('#printSheet');
  const dl=home.waitForEvent('download');await home.evaluate(()=>document.getElementById('sheetCsv').click());
  const f=await dl;const csv=fs.readFileSync(await f.path(),'utf8');assert.ok(csv.startsWith('﻿"기관명"')&&csv.split('\r\n').length>=3);
  const shared=await ctx.newPage();await shared.goto(base+'index.html?sheet='+ids.join(','),{waitUntil:'load'});await shared.waitForTimeout(1200);
  assert.equal(await shared.locator('#printDialogList li').count(),2);
  await shared.goto(base+'index.html?sheet=%3Cscript%3E,nope',{waitUntil:'load'});await shared.waitForTimeout(600);assert.equal(await shared.evaluate(()=>document.getElementById('printDialog').open),false,'unknown ids are ignored');
  await ctx.close();
 }
 await browser.close();console.log('oy-gemini-review-flow ok');
})().catch(e=>{console.error(e);process.exit(1)});
