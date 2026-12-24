'use strict';
/* 휴대폰 고정 버튼·긴급전화 가림, 키보드 이동, 화면 확대(320px 다시 흐름) 점검(2026-12-24 이음 검수 P3).
   복지자원 첫 화면과 OY-RALS 첫 화면을 chromium으로 연다. 가상 조작만 하고 아무것도 보내지 않는다.
   A11Y_AUDIT=1 이면 재기만 하고 실패로 끝내지 않는다. */
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/';
const audit=process.env.A11Y_AUDIT==='1';
const STATS='https://osan-youth-usage.daily-89.workers.dev/';
const fails=[];const bad=(m)=>{fails.push(m);console.log('  ✗',m)};
async function open(browser,path,w,h){
 const page=await browser.newPage({viewport:{width:w,height:h}});
 await page.route(STATS+'**',r=>r.fulfill({status:200,headers:{'Access-Control-Allow-Origin':'*','Content-Type':'application/json'},body:JSON.stringify({visitsToday:1,visitsTotal:2,assessmentsToday:0,assessmentsTotal:0,day:'2026-12-24',since:'2026-12-16',combinedVisitsTotal:3,combinedSince:'2026-10-21'})}));
 await page.goto(base+path,{waitUntil:'networkidle'});await page.waitForTimeout(600);return page;
}
// 고정·붙박이 요소가 대상의 가운데를 덮는지(elementFromPoint), 덮는 요소 이름을 돌려준다.
const coverOf=(page,sel)=>page.evaluate(sel=>{const out=[];for(const el of document.querySelectorAll(sel)){const r=el.getBoundingClientRect();if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue;
  el.scrollIntoView({block:'end'});const q=el.getBoundingClientRect();const pts=[[q.left+q.width/2,q.top+q.height/2],[q.right-4,q.bottom-4]];
  for(const [x,y] of pts){if(y<0||y>=innerHeight||x<0||x>=innerWidth)continue;const top=document.elementFromPoint(x,y);if(top&&top!==el&&!el.contains(top)&&!top.contains(el)){const f=top.closest('[class],[id]');out.push((el.getAttribute('aria-label')||el.textContent||'').trim().slice(0,24)+' ← '+(f?(f.id?'#'+f.id:'.'+String(f.className).split(' ')[0]):top.tagName));break}}}
 return out},sel);
async function tabWalk(page,n){const rows=[];for(let i=0;i<n;i++){await page.keyboard.press('Tab');{let y=-1;for(let k=0;k<12;k++){await page.waitForTimeout(120);const ny=await page.evaluate(()=>scrollY);if(ny===y)break;y=ny}await page.waitForTimeout(400)}rows.push(await page.evaluate(()=>{let a=document.activeElement;if(!a||a===document.body)return null;
  // 초점이 iframe 안에 있으면 안쪽 요소의 위치를 바깥 화면 좌표로 바꿔 잰다.
  let dx=0,dy=0,frameEl=null;while(a&&a.tagName==='IFRAME'){let inner=null;try{inner=a.contentDocument&&a.contentDocument.activeElement}catch{}if(!inner||inner===a.contentDocument.body)break;const fr=a.getBoundingClientRect();dx+=fr.left;dy+=fr.top;frameEl=frameEl||a;a=inner}
  const q=a.getBoundingClientRect(),r={top:q.top+dy,bottom:q.bottom+dy,left:q.left+dx,right:q.right+dx,width:q.width,height:q.height};
  const view=a.ownerDocument.defaultView,ring=[a,a.parentElement,a.parentElement&&a.parentElement.parentElement].filter(Boolean).some(el=>{const cs=view.getComputedStyle(el);return (cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0)||/rgb/.test(cs.boxShadow||'')});
  const name=(a.getAttribute('aria-label')||a.textContent||a.id||a.tagName).trim().replace(/\s+/g,' ').slice(0,24);
  let hid='';if(r.bottom<=0||r.top>=innerHeight)hid='화면 밖';else{const y=Math.min(Math.max(r.top+Math.min(r.height,40)/2,0),innerHeight-1),x=Math.min(Math.max(r.left+r.width/2,0),innerWidth-1),t=document.elementFromPoint(x,y),host=frameEl||a;if(t&&t!==host&&!host.contains(t)&&!t.contains(host)){const f=t.closest('[class],[id]');hid=f?(f.id?'#'+f.id:'.'+String(f.className).split(' ')[0]):t.tagName}}
  return {name,ring,hid}}))}return rows.filter(Boolean)}
