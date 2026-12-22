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
// 빈 글은 후보가 없다.
assert.equal(A.recommend(D,'  ').items.length,0);
console.log('ai-recommend ok');
