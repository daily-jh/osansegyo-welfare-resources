'use strict';
/* 6단계 사례관리 서식·내보내기(2026-12-23 지훈 "더 좋은 방향으로 리뉴얼")를 가상 100사례(실제 사례 아님)로 확인한다.
   - 서식은 판정을 다시 계산하지 않고 OYRenewal.build 값을 그대로 쓴다.
   - 서술기록과 학생 이름은 어떤 서식·파일에도 들어가지 않는다.
   - ZIP 파일 이름은 bundle-export.js의 zip()이 받아들이는 영문 이름이다. */
const assert=require('assert/strict'),fs=require('fs'),path=require('path');
global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const M=require(path.join(SRC,'renewal-model-v1.js'));
const F=require(path.join(SRC,'renewal-forms-v1.js'));
const B=require(path.join(SRC,'bundle-export.js'));
const cases=require('./fixtures/synthetic-cases100-20261027.json');
const EXP=['현재 자해·자살 시도 또는 구체적인 실행 계획·수단이 확인됨','아동학대·성폭력이 의심됨 (즉각적 위해 여부와 무관하게 신고의무 확인)'];
const SECRET='가상비밀서술문장XYZ';
const payload=c=>({type:'youth-support-data-v1',student:{gender:'미확인',grade:'',dong:''},answers:c.answers.slice(),domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],
  explicit:c.explicit.map(i=>EXP[i]||EXP[0]),followups:{...c.followups},caseContext:(c.narrative||'')+' '+SECRET});
let n=0;
for(const c of cases){
 const p=payload(c),m=M.build(p,{});
 const st={caseCode:'T-'+(++n),domains:m.plan.defaults.slice(0,2),decision:{lead:'복지관',when:'2주 뒤'},linkage:{status:'후보 검토 완료',who:'담당',date:'2026-12-23'},judge:{},planEdits:{}};
 const all=F.all(p,m,st);
 // 2026-12-25: 다섯째 서식 종결·사후 점검표
 assert.deepEqual(all.map(f=>f.key),['assess','plan','meeting','check','close']);
 {const ct=F.text(all[4]);assert.match(ct,/목표 달성 점검/);assert.match(ct,/□ 목표 달성/);assert.match(ct,/시스템은 종결을 판정하지 않으며/);
  if(m.safety.state==='now')assert.match(ct,/종결 전 안전 문항\(1·2·7·25번\) 재확인: 반드시 확인/,'안전 신호 사례는 종결 전 재확인 '+n);
  assert.match(F.text(F.build('close',p,m,{...st,cmp:'[재평가 비교] 가상\n- 지원 우선순위: 3단계 → 2단계'})),/- \[재평가 비교\] 가상\n- 지원 우선순위: 3단계 → 2단계/)}
 const a=F.text(all[0]);
 assert.ok(a.includes('지원 우선순위: '+m.support.title),'사정지 판정 = 모델 판정 '+n);
 assert.ok(a.includes('사례 코드: T-'+n));
 for(const f of all){const h=F.html(f),t=F.text(f);assert.ok(!h.includes(SECRET)&&!t.includes(SECRET),'서술 없음 '+f.key);assert.doesNotMatch(h,/<script/i)}
 assert.match(F.text(all[3]),/연계 후보 검토: 후보 검토 완료 · 담당 담당 · 확인일 2026-12-23/);
 if(m.safety.state==='now')assert.match(F.text(all[2]),/1\. 안전 확인 결과 공유/,'안전 신호가 있으면 안건 첫 줄 '+n);
 const files=F.files(p,m,st,{referral:M.referral(p,m.R,st),ai:'AI',json:JSON.stringify(M.exportState(p,st)),day:'2026-12-23'});
 const z=B.zip(files);assert.equal(Buffer.from(z).readUInt32LE(0),0x04034b50);
 for(const f of files)assert.ok(!String(f.content).includes(SECRET),'파일에 서술 없음 '+f.name);
 assert.equal(F.responses(p).split('\r\n').length,26,'응답 CSV 25문항+머리줄');
 assert.ok(!F.summaryText(p,m,st,{}).includes(SECRET));
}
/* 연계 검토 기록은 JSON 내보내기에도 남는다. */
const p0=payload(cases[0]);
assert.equal(M.exportState(p0,{linkage:{status:'긴급 보호 우선 · 연계 보류'}}).work.linkage.status,'긴급 보호 우선 · 연계 보류');
/* 서식의 HTML 글자는 모두 이스케이프된다. */
const m0=M.build(p0,{});
assert.ok(!F.html(F.build('meeting',p0,m0,{caseCode:'<b>x</b>',judge:{meeting:'"<img>"'}})).includes('<img>'));
/* 2026-12-23 리뉴얼 2: 영역별 응답 그림(SVG)과 궁금한 것 묻기(OYAskModel)는 모델 값을 그대로 쓴다. */
const G=require(path.join(SRC,'renewal-figures-v1.js'));
const A=require(path.join(SRC,'oy-ask-model-v1.js'));
for(const c of cases.slice(0,40)){
 const p=payload(c),m=M.build(p,{});
 const svg=G.barsSvg(m.bars,{title:'영역별 응답',sub:m.support.title});
 assert.match(svg,/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 900 \d+"/);
 assert.ok(!svg.includes(SECRET)&&!/<script/i.test(svg),'그림에 서술·스크립트 없음');
 for(const b of m.bars)if(b.max){const pct=Math.round(b.ratio*100);assert.ok(svg.includes(b.sum+'/'+b.max+' · '+pct+'%'),'막대 값 = 모델 값 '+b.name)}
 for(const f of A.FAQ){const a=A.answer(m.R.deep,f.id,m.R);assert.ok(a&&typeof a.text==='string'&&a.text.length>0,'빠른 답 '+f.id)}
 const noN=M.build({...p,caseContext:''},{}),pr=A.prompt({r:noN.R.deep,chain:m.R,sectionTitle:'x',sectionText:A.answer(noN.R.deep,'first',m.R).text,question:'q'});
 assert.ok(!pr.includes(SECRET),'AI 요청문에 서술 없음');
}
assert.ok(!G.barsSvg([{name:'<b>',sum:1,max:4,ratio:.25,unknown:0}],{title:'"x"'}).includes('<b>'),'그림 글자 이스케이프');
console.log('PASS 사례관리 서식·내보내기·그림·묻기 · 가상 '+cases.length+'사례');
