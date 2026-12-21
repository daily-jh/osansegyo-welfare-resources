'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const out=path.join(__dirname,'../artifacts/field-notes');fs.mkdirSync(out,{recursive:true});
(async()=>{
 const server=require('node:http').createServer((req,res)=>{let f=path.join(__dirname,'../docs',decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(f.endsWith(path.sep))f+='index.html';fs.readFile(f,(err,data)=>{if(err){res.writeHead(404);res.end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json'})[path.extname(f)]||'application/octet-stream');res.end(data);});});
 if(!process.env.TEST_BASE)await new Promise(r=>server.listen(8766,'127.0.0.1',r));
 const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==='win32'?'msedge':undefined),headless:true});
 try{for(const width of [1280,768,390,320]){
  const page=await browser.newPage({viewport:{width,height:900}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.dismiss());
  await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));
  await page.goto((process.env.TEST_BASE||'http://127.0.0.1:8766/youth-risk/')+'classic.html',{waitUntil:'networkidle'});
  await page.waitForFunction(()=>document.getElementById('assessmentFrame').contentDocument?.readyState==='complete');
  assert.equal(await page.locator('#oyStartNotes,#oyStartNotesCheck,#oyNotesReminder').count(),0,'no pre-assessment note or required checkbox');
  assert.equal(await page.locator('#assessmentFrame').evaluate(x=>x.inert),false);
  assert.match(await page.locator('#oyRoleStart').evaluate(x=>getComputedStyle(x).animationName),/oy-role-glow/,'original glow restored');
  await page.locator('#oyRoleStart [data-oy-role="teacher"]').click();
  const boxes=await page.locator('#welcome .home-role-grid,#oyRoleStart,#welcome .youth-resource-bridge').evaluateAll(xs=>xs.map(x=>({x:x.getBoundingClientRect().x,w:x.getBoundingClientRect().width})));
  assert.ok(boxes.every(b=>Math.abs(b.x-boxes[0].x)<2&&Math.abs(b.w-boxes[0].w)<2),'aligned entry edges');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no page overflow');
  await page.locator('#oyRoleStart').screenshot({path:path.join(out,'entry-'+width+'.png')});
  await page.locator('#startAssessment').click();assert.equal(await page.locator('#welcome').isVisible(),false);
  assert.equal(await page.locator('#assessmentFrame').evaluate(x=>x.inert),false);
  const frame=page.frameLocator('#assessmentFrame');
  for(let i=0;i<25;i++)await frame.locator('#qi'+i+' input[type="radio"][value="'+(i===6?3:0)+'"]').check({force:true});
  await frame.locator('#complete').click();
  /* 7단계(2026-12-16): 한 장 결과는 04 통합사정 맨 위, 역할 카드·현장 노트는 06 학교. */
  await page.locator('#journey88 .j88-result-pane').first().waitFor({state:'visible'});
  assert.equal(await page.locator('#oyOnePage').count(),0,'02 척도분석에는 한 장이 없음');
  await page.locator('.flow-nav [data-oy-step="10"]').click();
  await page.locator('#oyOnePage').waitFor({state:'visible'});
  assert.equal(await page.locator('#oyOnePage .oy1-notes,#oyOnePage [data-oy-role]').count(),0,'04 한 장에는 역할 선택·현장 노트 없음');
  await page.locator('#oyOnePage').screenshot({path:path.join(out,'result04-'+width+'.png')});
  await page.locator('#oyOnePage [data-oy1-why]').click();
  await page.locator('#j88-basis [data-oyd-ladder="tier"]').waitFor({state:'visible'});
  assert.equal(await page.locator('#journey88 [data-oyd]').count(),1,'one decision basis');
  assert.ok(await page.evaluate(()=>!!(document.getElementById('j88-basis').compareDocumentPosition(document.querySelector('#journey88 .j88-result-pane'))&Node.DOCUMENT_POSITION_FOLLOWING)),'basis comes before the integrated pane');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'open basis ladder has no overflow');
  await page.locator('.flow-nav [data-oy-step="6"]').click();
  await page.locator('#oyOnePage .oy1-notes').waitFor({state:'visible'});
  assert.equal(await page.locator('#oyOnePage .oy1-notes').evaluate(x=>x.open),true,'first role notes open');
  const original=await page.locator('#oyOnePage').evaluate(x=>x.__model.tier+'/'+x.__model.tierName);
  await page.locator('#oy1Memo').fill('가상 검수 메모');
  await page.locator('#oyOnePage .oy1-notes summary').click();
  for(const role of ['edu','team','cwc','child','admin','teacher']){
   await page.locator('#oyOnePage [data-oy-role="'+role+'"]').click();
   await page.waitForFunction(r=>document.querySelector('#oyOnePage').__model?.role===r&&document.querySelector('#oyOnePage .oy1-notes')?.open,role);
   assert.ok(await page.locator('#oyOnePage [data-oy1-scale]').count()>0,'scale suggestions for '+role);
   assert.equal(await page.locator('#oyOnePage').evaluate(x=>x.__model.tier+'/'+x.__model.tierName),original,'role never changes priority');
  }
  assert.equal(await page.locator('#oy1Memo').inputValue(),'가상 검수 메모','memo survives role switches');
  await page.evaluate(()=>{window.print=()=>{}});
  await page.locator('#oyOnePage [data-oy1-print]').first().click();
  assert.equal(await page.locator('#oy1-print-root .oy1-notes').evaluate(x=>x.open),true,'print includes notes');
  assert.match(await page.locator('#oy1-print-root').innerText(),/가상 검수 메모/);
  await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  await page.locator('#oyOnePage').screenshot({path:path.join(out,'role06-'+width+'.png')});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'role page has no overflow');
  const scaleId=await page.locator('#oyOnePage [data-oy1-scale]').first().getAttribute('data-oy1-scale');
  await page.locator('#oyOnePage [data-oy1-scale]').first().click();
  assert.equal(await page.locator('#osl-'+scaleId).evaluate(x=>x.open),true,'suggestion opens its scale');
  await page.locator('.flow-nav [data-oy-step="6"]').click();
  await page.locator('#oyOnePage [data-oy1-library]').click();
  assert.equal(await page.locator('#scaleLibraryArea').isVisible(),true,'full library opens');
  assert.deepEqual(errors,[]);console.log('PASS field notes '+width);await page.close();
 }}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1)});
