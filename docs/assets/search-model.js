/* © 2026 오산세교종합사회복지관 김지훈 팀장. All rights reserved. */
(function(root){'use strict';
  const norm=s=>String(s||'').normalize('NFKC').toLocaleLowerCase('ko').replace(/[\s\u200b\u00a0]+/g,'');
  const aliases=[['어르신','노인','고령'],['위기가정','위기가구'],['정신건강','마음건강'],['주거지원','주거'],['의료비','치료비']];
  /* 현장 말 → 자료에 쓰인 말(한쪽 방향). 실무자가 쓰는 일상어로 찾아도 기관 소개·서비스 설명에 있는 말로 넓혀 찾는다.
     왼쪽 말이 검색어 안에 들어 있으면(예: '게임중독', '죽고 싶어요') 오른쪽 말 중 하나만 있어도 결과에 넣는다. */
  // 재난 쪽으로 넓히지 않을 말: 예방·장비·차량·보험·다른 제도 이름(검색어 전체에서 본다).
  const DISASTER_NOT=['감지기','소화기','경보기','예방','점검','차량','자동차','중고차','오토바이','보험','재난적의료비','재난적 의료비','전소득','재해보험','풍수해보험'];
  // 더 좁은 뜻(증명서·지원금·심리·구호물품)으로 찾을 때는 재난 전체로 넓히지 않고 그 말에 맞는 자원만 넓힌다.
  const DISASTER_SPECIFIC=DISASTER_NOT.concat(['화재증명','화재확인서','화재피해증명','증빙','증명원','지원금','구호금','희망브리지','재난심리','트라우마','불안','목격','구호물','구호키트','구호세트','재해확인증','재해자금','재해손실','세정지원','긴급경영','복구비']);
  const fieldWords=[
    [['자해','자살','죽고싶','죽고 싶','극단적','극단선택','손목'],['자살','생명','정신건강위기','정신건강복지','청소년상담']],
    [['우울','불안','공황','트라우마','스트레스','마음이힘','마음이 힘'],['정신건강복지','심리','청소년상담']],
    [['무료급식','급식','결식','끼니','도시락','반찬','밥','굶'],['급식','식사','푸드뱅크','식품']],
    [['가출','갈곳','갈 곳','노숙','잘곳','잘 곳'],['쉼터','위기청소년','청소년상담']],
    [['게임','과몰입','폰중독','핸드폰','휴대폰'],['과의존','스마트폰','인터넷']],
    [['빚','부채','대출','신용불량','개인회생','사채'],['채무','신용','파산','서민금융']],
    [['통역','외국인','이주','결혼이민','한국어','다문화'],['다문화','외국인','다국어','다누리']],
    [['은둔','고립','외톨이','외로','방에만'],['정신건강복지','위기청소년','청소년상담']],
    [['전기요금','가스요금','공과금','난방','단전','단수','연료비'],['긴급복지','위기상담']],
    [['조손','조부모','할머니','할아버지'],['가족센터','드림스타트','조손']],
    [['안경','보청기'],['의료비']],
    [['병원비','수술비','치료비','약값'],['의료비','치료비']],
    [['학원비','공부','기초학력','과외','학습'],['학습','교육비','장학']],
    [['알바','아르바이트','구직','취직'],['취업','일자리','근로','노동']],
    [['임신','출산','산모','위기임신','미혼모'],['임산부','미혼모','출산','임신']],
    [['학교폭력','학폭','왕따','따돌림','괴롭힘'],['학교폭력','117','폭력']],
    [['성폭력','성추행','성희롱','불법촬영','몰카','디지털성범죄','그루밍','성착취'],['성폭력','성범죄','해바라기','1366']],
    [['가정폭력','부부폭력','데이트폭력','스토킹'],['폭력','1366','젠더폭력']],
    [['학대','방임','아동학대','노인학대'],['학대','아동보호']],
    [['이혼','양육비'],['법률','한부모']],
    [['월세','전세','보증금','집수리','쫓겨','퇴거'],['주거','월세','집수리']],
    [['치과','틀니'],['치과','의료비']],
    [['술','알코올','약물','담배'],['중독','정신건강복지']],
    [['도박','토토','불법도박'],['도박','중독']],
    /* '치매'로 찾으면 치매안심센터·보건소 2곳만 나와 장기요양·노인맞춤돌봄 창구를 놓쳤다(2026-12-16 검수). */
    [['치매','기억력','건망증'],['치매','장기요양','노인맞춤돌봄']],
    [['생리대'],['생리','위생']],
    [['교복','장학금'],['교복','장학']],
    [['자퇴','학업중단','학교밖'],['학교밖','꿈드림']],
    [['초등학생','중학생','고등학생','초등학교','중학교','고등학교','초중고','재학생'],['청소년','아동','학생']],
    [['쌀','라면','식료품','기저귀','분유','생필품','생활용품'],['푸드뱅크','식품','현물']],
    /* 화재·재난 피해(2026-12-24 반영안). '화재'만 치면 감지기 같은 예방 서비스만 나오고, '전소·침수·이재민' 같은 말은 0건이었다.
       세 번째 칸은 이 말이 검색어에 함께 있으면 넓히지 않는 말이다(화재감지기·소화기·차량 전손·재난적의료비·전소득은 원래 결과 그대로). */
    [['화재','불이 났','불났','불이났','집에 불','집이 탔','집이 다 타','전소','반소','주택 전손','화재 전손','산불','지금 불이','불이 번','재난','재해','사회재난','자연재해','이재민','일시대피','긴급구호','재난구호','재해구호','붕괴','지진','산사태'],
     ['이재민','재난피해','재해구호','재난구호','임시주거시설','구호물품'],DISASTER_SPECIFIC],
    [['침수','수해','홍수','태풍','호우','폭우','물난리','집이 잠겼','집이 잠겨','풍수해','대설','폭설','설해','재산피해신고','피해신고'],['이재민','재난피해','사유재산피해','구호물품'],DISASTER_SPECIFIC],
    [['임시거처','임시거소','임시숙소','임시주거','긴급숙박','주거상실','거주 불가','거주불가','숙박비','잘 곳이 없','갈 곳이 없','집을 잃','집에 못 들어','오늘 잘 곳','당장 잘 곳'],['임시거소','임시주거시설','임시거처']],
    [['화재증명원','화재확인서','화재피해증명','화재 증빙','화재증명'],['화재증명원']],
    [['화재지원금','화재피해지원금','희망브리지','화재 구호금','화재구호금'],['화재피해가정','화재증명원']],
    [['구호물자','구호물품','구호키트','응급구호','구호세트','이재민 생필품'],['구호물품','구호물자','재해구호']],
    [['재난심리','화재 트라우마','화재 후 불안','재난 목격','수해 후 불안','산불 불면','재난 후 불안'],['재난심리','재난경험']],
    [['한파쉼터','무더위쉼터','폭염쉼터','미세먼지쉼터','비상급수','대피소','옥외대피','대피시설'],['한파쉼터','무더위쉼터','대피소','비상급수']],
    /* 재난 피해 뒤 돈·보험·세금·가게(2026-12-24 추가 보완). 재난 넓히기(위 두 줄)와 따로, 그 말에 맞는 제도만 찾는다. */
    [['재난지원금','재난 지원금','주택복구비','복구지원금','인명피해 구호금','재난 구호금'],['재난지원금']],
    [['풍수해보험','지진재해보험','재해보험','재난보험','화재보험','화재안심보험','화재 안심보험','주택화재보험','시민안전보험','안전보험'],['풍수해·지진재해보험','시민안전보험','주택화재 안심보험']],
    [['세정지원','납부기한 연장','납부 연장','재해손실','세금 유예','세금 연기'],['세정지원','재해손실세액공제']],
    [['재해확인증','재해자금','소상공인 재해','긴급경영안정','가게에 불','가게 화재','점포 화재','상가 화재','공장 화재','가게가 침수','가게 침수'],['재해확인증','긴급경영안정자금']],
    [['건강보험료 경감','보험료 경감','건보료 경감','건보료 감면','건강보험료 감면'],['건강보험료 경감']],
    [['화재피해주민','화재 피해 주민','소방 지원','소방서 지원'],['화재피해주민']],
    /* 공통 국가 급여(2026-12-24 빈칸 보완): 일상어로 찾아도 제도 이름이 나오게. */
    [['출산','출생','태어났','아기 낳','신생아'],['부모급여','첫만남이용권','아동수당']],
    [['노인 연금','어르신 연금','노령연금','65세 연금'],['기초연금']],
    [['냉방비','난방비','전기요금 지원','가스비'],['에너지바우처']]
  ];
  /* 한 글자 말(술·빚·밥·굶·쌀)은 낱말 첫머리에서만 찾는다. '수술비·미술·기술'이 '술'로 잡혀 중독 기관이 섞이던 문제(2026-11-12). */
  const keyHit=(q,k)=>{const key=norm(k);if(key.length>1)return q.includes(key);return q.split(/[^가-힣a-z0-9]+/).some(t=>t.startsWith(key))};
  // 검색어(전체 또는 낱말)에 해당하는 자료 쪽 말 목록. 0건일 때 '이런 말로 찾아보세요'에도 쓴다.
  /* 입력 속도(2026-11-26): 글자 하나 칠 때마다 '필터 옆 숫자'까지 다시 세느라 기관·서비스 설명을 수만 번 다시 정규화해
     PC 약 0.9초, 휴대폰 4초씩 멈췄다. 같은 검색어의 해석과 서비스별 검색 대상 글은 한 번만 만들어 두고 다시 쓴다(결과는 같음). */
  const swCache=new Map(),qCache=new Map(),hayCache=new Map();
  const remember=(map,key,make)=>{if(map.has(key))return map.get(key);const v=make();if(map.size>400)map.clear();map.set(key,v);return v};
  // context: 낱말 하나를 넓힐 때도 '넓히지 않을 말'은 검색어 전체에서 찾는다(예: '화재 감지기'의 '화재').
  function suggestWords(keyword,context){const q=norm(keyword);if(!q)return [];const ctx=context==null?q:norm(context);return remember(swCache,q+'\u0001'+ctx,()=>{const out=[];
    fieldWords.forEach(([keys,targets,not])=>{if(not&&not.some(k=>ctx.includes(norm(k))))return;if(keys.some(k=>keyHit(q,k)))targets.forEach(t=>{if(!out.includes(t))out.push(t)})});
    return out}).slice();
  }
  // 검색어를 한 번만 풀어 둔다: 전체 말, 넓혀 찾을 말, 낱말별(동의어·넓힌 말 포함) 후보.
  function compile(keyword){const q=String(keyword||'').trim();return remember(qCache,q,()=>({
    whole:norm(q),wide:suggestWords(q).map(norm),spaced:/\s/.test(q)&&q.split(/\s+/).every(t=>[...t].length===1),
    tokens:q.split(/\s+/).map(token=>{const group=aliases.find(g=>g.includes(token));return (group||[token]).concat(suggestWords(token,q)).map(norm)})}))}
  /* '화 재'처럼 한 글자씩 띄어 쓴 검색어는 낱말별로 나누지 않고 붙여 쓴 말로만 찾는다(한 글자 '화'·'재'가 거의 모든 서비스에 맞아 65곳이 나오던 문제, 2026-12-24). */
  function hit(hay,c){if(hay.includes(c.whole))return true;if(c.wide.some(x=>hay.includes(x)))return true;if(c.spaced)return false;return c.tokens.every(alts=>alts.some(x=>hay.includes(x)))}
  function queryMatch(text,keyword){if(!String(keyword||'').trim())return true;return hit(remember(hayCache,String(text??''),()=>norm(text)),compile(keyword))}
  // 서비스마다 검색 대상 글(기관 이름·유형·서비스 설명·꼬리표)을 한 번만 정규화해 둔다.
  const svcHay=new WeakMap(),svcHit=new WeakMap();
  function serviceKeywordMatch(o,s,keyword){const q=String(keyword||'').trim();if(!q)return true;if(!s||typeof s!=='object')return queryMatch('',q);
    const last=svcHit.get(s);if(last&&last.o===o&&last.q===q)return last.ok;
    let h=svcHay.get(s);if(!h||h.o!==o){const tags=s.tags||{};h={o,text:norm([o.name,o.kind,s.name,s.category,s.target,s.description,s.method,...Object.values(tags).flat()].join(' '))};svcHay.set(s,h)}
    const ok=hit(h.text,compile(q));svcHit.set(s,{o,q,ok});return ok}
  // 서비스마다 오늘 날짜를 새로 만들던 것이 입력 지연의 가장 큰 원인이었다(날짜 서식기 생성이 무거움). 서식기는 한 번만, 날짜는 1분마다만 다시 계산한다.
  let dayFmt=null,dayAt=0,dayVal='';
  const today=()=>{const now=Date.now();if(dayVal&&now-dayAt<60000)return dayVal;dayFmt=dayFmt||new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});dayAt=now;dayVal=dayFmt.format(new Date(now));return dayVal};
  function roundState(r,day=today()){
    if(r.closes_on&&day>r.closes_on)return '마감';
    if(r.opens_on&&day<r.opens_on)return '예정';
    if(r.opens_on&&r.closes_on&&r.verified_on&&r.source_url&&r.local_available==='가능')return '모집중';
    return '확인 필요';
  }
  function applicationState(s,day=today()){
    if(s.externalProgram&&typeof root.ProgramFeed!=='undefined')return root.ProgramFeed.status(s.externalProgram,day);
    if(s.operationType==='상시')return '상시';
    if(s.operationType!=='공모형')return '확인 필요';
    const states=(s.rounds||[]).map(r=>roundState(r,day));
    for(const label of ['모집중','예정','확인 필요'])if(states.includes(label))return label;
    return states.length?'마감':'확인 필요';
  }
  function matchesService(o,s,state,day){
    const tags=s.tags||{};
    if(state.need&&!(tags.need||[]).includes(state.need))return false;
    if(state.audience&&!(tags.target||[]).includes(state.audience))return false;
    if(state.form&&!(tags.form||[]).includes(state.form))return false;
    if(state.intake&&!(tags.intake||[]).includes(state.intake))return false;
    if(state.local&&s.localAvailable!==state.local)return false;
    if(state.operation&&s.operationType!==state.operation)return false;
    if(state.verified&&s.verification.status!==state.verified)return false;
    if(state.application&&applicationState(s,day)!==state.application)return false;
    // Institution identity is shared; eligibility filters always apply to this service.
    return serviceKeywordMatch(o,s,state.keyword);
  }
  // 다음 확인 예정일(next_check_on)이 지났는지. 예정일이 없으면 판단하지 않는다.
  function recheckDue(s,day=today()){const next=s&&s.verification&&s.verification.next;return !!next&&day>next}
  const api={norm,queryMatch,suggestWords,recheckDue,matchesService,applicationState,roundState,today};
  if(typeof module!=='undefined')module.exports=api;else root.ResourceSearch=api;
})(typeof window!=='undefined'?window:globalThis);
