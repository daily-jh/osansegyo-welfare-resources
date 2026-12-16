const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const context={window:{}};vm.runInNewContext(fs.readFileSync('docs/assets/data.js','utf8'),context);const D=context.window.WELFARE_DATA,P=require('../docs/assets/program-feed.js');globalThis.ProgramFeed=P;const M=require('../docs/assets/search-model.js');
P.merge(D,JSON.parse(fs.readFileSync('docs/programs.json','utf8')));
const dongs=D.organizations.filter(o=>o.kind==='행정복지센터');assert.equal(dongs.length,8);assert(dongs.every(o=>o.services.length===5));assert(dongs.every(o=>o.services.some(s=>s.name==='의료·요양 통합돌봄 신청(돌봄통합지원법)')));assert(dongs.every(o=>o.contact.dept.includes('직통전화 아님')));
const dream=D.organizations.find(o=>o.name==='오산시 드림스타트'),city=D.organizations.find(o=>o.name==='오산시청');assert(dream.services.some(s=>s.id==='SVC-00016'));assert(!city.services.some(s=>s.name.includes('드림스타트')));
assert.equal(D.organizations.find(o=>o.id==='438b636f15').services.length,0);
const kord=D.organizations.find(o=>o.name==='한국희귀·난치성질환연합회');const round=kord.services.find(s=>s.rounds.length);assert.equal(M.applicationState(round,'2026-10-22'),'모집중');assert.equal(M.applicationState(round,'2026-11-05'),'마감');assert(M.matchesService(kord,round,{need:'의료·건강',audience:'아동',application:'모집중'},'2026-10-22'));
const hosp=D.organizations.filter(o=>o.kind==='의료기관');assert(hosp.length>=4);const suwon=hosp.find(o=>o.name==='경기도의료원 수원병원');assert(suwon.services.some(s=>s.contacts.some(c=>c.phone==='031-888-0681')));
const iDream=D.organizations.find(o=>o.name==='오산아이드림센터');
assert.equal(iDream.services.filter(s=>s.externalProgram?.evidenceType==='user_screenshot').length,8,'preserve 8 screenshot-derived program entries');
// 2026-12-14 오산아이드림센터 공식 개별 공고에서 확인한 12월 프로그램(웰인포와 별도 출처)은 캡처 항목과 따로 센다.
assert(iDream.services.filter(s=>s.externalProgram&&s.externalProgram.sourceId==='osan-idream').length>=2,'official iDream program feed entries are merged');
const nov=iDream.services.filter(s=>s.id.startsWith('SVC-MON-20261102-'));assert.equal(nov.length,3,'November official programs stay on record');
// 11월 프로그램은 공고에 적힌 운영기간이 끝났으므로 12월부터는 '마감'으로 보여야 한다(2026-12-16 검수).
assert(nov.every(s=>M.applicationState(s,'2026-12-16')==='마감'),'ended November programs read as closed');assert(nov.every(s=>!M.recheckDue(s,'2026-12-16')),'ended programs do not ask for another recheck');
console.log(JSON.stringify({visibleInstitutions:D.organizations.filter(o=>o.services.length).length,services:D.organizations.reduce((n,o)=>n+o.services.length,0),dongs:8,hospitals:hosp.length}));
