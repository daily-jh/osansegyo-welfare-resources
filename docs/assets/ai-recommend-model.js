/* © 2026 오산세교종합사회복지관 김지훈 팀장. AI 추천(2026-12-22).
 * 1) 적은 상황에서 대상·필요한 도움을 읽어 이 사이트에 등록된 서비스 가운데 맞는 것을 먼저 고른다(사이트 안 계산, 외부 전송 없음).
 * 2) 고른 후보와 상황으로 AI 요청문을 만든다. 요청문은 사용자가 직접 복사해 AI에 붙여 넣는다.
 * 자격·선정을 판정하지 않는다. 등록되지 않은 기관을 지어내지 말라고 요청문에 적는다. */
(function(root){'use strict';
const norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('ko').replace(/\s+/g,' ').trim();
const NEED_WORDS={
 '소득·생계':['생계','생활비','돈이','돈 ','긴급','기초수급','수급','실직','체납','공과금','전기요금','가스','끼니','결식','식비','생활고','생활안정자금'],
 '주거':['살 곳','집세','집주인','집수리','월세','전세','주거','퇴거','이사','곰팡이','쪽방','고시원','보증금','난방','단전','단수','단열','보일러','외풍','창호'],
 '의료·건강':['병원','의료비','치료','수술','입원','건강','검진','약값','재활','치과'],
 '정신건강':['우울','불안','자살','죽고','자해','중독','알코올','음주','도박','마음','정신','트라우마','공황','은둔','외로','자살시도'],
 '돌봄':['돌봄','요양','간병','치매','도시락','반찬','식사','혼자 지내','거동','장기요양','활동지원'],
 '교육':['학습','공부','학교','학업','교육','진학','숙제','방과후','문해','장학금','등록금','학자금'],
 '고용·자립':['일자리','취업','실직','자립','직업','구직','창업','자활','일하','실업','임금체불','월급','산재','육아휴직','해고'],
 '법률·금융':['빚','채무','개인회생','파산','회생','법률','소송','대출','신용','사기','압류','변호','사금융','추심','사채','고금리','환불','소비자','피해구제','상속','유언'],
 '안전·권리보호':['학대','폭력','가정폭력','성폭력','안전','방임','가출','협박','스토킹','데이트폭력','맞고','때려','때리','남편이','남편에게','아내가','배우자'],
 '지역참여·자원봉사':['봉사','자원봉사','동아리','모임','참여','후원'],
 '가족지원':['가족','부부','양육','육아','한부모','이혼','갈등','부모'],
 '사례관리':['복합','여러 문제','사례관리','통합','위기가정','위기가구']
};
const TARGET_WORDS={
 '영유아':['영유아','아기','유아','신생아','어린이집','임신','출산'],
 '아동':['아동','초등','아이','어린이','자녀'],
 '청소년':['청소년','중학생','고등학생','중학교','고등학교','학생','10대'],
 '청년':['청년','20대','대학생','사회초년'],
 '중장년':['중장년','40대','50대','60대','중년'],
 '노인':['노인','어르신','할머니','할아버지','독거','고령','70대','80대','90대'],
 '가족·한부모':['한부모','조손','가족'],
 '다문화':['다문화','외국인','결혼이민','이주','통역','한국어'],
 '위기가구':['위기'],
 '1인가구':['1인','혼자 사','혼자 살','독거'],
 '장애인':['장애','발달','휠체어','시각','청각','지적'],
 '질환':['질환','암','희귀','난치','투병','만성']
};
// 적은 지역(시·구·동 이름)을 읽어 그 시의 자원을 앞에, 다른 시만 쓰는 자원은 뒤로 보낸다(2026-12-22 수원 호매실동 예시).
const REGION_WORDS={
 '오산시':['오산','세교','신장1동','신장2동','신장동','세마','남촌동','대원1동','대원2동','대원동','초평','궐동','갈곶','수청동','양산동','외삼미'],
 '수원시':['수원','장안구','권선구','팔달구','영통구','호매실','광교','매탄','인계동','율전','세류','망포','곡선동','금곡동','입북','서둔','파장동','조원동','우만동','원천동','고색','당수동','행궁동','지동'],
 '화성시':['화성','동탄','봉담','향남','병점','남양','우정읍','송산','진안동','반월동','기배동','화산동','정남','마도','서신','새솔','비봉','매송'],
 '평택시':['평택','송탄','안중','포승','팽성','비전동','고덕','서정동','지제','청북','현덕','오성면','진위']
};
// 화재·재난 피해(2026-12-24 반영안): 상황 글에 재난 말이 있으면 재난 자원(이재민 구호·임시거처·긴급복지 주거·피해신고·재난심리)을 앞에 둔다.
// 감지기·소화기·예방·차량·보험·재난적의료비 같은 말이 있으면 재난으로 보지 않는다(기존 결과 그대로).
const DISASTER_RE=/(화재|주택\s*전손|불이\s*났|불났|불이\s*나|집에\s*불|집이\s*(다\s*)?타|전소|반소|산불|재난|재해|이재민|일시\s*대피|침수|수해|홍수|태풍|호우|폭우|물난리|집이\s*잠|풍수해|대설|폭설|붕괴|지진|산사태|구호물|임시\s*거처|임시\s*거소|임시\s*주거)/;
const DISASTER_NOT_RE=/(감지기|소화기|경보기|예방|점검|차량|자동차|오토바이|보험|재난적\s*의료비|전소득)/;
const DISASTER_NOW_RE=/(지금\s*불|불이\s*번|불길|갇혔|갇혀|구조\s*요청|연기가|고립|물이\s*차오)/;
const DISASTER_HAY=/(이재민|재난피해|재난 피해|재해구호|재난구호|임시주거시설|임시거소|임시거처|화재증명원|화재피해가정|사유재산|재난심리|재난 경험|재난지원금|재해확인증)/;
// 재난 상황 안에서 먼저 연결할 곳(반영안 우선순위). 등록 서비스 ID로 적고, 없는 ID는 건너뛴다.
// 기본: 시청 이재민 임시거처 → 긴급복지 주거 → 구호물품. 상황 글에 함께 있는 말에 따라 학교·1388·129·피해신고·재난심리를 올린다.
const DISASTER_FIRST={'SVC-D26-001':8,'SVC-SSIS-WLF00000917':5,'SVC-SSIS-WLF00003786':4};
const DISASTER_CONTEXT=[
 {re:/(학생|통학|등교|학교|수업|교복)/,ids:{'SVC-D26-007':16}},
 {re:/(혼자|보호자\s*(가\s*)?없|보호자와\s*연락|부모(님)?\s*(가|이)?\s*없|아이만)/,ids:{'SVC-SSIS-WLF00003236':16},needYouth:true},
 {re:/(밤|야간|새벽|휴일|주말|공휴일|명절)/,ids:{'SVC-Z26-003':14}},
 {re:/(불안|잠을?\s*못|불면|트라우마|심리|목격|무서워|악몽)/,ids:{'SVC-NC25-032':18}},
 {re:/(피해\s*신고|재산\s*피해|침수|폭우|태풍|호우|대설|폭설|홍수|수해)/,ids:{'SVC-D26-003':14}},
 {re:/(증명원|증빙|확인서)/,ids:{'SVC-D26-005':16}},
 {re:/(희망브리지|(화재|불이?\s*났|불났|집이\s*(다\s*)?타|전소).*(지원금|구호금)|(지원금|구호금).*(화재|불이?\s*났|불났|전소))/,ids:{'SVC-D26-006':14}},
 {re:/(재난\s*지원금|복구비|(침수|폭우|태풍|호우|대설|폭설|홍수|수해|지진|잠겼|잠겨).*(지원금|구호금)|(지원금|구호금).*(침수|폭우|태풍|호우|대설|폭설|홍수|수해|지진))/,ids:{'SVC-D26-008':14}},
 {re:/(쉼터|대피소|비상\s*급수|단수)/,ids:{'SVC-D26-002':14}},
 // 2026-12-24 추가 보완: 불난 집은 소방 화재피해주민 지원, 자연재난은 재난지원금, 가게·세금·수급·다친 사람에 맞는 제도를 올린다.
 {re:/(화재|불이\s*났|불났|집에\s*불|집이\s*(다\s*)?타|전소|반소)/,ids:{'SVC-D26-012':1}},
 {re:/(침수|폭우|태풍|호우|대설|폭설|홍수|수해|지진|산사태)/,ids:{'SVC-D26-008':8}},
 {re:/(가게|점포|상가|공장|소상공인|사업장|영업)/,ids:{'SVC-D26-014':16,'SVC-D26-013':8}},
 {re:/(세금|납부|부가세|소득세)/,ids:{'SVC-D26-013':14}},
 {re:/(수급|차상위)/,ids:{'SVC-D26-011':12}},
 {re:/(다쳤|다친|부상|화상|숨졌|사망|돌아가)/,ids:{'SVC-D26-010':12}}
];
// 쉼터·대피소·비상급수만 찾는 글(재난 피해가 아님): 안전지도 안내를 먼저 보여 준다.
const SHELTER_RE=/((한파|무더위|폭염|미세먼지)\s*쉼터|대피소|대피\s*시설|비상\s*급수)/;
// 재난·화재 보험을 묻는 글(재난 피해 상황이 아니어도): 시민안전보험·취약계층 주택화재 안심보험·풍수해보험을 먼저 보여 준다.
const INSURE_RE=/(풍수해|지진\s*재해|재해|재난|화재|주택\s*화재|시민\s*안전|안전)\s*보험/;
const INSURE_IDS={'SVC-D26-010':30,'SVC-D26-011':28,'SVC-D26-009':28};
const DISASTER_NAME=/(이재민|재난|재해|화재|사유재산|대피소)/;
// 대상을 좁힌 서비스(장애·아동·노인 등)는 상황에 그 대상이 없으면 뒤로 보낸다.
const NARROW_TARGETS=['영유아','아동','청소년','청년','노인','장애인','다문화','가족·한부모','질환'];
const NARROW_NAME=/(가정폭력|성폭력|폭력피해|피해자|학대|장애|아동|청소년|어린이|소아|노인|어르신|산모|임신|출산|다문화|외국인|이주|독립유공자|국가유공자|한부모|청년|학생|백혈병|심장병|희귀)/;
// 대상 적합도(2026-12-24 이음 검수 WR-01): 적은 사람의 학교급·학년·나이와 서비스 대상 글의 학교급·나이를 맞춰 본다.
// 명백히 다른 학교급·나이는 후보에서 빼고, 학년·진단·신입생처럼 글만으로 알 수 없는 조건은 '확인 필요'로 보여 준다.
// 자격을 판정하지 않는다. 키워드 점수보다 이 적합도를 먼저 따진다.
const SCHOOL_AGE={pre:[0,6],elem:[6,12],mid:[12,15],high:[15,18],univ:[18,26]};
const SCHOOL_LABEL={pre:'미취학',elem:'초등학생',mid:'중학생',high:'고등학생',univ:'대학생',out:'학교 밖 청소년'};
const OUT_WORDS=/(학교\s*밖|학교밖|자퇴|학업\s*중단|학교를\s*그만|학교\s*그만두|검정고시)/;
const ATTEND_WORDS=/(학교에?\s*안\s*가|학교에?\s*가지\s*않|등교\s*(거부|안|하지)|결석|무단\s*결석|장기\s*결석)/;
const HOUSEHOLD_WORDS=/(자녀|아이가|아이를|아들|딸|엄마|아빠|어머니|아버지|부모|한부모|보호자|조부모|할머니|할아버지|가족|가정)/;
function gradeOf(t,re){const m=t.match(re);return m?Number(m.slice(1).find(Boolean)):0}
function person(text){
  const t=norm(text);let school='',grade=0,age=null;
  if(OUT_WORDS.test(t))school='out';
  else if(/고등학생|고등학교|고교생|(^|[^가-힣0-9])고\s*[1-3](학년)?($|[^0-9가-힣]|학년|이|인|생)/.test(t))school='high';
  else if(/중학생|중학교|(^|[^가-힣0-9])중\s*[1-3](학년)?($|[^0-9가-힣]|학년|이|인|생)/.test(t))school='mid';
  else if(/초등학생|초등학교|초등생|(^|[^가-힣0-9])초\s*[1-6](학년)?($|[^0-9가-힣]|학년|이|인|생)|초등\s*[1-6]\s*학년/.test(t))school='elem';
  else if(/대학생|대학교\s*[1-4]?\s*학년|대학\s*신입생/.test(t))school='univ';
  else if(/미취학|어린이집|유치원|영유아|신생아|갓난/.test(t))school='pre';
  if(school==='high')grade=gradeOf(t,/고등학교\s*([1-3])\s*학년|(?:^|[^가-힣0-9])고\s*([1-3])(?![0-9])/);
  if(school==='mid')grade=gradeOf(t,/중학교\s*([1-3])\s*학년|(?:^|[^가-힣0-9])중\s*([1-3])(?![0-9])/);
  if(school==='elem')grade=gradeOf(t,/초등학?교?\s*([1-6])\s*학년|(?:^|[^가-힣0-9])초\s*([1-6])(?![0-9])/);
  if(school&&!grade&&/(입학\s*(을|예정|준비|앞)|예비\s*(초등|중학|고등)|신입생)/.test(t))grade=1;
  const m=t.match(/(?:만\s*)?(\d{1,3})\s*(?:세|살)(?!\s*(?:이상|이하|미만|부터|까지))/);
  if(m&&Number(m[1])<=110)age=[Number(m[1]),Number(m[1])];
  else{const dm=t.match(/(\d)0\s*대/);if(dm&&Number(dm[1])>=1)age=[Number(dm[1])*10,Number(dm[1])*10+9];
    else if(/어르신|노인|할머니|할아버지|고령/.test(t)&&!school)age=[60,110];}
  if(!age&&school&&school!=='out')age=SCHOOL_AGE[school].slice();
  if(!age&&school==='out')age=[9,24];
  // 학교급 없이 '청소년'·'청년'만 적었으면 그 법정 나이(청소년 9~24세, 청년 19~39세)로 본다.
  if(!age&&/청소년|10대/.test(t))age=[9,24];
  if(!age&&/청년|20대|30대/.test(t))age=[19,39];
  return {school,grade,age,attend:ATTEND_WORDS.test(t),household:HOUSEHOLD_WORDS.test(t),said:t};
}
function ranges(txt){
  const out=[];let m;
  const reR=/(?:만\s*)?(\d{1,3})\s*(개월|세)?\s*[~∼\-]\s*(?:만\s*)?(\d{1,3})\s*세/g;
  while((m=reR.exec(txt)))out.push([m[2]==='개월'?0:Number(m[1]),Number(m[3])]);
  const reUp=/(?:만\s*)?(\d{1,3})\s*세\s*이상/g;while((m=reUp.exec(txt)))out.push([Number(m[1]),110]);
  const reLo=/(?:만\s*)?(\d{1,3})\s*세\s*(이하|미만)/g;while((m=reLo.exec(txt))){const n=Number(m[1]);if(!out.some(r=>r[1]===n))out.push([0,m[2]==='미만'?n-1:n])}
  return out;
}
// 서비스 이름·대상 글에서 학교급·학년·나이·특별 조건을 읽는다.
function eligibility(s){
  const txt=norm([s.name,s.target].join(' '));
  const schools=new Set(),grades={},conds=[];
  if(/초·중·고|초중고|초·중·고등/.test(txt)){schools.add('elem');schools.add('mid');schools.add('high')}
  if(/초등|초등학생/.test(txt))schools.add('elem');
  if(/중학|중,\s*고등|중·고|(^|[^가-힣])중\s*[1-3]\s*[~∼]/.test(txt))schools.add('mid');
  if(/고등|중·고|중,\s*고|[~∼]\s*고\s*[1-3]/.test(txt))schools.add('high');
  if(/대학생|대학\s*신입생|대학교|대학\s*등록금|대학\s*입학/.test(txt))schools.add('univ');
  if(/어린이집|유아|영유아/.test(txt))schools.add('pre');
  let m;
  if((m=txt.match(/중학교?\s*([1-3])\s*[~∼]\s*([1-3])\s*학년|(?:^|[^가-힣])중\s*([1-3])\s*[~∼]\s*([1-3])(?![0-9])/)))grades.mid=[Number(m[1]||m[3]),Number(m[2]||m[4])];
  if((m=txt.match(/중\s*([1-3])\s*[~∼]\s*고\s*([1-3])/))){grades.mid=[Number(m[1]),3];grades.high=[1,Number(m[2])];schools.add('mid');schools.add('high')}
  if((m=txt.match(/초등\s*([1-6])\s*학년|초등학교\s*([1-6])\s*학년/))&&!grades.elem)grades.elem=[1,Number(m[1]||m[2])];
  let entry='';
  if(/초등학교\s*입학/.test(txt))entry='elem';
  else if(/어린이집\s*입학/.test(txt))entry='pre';
  else if(/대학\s*신입생|대학\s*입학/.test(txt))entry='univ';
  else if(/(중,?\s*고등학교|중·고등학교|고등학교|중학교)\s*(신입생|입학)/.test(txt))entry='midhigh';
  const outOnly=/학교\s*밖|학교밖/.test(txt);
  const age=ranges(txt);
  if(/성인/.test(txt)&&!age.some(r=>r[0]>=18))age.push([19,110]);
  if(/경계선\s*지능/.test(txt))conds.push('경계선 지능 진단');
  else if(/진단/.test(txt))conds.push('진단 필요');
  if(/등록\s*장애|장애인활동지원|발달\s*지원이\s*필요/.test(txt))conds.push('장애·발달 조건');
  if(/장기요양\s*등급/.test(txt))conds.push('장기요양 등급');
  if(/심사\s*필요/.test(txt))conds.push('심사');
  if(/대안교육기관/.test(txt))conds.push('대안교육기관 학생');
  if(/특수교육\s*(대상|관련)/.test(txt))conds.push('특수교육 대상');
  if(/협약\s*학교/.test(txt))conds.push('협약 학교 학생');
  if(/피해자|피해\s*(아동|청소년|학생)|폭력\s*(피해|관련)|스토킹/.test(txt))conds.push('피해 사실');
  return {schools,grades,entry,outOnly,age,conds};
}
const overlap=(a,b)=>a[0]<=b[1]&&b[0]<=a[1];
const inside=(a,b)=>a[0]>=b[0]&&a[1]<=b[1];
function ageText(r){return r[1]>=110?'만 '+r[0]+'세 이상':r[0]<=0?'만 '+r[1]+'세 이하':'만 '+r[0]+'~'+r[1]+'세'}
// 결과: {fit:'none'|'match'|'check'|'out', notes:[...]}. 'out'은 후보에서 뺀다.
function fitOf(p,e){
  if(!p||(!p.school&&!p.age))return {fit:'none',notes:[]};
  const notes=[];let fit='match';
  const condHit=c=>/경계선|진단/.test(c)?/경계선|진단|지능|adhd|자폐|발달/.test(p.said):/장애|발달/.test(c)?/장애|발달/.test(p.said):/등급/.test(c)?/등급|장기요양/.test(p.said):/대안교육/.test(c)?/대안/.test(p.said):/특수교육/.test(c)?/특수교육|장애|발달/.test(p.said):/협약/.test(c)?/협약/.test(p.said):/피해/.test(c)?/피해|폭력|학대|스토킹|맞고|때려|협박/.test(p.said):false;
  for(const c of e.conds)if(!condHit(c)){fit='check';notes.push(c)}
  // 학교 밖 청소년 전용
  if(e.outOnly){
    if(p.school==='out')return {fit,notes};
    if(p.school&&p.school!=='univ'&&p.school!=='pre'){if(!p.attend)return {fit:'out',notes:['학교 밖 청소년 대상']};return {fit:'check',soft:true,notes:notes.concat('학교 밖 청소년 대상(지금 재학 중이면 학업중단 숙려·복귀 상담 위주)')}}
    if(!p.school&&p.age&&!overlap(p.age,[9,24]))return {fit:'out',notes:['학교 밖 청소년 대상']};
    return {fit:'check',notes:notes.concat('학교 밖 청소년 대상')};
  }
  // 입학·신입생 전용
  if(e.entry){
    const ok=e.entry==='midhigh'?['mid','high']:[e.entry];
    if(p.school&&p.school!=='out'&&!ok.includes(p.school))return {fit:'out',notes:[SCHOOL_LABEL[e.entry]||'입학생 대상']};
    if(!p.school&&p.age){const ar={midhigh:[12,16],elem:[6,7],pre:[0,5],univ:[18,20]}[e.entry]||[0,110];if(!overlap(p.age,ar))return {fit:'out',notes:['입학생 대상']}}
    if(p.grade!==1)return {fit:'check',notes:notes.concat('입학생·신입생만')};
    return {fit,notes};
  }
  const adultOnly=e.age.length&&e.age.every(r=>r[0]>=18)&&!e.schools.size;
  if(adultOnly&&p.household&&p.school)return {fit:'none',notes:[]};// 자녀 이야기 속 보호자 대상 사업은 판단하지 않는다.
  // 학교급: 서비스가 학교급을 밝혔고 나이 범위를 따로 밝히지 않았으면, 다른 학교급은 뺀다.
  if(p.school&&p.school!=='out'&&e.schools.size){
    const extraAdult=e.age.some(r=>p.age&&overlap(p.age,r));
    if(!e.schools.has(p.school)&&!extraAdult)return {fit:'out',notes:[[...e.schools].map(x=>SCHOOL_LABEL[x]).join('·')+' 대상']};
    const g=e.grades[p.school];
    if(g){if(p.grade){if(p.grade<g[0]||p.grade>g[1])return {fit:'out',notes:[SCHOOL_LABEL[p.school]+' '+g[0]+'~'+g[1]+'학년 대상']}}
      else{fit='check';notes.push(SCHOOL_LABEL[p.school].replace('학생','')+' '+g[0]+'~'+g[1]+'학년만')}}
  }
  // 학교급이 없거나 학교 밖이면 서비스의 학교급을 나이로 바꿔 맞춰 본다.
  if((!p.school||p.school==='out')&&e.schools.size&&p.age){
    const sr=[...e.schools].map(x=>SCHOOL_AGE[x]);
    if(!sr.some(r=>overlap(p.age,r))&&!e.age.some(r=>overlap(p.age,r)))return {fit:'out',notes:[[...e.schools].map(x=>SCHOOL_LABEL[x]).join('·')+' 대상']};
    const gk=Object.keys(e.grades);
    if(gk.length){fit='check';notes.push(gk.map(k=>SCHOOL_LABEL[k].replace('학생','')+' '+e.grades[k][0]+'~'+e.grades[k][1]+'학년').join('·')+'만')}
    else if(e.schools.size===1&&!e.age.length){fit='check';notes.push(SCHOOL_LABEL[[...e.schools][0]]+'만')}
    if(p.school==='out'&&!e.schools.has('univ')&&!e.age.length){fit='check';notes.push('재학생 대상일 수 있음')}
  }
  // 나이
  if(p.age&&e.age.length){
    if(!e.age.some(r=>overlap(p.age,r))){if(!e.schools.size||!p.school||!e.schools.has(p.school))return {fit:'out',notes:[e.age.map(ageText).join('·')+' 대상']}}
    else if(!e.age.some(r=>inside(p.age,r))&&!(p.school&&e.schools.has(p.school))){fit='check';notes.push(e.age.map(ageText).join('·')+'만')}
  }
  return {fit,notes};
}
// 전국 상담·지원 창구(2026-12-24 전국 공공·민간 보강): 제도 이름이나 그 일을 맡는 말이 있으면 그 창구를 후보 앞쪽에 둔다. 없는 ID는 건너뛴다.
const TERM_IDS=[
 {re:/(환불|소비자|피해\s*구제|계약\s*해지|청약\s*철회)/,ids:{'SVC-P26-004':14}},
 {re:/(상속|유언|이혼|양육비)/,ids:{'SVC-P26-011':10}},
 {re:/(장학금|등록금|학자금)/,ids:{'SVC-P26-008':14}},
 {re:/치매/,ids:{'SVC-P26-001':6}},
 {re:/(산재|산업\s*재해|일하다(가)?\s*다)/,ids:{'SVC-P26-005':10}},
 {re:/생활\s*안정\s*자금/,ids:{'SVC-P26-006':14}},
 {re:/(불법\s*(사금융|추심|대부)|사채|고금리|추심)/,ids:{'SVC-P26-002':10}},
 {re:/(실업\s*급여|임금\s*체불|월급.*(못|안)\s*받|육아\s*휴직|해고)/,ids:{'SVC-P26-003':8}},
 {re:/(단열|보일러|외풍|창호|웃풍)/,ids:{'SVC-P26-009':10}},
 {re:/(자살\s*시도|응급실.*(자살|자해)|(자살|자해).*응급실)/,ids:{'SVC-P26-010':6}},
 {re:/(장애인?.*(취업|일자리|구직)|(취업|일자리|구직).*장애)/,ids:{'SVC-P26-013':6,'SVC-P26-007':6}},
 {re:/(외로|말\s*할\s*사람|이야기\s*들어)/,ids:{'SVC-P26-012':4}},
 {re:/(위기\s*임산부|원치\s*않는\s*임신|임신.*(어렵|힘들|몰래|숨기|무서)|출산.*(몰래|숨기))/,ids:{'SVC-P26-014':14}},
 {re:/(미혼\s*모|미혼\s*부|한부모|출생\s*신고)/,ids:{'SVC-P26-015':6,'SVC-P26-014':4}}
];
function detect(text){
  const t=norm(text),hasAny=(words)=>words.some(w=>t.includes(norm(w)||w));
  const needs=Object.keys(NEED_WORDS).filter(k=>hasAny(NEED_WORDS[k]));
  const targets=Object.keys(TARGET_WORDS).filter(k=>hasAny(TARGET_WORDS[k]));
  const words=[...new Set(t.split(/[\s,.!?·/()]+/).map(w=>w.replace(/(이|가|을|를|은|는|에|에서|로|으로|와|과|도|만|의|해요|합니다|있어요|있음|없음|없어요)$/,'')).filter(w=>w.length>=2))].slice(0,20);
  const urgent=/자살|죽고\s*싶|자해|학대|폭력|맞고|때려|극단/.test(t);
  // 돈이 모자라다는 말(의료비·병원비 부족 등)이면 비용을 대 주는 사업을 진료·상담보다 앞에 둔다.
  const money=/(비가|비용|병원비|의료비|치료비|약값|생활비|돈이|돈을|부족|못\s*내|밀려|밀렸)/.test(t);
  let region='';for(const [city,ws] of Object.entries(REGION_WORDS)){if(ws.some(w=>t.includes(norm(w)))){region=city;break}}
  const disaster=DISASTER_RE.test(t)&&!DISASTER_NOT_RE.test(t);
  // 재난이면 머물 곳·생활 문제로 읽는다(분류 칩에도 보인다).
  if(disaster)for(const n of ['주거','소득·생계'])if(!needs.includes(n))needs.push(n);
  const disasterContext=disaster?DISASTER_CONTEXT.filter(c=>c.re.test(t)&&(!c.needYouth||/(학생|청소년|아이|자녀|아동|미성년|중학|고등|초등|10대)/.test(t))):[];
  return {needs,targets,words,disasterContext,shelter:SHELTER_RE.test(t),insure:INSURE_RE.test(t),urgent:urgent||disaster&&DISASTER_NOW_RE.test(t),region,money,disaster,disasterNow:disaster&&DISASTER_NOW_RE.test(t),person:person(text)};
}
// 이름·주민번호·전화·주소처럼 사람을 알아볼 수 있는 내용이 있는지 본다. 있으면 AI 요청문을 막는다.
function privacy(text){
  const s=String(text??''),found=[];
  if(/\d{6}\s*-?\s*[1-8]\d{6}/.test(s))found.push('주민등록번호');
  if(/01[016789][-\s.]?\d{3,4}[-\s.]?\d{4}|0\d{1,2}[-\s.]\d{3,4}[-\s.]\d{4}/.test(s))found.push('전화번호');
  if(/[\w.+-]+@[\w-]+\.[\w.]+/.test(s))found.push('이메일');
  if(/(19|20)\d{2}\s*[.\-/년]\s*\d{1,2}\s*[.\-/월]\s*\d{1,2}\s*일?\s*(생|출생)|생년월일\s*[:은는]?\s*\d/.test(s))found.push('생년월일');
  if(/\d+\s*(동|호)\s*\d*\s*(호)?|(로|길)\s*\d+(-\d+)?\s*(번지)?/.test(s)&&/(아파트|빌라|번지|\d+호|로\s*\d+|길\s*\d+)/.test(s))found.push('상세 주소');
  if(/(이름은|성함은|씨는|님은)\s*[가-힣]{2,4}|[가-힣]{2,4}\s*(씨|님)\s*(\(|이|가|은|는)/.test(s))found.push('사람 이름');
  return found;
}
function regionScore(o,region){
  const tier=o.tier||'',city=o.tierCity||'';
  if(!region||region==='오산시'){
    if(tier==='osan')return region?6:4;
    if(tier==='near')return region?-4:-5;
    if(tier==='gyeonggi')return 1;
    return 1;
  }
  if(tier==='near'&&city===region)return 7;
  if(tier==='near')return -8;
  if(tier==='osan')return -9;
  if(tier==='gyeonggi')return 3;
  return 2;
}
function recommend(data,text,opt){
  opt=opt||{};const limit=opt.limit||6;
  const d=detect(text),t0=String(text||'');const perOrg=opt.perOrg||(d.disaster?3:2);if(!d.needs.length&&!d.targets.length&&!d.words.length)return {detected:d,items:[]};
  const rows=[];
  for(const o of (data&&data.organizations)||[]){
    for(const s of o.services||[]){
      if(s.localAvailable==='불가')continue;
      const tags=s.tags||{},needT=tags.need||[],targetT=tags.target||[];
      const hay=norm([o.name,o.kind,s.name,s.category,s.target,s.description].join(' '));
      let score=0,why=[];
      // 분류가 맞고 서비스 설명에도 그 도움의 말이 있으면 더 높게 본다(분류만 맞는 서비스는 낮게).
      const nm=d.needs.filter(n=>needT.includes(n));
      for(const n of nm){const c=NEED_WORDS[n].filter(w=>hay.includes(norm(w))).length+(hay.includes(norm(n.split('·')[0]))?1:0);score+=2+Math.min(c,3)*2}
      if(nm.length)why.push(nm.join('·'));
      const tm=d.targets.filter(t=>targetT.includes(t));if(tm.length){score+=3*tm.length;why.push(tm.join('·'))}
      // 대상 조건: 상황에 없는 대상만을 위한 서비스는 크게 뒤로.
      const freeNarrow=d.needs.includes('의료·건강')?['질환']:[];
      const narrowOnly=targetT.length&&targetT.every(x=>NARROW_TARGETS.includes(x)&&!freeNarrow.includes(x)||x==='질환'&&freeNarrow.includes('질환'))&&targetT.some(x=>!freeNarrow.includes(x));
      if(!tm.length&&narrowOnly)score-=7;
      const nameHit=(String(s.name)+' '+String(s.target||'')).match(NARROW_NAME);
      if(nameHit&&!(d.urgent&&/폭력|피해|학대/.test(nameHit[0]))&&!d.targets.some(t=>(TARGET_WORDS[t]||[]).concat([t]).some(w=>nameHit[0].includes(w)||w.includes(nameHit[0]))))score-=7;
      if(!d.targets.length&&(!targetT.length||targetT.includes('위기가구')))score+=1;
      if(d.money){const formT=tags.form||[];if(formT.includes('현금')||/(비|비용)\s*지원|의료지원|생계|긴급복지|지원사업/.test(s.name))score+=3;else if(/(진료|응급실|검사|외래)/.test(s.name))score-=3}
      let kw=0;for(const w of d.words){if(w.length>=2&&hay.includes(w)){kw++;if(kw>=3)break}}score+=kw;
      // 적은 말(의료비 등)이 서비스 이름에 그대로 있으면 더 높게 본다.
      const sname=norm(s.name);let nh=0;for(const w of d.words){if(w.length>=2&&sname.includes(w))nh++}score+=Math.min(nh,2)*3;
      // 재난 상황이면 재난 자원을 크게 앞으로, 재난 말이 없는 같은 분류 서비스는 조금 뒤로.
      const dz=d.disaster&&DISASTER_HAY.test(hay)||d.shelter&&s.id==='SVC-D26-002'||d.insure&&!!INSURE_IDS[s.id];
      if(d.insure){score+=INSURE_IDS[s.id]||0;if(s.id==='SVC-D26-009'&&/(풍수해|지진|태풍|홍수|침수)/.test(t0)||s.id==='SVC-D26-010'&&/시민\s*안전/.test(t0))score+=10}
      if(d.shelter&&s.id==='SVC-D26-002')score+=30;
      if(d.disaster){score+=dz?12:-2;score+=DISASTER_FIRST[s.id]||0;for(const c of d.disasterContext||[])score+=c.ids[s.id]?c.ids[s.id]+12:0}
      else if(!d.shelter&&!d.insure&&DISASTER_NAME.test(s.name)&&!/재난적/.test(s.name))score-=8;// 재난이 아닌 주거·생계 상황에 이재민 사업이 앞서지 않게
      // 분류가 안 잡히는 짧은 말(제도 이름 등)은 서비스 이름에 그 말이 있으면 후보로 둔다.
      let term=0;for(const c of TERM_IDS)if(c.ids[s.id]&&c.re.test(t0))term+=c.ids[s.id];score+=term;
      if(!nm.length&&!tm.length&&kw<2&&!dz&&!term&&!(nh>=1||!d.needs.length&&!d.targets.length&&kw>=1))continue;
      score+=regionScore(o,d.region);
      const f=fitOf(d.person,eligibility(s));
      if(f.fit==='out')continue;
      if(f.fit==='match')score+=2;else if(f.fit==='check')score-=f.soft?2:6;
      rows.push({score,why,org:o,service:s,fit:f.fit,fitNotes:f.notes});
    }
  }
  // 대상 적합도: 맞지 않는 학교급·나이는 위에서 이미 뺐고, 대상이 맞으면 더하고 '확인 필요'는 크게 뺀다(키워드 점수보다 우선).
  rows.sort((a,b)=>b.score-a.score||String(a.org.name).localeCompare(String(b.org.name),'ko'));
  // 같은 이름의 서비스(동 행정복지센터 8곳의 같은 상담 등)는 한 번만 보여 준다.
  const per={},names=new Set(),items=[];
  for(const r of rows){const key=norm(r.service.name).replace(/\s+/g,'');if(names.has(key)||(per[r.org.id]||0)>=perOrg)continue;names.add(key);per[r.org.id]=(per[r.org.id]||0)+1;items.push(r);if(items.length>=limit)break}
  return {detected:d,items};
}
function prompt(text,result,opt){
  opt=opt||{};const items=(result&&result.items)||[];
  const lines=items.map((r,i)=>`${i+1}. ${r.org.name} · ${r.service.name}\n   - 지역: ${r.org.level||''}${r.org.tierCity?' '+r.org.tierCity:''}\n   - 대상: ${r.service.target||'기관 확인'}${r.fit==='check'&&r.fitNotes&&r.fitNotes.length?' (대상 확인 필요: '+r.fitNotes.join(', ')+')':''}\n   - 내용: ${String(r.service.description||'').slice(0,160)}\n   - 신청·연계: ${String(r.service.method||'기관 확인').slice(0,100)}\n   - 연락처: ${r.org.phone||'기관 확인'}\n   - 공식 안내: ${r.service.source||r.org.source||r.org.site||'없음'}`);
  return [
   '당신은 경기도 오산시의 사회복지 실무자를 돕는 자원 연계 도우미입니다.',
   '아래 [상황]에 맞는 지원을 [후보 목록] 안에서만 골라 추천해 주세요.',
   '',
   '[지켜 주세요]',
   '- 후보 목록에 없는 기관·서비스·전화번호를 지어내지 마세요. 더 필요하면 "찾아볼 곳"으로 분야만 적어 주세요.',
   '- 자격이나 선정 여부를 단정하지 마세요. 소득·재산·나이·거주지 같은 조건은 "기관에 확인할 것"으로 적어 주세요.',
   '- 위험(자살·학대·폭력)이 보이면 맨 앞에 112·119·109 등 긴급 연락을 먼저 적어 주세요.',
   ...(result&&result.detected&&result.detected.disaster?['- 화재·재난 상황입니다. 불이 번지거나 구조가 필요하면 119를 맨 앞에 적고, 숙박·지원금 지급이나 시설 입소를 약속하지 마세요. 공고형 사업은 "공고·접수 확인 필요"로 적어 주세요.']:[]),
   '',
   '[답 형식]',
   '1) 먼저 연락할 곳 1~3곳: 기관·서비스, 고른 이유 한 줄, 연락할 때 물어볼 것',
   '2) 함께 살펴볼 곳: 나머지 후보 중 맞는 것',
   '3) 기관에 확인할 조건과 준비할 서류',
   '',
   '[상황]',
   String(text||'').trim(),
   ...(result&&result.detected&&result.detected.region?['(사는 곳: '+result.detected.region+' — 그 시 주민이 이용할 수 있는지 먼저 따져 주세요)']:[]),
   '',
   `[후보 목록] 오산 복지자원 찾기 등록 자료(${opt.date||''} 기준). 실제 접수·예산은 기관 확인이 필요합니다.`,
   lines.length?lines.join('\n'):'(맞는 후보를 찾지 못했습니다. 분야만 안내해 주세요.)'
  ].join('\n');
}
const api={detect,privacy,recommend,prompt,regionScore,person,eligibility,fitOf,NEED_WORDS,TARGET_WORDS,REGION_WORDS};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.AIRecommend=api;
})(typeof window!=='undefined'?window:globalThis);
