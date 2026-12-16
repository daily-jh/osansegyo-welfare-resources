// 오산 복지자원 찾기 하단 이용현황(docs/assets/site-usage.js) 단위 시험
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const html=fs.readFileSync('docs/index.html','utf8'),code=fs.readFileSync('docs/assets/site-usage.js','utf8');
assert.match(html,/<section class="container site-usage"[^>]*>/,'홈 하단 이용현황 칸');
assert.ok(html.indexOf('site-usage"')<html.indexOf('<footer class="site-footer"'),'이용현황은 꼬리말 바로 위');
for(const id of ['siteVisitsToday','siteVisitsTotal','siteCombinedTotal','siteUsageStatus'])assert.ok(html.includes('id="'+id+'"'),id);
assert.ok(html.indexOf('youth-risk/usage-config.js')<html.indexOf('assets/site-usage.js'),'주소 설정을 먼저 읽음');
assert.match(html,/connect-src[^;]*https:\/\/osan-youth-usage\.daily-89\.workers\.dev/,'CSP가 집계 주소를 허용');
function run({endpoint='https://stats.example/',fetchImpl,uuid=()=>'3b241101-e2bb-4255-8caf-4136c566a962'}={}){
  const nodes={};const get=id=>nodes[id]||(nodes[id]={textContent:''});const calls=[];
  const ctx={window:{YOUTH_USAGE_ENDPOINT:endpoint},document:{readyState:'loading',getElementById:get,addEventListener:(e,cb)=>{ctx._load=cb}},crypto:{randomUUID:uuid},URL,AbortSignal,Number,JSON,Promise,fetch:async(url,opt)=>{calls.push({url,opt});return fetchImpl(url,opt)}};
  vm.runInNewContext(code,ctx);return {nodes,calls,load:()=>ctx._load()};
}
const ok=body=>({ok:true,status:200,json:async()=>body});
(async()=>{
  let t=run({fetchImpl:()=>ok({visitsToday:12,visitsTotal:3456,day:'2026-12-16',since:'2026-12-16',combinedVisitsTotal:9876,combinedSince:'2026-10-21'})});await t.load();
  assert.equal(t.calls.length,1);assert.equal(t.calls[0].url,'https://stats.example/site');
  const sent=JSON.parse(t.calls[0].opt.body);assert.deepEqual(Object.keys(sent).sort(),['id','site']);assert.equal(sent.site,'resources');
  assert.equal(t.calls[0].opt.credentials,'omit');
  assert.equal(t.nodes.siteVisitsToday.textContent,'12회');assert.equal(t.nodes.siteVisitsTotal.textContent,'3,456회');
  assert.match(t.nodes.siteUsageStatus.textContent,/2026-12-16 기준/);
  assert.equal(t.nodes.siteCombinedTotal.textContent,'9,876회');assert.match(t.nodes.siteUsageStatus.textContent,/두 화면 합계는 2026-10-21부터/);
  t=run({fetchImpl:()=>ok({visitsToday:1,visitsTotal:2,day:'2026-12-16',since:'2026-12-16'})});await t.load();assert.equal(t.nodes.siteVisitsTotal.textContent,'2회');assert.equal(t.nodes.siteCombinedTotal.textContent,'','합계가 없으면 칸을 건드리지 않아 대시 그대로');
  t=run({fetchImpl:()=>({ok:false,status:404,json:async()=>({})})});await t.load();
  assert.match(t.nodes.siteUsageStatus.textContent,/준비/);assert.equal(t.nodes.siteVisitsTotal,undefined,'준비 중이면 숫자 칸은 대시 그대로');
  t=run({fetchImpl:()=>{throw Error('offline')}});await t.load();assert.match(t.nodes.siteUsageStatus.textContent,/검색은 계속/);
  t=run({fetchImpl:()=>ok({visitsToday:-1,visitsTotal:'x',day:'bad',since:'bad'})});await t.load();assert.match(t.nodes.siteUsageStatus.textContent,/확인할 수 없습니다/);
  t=run({uuid(){throw Error('unsupported')},fetchImpl:()=>ok({})});await t.load();assert.equal(t.calls.length,0);assert.match(t.nodes.siteUsageStatus.textContent,/검색은 계속/);
  t=run({endpoint:'http://stats.example/',fetchImpl:()=>ok({})});await t.load();assert.equal(t.calls.length,0);
  t=run({endpoint:'',fetchImpl:()=>ok({})});await t.load();assert.equal(t.calls.length,0);assert.match(t.nodes.siteUsageStatus.textContent,/준비/);
  console.log('PASS: 홈 하단 이용현황 — 별도 경로로 방문 1회 전송, 수치 표시, 준비 중·오류·제한 환경 안내');
})().catch(e=>{console.error(e);process.exit(1)});
