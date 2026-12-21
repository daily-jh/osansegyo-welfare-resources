'use strict';
/* 오산 복지자원 찾기 첫 화면이 맨 위에서 열리는지 확인(2026-12-21).
   세 엔진(chromium·firefox·webkit)과 넓은 화면·노트북·휴대폰 폭에서
   1) 처음 열 때, 2) 아래로 내려 본 뒤 새로 고칠 때, 3) 같은 주소로 다시 들어올 때
   화면 위치(scrollY)와 포커스를 시간대별로 기록하고, 맨 위(0)인지 확인한다.
   이용현황 집계 주소는 가로채서 가상 수치를 돌려준다(실제 집계에 방문이 쌓이지 않음). */
const assert=require('node:assert/strict');
const {chromium,firefox,webkit}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/';
const STATS='https://osan-youth-usage.daily-89.workers.dev/';
const sizes=[[1536,730],[1280,900],[390,844]];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function probe(page){
 const out=[];for(const t of [0,400,1200,2500]){await sleep(t-(out.at(-1)?.t||0));
  out.push({t,y:await page.evaluate(()=>Math.round(scrollY)),focus:await page.evaluate(()=>{const a=document.activeElement;return a?(a.tagName+(a.id?'#'+a.id:'')+(a.className&&typeof a.className==='string'?'.'+a.className.split(' ')[0]:'')):''}),hash:await page.evaluate(()=>location.hash)})}
 return out;
}
(async()=>{
 const fails=[];
 for(const [name,engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
  const browser=await engine.launch();
  try{for(const [w,h] of sizes){
   const page=await browser.newPage({viewport:{width:w,height:h}}),errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   await page.route(STATS+'**',route=>route.fulfill({status:200,headers:{'Access-Control-Allow-Origin':'*','Content-Type':'application/json'},body:JSON.stringify({visitsToday:1,visitsTotal:2,day:'2026-12-21',since:'2026-12-16',combinedVisitsTotal:3,combinedSince:'2026-10-21'})}));
   const check=(label,rows)=>{console.log(name,w+'x'+h,label,JSON.stringify(rows));if(rows.at(-1).y>4)fails.push(`${name} ${w}x${h} ${label}: scrollY=${rows.at(-1).y}`)};
   await page.goto(base,{waitUntil:'domcontentloaded'});
   check('처음 열기',await probe(page));
   await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await sleep(300);
   await page.reload({waitUntil:'domcontentloaded'});
   check('내려 본 뒤 새로 고침',await probe(page));
   await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await sleep(300);
   await page.goto(base,{waitUntil:'domcontentloaded'});
   check('같은 주소로 다시 열기',await probe(page));
   // 자리 표시가 있는 주소는 그 자리로 가야 한다(다른 화면의 「자원 찾기」 링크, 기관 바로가기 링크).
   await page.goto(base+'#searchArea',{waitUntil:'domcontentloaded'});await sleep(1200);
   const areaY=await page.evaluate(()=>Math.round(scrollY)),areaTop=await page.evaluate(()=>Math.round(document.getElementById('searchArea').getBoundingClientRect().top));
   console.log(name,w+'x'+h,'#searchArea',areaY,areaTop);
   if(!(areaY>100&&Math.abs(areaTop)<200))fails.push(`${name} ${w}x${h} #searchArea 주소가 검색 영역으로 가지 않음(scrollY=${areaY}, top=${areaTop})`);
   await page.goto(base+'?deep=1#org=554a2d99a2',{waitUntil:'domcontentloaded'});
   await page.locator('#orgDialog[open]').waitFor({timeout:5000}).catch(()=>{});
   const orgOpen=await page.evaluate(()=>!!document.querySelector('#orgDialog')?.open),orgY=await page.evaluate(()=>Math.round(scrollY));
   console.log(name,w+'x'+h,'#org= 바로가기',orgOpen,orgY);
   // 바로가기는 기관 창을 여는 것이 목적이다(창이 열리면 뒤 화면은 잠겨 위치를 따지지 않는다).
   if(!orgOpen)fails.push(`${name} ${w}x${h} #org= 바로가기가 기관 창을 열지 않음`);
   // 꼬리말 「맨 위로」는 화면 맨 위로 올라가야 한다(예전에는 검색 영역 #searchArea로 갔다).
   await page.goto(base,{waitUntil:'domcontentloaded'});await sleep(600);
   await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await sleep(200);
   await page.locator('.footer-right a',{hasText:'맨 위로'}).click();await sleep(900);
   const upY=await page.evaluate(()=>Math.round(scrollY));console.log(name,w+'x'+h,'맨 위로 누름',upY);
   if(upY>4)fails.push(`${name} ${w}x${h} 맨 위로 눌렀는데 scrollY=${upY}`);
   await page.reload({waitUntil:'domcontentloaded'});
   check('맨 위로 누른 뒤 새로 고침',await probe(page));
   assert.deepEqual(errors,[]);await page.close();
  }}finally{await browser.close()}
 }
 if(fails.length){console.error('FAIL\n'+fails.join('\n'));process.exit(1)}
 console.log('PASS: 첫 화면이 맨 위에서 열림 — 3개 엔진 × 3개 폭');
})().catch(e=>{console.error(e);process.exit(1)});