(async()=>{
 const browser=await chromium.launch();
 try{
  for(const [label,path] of [['복지자원 첫 화면',''],['OY-RALS 첫 화면','youth-risk/']]){
   // 1) 휴대폰: 긴급전화·바닥글 링크가 고정 버튼에 가리는지
   let page=await open(browser,path,390,844);
   const cov=await coverOf(page,'a[href^="tel:"], footer a, footer button, .site-footer a');
   console.log(label,'휴대폰 가림',JSON.stringify(cov));cov.forEach(c=>bad(`${label} 휴대폰: ${c}`));
   // 연계 시트에 기관을 하나 고르면(첫 화면) 아래 막대와 긴급 전화 버튼이 겹치는지
   if(!path){const pick=await page.$('input[data-action="select"]');if(pick){await pick.check().catch(()=>pick.click());await page.waitForTimeout(300)}
    const ov=await page.evaluate(()=>{const a=document.querySelector('.print-toolbar.has-pick'),b=document.querySelector('.sos-fab');if(!a||!b)return 'no-pick';const p=a.getBoundingClientRect(),q=b.getBoundingClientRect();return !(p.right<=q.left||q.right<=p.left||p.bottom<=q.top||q.bottom<=p.top)});
    console.log(label,'연계 시트 막대·긴급 전화 겹침',ov);if(ov===true)bad(`${label} 휴대폰: 연계 시트 막대와 긴급 전화 버튼이 겹침`)}
   // 2) 키보드: 처음 60번 Tab 동안 초점이 보이고 가리지 않는지
   const rows=await tabWalk(page,60);
   const noRing=rows.filter(r=>!r.ring).map(r=>r.name),hidden=rows.filter(r=>r.hid).map(r=>r.name+' ← '+r.hid);
   console.log(label,'Tab',rows.length,'초점 표시 없음',JSON.stringify(noRing.slice(0,12)),'가림',JSON.stringify(hidden.slice(0,12)));
   hidden.forEach(h=>bad(`${label} 키보드 초점 가림: ${h}`));noRing.forEach(h=>bad(`${label} 키보드 초점 표시 없음: ${h}`));
   await page.close();
   // 3) 확대: 1280px 화면을 400%로 키운 것과 같은 320px 폭에서 가로로 밀리지 않는지(WCAG 1.4.10)
   page=await open(browser,path,320,640);
   const wide=await page.evaluate(()=>{const w=document.documentElement.clientWidth,out=[];for(const el of document.querySelectorAll('body *')){const r=el.getBoundingClientRect();if(r.width&&r.right>w+1&&getComputedStyle(el).position!=='fixed'){let p=el.parentElement,clip=false;while(p&&p!==document.body){const o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll'||o==='hidden'){clip=true;break}p=p.parentElement}if(!clip)out.push((el.id?'#'+el.id:'.'+String(el.className).split(' ')[0]||el.tagName)+' '+Math.round(r.right))}}return {sw:document.documentElement.scrollWidth,w,out:[...new Set(out)].slice(0,10)}});
   console.log(label,'320px',JSON.stringify(wide));if(wide.sw>wide.w+1)bad(`${label} 320px 폭에서 가로 넘침 ${wide.sw}>${wide.w}: ${wide.out.join(', ')}`);
   const cov2=await coverOf(page,'a[href^="tel:"]');console.log(label,'320px 가림',JSON.stringify(cov2));cov2.forEach(c=>bad(`${label} 320px: ${c}`));
   await page.close();
  }
 }finally{await browser.close()}
 console.log(fails.length?`문제 ${fails.length}건`:'a11y-mobile ok');
 if(fails.length&&!audit)process.exit(1);
})().catch(e=>{console.error(e);process.exit(1)});
