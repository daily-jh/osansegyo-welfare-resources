// 공공데이터 API 재수집으로 넣은 기관(2026-12-25): 지역아동센터 8곳·남부청소년문화의집·마음투자 제공기관·평택지소
const assert = require('assert');
global.window = {};
require('../docs/assets/data.js');
const D = window.WELFARE_DATA;
const S = require('../docs/assets/search-model.js');
const org = new Map(D.organizations.map(o => [o.id, o]));
const ids = q => D.organizations.flatMap(o => o.services.filter(s => S.matchesService(o, s, { keyword: q })).map(s => s.id));
const LCC = ['DASOM', 'DAEWON', 'DREAM', 'MAEHOL', 'YANGMUN', 'OSAN', 'CHEONGHO', 'PUREUN'].map(x => 'ORG-API26-LCC-' + x);
for (const id of LCC) {
  const o = org.get(id); assert.ok(o, id);
  assert.equal(o.tier, 'osan', id + ' 오산시'); assert.ok(o.phone, id + ' 전화'); assert.ok(/오산시/.test(o.address), id + ' 주소');
  assert.ok(o.services.length === 1 && o.services[0].tags.need.includes('돌봄'), id + ' 돌봄 서비스');
}
// 「지역아동센터」로 찾으면 묶음 안내와 함께 센터 8곳이 모두 나온다
const hits = ids('지역아동센터');
for (const id of LCC) assert.ok(hits.includes(org.get(id).services[0].id), '지역아동센터 → ' + id);
assert.ok(org.get('ORG-API26-YHSOUTH').phone === '031-376-6283');
assert.ok(ids('청소년문화의집').includes(org.get('ORG-API26-YHSOUTH').services[0].id));
// 마음투자 바우처: 온담심리상담센터와 행복주는의원 두 곳, 의뢰서 필요를 적고 단정하지 않는다
const mind = ids('마음투자');
assert.equal(mind.length, 2, '마음투자 2곳');
for (const sid of mind) {
  const s = D.organizations.flatMap(o => o.services).find(x => x.id === sid);
  assert.ok(/의뢰서/.test(s.method) && /8회/.test(s.description) && !/반드시|무조건/.test(s.description), sid);
}
assert.ok(ids('심리상담 바우처').length >= 2);
assert.equal(org.get('ORG-API26-PBPT').tier, 'near');
console.log('api-resources-20261225 ok');
// 2차: 중앙부처 돌봄 영역 사업 10건(복지로 등록정보)
const SS = ['WLF00005442','WLF00000103','WLF00006239','WLF00001177','WLF00001170','WLF00006260','WLF00006334','WLF00001119','WLF00005004','WLF00001086'].map(x => 'SVC-SSIS-' + x);
const allSvc = new Map(D.organizations.flatMap(o => o.services.map(s => [s.id, s])));
for (const id of SS) { const s = allSvc.get(id); assert.ok(s, id); assert.ok(/bokjiro\.go\.kr/.test(s.source), id + ' 출처'); assert.ok(/담당부서 확인/.test(s.operation), id); }
for (const [q, id] of [['긴급돌봄', SS[0]], ['복지용구', SS[1]], ['영양플러스', SS[2]], ['주택개조', SS[5]], ['치매검사', SS[8]], ['가족요양비', SS[9]]]) assert.ok(ids(q).includes(id), q + ' → ' + id);
console.log('api-resources-20261225 part2 ok');
