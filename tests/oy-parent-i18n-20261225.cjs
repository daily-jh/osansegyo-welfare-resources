'use strict';
/* 2026-12-25 보호자 안내문 다국어(가상 응답만). 한국어 글은 그대로, 다른 언어도 같은 칸·같은 막음 규칙, 점수·단계 없음, 번역 검수 표시. */
const assert=require('assert'),fs=require('fs'),path=require('path');global.window=globalThis;
const SRC=path.join(__dirname,'../docs/youth-risk');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
const grab=name=>{const s=app.indexOf('var '+name+'=[');let i=app.indexOf('[',s),d=0,j=i;for(;j<app.length;j++){const c=app[j];if(c==='[')d++;else if(c===']'){d--;if(!d)break}}return JSON.parse(app.slice(i,j+1))};
const domains=grab('domains'),routes=grab('routes');
const OD=require(path.join(SRC,'oy-decision-v1.js')),RN=require(path.join(SRC,'renewal-model-v1.js'));
const U='unknown',pay=(answers,extra)=>({type:'youth-support-data-v1',answers,domains:domains.map(d=>({name:d.name,items:d.items.slice(),hints:d.hints.slice()})),routes,resources:[],explicit:[],followups:{4:'no',5:'no',12:'no',13:'no'},caseContext:'',...(extra||{})});
const L=(a,st,ex)=>{const p=pay(a,ex);return RN.parentLetter(p,OD.resolve(p),st||{})};
const base=[0,0,1,0,0,2,0,0,3,1,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0];
const KEYS=Object.keys(RN.PARENT_I18N.ko);
const ko=L(base,{decision:{lead:'복지관'},parent:{org:'가상중학교'}}).text;
assert.equal(L(base,{decision:{lead:'복지관'},parent:{org:'가상중학교',lang:'ko'}}).text,ko,'한국어는 그대로');
assert.equal(L(base,{decision:{lead:'복지관'},parent:{org:'가상중학교',lang:'xx'}}).text,ko,'모르는 언어는 한국어');
for(const [lang] of RN.PARENT_LANGS){
 const T=RN.PARENT_I18N[lang];assert.ok(T,lang);KEYS.forEach(k=>assert.ok(k in T,lang+' '+k));
 if(lang!=='ko')for(let i=1;i<=9;i++)assert.ok(T.words[i],lang+' 영역 '+i);
 if(lang==='ko')continue;
 const r=L(base,{decision:{lead:'복지관'},parent:{org:'가상중학교',who:'담임',tel:'031-000-0000',lang}});
 assert.equal(r.blocked,false);assert.equal(r.lang,lang);assert.equal(r.review,true);
 assert.ok(r.text.startsWith(T.title),lang+' 제목');assert.ok(r.text.includes('가상중학교')&&r.text.includes('복지관'),lang+' 이름은 적은 그대로');
 assert.ok(r.text.includes(T.words[3]),lang+' 고른 영역');assert.ok(r.text.includes(T.noHarm),lang+' 불이익 없음');assert.ok(r.text.includes('14'),lang+' 만 14세');
 const ko2=L(base,{decision:{lead:'복지관'},parent:{org:'가상중학교',who:'담임',tel:'031-000-0000'}}).text;assert.ok(r.text.includes('한국어 (Korean)')&&r.text.endsWith(ko2),lang+' 한국어 함께');
 const only=L(base,{decision:{lead:'복지관'},parent:{org:'가상중학교',lang,both:false}}).text;
 assert.ok(!only.includes('보호자님께'),lang+' 한국어 빼기');
 assert.doesNotMatch(only,/단계|위기|미상|\d+번|\d점/,lang+' 판정 낱말 없음');
 // 막음 규칙은 언어와 상관없이 같다
 const b=base.slice();b[1]=2;assert.equal(L(b,{parent:{lang}}).blocked,true,lang+' 방임 응답이면 막음');
 const u=base.slice();u[0]='unknown';assert.equal(L(u,{parent:{lang}}).blocked,true,lang+' 미상이면 막음');
}
console.log('PASS 보호자 안내문 다국어 '+(RN.PARENT_LANGS.length-1)+'개 언어');
