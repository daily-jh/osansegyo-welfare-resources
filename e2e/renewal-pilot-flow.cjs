'use strict';
/* 리뉴얼 시범(renewal.html, 6화면)을 가상 응답으로 끝까지 눌러 보는 시험과 확인용 화면 캡처.
   실제 학생 자료 없음. 화면은 artifacts/renewal-pilot/ 에 남는다(CI 화면 묶음에 포함).
   - 응답(iframe) → 한눈에 보기에서 두 질문과 연결 첫걸음, 세 묶음이 보이는지
   - 분석 읽기에 기존 척도 해석지와 판정 근거 6칸이 붙는지
   - 함께 정리하기는 눌러서 정하고, 연결하기는 지금 사이트의 지역자원연계 화면이 그대로 뜨는지
   - 기록하기의 의뢰 요약에 사례 코드와 먼저 맡을 곳이 들어가는지
   - 지금 사이트(index.html)는 건드리지 않았는지(시범 문구가 없음) */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const base=process.env.TEST_BASE||'http://127.0.0.1:8765/youth-risk/';
const out=path.join(process.cwd(),'artifacts','renewal-pilot');fs.mkdirSync(out,{recursive:true});
const CASES={
 safety:{answers:[3,0,2,3,1,2,3,0,2,3,1,0,2,3,2,1,0,3,2,1,2,3,2,1,0],note:'가상 서술: 담임교사 관찰로 최근 한 달 동안 지각이 잦고 수업 중 엎드려 있는 일이 많다. 학생은 동생을 돌보느라 숙제를 못 한다고 말했다.'},
 calm:{answers:[0,0,1,0,0,1,0,0,0,1,0,0,'unknown',0,0,0,1,0,0,0,0,0,0,0,0],note:''}
};
async function run(browser,name,width){
 const c=CASES[name],tag=name+'-'+width;
 const page=await browser.newPage({viewport:{width,height:width<500?844:900}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.dismiss());
 await page.route('**/usage-config.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));
 await page.route('https://osan-youth-usage.daily-89.workers.dev/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:'{}'}));
 // 2026-12-21: 새 화면이 OY-RALS 첫 화면(index.html)이 되었다. 이전 버전은 classic.html.
 await page.goto(base,{waitUntil:'networkidle'});
 await page.waitForFunction(()=>document.getElementById('rnFrame').contentDocument?.readyState==='complete',null,{timeout:20000});
 assert.match(await page.locator('.rn-pilot').innerText(),/실명·연락처/);assert.equal(await page.locator('.rn-pilot a[href="classic.html"]').count(),1,tag+' 이전 버전 링크');
 assert.equal(await page.locator('#rnNav [data-go="2"]').isDisabled(),true,tag+' 응답 전에는 2~6 닫힘');
 // First-screen tools are available without an assessment; no student data is attached.
 assert.equal(await page.locator('.rn-resource a').getAttribute('href'),'../');
 assert.equal(await page.locator('.rn-resource a').getAttribute('target'),'_blank');
 assert.equal(await page.locator('.rn-entry-support a[href="scale-library.html#scales"]').count(),1);
 // 2026-12-22: 1화면의 따로 있던 강점 칸은 없앴고, 강점은 평가 화면 25문항 아래 선택 문항으로 들어갔다.
 assert.equal(await page.locator('#rnStrength').count(),0);
 await page.locator('#rnHomeGuide').click();await page.locator('dialog[open]').waitFor();await page.keyboard.press('Escape');
 await page.locator('#rnHomeSafetyTop').click();assert(await page.evaluate(()=>scrollY>0));
 await page.locator('#rnBackTop').click();await page.waitForFunction(()=>scrollY<10);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 const rights=page.locator('#rnRights');
 assert.match(await rights.innerText(),/© 2026 김지훈/);
 assert.match(await rights.innerText(),/상업적 재사용은 사전 서면 허락/);
 assert.equal(await rights.locator('a[href="usage-terms.html"]').count(),1);
 assert.equal(await page.locator('.rn-entry-credit a').getAttribute('href'),'#rnRights');
 // 2026-12-22: 이전 버전 첫 화면 구성(두 줄 큰 제목·그림·역할 카드·단계 안내·복지자원 띠)을 옮겼다.
 assert.match(await page.locator('#rnEntryTitle').innerText(),/오산 청소년[\s\S]*위기징후 평가연계 시스템/);
 assert.equal(await page.locator('.rn-home-steps li').count(),6,tag+' 6단계 흐름');
 assert.equal(await page.locator('.rn-rolecard').count(),3,tag+' 역할 카드');
 await page.screenshot({path:path.join(out,tag+'-0-첫화면.png')});
 // 2026-12-22 통합 검색(네이버·구글처럼): 띄어쓰기 무시, 초성 검색, ↑↓·Enter, / 로 검색창 이동. 검색어는 저장하지 않는다.
 await page.evaluate(()=>document.activeElement&&document.activeElement.blur());await page.keyboard.press('/');
 assert.equal(await page.evaluate(()=>document.activeElement&&document.activeElement.id),'rnSearch',tag+' / 로 검색창');
 await page.locator('#rnSearch').fill('출결');await page.locator('#rnSearchList [role=option]').first().waitFor();
 assert.match(await page.locator('#rnSearchList').innerText(),/9번 등교·출결 감소/,tag+' 문항 검색');
 assert.match(await page.locator('#rnSearchList').innerText(),/복지자원에서 찾기/,tag+' 복지자원 넘기기 줄');
 await page.screenshot({path:path.join(out,tag+'-0-검색.png')});
 await page.locator('#rnSearch').press('Enter');await page.locator('#rnDlg[open]').waitFor();
 assert.match(await page.locator('#rnDlg').innerText(),/9번[\s\S]*0~4점 기준/,tag+' 문항 팝업');await page.keyboard.press('Escape');
 await page.locator('#rnSearch').fill('ㅈㅎ');await page.locator('#rnSearchList [role=option]').first().waitFor();
 assert.match(await page.locator('#rnSearchList').innerText(),/7번 자해/,tag+' 초성 검색');
 await page.locator('#rnSearch').fill('생태도');await page.locator('#rnSearchList [role=option]').first().waitFor();
 assert.match(await page.locator('#rnSearchList [role=option]').first().innerText(),/평가를 마치면 열립니다/,tag+' 평가 전 잠김 안내');
 await page.locator('#rnSearch').fill('010-1234-5678');await page.waitForTimeout(150);
 assert.equal(await page.locator('#rnSearchList').isHidden(),true,tag+' 전화번호 모양은 복지자원으로 넘기지 않음');
 await page.locator('#rnSearchClear').click();assert.equal(await page.locator('#rnSearch').inputValue(),'');
 assert.equal(await page.evaluate(()=>JSON.stringify({...sessionStorage,...localStorage}).includes('출결')),false,tag+' 검색어 저장 안 함');
 await page.locator('.rn-rolecard[data-homerole="edu"]').click();
 assert.equal(await page.locator('.rn-rolecard[data-homerole="edu"]').getAttribute('aria-pressed'),'true',tag+' 역할 고름');
 assert.match(await page.locator('#rnRoleMsg').innerText(),/교육복지사/);
 await page.locator('.rn-rolecard[data-homerole="edu"]').click();
 assert.equal(await page.locator('.rn-rolecard[data-homerole="edu"]').getAttribute('aria-pressed'),'false',tag+' 다시 누르면 풀림');
 await page.locator('.rn-home-more [data-homerole="team"]').click();
 assert.equal(await page.locator('.rn-home-more [data-homerole="team"]').getAttribute('aria-pressed'),'true');
 await page.evaluate(()=>scrollTo(0,0));
 // 2026-12-22 지훈 '척도자료실 등 복원': 6단계 메뉴 끝 '+ 자료실'이 평가 전에도 같은 화면 안에서 열리고, 닫으면 보던 단계로 돌아간다.
 await page.locator('#rnNav [data-lib]').click();await page.locator('#rnLib').waitFor({state:'visible'});
 assert.equal(await page.locator('#rnNav [data-lib]').getAttribute('aria-pressed'),'true',tag+' 자료실 단추');
 assert.equal(await page.locator('.rn-screen[data-screen="1"]').isVisible(),false,tag+' 자료실이 열리면 단계 화면 숨김');
 assert.ok(await page.locator('#scaleLibraryArea .osl-card').count()>=10,tag+' 척도 목록');assert.equal(await page.locator('#rnLib .rn-libtools a').count(),7,tag+' 참고 도구');
 await page.locator('#scaleLibraryArea [data-osl-level="h"]').click();assert.equal(await page.locator('#scaleLibraryArea [data-osl-level="h"]').getAttribute('aria-pressed'),'true');
 assert.match(await page.locator('#rnNext').innerText(),/돌아가기: 위기징후 평가/,tag+' 돌아가기');
 if(width===1280)await page.screenshot({path:path.join(out,tag+'-0-자료실.png')});
 await page.locator('#rnNext').click();await page.locator('.rn-screen[data-screen="1"]').waitFor({state:'visible'});assert.equal(await page.locator('#rnLib').isVisible(),false);
 // 첫 화면의 '척도 자료실' 바로가기도 새 탭이 아니라 같은 화면의 자료실을 연다.
 await page.locator('.rn-entry-support a[href="scale-library.html#scales"]').click();await page.locator('#rnLib').waitFor({state:'visible'});await page.locator('#rnNav [data-lib]').click();await page.locator('.rn-screen[data-screen="1"]').waitFor({state:'visible'});
 // 글자 크기: 가++를 고르면 불러온 평가 화면도 같은 비율로 커지고, 가로 돌리면 원래대로.
 await page.locator('#rnView [data-size="xl"]').click();assert.equal(await page.evaluate(()=>document.getElementById('rnFrame').contentDocument.documentElement.style.getPropertyValue('zoom')),'1.25',tag+' 평가 화면 글자 크기');
 await page.locator('#rnView [data-size="m"]').click();assert.equal(await page.evaluate(()=>document.getElementById('rnFrame').contentDocument.documentElement.style.getPropertyValue('zoom')),'',tag+' 글자 보통');
 await page.evaluate(()=>scrollTo(0,0));
 const frame=page.frameLocator('#rnFrame');
 // 시범 화면은 위쪽 머리글과 아래쪽 이동 막대가 화면에 붙어 있어, 좌표로 누르면 막대를 누를 수 있다. 문항 단추를 직접 눌러 고른다.
 const pick=async loc=>{await loc.waitFor({state:'attached',timeout:12000});for(let k=0;k<3;k++){await loc.evaluate(el=>el.click());if(await loc.isChecked())return;await page.waitForTimeout(400)}assert.fail('문항을 고르지 못함')};
 for(let i=0;i<25;i++)await pick(frame.locator('#qi'+i+' input[type="radio"][value="'+c.answers[i]+'"]'));
 if(c.note)await frame.locator('#oyCaseContextText').fill(c.note);
 // 2026-12-22: 강점·보호요인 선택 문항은 25문항 바로 아래(완료 단추 위)에 있고, 고른 값이 결과의 강점 종합 판단으로 간다.
 assert.equal(await frame.locator('#assessment #oyStrengths ~ .eval-actions').count(),1,tag+' 강점 문항 위치');
 assert.equal(await frame.locator('#oyStrengths .oy-str-row').count(),10,tag+' 강점 10문항');
 for(const [id,v] of [['adult','2'],['peer','1'],['school','1'],['interest','2'],['hope','0']])await pick(frame.locator('#oyStr-'+id+' input[type="radio"][data-v="'+v+'"]'));
 assert.match(await frame.locator('#oyStrCount').innerText(),/5\/10 선택함/,tag+' 강점 선택 수');
 if(name==='safety')await frame.locator('#oyStrMemo').fill('가상: 그림 그리기를 좋아함');
 assert.match(await page.locator('#rnProgress').innerText(),/응답 25\/25/,tag+' 진행률');
 await page.screenshot({path:path.join(out,tag+'-1-응답.png')});
 await page.locator('#rnNext').click();
 await page.locator('.rn-screen[data-screen="2"]').waitFor({state:'visible',timeout:25000});
 const s2=await page.locator('#rnS2').innerText();
 // 결과 위쪽 "이전 버전으로 자세히 보기": 같은 응답이 이전 버전 화면으로 넘어가 다시 계산된다(저장 없이 창끼리만).
 assert.equal(await page.locator('#rnLegacyBar').isVisible(),true,tag+' 이전 버전 바로가기');
 // 이전 버전의 판정 띠·현재 단계를 새 화면에도
 assert.match(await page.locator('#rnVerdict').innerText(),/판정[\s\S]*결론[\s\S]*지원 우선순위/,tag+' 판정 띠');assert.match(await page.locator('#rnStepNow').innerText(),/현재 단계 2\/6/);
 if(name==='calm'&&width===1280){const [old]=await Promise.all([page.waitForEvent('popup'),page.locator('#rnLegacy').click()]);
  await old.waitForSelector('body[data-handoff="done"]',{timeout:40000});
  const ofr=old.frameLocator('#assessmentFrame');
  for(const i of [0,9,24])assert.equal(await ofr.locator('#qi'+i+' input[type="radio"][value="'+c.answers[i]+'"]').isChecked(),true,tag+' 이전 버전 '+i+'번 응답');
  assert.doesNotMatch(old.url(),/from-renewal/,tag+' 주소에 표시 남기지 않음');
  assert.equal(await old.evaluate(()=>sessionStorage.length+localStorage.length>=0&&!JSON.stringify({...sessionStorage}).includes('"answers"')),true);
  await old.screenshot({path:path.join(out,tag+'-이전버전.png')});await old.close()}
 assert.match(s2,/지금 안전 확인이 필요한가요/);assert.match(s2,/어떤 지원이 먼저인가요/);assert.match(s2,/연결 첫걸음/);assert.match(s2,/문항 세 묶음/);
 assert.match(s2,/단계/,tag+' 지원 우선순위 단계 표시');
 assert.match(s2,/안전 신호/);assert.match(s2,/0점 확인/);assert.match(s2,/가장 높은 문항 기준/);
 // 2026-12-21 4차: 세 묶음과 핵심 세 줄은 카드·점수 칸으로 보인다.
 assert.equal(await page.locator('#rnS2 .rn-gcol').count(),3,tag+' 세 묶음 카드');assert.equal(await page.locator('#rnS2 .rn-core3 .rn-tile').count(),3,tag+' 핵심 세 칸');
 if(name==='safety'){assert.equal(await page.locator('#rnSafety').isVisible(),true,tag+' 안전 띠');assert.ok(await page.locator('#rnS2 .rn-g-now li').count()>=1,tag+' 안전 문항이 즉시 확인에')}
 // 강점 종합 판단: 결과 첫 줄 세 번째 칸과 상세 카드. 뚜렷함 2·있음 2·아직 약함 1 → 강점 있음.
 assert.match(s2,/무엇으로 도울 수 있나요\?[\s\S]*강점 있음 · 키우며 활용/,tag+' 강점 판단 칸');
 const strSum=await page.locator('#rnStrSum').innerText();
 assert.match(strSum,/쓸 강점[\s\S]*믿고 이야기하는 어른/,tag+' 쓸 강점');assert.match(strSum,/키울 강점[\s\S]*미래 희망/,tag+' 키울 강점');
 assert.match(strSum,/관계·환경[\s\S]*3\/5[\s\S]*학생 자신[\s\S]*1\/5/,tag+' 균형');assert.match(strSum,/낮추지 않습니다/,tag+' 단계 불변 안내');
 if(name==='safety')assert.match(strSum,/핵심 보호요인[\s\S]*안전계획의 연락 대상/,tag+' 안전 신호와 믿는 어른');
 assert.doesNotMatch(s2,/보고 없음:/,tag+' 0점은 강점 아님');
 assert.equal(await page.evaluate(()=>JSON.stringify({...sessionStorage}).includes('그림 그리기')||JSON.stringify({...sessionStorage}).includes('oyStr')),false,tag+' 강점 저장 안 함');
 await page.locator('#rnStrSum [data-pop="strinfo"]').click();assert.match(await page.locator('dialog[open]').innerText(),/Masten[\s\S]*SAVRY/,tag+' 근거 창');await page.keyboard.press('Escape');
 if(name==='calm'){assert.match(s2,/미상 1개/,tag+' 미상 표시');assert.equal(await page.locator('#rnSafety').isVisible(),false)}
 await page.screenshot({path:path.join(out,tag+'-2-한눈에.png'),fullPage:true});
 // 2026-12-22 재평가 비교: 지난 응답 파일(가상)을 불러와 지난번과 이번을 나란히 본다. 저장하지 않는다.
 assert.match(await page.locator('#rnCmp').innerText(),/재평가 비교/);
 const prevAns=c.answers.map((v,i)=>i===8?(v==='unknown'?1:Math.max(0,v-1)):i===12?(v==='unknown'?0:v):v);prevAns[24]='unknown';
 await page.locator('#rnCmpFile').setInputFiles({name:'prev.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'osan-youth-risk-backup-v1',savedOn:'2026-11-03',answers:prevAns,explicit:[],followups:{}}))});
 await page.locator('#rnCmp.rn-cmp-has').waitFor({timeout:8000});
 const cmp=await page.locator('#rnCmp').innerText();
 assert.match(cmp,/지난 평가 2026-11-03/,tag+' 비교 날짜');assert.match(cmp,/지원 우선순위/);assert.match(cmp,/미상 → 확인/);
 if(c.answers[8]!=='unknown'&&c.answers[8]>0)assert.match(cmp,/어려움이 늘어난 문항/,tag+' 늘어난 문항');
 assert.equal(await page.evaluate(()=>JSON.stringify({...sessionStorage}).includes('2026-11-03')),false,tag+' 비교 파일은 저장 안 함');
 await page.screenshot({path:path.join(out,tag+'-2-재평가비교.png'),fullPage:true});
 await page.locator('#rnCmpFile').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"format":"x"}')});
 await page.waitForFunction(()=>/읽을 수 없는 파일/.test(document.getElementById('rnCmpMsg')?.textContent||''));
 assert.equal(await page.locator('#rnCmp.rn-cmp-has').count(),1,tag+' 잘못된 파일은 기존 비교 유지');
 if(name==='calm'){await page.locator('#rnCmp [data-cmp="clear"]').click();assert.equal(await page.locator('#rnCmp.rn-cmp-has').count(),0,tag+' 비교 닫기')}
 await page.locator('#rnExisting').fill('가상 청소년센터');await page.locator('#rnExisting').dispatchEvent('change');
 assert.match(await page.locator('#rnS2').innerText(),/이미 다니는 곳: 가상 청소년센터/);
 const tab=async(k,v)=>{await page.locator('[data-tab="'+k+'"][data-tv="'+v+'"]').click();await page.waitForTimeout(300)};
 // 3 심층분석: 화면을 넓게 쓰고, 척도분석·서술기록 분석·통합사정·판정 근거 6칸을 탭으로, 척도분석은 장으로 나눈다(2026-12-21 지훈 3차 의견).
 await page.locator('#rnNext').click();await page.locator('#rnScale .oy-deep-report').waitFor();
 assert.equal(await page.evaluate(()=>document.body.classList.contains('rn-wide')),true,tag+' 넓은 화면');
 assert.ok(await page.locator('#rnS3 .rn-chapters button').count()>=4,tag+' 척도분석 장 단추');
 assert.equal(await page.locator('#rnScale .odi-page:not([hidden])').count(),1,tag+' 한 장씩 보임');
 // 내려도 탭·장 단추가 머리글 바로 아래에 붙어 있다.
 await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight/2));await page.waitForTimeout(300);
 const stick=await page.evaluate(()=>{const s=document.querySelector('.rn-screen[data-screen="3"] .rn-sticky').getBoundingClientRect(),h=document.querySelector('.rn-head').getBoundingClientRect();return Math.abs(s.top-h.bottom)});
 assert.ok(stick<4,tag+' 탭 고정 '+stick);await page.evaluate(()=>window.scrollTo(0,0));
 await page.locator('#rnS3 .rn-chapters button').nth(2).click();await page.waitForTimeout(300);
 assert.equal(await page.locator('#rnScale .odi-page:not([hidden])').count(),1);
 assert.equal(await page.locator('[data-tab="s3"][data-tv="narr"]').count(),c.note?1:0,tag+' 서술 분석 탭은 서술이 있을 때만');
 await page.screenshot({path:path.join(out,tag+'-3-심층분석-척도.png')});
 // 7차: 심층분석 사다리 번호 동그라미는 숨긴다.
 if(await page.locator('#rnS3 .odi-rung').count())assert.equal(await page.locator('#rnS3 .odi-rung').first().evaluate(el=>getComputedStyle(el,'::before').display),'none',tag+' 번호 동그라미 없음');
 await tab('s3','int');await page.locator('#rnInt .oy-deep-report').waitFor();
 // 7차: 관점별 해석은 묶음 카드, 근거·문항 번호는 팝업으로 연다(새 창 없음).
 const dlgShow=async(re,why)=>{await page.locator('#rnDlg').waitFor({state:'visible',timeout:5000});assert.match(await page.locator('#rnDlg').innerText(),re,tag+' '+why);await page.locator('#rnDlg [data-dlg-close]').click();await page.locator('#rnDlg').waitFor({state:'hidden'})};
 for(const t of ['int','scale']){if(t==='scale')await tab('s3','scale');
  // 접힌 묶음·다른 장 안에도 단추가 있으므로 화면에 보이는 것을 누른다. 휴대폰 폭에서는 위아래 고정 막대가 좌표 클릭을 가리므로 요소를 직접 누른다.
  const iref=page.locator('#rnS3 .rn-iref:visible');if(await iref.count()){await iref.first().evaluate(el=>el.click());await dlgShow(/\d+번 ·/,'문항 팝업')}
  if(await page.locator('#rnS3 section.oxl-sec').count())assert.ok(await page.locator('#rnS3 details.rn-grp').count()>=1,tag+' 관점 묶음');
  const ref=page.locator('#rnS3 a.oxl-ref:visible');if(await ref.count()){const pages=page.context().pages().length;await ref.first().evaluate(el=>el.click());await dlgShow(/출처/,'근거 팝업');assert.equal(page.context().pages().length,pages,tag+' 근거는 새 창 없이')}}
 await tab('s3','int');await page.locator('#rnInt .oy-deep-report').waitFor();
 assert.ok(await page.locator('#rnS3 .rn-chapters button').count()>=4,tag+' 통합사정 절 단추');
 await page.locator('[data-pop="eco"]').click();await page.locator('#rnDlg').waitFor({state:'visible'});
 await page.screenshot({path:path.join(out,tag+'-3-참고창.png')});
 await page.locator('#rnDlg [data-dlg-close]').click();
 await tab('s3','cells');assert.equal(await page.locator('#rnS3 .rn-cells > div').count(),6,tag+' 판정 근거 6칸');
 // 4 종합사정 및 지원계획: 눌러서 정하고, 영역별 지원계획·가계도·기관/학교 계획 탭을 둔다.
 await page.locator('#rnNext').click();await page.locator('#rnS4 .rn-map').waitFor();
 assert.equal(await page.locator('#rnS4 textarea').isVisible(),false,tag+' 메모 칸은 접힘');
 await page.locator('#rnS4 [data-chip="lead"][data-v="복지관"]').click();
 await page.locator('#rnS4 [data-chip="when"][data-v="2주 뒤"]').click();
 assert.equal(await page.locator('#rnS4 [data-chip="lead"][data-v="복지관"]').getAttribute('aria-pressed'),'true');
 if(name==='safety')assert.ok(await page.locator('#rnS4 .rn-plan').count()>=1,tag+' 영역별 지원계획');
 await page.screenshot({path:path.join(out,tag+'-4-지원계획.png'),fullPage:true});
 if(name==='safety'){await page.locator('#rnS4 [data-pe]').first().fill('가상 담당 교사');await page.locator('#rnS4 [data-pe]').first().dispatchEvent('change')}
 // 6차: 6개월 이상 이어짐을 체크하면 메모 칸이 열린다(단계는 그대로).
 await page.locator('#rnS4 [data-w="chronic"]').check();await page.locator('#rnS4 [data-w="chronicNote"]').waitFor();
 await page.locator('#rnS4 [data-w="chronicNote"]').fill('가상: 작년 2학기부터');await page.locator('#rnS4 [data-w="chronicNote"]').dispatchEvent('change');
 // 가계도·생태도: 눌러서 바로 더하면 그림과 목록이 바뀐다.
 await tab('s4','eco');const ecoN=await page.locator('#rnS4 .rn-ecolist li').count();
 await page.locator('#rnS4 [data-eco-add="service"][data-v="담임교사"]').click();await page.waitForTimeout(200);
 assert.equal(await page.locator('#rnS4 .rn-ecolist li').count(),ecoN+1,tag+' 생태도에 더하기');assert.match(await page.locator('#rnEcoSvg').innerHTML(),/담임교사/);
 await page.screenshot({path:path.join(out,tag+'-4-생태도.png'),fullPage:true});
 // 2026-12-23 리뉴얼 2: 화면 그림마다 '그림 저장 (PNG)'이 붙고, 다시 그려도 단추가 하나만 남는다.
 await page.locator('#rnS4 [data-figsvg]').first().waitFor({timeout:5000});
 assert.equal(await page.locator('#rnS4 [data-figsvg]').count(),await page.locator('#rnS4 svg[data-fig^="f"]').count(),tag+' 그림마다 저장 단추 하나');
 const [fe]=await Promise.all([page.waitForEvent('download'),page.locator('#rnS4 [data-figsvg]').first().click()]);
 const pe=fs.readFileSync(await fe.path());assert.equal(pe.readUInt32BE(0),0x89504e47,tag+' 생태도 PNG');assert.ok(pe.readUInt32BE(16)>=2000,tag+' 생태도 가로 2000px 이상');
 await tab('s4','hm');assert.equal(await page.locator('#rnS4 .rn-hm').count(),4,tag+' 학맞통 양식 4장');
 if(name==='safety')assert.match(await page.locator('#rnS4 .rn-hm').nth(2).innerText(),/가상 담당 교사/,tag+' 계획 칸이 양식으로');
 await page.screenshot({path:path.join(out,tag+'-4-학맞통.png'),fullPage:true});
 await tab('s4','agency');await page.locator('#rnS4 .oyp').first().waitFor({timeout:10000});
 assert.doesNotMatch(await page.locator('#rnS4').innerText(),/또래 안전 유지/,tag+' 0점을 보호요인으로 쓰지 않음');
 await tab('s4','school');await page.locator('#rnS4 .oyp').first().waitFor({timeout:10000});
 await tab('s4','sum');
 // 5 지역자원 연계: 오늘 연락처를 묶음으로, 지역자원 연계 화면은 그대로, 학교에 전할 것은 따로.
 await page.locator('#rnNext').click();await page.waitForTimeout(400);
 if(name==='safety'){assert.ok(await page.locator('#rnS5 .rn-cgroup').count()>=1,tag+' 연락처 묶음');assert.ok(await page.locator('#rnS5 .rn-ctel').count()>=2,tag+' 전화 단추')}
 await page.screenshot({path:path.join(out,tag+'-5-연락처.png'),fullPage:true});
 await tab('s5','map');
 // 6차: 5단계에도 4단계와 같은 영역 선택이 있고, 여기서 바꾸면 4단계에도 반영된다.
 const picks5=await page.locator('#rnS5 .rn-dompick [data-dom]').count();
 if(picks5){const dom=await page.locator('#rnS5 .rn-dompick [data-dom]').last().getAttribute('data-dom'),was=await page.locator('#rnS5 [data-dom="'+dom+'"]').isChecked();
  if(!(await page.locator('#rnS5 .rn-dompick').evaluate(d=>d.open)))await page.locator('#rnS5 .rn-dompick summary').click();
  await page.locator('#rnS5 [data-dom="'+dom+'"]').evaluate(el=>el.click());await page.waitForTimeout(300);
  assert.equal(await page.locator('#rnS5 [data-dom="'+dom+'"]').isChecked(),!was,tag+' 5단계 영역 바꾸기');
  await page.locator('#rnNav [data-go="4"]').click();await page.locator('#rnS4 .rn-map').waitFor();
  assert.equal(await page.locator('#rnS4 [data-dom="'+dom+'"]').isChecked(),!was,tag+' 4단계에도 반영');
  await page.locator('#rnS4 [data-dom="'+dom+'"]').evaluate(el=>el.click());await page.waitForTimeout(200);
  await page.locator('#rnNav [data-go="5"]').click();await page.waitForTimeout(300);await tab('s5','map')}
 const sf=page.frameLocator('#rnMapArea iframe');
 await sf.locator('#mapContent').waitFor({state:'visible',timeout:25000});
 assert.match(await sf.locator('#firstDecision').innerText(),/\S/,tag+' 지역자원연계 결과가 들어옴');
 if(name==='safety')await sf.locator('#serviceCards .service-card').first().waitFor({timeout:25000});
 await page.waitForTimeout(800);
 await page.screenshot({path:path.join(out,tag+'-5-연계.png'),fullPage:true});
 // 2026-12-23 리뉴얼: 이전 05단계의 연계 검토 기록(검토 완료·긴급 보호 우선 보류, 담당자·확인일)을 5단계에 둔다.
 await page.locator('#rnS5 [data-lrev="후보 검토 완료"]').click();
 assert.equal(await page.locator('#rnS5 [data-lrev="후보 검토 완료"]').getAttribute('aria-pressed'),'true',tag+' 연계 검토 표시');
 await page.locator('#rnS5 [data-w="linkage.who"]').fill('가상 담당');
 await tab('s5','school');assert.ok((await page.locator('#rnS5').innerText()).length>100,tag+' 학교에 전할 것');
 // 6 보고서 및 의뢰서: 기관 의뢰서 설명과 표, 역할별 한 장, 최종보고서 항목, AI 요청문, 파일.
 await page.locator('#rnNext').click();await page.locator('#rnRefView').waitFor();
 assert.match(await page.locator('#rnS6').innerText(),/의뢰서는 무엇인가요/);
 await page.locator('#rnS6 [data-w="caseCode"]').fill('T-0001');
 const refTxt=async()=>page.locator('#rnRef').evaluate(e=>e.textContent);
 assert.match(await refTxt(),/사례 코드: T-0001/);assert.match(await page.locator('#rnRefView').innerText(),/T-0001/);
 assert.match(await refTxt(),/먼저 맡을 곳: 복지관 · 다음 확인 2주 뒤/);assert.match(await refTxt(),/내부 연계/);assert.match(await refTxt(),/지속 기간: 6개월 이상[^\n]*작년 2학기부터/);
 // 6차: 외부 의뢰로 바꾸면 동의 확인 줄이 붙고, 판정 기록·내부 담당은 빠진다. 동의를 체크하면 확인 줄이 없어진다.
 await page.locator('#rnS6 [data-rmode="external"]').click();await page.locator('#rnS6 [data-w="consentOk"]').waitFor();
 assert.match(await refTxt(),/외부 의뢰/);assert.match(await refTxt(),/보내기 전 확인/);assert.doesNotMatch(await refTxt(),/먼저 맡을 곳/);
 assert.equal(await page.locator('#rnRefView tr.rn-refgate').count(),1,tag+' 확인 줄 강조');
 await page.locator('#rnS6 [data-w="consentOk"]').check();await page.waitForTimeout(200);assert.doesNotMatch(await refTxt(),/보내기 전 확인/);
 await page.locator('#rnS6 [data-rmode="internal"]').click();await page.waitForTimeout(200);
 if(c.note)assert.doesNotMatch(await refTxt(),/동생을 돌보느라/,tag+' 의뢰서에 서술 없음');
 await page.screenshot({path:path.join(out,tag+'-6-의뢰서.png'),fullPage:true});
 await tab('s6','ai');
 if(c.note)assert.doesNotMatch(await page.locator('#rnAi').innerText(),/동생을 돌보느라/,tag+' AI 요청문 기본은 서술 없음');
 assert.match(await page.locator('#rnAi').innerText(),/\[0점 문항 번호\]/);
 assert.match(await page.locator('#rnAi').innerText(),/\[강점·보호요인 종합[\s\S]*판단: 강점 있음/,tag+' AI 요청문에 강점 종합');
 if(name==='safety')assert.doesNotMatch(await page.locator('#rnAi').innerText(),/그림 그리기/,tag+' 강점 메모는 서술 포함을 고를 때만');
 if(name==='safety')assert.match(await page.locator('#rnAi').innerText(),/\[재평가 비교 · 실무자가 불러온 지난 응답과 비교\]/,tag+' AI 요청문에 비교 요약');
 else assert.doesNotMatch(await page.locator('#rnAi').innerText(),/재평가 비교/,tag+' 닫으면 요청문에서 빠짐');assert.match(await page.locator('#rnAi').innerText(),/# 답 형식/);
 await page.locator('#rnS6 [data-aip="interview"]').click();assert.match(await page.locator('#rnAi').innerText(),/면담 질문/);
 // 7차: 사례판정회의 사례보고서 요청문. 확인 정보 칸에 적으면 요청문에 바로 들어간다(저장 안 함).
 await page.locator('#rnS6 [data-aip="report"]').click();await page.locator('#rnS6 [data-rpt="income"]').waitFor();
 assert.match(await page.locator('#rnAi').innerText(),/### 5\) 사정의 근거/);assert.match(await page.locator('#rnAi').innerText(),/\(회의 후 작성\)/);
 await page.locator('#rnS6 [data-rpt="income"]').fill('가상: 근로소득 확인 전');await page.waitForTimeout(600);
 assert.match(await page.locator('#rnAi').innerText(),/\[수입 · 실무자 입력\] 가상: 근로소득 확인 전/,tag+' 보고서 칸 반영');
 const st7=await page.evaluate(()=>JSON.stringify(sessionStorage));assert.doesNotMatch(st7,/근로소득/,tag+' 보고서 칸 저장 안 함');
 await page.locator('#rnS6 [data-aip="interview"]').click();
 await page.locator('#rnAiIn').fill('## 1. 한 줄 요약\n가상 요약입니다.\n| 할 일 | 맡을 곳 |\n|---|---|\n| 안전 면담 | 담임 |\n지원 우선순위는 9단계');await page.waitForTimeout(400);
 assert.equal(await page.locator('#rnAiOut table').count(),1,tag+' AI 답 표 정리');
 // 2026-12-23 리뉴얼 2: 판정 띠의 '궁금한 것 묻기'(예전 AI에 묻기 빠른 답)와 영역별 응답 그림 저장.
 await page.locator('.rn-verdict [data-ask]').click();await page.locator('#rnDlg #rnAskTxt').waitFor();
 assert.ok((await page.locator('#rnDlg [data-askq]').count())>=6,tag+' 묻기 질문 목록');
 assert.match(await page.locator('#rnAskTxt').innerText(),/^첫 행동: \S/,tag+' 빠른 답');
 await page.locator('#rnDlg [data-askq="agenda"]').click();await page.locator('#rnDlg [data-askq="agenda"][aria-pressed="true"]').waitFor();
 assert.match(await page.locator('#rnAskTxt').innerText(),/안건|회의/,tag+' 회의 안건 답');
 await page.locator('#rnDlg [data-dlg-close]').click();
 await page.locator('#rnNav [data-go="2"]').click();await page.locator('#rnS2 [data-figbars]').waitFor();
 const [fb]=await Promise.all([page.waitForEvent('download'),page.locator('#rnS2 [data-figbars]').click()]);
 const pb=fs.readFileSync(await fb.path());assert.equal(pb.readUInt32BE(0),0x89504e47,tag+' 그림 PNG');assert.ok(pb.readUInt32BE(16)>=2000,tag+' 그림 가로 2000px 이상');
 await page.locator('#rnNav [data-go="6"]').click();await page.locator('#rnS6 [data-tab="s6"]').first().waitFor();await tab('s6','ai');
 // 2026-12-23 리뉴얼: 요청문 복사하고 바로 열기, 사례관리 서식 4종, 내보내기(ZIP·TXT).
 assert.equal(await page.locator('#rnS6 [data-aiopen]').count(),3,tag+' AI 열기 단추');
 await tab('s6','forms');
 for(const k of ['plan','meeting','check','assess']){await page.locator('#rnS6 [data-form="'+k+'"]').click();await page.waitForTimeout(150);await page.locator('#rnForm .rn-form-title').waitFor();
  if(k==='check')assert.match(await page.locator('#rnForm').innerText(),/후보 검토 완료[\s\S]*가상 담당/,tag+' 점검 기록에 연계 검토');
  if(c.note)assert.doesNotMatch(await page.locator('#rnForm').innerText(),/동생을 돌보느라/,tag+' 서식에 서술 없음')}
 assert.match(await page.locator('#rnForm').innerText(),/T-0001/,tag+' 사정지에 사례 코드');
 await page.screenshot({path:path.join(out,tag+'-6-서식.png'),fullPage:true});
 await tab('s6','file');
 const [dz]=await Promise.all([page.waitForEvent('download'),page.locator('#rnZip').click()]);
 assert.match(dz.suggestedFilename(),/^OY-RALS-T-0001-\d{4}-\d{2}-\d{2}\.zip$/,tag+' ZIP 이름');
 const zb=fs.readFileSync(await dz.path());assert.equal(zb.readUInt32LE(0),0x04034b50,tag+' ZIP 형식');
 for(const n of ['README.txt','01-case-assessment.html','04-progress-check.html','05-referral.txt','07-responses.csv','case.json'])assert.ok(zb.includes(Buffer.from(n)),tag+' ZIP에 '+n);
 const [dt]=await Promise.all([page.waitForEvent('download'),page.locator('#rnTxt').click()]);
 const tt=fs.readFileSync(await dt.path(),'utf8');assert.match(tt,/사례사정지[\s\S]*서비스계획서[\s\S]*사례회의 안건[\s\S]*진행·점검 기록[\s\S]*기관 의뢰서/,tag+' 결과 TXT');
 if(c.note)assert.doesNotMatch(tt,/동생을 돌보느라/,tag+' TXT에 서술 없음');
 await tab('s6','final');await page.locator('#rnS6 .rn-toc2').waitFor({timeout:10000});
 // 최종보고서: 1·2쪽에 같은 보조 블록이 두 번 나오지 않고, 화면 밖으로 넘치지 않는다(2026-12-21 검수 1·2번).
 const dup=await page.evaluate(()=>{const t=[...document.querySelectorAll('#rnFinalBody h3')].map(h=>h.textContent.trim());return t.filter((x,i)=>t.indexOf(x)!==i)});
 assert.deepEqual(dup,[],tag+' 보고서 제목 중복 없음');
 const over=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);assert.ok(over<=2,tag+' 가로 넘침 '+over);
 await page.screenshot({path:path.join(out,tag+'-6-최종보고서.png')});
 await tab('s6','role');
 assert.equal(await page.locator('#rnS6 .rn-tabs [data-role="team"]').getAttribute('aria-pressed'),'true',tag+' 첫 화면에서 고른 역할이 먼저');
 assert.ok(await page.locator('#rnS6 .rn-tabs button').count()>=2,tag+' 역할별 한 장');
 // 2026-12-21 검수 P0: 역할 이름은 한 장의 역할과 같아야 한다(team = 학맞통 지원팀, cwc = 사회복지관 실무자).
 await page.locator('#rnS6 .rn-tabs [data-role="team"]').click();
 assert.equal((await page.locator('#rnS6 .rn-tabs [data-role="team"]').innerText()).trim(),'학맞통 지원팀');
 assert.match(await page.locator('#rnRole').innerText(),/학맞통 지원팀/);
 assert.equal(await page.locator('#rnRole .oy1-pick').isVisible(),false,tag+' 역할 단추 한 줄만');
 await page.locator('#rnS6 .rn-tabs [data-role="cwc"]').click();
 assert.equal((await page.locator('#rnS6 .rn-tabs [data-role="cwc"]').innerText()).trim(),'사회복지관 실무자');
 const s6=await page.locator('#rnS6').innerText();
 assert.doesNotMatch(s6,/0[2-7] (척도분석|서술기록 분석|통합사정|지역자원연계|기관별 개입방안|최종보고서)/,tag+' 옛 단계 이름 없음');
 await page.screenshot({path:path.join(out,tag+'-6-역할.png'),fullPage:true});
 const goBtn=page.locator('#rnS6 [data-oy1-go]').first();
 if(await goBtn.count()){await goBtn.click();await page.locator('.rn-screen[data-screen="3"]').waitFor({state:'visible',timeout:10000})}
 // 저장소에는 실무 기록만, 서술·응답은 없음
 const st=await page.evaluate(()=>sessionStorage.getItem('oy-renewal-work-v1')||'');
 assert.match(st,/T-0001/);assert.doesNotMatch(st,/동생을 돌보느라/);assert.doesNotMatch(st,/"answers"/);
 assert.deepEqual(errors,[],tag+' 화면 오류 없음');
 // 빠른 탐색(Ctrl K): 이름으로 찾아 Enter로 그 화면·탭을 연다. 화면 안내는 팝업.
 await page.keyboard.press('Control+k');await page.locator('#rnQuick').waitFor({state:'visible'});
 assert.ok(await page.locator('#rnQList .rn-qcur').count()===1,tag+' 현재 단계 표시');
 await page.locator('#rnQIn').fill('생태도');await page.keyboard.press('Enter');await page.locator('#rnQuick').waitFor({state:'hidden'});
 await page.locator('#rnS4 #rnEcoSvg').waitFor({timeout:10000});assert.match(await page.locator('#rnStepNow').innerText(),/4\/6/);
 await page.locator('#rnQuickBtn').click();await page.keyboard.press('Escape');await page.locator('#rnQuick').waitFor({state:'hidden'});
 await page.locator('#rnGuideBtn').click();await page.locator('#rnDlg').waitFor({state:'visible'});assert.match(await page.locator('#rnDlg').innerText(),/화면 안내[\s\S]*Ctrl K/);await page.locator('#rnDlg [data-dlg-close]').click();
 await page.close();console.log('PASS 리뉴얼 시범 · '+tag);
}
(async()=>{const browser=await chromium.launch({headless:true});try{
 for(const w of [1280,390]){await run(browser,'safety',w);await run(browser,'calm',w)}
 const page=await browser.newPage();await page.goto(base+'classic.html',{waitUntil:'domcontentloaded'});assert.equal(await page.locator('.rn-pilot').count(),0,'이전 버전은 그대로');assert.equal(await page.locator('.oy-classic-note a[href="./"]').count(),1,'이전 버전에서 새 화면으로');
 await page.goto(base+'renewal.html',{waitUntil:'networkidle'});assert.equal(await page.locator('#rnFrame').count(),1,'옛 시범 주소는 새 화면으로');await page.close();
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
