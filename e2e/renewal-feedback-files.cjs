'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 fs.mkdirSync('artifacts',{recursive:true});const browser=await chromium.launch();
 try{for(const width of [390,1280]){
 const page=await browser.newPage({viewport:{width,height:880}});
 const errors=[],posts=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(10000);
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.YOUTH_USAGE_ENDPOINT="https://test.invalid"'}));
 await page.route('https://**/*',r=>{
 const req=r.request(),post=req.method()==='POST';
 if(post&&req.url().endsWith('/feedback'))posts.push(req.postDataJSON());
 return r.fulfill({status:post?201:200,headers:{'Access-Control-Allow-Origin':'*'},json:post?{ok:true}:{reviews:[]}})});
 await page.goto(process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/',{waitUntil:'networkidle'});
 await page.locator('#oyfbFold').waitFor();assert(await page.locator('#rnSaveAnswers').isDisabled());
 await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));
 assert(await page.evaluate(()=>document.querySelector('.oyfb-open').offsetWidth>document.querySelector('#oyFeedback').clientWidth*.8));
 await page.screenshot({path:'artifacts/footer-'+width+'.png'});
 await page.locator('.rn-feedback-link').click();await page.locator('#oyfbBody').waitFor();
 await page.locator('#oyfbArea').selectOption({index:1});
 await page.locator('#oyfbOk').check();await page.locator('#oyfbBody').fill('test@example.org');await page.locator('#oyfbSend').click();assert.equal(posts.length,0);
 await page.locator('#oyfbBody').fill('Please adjust the spacing.');await page.locator('#oyfbSend').click();
 await page.waitForFunction(()=>!document.getElementById('oyfbBody').value);assert.equal(posts.length,1);assert.equal(posts[0].kind,'report');assert(!('answers' in posts[0]));
 for(const kind of ['review','expert','report']){await page.locator('[data-oyfb-kind="'+kind+'"]').click();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),kind+width)}
 await page.locator('#oyfbFold summary').click();
 const upload=async a=>page.locator('#rnImportFile').setInputFiles({name:'case.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(a))});
 const raw={format:'osan-youth-risk-backup-v1',answers:Array(25).fill(0),explicit:[],followups:{}};
 raw.answers[12]='unknown';raw.answers[2]=1;
 await upload({...raw,answers:[1]});await page.waitForFunction(()=>document.getElementById('rnTransfer').innerText.includes('16KB'));
 page.once('dialog',d=>d.accept());await upload(raw);
 await page.locator('#rnS2').waitFor();await page.locator('#rnSaveAnswers').click({trial:true});
 const dl=page.waitForEvent('download');await page.locator('#rnSaveAnswers').click();
 const result=JSON.parse(fs.readFileSync(await (await dl).path(),'utf8'));
 assert.deepEqual(result.answers,raw.answers);assert.deepEqual(Object.keys(result).filter(k=>k!=='savedOn').sort(),Object.keys(raw).sort());assert.match(result.savedOn,/^\d{4}-\d{2}-\d{2}$/);assert.deepEqual(errors,[]);
 console.log('PASS feedback, privacy, file roundtrip',width);await page.close();
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
