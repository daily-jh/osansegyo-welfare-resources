/* 복지혜택 자가점검 '소득 기준표'가 해가 바뀌면 새 해 기준으로 바뀌는지(2026-12-16 검수).
   화면 코드(benefit-check.js)는 DOM을 바로 쓰므로 소득표 부분만 잘라 vm에서 실행한다. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('docs/assets/benefit-check.js','utf8');
const a=src.indexOf('const INCOME={'),b=src.indexOf('function openIncome(){');
assert(a>=0&&b>a,'income block present');
const ctx={Intl,Date,Math};vm.createContext(ctx);vm.runInContext(src.slice(a,b)+';this.incomeHtml=incomeHtml;this.INCOME=INCOME;',ctx);
const {incomeHtml,INCOME}=ctx;
// 2026·2027 모두 1~6인 6칸, 2027은 2026의 6.70% 인상과 1원 안쪽으로 맞아야 한다.
assert.equal(INCOME.y2026.median.length,6);assert.equal(INCOME.y2027.median.length,6);
INCOME.y2026.median.forEach((v,i)=>assert(Math.abs(v*1.067-INCOME.y2027.median[i])<1,'2027 '+(i+1)+'인 = 2026 x 1.067'));
const dec=incomeHtml('2026-12-31'),jan=incomeHtml('2027-01-01');
assert(dec.includes('<h3>2026년 기준 중위소득')&&dec.includes('2027년(내년 1월부터)'),'December shows 2026 table with next-year preview');
assert(dec.includes('820,556')&&dec.includes('2,078,316'),'2026 livelihood thresholds match Bokjiro');
assert(jan.includes('<h3>2027년 기준 중위소득')&&!jan.includes('내년 1월부터'),'January switches to 2027 table');
assert(jan.includes('875,533')&&jan.includes('2,217,563')&&jan.includes('1,094,417')&&jan.includes('3,464,943'),'2027 thresholds match the policy briefing');
console.log('benefit income year switch OK');
