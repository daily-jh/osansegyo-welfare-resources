'use strict';
/* 2026-12-25 사례 파일 이어 쓰기: readWork가 실무 기록 칸만 모양을 지켜 되살리는지(가상 값만). */
const assert=require('assert'),path=require('path');global.window=globalThis;
const RN=require(path.join(__dirname,'../docs/youth-risk/renewal-model-v1.js'));
const ok={format:'oy-rals-renewal-case',formatVersion:1,savedAt:'2026-12-25T01:00:00Z',answers:Array(25).fill(0),explicit:[],followups:{},
 work:{caseCode:'가상-01',domains:[0,3,3,99,-1,'2'],decision:{lead:'복지관',when:'1주 뒤',evil:'x'},links:{'가상센터':{status:2,note:'문의'},'나쁜':{status:9}},
  referMode:'external',consentOk:true,referTo:'사례관리팀',planEdits:{3:{who:'담임',due:'1월'}},hm:{h1:{school:'가상중'}},judge:{by:'팀장',date:'2026-12-25'},linkage:{status:'후보 검토 완료'},chronic:'yes',scales:{now:'4',goal:'7'}}};
const w=RN.readWork(ok);
assert.equal(w.caseCode,'가상-01');assert.deepEqual(w.domains,[0,3]);assert.deepEqual(w.decision,{text:'',owner:'',next:'',lead:'복지관',when:'1주 뒤'});
assert.deepEqual(Object.keys(w.links),['가상센터']);assert.equal(w.links['가상센터'].status,2);
assert.equal(w.referMode,'external');assert.equal(w.consentOk,true);assert.equal(w.chronic,false,'문자열 yes는 참이 아님');
assert.equal(w.planEdits[3].who,'담임');assert.equal(w.hm.h1.school,'가상중');assert.equal(w.judge.by,'팀장');assert.equal(w.linkage.status,'후보 검토 완료');
assert.equal(w.savedAt,'2026-12-25T01:00:00Z');
// 모양이 다른 파일·응답만 든 파일은 실무 기록 없음
assert.equal(RN.readWork({format:'osan-youth-risk-backup-v1',answers:[]}),null);assert.equal(RN.readWork({...ok,formatVersion:2}),null);assert.equal(RN.readWork(null),null);
// 프로토타입 오염·긴 문자열
const evil=JSON.parse('{"format":"oy-rals-renewal-case","formatVersion":1,"work":{"planEdits":{"__proto__":{"polluted":1},"1":{"who":"a"}},"referAsk":"'+'가'.repeat(5000)+'"}}');
const e=RN.readWork(evil);assert.equal({}.polluted,undefined);assert.equal(Object.prototype.hasOwnProperty.call(e.planEdits,'__proto__'),false);assert.equal(e.referAsk.length,2000);
// 내보낸 값을 그대로 되읽기
const st={caseCode:'가상-02',decision:{lead:'학교',when:'2주 뒤'},referTo:'Wee',domains:[1]};
const back=RN.readWork(JSON.parse(JSON.stringify(RN.exportState({answers:Array(25).fill(0)},st))));
assert.equal(back.caseCode,'가상-02');assert.equal(back.decision.lead,'학교');assert.equal(back.referTo,'Wee');assert.deepEqual(back.domains,[1]);
console.log('PASS 사례 파일 이어 쓰기(readWork)');
