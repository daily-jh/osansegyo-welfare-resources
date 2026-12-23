'use strict';
/* 2026-12-23 가계도·생태도 표준 표기(oy-geno-eco-v1.js)와 새 화면에 남은 예전 흔적 정리.
   가상 관계명만 쓴다(실제 사례 없음). 점수·판정은 이 모듈이 쓰지도 바꾸지도 않는다. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const SRC=path.join(__dirname,'..','docs','youth-risk');
const G=require(path.join(SRC,'oy-geno-eco-v1.js'));
// 관계명 → 세대·성별
assert.deepEqual([G.classify('어머니').gen,G.classify('어머니').sex],[1,'F']);
assert.deepEqual([G.classify('아버지').gen,G.classify('아버지').sex],[1,'M']);
assert.equal(G.classify('외할머니').side,'mother');assert.equal(G.classify('친할아버지').side,'father');assert.equal(G.classify('할머니').gen,0);
assert.equal(G.classify('동생').order,'young');assert.equal(G.classify('언니·누나').order,'old');assert.equal(G.classify('언니·누나').sex,'F');
assert.equal(G.classify('보호자').role,'guardian');assert.equal(G.classify('이모').side,'mother');assert.equal(G.classify('형제자매').sex,'U');
const fam=[{kind:'family',label:'어머니',cohabit:true,status:'실무자 확인',strength:'강한 지지'},{kind:'family',label:'아버지',strength:'갈등'},
 {kind:'family',label:'동생',cohabit:true},{kind:'family',label:'외할아버지',event:'사망',strength:'단절'},
 {kind:'service',label:'학교 상담교사(Wee)',sector:'학교',strength:'보통 지지',flow:'in'},{kind:'service',label:'사회복지관',sector:'복지기관',strength:'약한 지지'},{kind:'service',label:'친구',sector:'비공식 지지인',strength:'갈등'}];
// 가계도: 세대 줄, 대상 학생 이중선, 이혼 두 빗금, 사망 표시, 동거 점선 테두리, 범례
const g=G.genogram(fam,{parents:'이혼',studentSex:'F'});
assert.match(g,/^<svg[^>]+aria-label="가계도"/);
for(const t of ['조부모 세대','부모 세대','자녀 세대','대상 학생','(Ct)','이혼','남성','여성','성별 확인 전','동거 가족','사망'])assert.ok(g.includes(t),'가계도에 '+t);
assert.equal((g.match(/<circle[^>]*cx="\d+(\.\d+)?" cy="468"/g)||[]).filter(x=>!/fill="none"/.test(x)).length>=1,true,'여학생 대상 원');
assert.ok((g.match(/fill="none" stroke="#33475c"/g)||[]).length>=1,'대상 학생 바깥 이중선');
assert.ok(/stroke="#3b63d5" stroke-width="1.8" stroke-dasharray="8 6"/.test(g),'동거 점선 테두리');
assert.ok(!/undefined|NaN/.test(g),'가계도 값 누락 없음');
// 중심선: 부모 혼인선 정가운데(x=480)에서 자녀선이 곧게 내려와 형제 가로선 정가운데에 닿는다
assert.ok(g.includes('M480 320V416'),'혼인선 가운데에서 형제선 가운데로 곧은 자녀선');
// 부모가 없으면 흐린 점선 자리와 '정보 없음'
const g2=G.genogram([{kind:'family',label:'보호자',cohabit:true}],{});
assert.match(g2,/아버지 \(정보 없음\)/);assert.match(g2,/어머니 \(정보 없음\)/);assert.match(g2,/보호·양육/);
// 생태도: 가운데 원, 위 가족·아래 외부체계, 양옆 사정 정보, 관계선 종류와 자원 흐름 화살표, 범례
const e=G.ecomap(fam,{},{concerns:['자해·정서·정신건강'],strengths:['믿고 이야기하는 어른']});
assert.match(e,/^<svg[^>]+aria-label="생태도"/);
for(const t of ['가족관계','외부체계 · 사례 개입체계','사정 정보','강점 · 보호요인','자해·정서·정신건강','믿고 이야기하는','강한 관계','약한 관계','갈등·스트레스','단절','미확인','자원 흐름','동거: 어머니·동생'])assert.ok(e.includes(t),'생태도에 '+t);
assert.ok(/stroke-width="5.5"/.test(e),'강한 지지는 굵은 실선');assert.ok(/stroke="#c0392b"/.test(e),'갈등은 붉은 빗금선');
assert.ok(/marker-start="url\(#oge-arrow\)"/.test(e),'기관 → 학생 자원 흐름 화살표');
assert.ok(!/undefined|NaN/.test(e),'생태도 값 누락 없음');
// 외부체계 영역별 색과 거주 동 추천 기관(연결 전, 점선 원·'추천')
assert.equal(G.category({label:'오산시정신건강복지센터'}).k,'health');assert.equal(G.category({label:'오산시 세마동 행정복지센터'}).k,'admin');
assert.equal(G.category({label:'오산시청소년상담복지센터'}).k,'counsel');assert.equal(G.category({label:'학교 상담교사(Wee)'}).k,'school');
assert.equal(G.category({label:'오산시아동보호전문기관'}).k,'protect');assert.equal(G.category({label:'사회복지관'}).k,'welfare');assert.equal(G.category({label:'친구'}).k,'community');
const er=G.ecomap(fam,{},{recommend:[{label:'오산시정신건강복지센터'},{label:'사회복지관'}],dongNote:'추천 기준: 신장1동'});
assert.ok(er.includes('추천 기관(연결 전)')&&er.includes('추천 기준: 신장1동'),'추천 범례·기준');
assert.equal((er.match(/>추천</g)||[]).length,1,'이미 그림에 있는 기관은 추천으로 겹쳐 그리지 않음');
for(const t of ['학교·교육','보건·정신건강','복지기관','지역사회·민간'])assert.ok(er.includes(t),'영역 색 범례 '+t);
// 그림에 사람 이름이 아닌 관계명만 들어간다: 입력에 없는 글자가 새로 생기지 않는지(가상 이름을 라벨로 넣어도 30자 안에서 그대로만 보임)
assert.ok(!/김|이름:/.test(G.genogram(fam,{})+G.ecomap(fam,{},{})),'가상 관계명 밖의 이름 없음');
// 새 화면 연결: 4단계 편집기가 새 모듈을 쓰고, 이전 버전 화면은 예전 관계도를 그대로 쓴다.
const idx=fs.readFileSync(path.join(SRC,'index.html'),'utf8'),cls=fs.readFileSync(path.join(SRC,'classic.html'),'utf8'),R=fs.readFileSync(path.join(SRC,'renewal-v1.js'),'utf8');
assert.ok(idx.includes('oy-geno-eco-v1.js'),'새 화면이 가계도·생태도 모듈을 읽음');assert.ok(!cls.includes('oy-geno-eco-v1.js'),'이전 버전 화면은 그대로');
assert.ok(R.includes('M.candidates(p,i)')&&R.includes('거주 동 추천 기관 더하기'),'5단계와 같은 추천을 생태도와 편집기에');
assert.ok(R.includes('OYGenoEco.genogram')&&R.includes('OYGenoEco.ecomap'),'편집기 연결');
assert.ok(/data-ecometa="studentSex"/.test(R)&&/data-ecometa="parents"/.test(R),'학생 성별·부모 관계 고르기');
assert.ok(/\.flow"/.test(R)&&/\.sex"/.test(R)&&/\.dead"/.test(R),'자원 흐름·성별·사망 고르기');
// 2026-12-23 검수: 새 첫 화면에 남은 예전 흔적
assert.ok(!idx.includes('<b>새 화면</b>'),'첫 띠의 "새 화면" 문구 정리');assert.ok(idx.includes('href="classic.html"'),'이전 버전 열기는 남김');
for(const f of ['result-readout-v1.js','practice-handoff-v1.js'])assert.ok(!idx.includes(f),f+'는 새 화면에서 쓰지 않으므로 읽지 않음');
assert.ok(/\[\/선별평가\/g,'위기징후 평가'\]/.test(R)&&/1차 분석 근거 문항/.test(R),'예전 이름을 새 단계 이름으로');
assert.ok(R.includes('.eyebrow::before{content:'),'평가 틀 제목의 옛 번호 02');
const FB=fs.readFileSync(path.join(SRC,'oy-feedback-v1.js'),'utf8');assert.ok(FB.includes("'4. 지원계획 · 학맞통 양식'")&&!FB.includes("'4. 지원계획 · 교육지원청'"),'의견 보내기 화면 목록이 지금 탭 이름');
// 포커스 표시: 예전 각진 파란 네모를 새 화면에서 덮어쓴다.
const CSS=fs.readFileSync(path.join(SRC,'renewal-v1.css'),'utf8');
assert.ok(/\.rn-search-box input:focus,[^{]*\{border:0!important;box-shadow:none!important;outline:0!important\}/.test(CSS),'검색창 안쪽 네모 없음');
assert.ok(/:focus-visible\{\s*outline:2px solid var\(--rn-ring-strong\)!important/.test(CSS),'키보드 포커스 표시는 남김');
console.log('oy-geno-eco + 2026-12-23 cleanup ok');
