/* © 2026 오산세교종합사회복지관 김지훈 팀장. AI 추천(2026-12-22).
 * 1) 적은 상황에서 대상·필요한 도움을 읽어 이 사이트에 등록된 서비스 가운데 맞는 것을 먼저 고른다(사이트 안 계산, 외부 전송 없음).
 * 2) 고른 후보와 상황으로 AI 요청문을 만든다. 요청문은 사용자가 직접 복사해 AI에 붙여 넣는다.
 * 자격·선정을 판정하지 않는다. 등록되지 않은 기관을 지어내지 말라고 요청문에 적는다. */
(function(root){'use strict';
const norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('ko').replace(/\s+/g,' ').trim();
const NEED_WORDS={
 '소득·생계':['생계','생활비','돈이','돈 ','긴급','기초수급','수급','실직','체납','공과금','전기요금','가스','끼니','결식','식비','생활고'],
 '주거':['살 곳','집세','집주인','집수리','월세','전세','주거','퇴거','이사','곰팡이','쪽방','고시원','보증금','난방','단전','단수'],
 '의료·건강':['병원','의료비','치료','수술','입원','건강','검진','약값','재활','치과'],
 '정신건강':['우울','불안','자살','죽고','자해','중독','알코올','음주','도박','마음','정신','트라우마','공황','은둔'],
 '돌봄':['돌봄','요양','간병','치매','도시락','반찬','식사','혼자 지내','거동','장기요양','활동지원'],
 '교육':['학습','공부','학교','학업','교육','진학','숙제','방과후','문해'],
 '고용·자립':['일자리','취업','실직','자립','직업','구직','창업','자활','일하'],
 '법률·금융':['빚','채무','개인회생','파산','회생','법률','소송','대출','신용','사기','압류','변호'],
 '안전·권리보호':['학대','폭력','가정폭력','성폭력','안전','방임','가출','협박','스토킹','데이트폭력'],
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
const TIER_BONUS={osan:4,near:1,gyeonggi:1};
function detect(text){
  const t=norm(text),hasAny=(words)=>words.some(w=>t.includes(norm(w)||w));
  const needs=Object.keys(NEED_WORDS).filter(k=>hasAny(NEED_WORDS[k]));
  const targets=Object.keys(TARGET_WORDS).filter(k=>hasAny(TARGET_WORDS[k]));
  const words=[...new Set(t.split(/[\s,.!?·/()]+/).map(w=>w.replace(/(이|가|을|를|은|는|에|에서|로|으로|와|과|도|만|의|해요|합니다|있어요|있음|없음|없어요)$/,'')).filter(w=>w.length>=2))].slice(0,20);
  const urgent=/자살|죽고\s*싶|자해|학대|폭력|맞고|때려|극단/.test(t);
  return {needs,targets,words,urgent};
}
// 이름·주민번호·전화·주소처럼 사람을 알아볼 수 있는 내용이 있는지 본다. 있으면 AI 요청문을 막는다.
function privacy(text){
  const s=String(text??''),found=[];
  if(/\d{6}\s*-?\s*[1-8]\d{6}/.test(s))found.push('주민등록번호');
  if(/01[016789][-\s.]?\d{3,4}[-\s.]?\d{4}|0\d{1,2}[-\s.]\d{3,4}[-\s.]\d{4}/.test(s))found.push('전화번호');
  if(/[\w.+-]+@[\w-]+\.[\w.]+/.test(s))found.push('이메일');
  if(/\d+\s*(동|호)\s*\d*\s*(호)?|(로|길)\s*\d+(-\d+)?\s*(번지)?/.test(s)&&/(아파트|빌라|번지|\d+호|로\s*\d+|길\s*\d+)/.test(s))found.push('상세 주소');
  if(/(이름은|성함은|씨는|님은)\s*[가-힣]{2,4}|[가-힣]{2,4}\s*(씨|님)\s*(\(|이|가|은|는)/.test(s))found.push('사람 이름');
  return found;
}
function recommend(data,text,opt){
  opt=opt||{};const limit=opt.limit||6,perOrg=opt.perOrg||2;
  const d=detect(text);if(!d.needs.length&&!d.targets.length&&!d.words.length)return {detected:d,items:[]};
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
      else if(d.targets.length&&targetT.length&&!targetT.includes('위기가구'))score-=2;
      let kw=0;for(const w of d.words){if(w.length>=2&&hay.includes(w)){kw++;if(kw>=3)break}}score+=kw;
      if(!nm.length&&!tm.length&&kw<2)continue;
      score+=TIER_BONUS[o.tier]||0;
      rows.push({score,why,org:o,service:s});
    }
  }
  rows.sort((a,b)=>b.score-a.score||String(a.org.name).localeCompare(String(b.org.name),'ko'));
  // 같은 이름의 서비스(동 행정복지센터 8곳의 같은 상담 등)는 한 번만 보여 준다.
  const per={},names=new Set(),items=[];
  for(const r of rows){const key=norm(r.service.name).replace(/\s+/g,'');if(names.has(key)||(per[r.org.id]||0)>=perOrg)continue;names.add(key);per[r.org.id]=(per[r.org.id]||0)+1;items.push(r);if(items.length>=limit)break}
  return {detected:d,items};
}
function prompt(text,result,opt){
  opt=opt||{};const items=(result&&result.items)||[];
  const lines=items.map((r,i)=>`${i+1}. ${r.org.name} · ${r.service.name}\n   - 지역: ${r.org.level||''}${r.org.tierCity?' '+r.org.tierCity:''}\n   - 대상: ${r.service.target||'기관 확인'}\n   - 내용: ${String(r.service.description||'').slice(0,160)}\n   - 신청·연계: ${String(r.service.method||'기관 확인').slice(0,100)}\n   - 연락처: ${r.org.phone||'기관 확인'}\n   - 공식 안내: ${r.service.source||r.org.source||r.org.site||'없음'}`);
  return [
   '당신은 경기도 오산시의 사회복지 실무자를 돕는 자원 연계 도우미입니다.',
   '아래 [상황]에 맞는 지원을 [후보 목록] 안에서만 골라 추천해 주세요.',
   '',
   '[지켜 주세요]',
   '- 후보 목록에 없는 기관·서비스·전화번호를 지어내지 마세요. 더 필요하면 "찾아볼 곳"으로 분야만 적어 주세요.',
   '- 자격이나 선정 여부를 단정하지 마세요. 소득·재산·나이·거주지 같은 조건은 "기관에 확인할 것"으로 적어 주세요.',
   '- 위험(자살·학대·폭력)이 보이면 맨 앞에 112·119·109 등 긴급 연락을 먼저 적어 주세요.',
   '',
   '[답 형식]',
   '1) 먼저 연락할 곳 1~3곳: 기관·서비스, 고른 이유 한 줄, 연락할 때 물어볼 것',
   '2) 함께 살펴볼 곳: 나머지 후보 중 맞는 것',
   '3) 기관에 확인할 조건과 준비할 서류',
   '',
   '[상황]',
   String(text||'').trim(),
   '',
   `[후보 목록] 오산 복지자원 찾기 등록 자료(${opt.date||''} 기준). 실제 접수·예산은 기관 확인이 필요합니다.`,
   lines.length?lines.join('\n'):'(맞는 후보를 찾지 못했습니다. 분야만 안내해 주세요.)'
  ].join('\n');
}
const api={detect,privacy,recommend,prompt,NEED_WORDS,TARGET_WORDS};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.AIRecommend=api;
})(typeof window!=='undefined'?window:globalThis);
