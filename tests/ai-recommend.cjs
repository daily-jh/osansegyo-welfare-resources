// 첫 화면 AI 추천(2026-12-22): 상황 글에서 대상·도움을 읽어 등록 서비스 가운데 후보를 고르고, AI 요청문을 만든다.
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
global.window={};require('../docs/assets/data.js');const D=window.WELFARE_DATA;
const A=require('../docs/assets/ai-recommend-model.js');
const html=fs.readFileSync(path.join(__dirname,'..','docs','index.html'),'utf8');
assert.ok(html.includes('id="aiRecommend"')&&html.includes('assets/ai-recommend.js')&&html.includes('assets/ai-recommend-model.js'));
// 어르신 돌봄: 돌봄·노인을 읽고, 오산 이용 불가 서비스는 고르지 않는다.
const elder=A.recommend(D,'80대 어르신이 혼자 사시는데 식사를 거르시고 거동이 불편해요');
assert.ok(elder.detected.needs.includes('돌봄')&&elder.detected.targets.includes('노인'));
assert.ok(elder.items.length>=3&&elder.items.length<=6);
assert.ok(elder.items.every(r=>r.service.localAvailable!=='불가'));
// 같은 이름 서비스는 한 번만(동 행정복지센터 8곳 반복 방지), 한 기관은 두 건까지.
for(const t of ['월세가 밀려서 집주인이 나가라고 해요','빚 때문에 압류 통지를 받았어요','중학생 자녀가 학교에 안 가요. 한부모이고 생활비가 부족해요']){
  const r=A.recommend(D,t),names=r.items.map(x=>x.service.name.replace(/\s+/g,''));
  assert.equal(new Set(names).size,names.length,t);
  const per={};for(const x of r.items){per[x.org.id]=(per[x.org.id]||0)+1;assert.ok(per[x.org.id]<=2,t)}
}
// 빚·압류에는 채무 상담이 후보에 든다.
assert.ok(A.recommend(D,'빚 때문에 압류 통지를 받았어요').items.some(x=>/채무|법률/.test(x.service.name)));
// 위기 말은 긴급 안내 표시.
assert.equal(A.recommend(D,'우울하고 죽고 싶다는 말을 해요').detected.urgent,true);
// 개인정보로 보이는 내용을 찾는다(요청문 복사를 막는 데 쓴다).
assert.deepEqual(A.privacy('어르신 010-1234-5678'),['전화번호']);
assert.ok(A.privacy('900101-1234567').includes('주민등록번호'));
assert.deepEqual(A.privacy('80대 어르신이 혼자 사세요'),[]);
// 요청문: 후보 밖 기관을 지어내지 말라는 말, 상황, 후보 목록이 들어간다.
const p=A.prompt('80대 어르신이 혼자 사세요',elder,{date:D.date});
assert.ok(p.includes('후보 목록에 없는 기관')&&p.includes('[상황]')&&p.includes(elder.items[0].org.name));
// 지역(2026-12-22 지훈 님 화면): 수원 호매실동 의료비 → 수원·경기·전국 의료비 지원이 앞, 오산 기관과 장애아동 대상 사업은 빠진다.
const sw=A.recommend(D,'수원 호매실동에 사는데 의료비가 부족합니다');
assert.equal(sw.detected.region,'수원시');
assert.ok(sw.items.every(x=>x.org.tier!=='osan'),'no Osan-only resources for a Suwon resident');
assert.ok(sw.items.every(x=>!/장애|아동|어린이|소아/.test(x.service.name)),'no narrow-target services');
assert.ok(sw.items.some(x=>/재난적의료비|긴급복지 의료지원|의료비 지원/.test(x.service.name)));
assert.ok(sw.items.slice(0,3).every(x=>x.org.tierCity==='수원시'||x.org.tier!=='near'));
// 지역 없이 의료비 부족 → 장애아동 재활치료비가 1위가 아니다.
const med=A.recommend(D,'의료비가 부족합니다');
assert.ok(!/장애|아동/.test(med.items[0].service.name));
assert.ok(med.items.slice(0,3).some(x=>/의료비|의료지원/.test(x.service.name)));
// 대상이 맞으면 좁은 대상 사업도 앞에 온다.
assert.match(A.recommend(D,'청각장애가 있는 아이 재활치료비가 필요해요').items[0].service.name,/청각장애아동/);
// 다른 시: 동탄 어르신 → 화성 자원, 평택 중학생 → 평택 자원이 1위.
assert.equal(A.recommend(D,'동탄에 사는 80대 어르신이 혼자 지내세요').items[0].org.tierCity,'화성시');
assert.equal(A.recommend(D,'평택 사는 중학생이 학교에 안 가요').items[0].org.tierCity,'평택시');
// 오산 동 이름 → 오산 자원.
assert.equal(A.recommend(D,'세교동 한부모 가정 생활비가 부족해요').items[0].org.tier,'osan');
// 폭력 피해는 긴급 안내와 함께 그 시 상담소.
const dv=A.recommend(D,'남편에게 맞고 있어요 수원 살아요');assert.ok(dv.detected.urgent&&/폭력/.test(dv.items[0].service.name));
// 요청문에 사는 곳이 들어간다.
assert.ok(A.prompt('수원 호매실동에 사는데 의료비가 부족합니다',sw,{date:D.date}).includes('사는 곳: 수원시'));
// 대상 적합도(2026-12-24 이음 검수 WR-01): 명백히 다른 학교급·나이는 빼고, 글만으로 모르는 조건은 '확인 필요'.
const mid=A.recommend(D,'오산 중학생이 주거 상담과 학교 적응 지원을 원합니다.');
assert.equal(mid.detected.person.school,'mid');
assert.ok(mid.items.every(x=>!/초등학교 입학축하금|초등|어린이집|대학/.test(x.service.name)),'no elementary/preschool/university programs for a middle schooler');
assert.ok(mid.items.slice(0,3).some(x=>(x.service.tags?.need||[]).includes('주거')),'housing help near the top');
assert.ok(mid.items.slice(0,3).some(x=>/학생|학교|Wee/.test(x.service.name+x.org.name)),'school counselling near the top');
assert.ok(mid.items.every(x=>!/학교 밖/.test(x.service.target||'')),'out-of-school-only programs are left out for an enrolled student with no attendance issue');
const all=(t)=>{const r=[];const d=A.detect(t);for(const o of D.organizations)for(const s of o.services||[])r.push({o,s,f:A.fitOf(d.person,A.eligibility(s))});return r};
const f=(t,name)=>all(t).find(x=>x.s.name===name).f;
assert.equal(f('오산 중학생이 학교 적응이 어려워요','오산시 초등학교 입학축하금 지원').fit,'out');
assert.equal(f('오산 청소년이 학업 상담이 필요해요','오산시 초등학교 입학축하금 지원').fit,'out','a teenager (9~24) is not entering elementary school');
assert.equal(f('초등학교 입학을 앞둔 아이가 있어요','오산시 초등학교 입학축하금 지원').fit,'match');
// 학년 범위: 하이파이브(중학교 1~2학년)는 학년을 모르면 확인 필요, 중3이면 제외, 중1이면 맞음.
const hf='위기청소년 지원 「하이파이브」';
assert.equal(f('오산 중학생이 학교 적응이 어려워요',hf).fit,'check');
assert.match(f('오산 중학생이 학교 적응이 어려워요',hf).notes.join(),/1~2학년/);
assert.equal(f('오산 중3 학생이 학교 적응이 어려워요',hf).fit,'out');
assert.equal(f('오산 중1 학생이 학교 적응이 어려워요',hf).fit,'match');
// 진단이 필요한 사업은 글에 그 말이 없으면 확인 필요, 있으면 맞음.
const kp='경계선 지능인 자립지원 「꽃피다」';
assert.equal(f('오산 중학생이 학교 적응이 어려워요',kp).fit,'check');
assert.match(f('오산 중학생이 학교 적응이 어려워요',kp).notes.join(),/경계선 지능/);
assert.equal(f('경계선 지능 진단을 받은 중2 학생',kp).fit,'match');
// 학교 밖 청소년: 재학 중이고 결석 말이 없으면 제외, 결석이면 확인 필요, 자퇴면 맞음.
const dd='검정고시·학업복귀 지원';
assert.equal(f('오산 중학생이 학교 적응이 어려워요',dd).fit,'out');
assert.equal(f('중학생이 학교에 안 가요',dd).fit,'check');
assert.equal(f('자퇴한 17살 학생이 검정고시를 준비해요',dd).fit,'match');
// 나이: 성인·노인 대상은 중학생에게서 빼고, 자녀 이야기 속 보호자 대상 사업은 판단하지 않는다.
assert.ok(A.recommend(D,'평택 사는 중학생이 학교에 안 가요').items.every(x=>!/성인/.test(x.service.target||'')));
assert.equal(f('80대 어르신이 혼자 지내세요','초등 방과후 돌봄').fit,'out');
assert.ok(A.recommend(D,'80대 어르신이 혼자 사시는데 식사를 거르시고 거동이 불편해요').items.every(x=>!/초등|청소년|아동/.test(x.service.name)));
// 학교급·나이를 적지 않으면 적합도로 거르지 않는다(이전과 같은 결과).
assert.equal(A.detect('월세가 밀려서 집주인이 나가라고 해요').person.age,null);
// 확인 필요 조건은 요청문에도 적는다.
const chk=A.recommend(D,'중학생이 학교에 안 가요 오산');
const ci=chk.items.find(x=>x.fit==='check');
if(ci)assert.ok(A.prompt('중학생이 학교에 안 가요 오산',chk,{date:D.date}).includes('대상 확인 필요'));
// 개인정보 패턴(가상): 생년월일도 막는다.
assert.ok(A.privacy('2012.03.04생 학생').includes('생년월일'));
assert.deepEqual(A.privacy('오산 중학생이 주거 상담과 학교 적응 지원을 원합니다.'),[]);
// 화면(ai-recommend.js): 글을 바꾸면 이전 추천·동의·요청문을 지우고, 개인정보로 보이면 요청문을 만들지 않고, 소개 글은 말줄임과 전체 보기.
const ui=fs.readFileSync(path.join(__dirname,'..','docs','assets','ai-recommend.js'),'utf8');
assert.ok(/text\.value\.trim\(\)!==lastText\)clearAll\(/.test(ui),'editing the text clears the old result');
assert.ok(/if\(pv\.length\)\{promptBox\.value=''/.test(ui),'no prompt is built when personal details are seen');
assert.ok(ui.includes("'…'")&&ui.includes('전체 보기')&&!ui.includes('slice(0,110))'),'long descriptions end with an ellipsis and a full view');
assert.ok(ui.includes('대상 확인 필요'));
// 빈 글은 후보가 없다.
assert.equal(A.recommend(D,'  ').items.length,0);
console.log('ai-recommend ok');
