// 이용현황 집계 점검(2026-12-24): 새 화면 → "이전 버전으로 자세히 보기"(새 창 oyLegacy의 classic.html) 때
// 같은 응답이 방문 2회·평가 2회로 세지지 않는지, 보통 화면과 초기화 뒤 새 평가는 그대로 세는지 본다. 가상 실행만 한다.
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
const src=fs.readFileSync(path.join(__dirname,'..','docs','youth-risk','usage.js'),'utf8');
async function run(topName,steps){
  const sent=[],els={};let ready;
  const document={getElementById:id=>els[id]||(els[id]={textContent:''}),addEventListener:(e,f)=>{if(e==='DOMContentLoaded')ready=f}};
  const win={YOUTH_USAGE_ENDPOINT:'https://usage.example/',name:''};win.top=topName==null?win:{name:topName};
  const fetch=async(url,o)=>{sent.push(JSON.parse(o.body).event);return {ok:true,json:async()=>({visitsToday:1,visitsTotal:1,assessmentsToday:0,assessmentsTotal:0,day:'2026-12-24',since:'2026-10-21'})}};
  const ctx={window:win,document,fetch,crypto:{randomUUID:()=>require('crypto').randomUUID()},AbortSignal:{timeout:()=>undefined},URL,Promise,Error,Number};
  vm.runInNewContext(src,ctx);ready&&ready();
  for(const s of steps)win.siteUsage[s]();
  await new Promise(r=>setTimeout(r,20));
  return {sent,status:els.usageStatus&&els.usageStatus.textContent};
}
(async()=>{
  // 보통 화면(새 화면 안의 평가 iframe, 또는 바로 연 평가 화면): 방문 1, 평가 1, 결과 다시 눌러도 1.
  let r=await run('',['complete','complete']);assert.deepEqual(r.sent,['visit','assessment']);
  r=await run(null,['complete']);assert.deepEqual(r.sent,['visit','assessment']);
  // 넘겨받은 창(oyLegacy): 방문·자동 평가 완료를 세지 않는다.
  r=await run('oyLegacy',['complete']);assert.deepEqual(r.sent,[]);assert.match(r.status,/따로 세지 않습니다/);
  // 그 창에서 초기화하고 새로 평가하면 센다.
  r=await run('oyLegacy',['complete','reset','complete']);assert.deepEqual(r.sent,['assessment']);
  // 새 화면이 그 창을 여는 이름이 바뀌면 이 시험이 알려 준다.
  assert.ok(fs.readFileSync(path.join(__dirname,'..','docs','youth-risk','renewal-v1.js'),'utf8').includes("window.open('classic.html#from-renewal','oyLegacy')"));
  console.log('PASS: usage counts once per real use (handoff window not double counted)');
})().catch(e=>{console.error(e);process.exit(1)});
