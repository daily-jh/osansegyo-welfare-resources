'use strict';
/* 2026-12-24 지훈 "강점이 척도 지표에 대응, 보완하는 값으로 기능하게": 강점 보완 값(oy-strengths complement)과
   서술·점수 다시 확인 표시, 가상 사례 1천 건 검수(전체 1만 건은 scripts/oy-rals-10k-audit.cjs). 실제 사례 아님. */
const assert=require('assert/strict'),path=require('path'),{execFileSync}=require('child_process');
global.window=globalThis;
const S=require(path.join(__dirname,'../docs/youth-risk/oy-strengths-v1.js'));
// 10개 영역 모두 맞닿은 강점이 있다(장애·발달 및 접근성은 이미 이어진 기관과 맞닿음)
const c0=S.complement({ratings:{}},Array(25).fill(1));
assert.equal(c0.rows.length,10);assert.ok(c0.rows.every(r=>r.strengths.length>0),'모든 영역에 맞닿은 강점');
assert.equal(c0.rated,false,'고른 강점이 없으면 보완 값은 쓰지 않음');
// 뚜렷한 강점은 필요를 덜어 보고, 모두 약하면 더 높여 본다
const a=Array(25).fill(0);a[8]=2;a[9]=2;a[2]=2;a[21]=2;
const all=v=>Object.fromEntries(S.ITEMS.map(x=>[x.id,v]));
const hi=S.complement({ratings:all(2)},a),lo=S.complement({ratings:all(0)},a);
const learn=r=>r.rows.find(x=>x.name==='학습·출결');
assert.ok(learn(hi).net<learn(hi).risk,'뚜렷한 강점은 덜어 봄');assert.equal(learn(hi).state,'held');
assert.ok(learn(lo).net>learn(lo).risk,'강점이 모두 약하면 높여 봄');assert.equal(learn(lo).state,'thin');
assert.ok(learn(hi).net>=learn(hi).risk*.75-1e-9,'최대 1/4만 덜어 봄');
// 안전 문항 응답이 있는 영역은 강점이 있어도 덜어 보지 않고 늘 먼저
const b=Array(25).fill(0);b[6]=1;b[8]=4;b[9]=4;
const cs=S.complement({ratings:all(2)},b),mind=cs.rows.find(x=>x.name==='자해·정서·정신건강');
assert.equal(mind.safety,true);assert.ok(mind.net>=mind.risk,'안전 영역은 덜어 보지 않음');assert.equal(cs.order[0],mind.i,'안전 영역이 맨 앞');
// 종합 판단·AI 요청문 글에 영역 보완 줄이 들어감
const sy=S.synth({ratings:all(1)},a,{tier:2},false);
assert.ok(sy.complement&&sy.complement.rated);assert.ok(S.text(sy).some(l=>/^- 영역 보완: 학습·출결 응답 \d+% → 보완 후 \d+%/.test(l)));
assert.match(sy.guard,/낮추지 않습니다/);
// 가상 1천 건: 판정 규칙·강점 불변·보완 값 규칙 위반 없음
const out=execFileSync(process.execPath,[path.join(__dirname,'../scripts/oy-rals-10k-audit.cjs'),'--n','1000','--seed','20261224'],{encoding:'utf8',maxBuffer:1<<26});
const res=JSON.parse(out);assert.equal(res.cases,1000);assert.deepEqual(res.failures,{},'1천 건 규칙 위반 없음');
assert.ok(res.dist.narrCheck>0,'서술에만 있는 어려움 다시 확인 표시가 실제로 나옴');
console.log('PASS strengths complement + 1k audit',{reorder:res.dist.reorder,narrCheck:res.dist.narrCheck});
