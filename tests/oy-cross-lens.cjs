'use strict';
/* 다관점 교차 해석(oy-cross-lens-v1.js) 계약 시험 — 2026-12-16
   1) 본문에 문항 번호·점수, 유보 표현, 진단·판정 단정이 없다.
   2) 해석 줄마다 붙는 근거 id가 모두 실제 근거로 풀리고, 버튼 주소는 https 또는 references.html 안쪽이다.
   3) 해석을 더해도 CORE 판정·점수는 바뀌지 않는다.
   4) 미상은 0으로 읽지 않고, 안전 신호가 있으면 점수로 강점을 짐작하지 않는다. */
const assert=require('node:assert/strict');
const path=require('node:path');
const dir=path.join(__dirname,'..','docs','youth-risk');
const XL=require(path.join(dir,'oy-cross-lens-v1.js'));
const D=require(path.join(dir,'oy-deep-interpretation-v1.js'));
const N=require(path.join(dir,'oy-narrative-interpretation-v1.js'));
const C=require(path.join(dir,'criteria.js'));
const K=require(path.join(dir,'oy-item-knowledge-v1.js'));
const {gen}=require('./fixtures/xmod1200-gen.cjs');

const BODY_NUM=/\d+번|\d점/,HEDGE=/가설|확인 바랍|확인바랍|단정하지|확정하지|추정하지|검증 전|미검증/,FORBID=/우울증|ADHD|학대가 확인|학대로 확인|자살위험 (등급|높음)|안전합니다|문제가 없습니다|문제없음/;
const clean=(label,s)=>{for(const re of [BODY_NUM,HEDGE,FORBID]){const m=String(s).match(re);assert.ok(!m,label+' '+re+' → …'+(m?String(s).slice(Math.max(0,m.index-50),m.index+20):'')+'…')}};

// Sources: 16 new ones, unique ids, each with a use line; law/guide links are https.
assert.equal(XL.SOURCES.length,16);
assert.equal(new Set(XL.SOURCES.map(s=>s.id)).size,16);
XL.SOURCES.forEach(s=>{assert.ok(/^X\d\d$/.test(s.id));assert.ok(s.ref&&s.use,s.id+' ref/use');if(s.url)assert.ok(/^https:\/\//.test(s.url),s.id+' https')});
// The child-welfare, child-abuse and education-office guidance 지훈 asked for are present.
for(const want of ['아동복지법','아동학대','교육청','학교폭력예방'])assert.ok(XL.SOURCES.some(s=>s.short.includes(want)||s.ref.includes(want)),'source missing: '+want);

const checkModel=(label,m)=>{
 const all=[...m.shape.lines,...m.lenses.flatMap(l=>l.lines),m.protect,...m.limits];
 all.forEach(x=>(x.ev||[]).forEach(id=>{const r=XL.resolve(id);assert.ok(r,label+' unresolved '+id);assert.ok(/^https:\/\//.test(r.href)||/^references\.html#[A-Za-z0-9-]+$/.test(r.href),label+' bad href '+r.href)}));
 const h=XL.html(m)+XL.shapeHtml(m)+XL.html(m,{compact:true});
 clean(label+' html',h);clean(label+' text',XL.text(m).join('\n')+XL.shapeText(m).join('\n'));
 (h.match(/<a [^>]*href="https?:[^"]+"[^>]*>/g)||[]).forEach(a=>assert.ok(/target="_blank" rel="noopener noreferrer"/.test(a),label+' external link opens safely'));
 assert.equal(m.lenses.length,5,label+' five lenses');
 assert.ok(m.lenses.find(l=>l.id==='law').lines.length>=1,label+' law lens always speaks');
};

// Fixed cases.
const A=[0,0,2,3,1,2,3,0,2,3,1,0,2,3,2,1,0,3,2,1,2,3,2,1,0];
const main=XL.build({answers:A,student:{grade:'중2'}});checkModel('main',main);
assert.ok((XL.html(main).match(/class="oxl-ref"/g)||[]).length>=20,'buttons under the lines');
assert.equal(main.convergence[0].focus,'safety','safety leads convergence');
const zero=XL.build({answers:Array(25).fill(0)});checkModel('zero',zero);
assert.equal(zero.shape.name,'무보고 프로파일');
const unk=XL.build({answers:A.map((x,i)=>i===6?'unknown':x)});checkModel('unknown',unk);
assert.ok(unk.limits.some(l=>/미상/.test(l.text)),'unknown named as a limit');
const allUnk=XL.build({answers:Array(25).fill('unknown')});checkModel('allUnknown',allUnk);
assert.notEqual(allUnk.shape.name,'무보고 프로파일','all-unknown is not read as zero report');
// A safety signal stops score-based strengths.
const safe=XL.build({answers:Array(25).fill(0).map((_,i)=>i===6?2:0)});
assert.ok(/짐작하지 않|점수로 강점/.test(safe.protect.text),'safety signal suppresses strengths');

// Random cases through the deep report and the integrated report: CORE unchanged, no rule breaks.
const cases=gen(400,202612161);
cases.forEach(c=>{
 const p={answers:c.answers,explicit:c.explicit,followups:c.followups,student:{grade:c.grade},caseContext:c.narrative};
 let m;try{m=XL.build(p)}catch(e){assert.fail(c.id+' build '+e.message)}
 checkModel(c.id,m);
 const r=D.build(p);
 assert.deepEqual(r.core,C.evaluate(c.answers.slice(),K.DOMAIN_SIZES,!!c.explicit.length,c.followups),c.id+' CORE changed');
 assert.ok(r.lens,c.id+' lens attached');
 const body=D.text(r).split('[근거 자료')[0];clean(c.id+' deep text',body);
 const hb=D.html(r,{screen:true}).split('<section class="odi-page odi-page-expert"')[0];clean(c.id+' deep html',hb);
 assert.ok(/data-page="lens"/.test(D.html(r)),c.id+' lens page');
 const I=N.integrate(p),unq=x=>x.replace(/“[^”]*”/g,'“…”').replace(/기준선\(서술\)[^<\n]*/g,'');
 clean(c.id+' integrated',unq(N.integratedHtml(I,{screen:true}).split('<section class="odi-appendix"')[0]));
 const it=N.integratedText(I).split('[근거 자료')[0];clean(c.id+' integrated text',unq(it).replace(/ \(서술\) [^\n]*/g,'').replace(/기준선: [^\n]*/g,''));
 assert.ok(!/\[강점·보호요인과 학생의 욕구\]\n\n/.test(it),c.id+' empty strengths heading');
});
console.log('oy-cross-lens: ok 16 sources, 5 fixed + '+cases.length+' random cases through 02·04, CORE unchanged');
