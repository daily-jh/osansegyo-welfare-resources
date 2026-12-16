(function(root){'use strict';
const node=typeof module!=='undefined'&&module.exports;
const C=node?require('./criteria.js'):root.YouthCriteria;
const I=node?require('./insights.js'):root.YouthInsights;
const E=node?require('./evidence-matrix.js'):root.YouthEvidenceMatrix;
// Each row describes only its own reported item. Impact and goals remain proposals.
const BANK=[
 ['보호자에 의한 폭력·위협·침해 의심','집이나 보호자와의 접촉이 학생에게 안전한지','지금 안심하고 지낼 수 있는 곳과 도와줄 사람은 누구인가요?','관련 보호·신고 절차에 따라 안전을 확인하고 안전한 담당자에게 인계합니다.','추가 위해 여부와 실제 보호조치'],
 ['필수적인 보호·의료·위생 제공의 누락 의심','어떤 보호가 어느 시간에 제공되지 않는지','필요한데 받지 못한 돌봄이나 치료가 있나요?','필수 보호의 공백을 우선 확인하고 보호 절차와 생활지원을 함께 검토합니다.','필수 돌봄·의료·위생의 실제 제공'],
 ['또래 괴롭힘 피해 정황','피해가 이어지는 장소와 수업·통학에 미치는 영향','학교에서 피하고 싶은 시간이나 장소가 있나요?','학교 사안 담당과 피해 지속 여부를 확인하고 안전한 수업·통학 방법을 학생과 정합니다.','추가 피해와 안전한 학교 참여'],
 ['또래의 강요·협박·성적 괴롭힘 피해 정황','현재도 접촉이나 강요가 이어지는지','지금도 연락하거나 무엇을 요구하는 사람이 있나요?','학생에게 반복 설명을 요구하지 않고 학교 보호 담당과 사안별 피해지원 경로를 확인합니다.','접촉 지속 여부와 보호조치'],
 ['다른 학생의 안전을 해친 행동','행동 전후 상황과 다른 학생·본인의 안전','어떤 상황에서 일이 생겼고 그 전에 어떤 도움이 필요했나요?','다른 학생의 보호를 먼저 마련하고, 학생에게 필요한 행동지원과 대처 방법을 별도로 협의합니다.','다른 학생과 본인의 안전·대처 방법'],
 ['정서적 고통에 따른 일상 활동의 어려움','마음의 어려움이 식사·수면·수업에 미치는 영향','하루 중 가장 힘든 때와 조금 덜 힘든 때는 언제인가요?','부담이 큰 학교 활동을 조정하고 학생이 원하는 상담과 필요시 전문평가를 검토합니다.','학생이 느끼는 정서적 부담과 일상 참여'],
 ['자해·죽음 관련 표현이나 행동 신호','현재 생각·행동·계획·수단과 곁에서 도울 사람','현재 안전에 관한 면담은 훈련된 담당자가 학생에게 안전한 방식으로 진행합니다.','현재 안전을 직접 확인하고 필요한 응급·보호 대응과 전문평가를 먼저 진행합니다.','현재 안전과 실제 인계·후속 확인'],
 ['불안·수면·혼란 등의 변화에 따른 일상 기능 저하','변화가 시작된 시점과 실제 어려워진 활동','최근 잠이나 하루 일과에서 달라진 점이 있나요?','보건·상담 담당과 현재 상태를 확인하고 필요한 휴식·수업 조정과 전문평가를 의논합니다.','수면·식사·수업 등 일상 기능'],
 ['지각·결석·등교 회피에 따른 수업 참여 감소','학교에 오거나 머무르기 어렵게 하는 구체적인 상황','학교에 오기 어렵거나 교실에 있기 힘든 때는 언제인가요?','출결을 독려하기에 앞서 관계·통학·가정 책임 등 실제 장벽을 듣고 학교에서 조정할 일을 정합니다.','출결뿐 아니라 수업 참여와 학생이 느끼는 부담'],
 ['수업 이해·기초학습·과제 수행의 어려움','어떤 설명과 과제에서 도움이 필요한지','어떤 방식으로 설명을 들을 때 이해하기 쉬웠나요?','학생에게 맞는 자료·설명·과제량을 조정하고 이미 받은 학습지원의 효과를 확인합니다.','합의한 학습과제 수행과 이해 경험'],
 ['학업 지속과 학교 소속감의 어려움','학교를 계속 다니기 어렵게 느끼는 이유와 원하는 진로','학교에서 계속 이어가고 싶은 일과 바꾸고 싶은 일은 무엇인가요?','학교와 연결되는 관계·수업·진로 경험을 학생과 찾고 참여 방식을 협의합니다.','학교 소속감과 학생이 원하는 교육 참여'],
 ['충동적 위험 행동에 따른 안전의 어려움','행동이 일어나는 상황과 즉각적인 위해 여부','위험한 행동이 나오기 전에 무엇이 힘들었나요?','현재 위해를 먼저 줄이고 촉발 상황·대처 방법·보건 및 상담 지원을 함께 검토합니다.','안전사고와 실제 사용한 대처 방법'],
 ['음주·흡연·약물 오용·위험한 외출 등 건강·안전 관련 어려움','어떤 상황이 해당하는지와 현재 신체적 위해 여부','어떤 일이 있었고 지금 몸 상태나 안전에서 걱정되는 점은 무엇인가요?','실제 해당 행동과 응급증상을 구분하고 보건·의료·상담의 역할을 정합니다.','건강·안전 상태와 필요한 의료 이용'],
 ['학생 특성에 맞는 교육환경 조정 부족','설명·감각·주의·의사소통 환경에서 참여를 막는 부분','어떤 환경이나 설명 방식이면 더 편하게 참여할 수 있나요?','진단 유무와 별도로 가능한 설명·자료·감각환경·평가 편의를 학생과 조정합니다.','환경조정의 실행과 교육 참여'],
 ['필요한 편의·보조공학·발달·돌봄 서비스의 미이용','비용·대기·이동·신청절차 중 이용을 막는 조건','필요한 도움을 받는 과정에서 가장 어려운 점은 무엇인가요?','필요한 서비스와 이용 장벽을 나누어 확인하고 학교 지원과 전문기관 접수 가능성을 협의합니다.','필요 서비스 이용과 접근 장벽의 변화'],
 ['보호자 여건에 따른 식사·생활관리·돌봄 공백','실제 비어 있는 시간과 학생이 혼자 감당하는 일','식사와 하루 일과를 누가 어떻게 챙기고 있나요?','당장 필요한 식사와 안전한 돌봄부터 확인하고 학교·동·복지관의 제공 역할을 나눕니다.','식사·돌봄의 실제 제공과 공백 시간'],
 ['가족 갈등·양육 스트레스에 따른 정서·학교생활 영향','갈등 상황에서 학생이 겪는 부담과 보호자 연락의 안전성','가족의 어려움 때문에 학교생활이나 마음에서 힘든 점이 있나요?','학생이 편안하게 이야기할 기회를 마련하고 안전한 경우 가족상담과 학생 개별지원을 나누어 검토합니다.','가족의 어려움에 따른 학생 부담과 안전한 소통'],
 ['학생의 가족 간병·돌봄·가사 책임에 따른 학습·휴식 제한','돌봄 대상·시간과 쉬거나 공부할 기회의 제약','집에서 맡는 일 중 누군가 대신해 주었으면 하는 일은 무엇인가요?','학생이 맡은 가족돌봄을 성인·지역 지원으로 나눌 방법과 학교에서 가능한 시간·과제 조정을 함께 검토합니다.','학생이 맡은 가족돌봄 시간과 학습·휴식 기회'],
 ['식사·의복·위생·준비물 등 필수 생활자원의 부족','지금 실제로 부족한 물품과 생활의 공백','당장 필요한데 준비하기 어려운 것은 무엇인가요?','시급한 식사·물품을 먼저 확인하고 동·권역 복지관·학교 교육복지의 실제 지원 가능성을 문의합니다.','필수 생활자원의 충족과 유지'],
 ['주거 불안정·안전하지 않은 생활환경','거주 유지 기한·현재 안전·통학과 학습 공간','집에서 지내거나 학교에 오가는 데 어떤 불편이 있나요?','당장 안전한 거주가 가능한지 확인하고 주거복지·생활지원과 학교의 공간·통학 조정을 협의합니다.','안전한 거주 유지와 통학·학습 여건'],
 ['비용 부담에 따른 필수 의료·치료·교육·생활지원 미이용','어떤 지원을 비용 때문에 받지 못했는지','비용 때문에 미루거나 중단한 도움은 무엇인가요?','필요 서비스·현재 이용·비용을 확인한 뒤 공공지원과 민간후원의 자격·지원 순서를 문의합니다.','필요 서비스의 실제 이용과 비용 장벽'],
 ['원하는 관계·활동 참여의 제한과 고립에 따른 불편','혼자 있는 선택과 원치 않는 참여 제한의 차이','함께하고 싶은 활동과 편안한 참여 방식은 무엇인가요?','관계를 강요하지 않고 학생이 원하는 안전한 활동과 또래·지역 참여 기회를 찾습니다.','원하는 활동 참여와 안전한 관계 경험'],
 ['도움이 필요할 때 연락할 신뢰할 어른·지원체계의 부족','실제 연락하고 도움받을 수 있는 관계','힘들 때 연락해도 괜찮다고 느끼는 사람은 누구인가요?','학생과 신뢰 관계를 맺을 담당자와 연락 방법을 정하고 실제 응답이 이어지는지 확인합니다.','신뢰 관계와 실제 도움 요청·응답'],
 ['디지털 이용 조절에 따른 수면·학습·대면 활동의 어려움','이용 전후의 감정과 실제 어려워진 일상','디지털 활동을 할 때와 마친 뒤에 생활이 어떻게 달라지나요?','사용시간만 제한하기보다 이용 목적을 듣고 수면·수업·휴식의 작은 목표를 학생과 정합니다.','디지털 이용과 일상 리듬·수업 참여'],
 ['온라인 성적 요구·성착취·성적 영상·사진 협박 노출 의심','현재 위협·접촉과 추가 노출의 위험','학생이 안전하게 말할 수 있도록 전문 피해지원 담당과 확인 범위를 정합니다.','학생에게 증거수집을 맡기지 않고 피해보호·신고와 전문지원 인계를 우선 진행합니다.','추가 접촉·노출과 실제 피해보호 조치']
];
function impactSentence(s){const last=s.charCodeAt(s.length-1),object=last>=44032&&last<=55203&&(last-44032)%28?'을':'를';return s.endsWith('지')?s+' 학생과 함께 살핍니다.':s+object+' 학생의 말과 관찰 자료로 확인합니다.';}
const SIZES=[2,3,3,3,2,2,3,3,2,2],CORE=[1,2,7,25];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function build(p,role='teacher'){
 if(!['teacher','social-worker'].includes(role))throw Error('검토 관점을 확인해 주세요.');
 const d=C.evaluate(p?.answers,SIZES,!!p.explicit?.length,p.followups||{}),a=p.answers;
 const facts=a.flatMap((v,i)=>typeof v==='number'&&v>0?[{number:i+1,score:v,reported:BANK[i][0],impact:BANK[i][1],question:BANK[i][2],action:BANK[i][3],measure:BANK[i][4]}]:[]);
 let offset=0;const areas=SIZES.map((count,i)=>{const numbers=Array.from({length:count},(_,k)=>offset+k+1);offset+=count;const rows=facts.filter(f=>numbers.includes(f.number)),peak=Math.max(0,...rows.map(f=>f.score)),safety=rows.some(f=>CORE.includes(f.number));const text=rows.length?'이 영역에서 보고된 내용은 '+rows.map(f=>f.reported).join(', ')+'입니다. '+'생활 영향 확인: '+rows.map(f=>f.impact).join(' · ')+'.':'이번 응답에서 이 영역의 어려움은 보고되지 않았습니다. 미상이나 아직 말하지 못한 상황이 있는지는 별도로 확인합니다.';return {i,name:p.domains?.[i]?.name||'영역 '+(i+1),numbers,rows,peak,safety,text,evidence:rows.map(f=>f.number+'번 '+f.score+'점').join(' · '),action:rows.map(f=>f.action).join(' '),question:rows.map(f=>f.question).join(' '),measure:rows.map(f=>f.measure).join(' · ')};});
 const active=areas.filter(g=>g.rows.length).sort((x,y)=>Number(y.safety)-Number(x.safety)||y.peak-x.peak||x.i-y.i);
 const safety=d.urgent?'총점과 별도로 안전·보호 관련 신호가 보고되었습니다. 현재의 위해·접촉 지속·상해와 안전하게 도울 사람을 직접 확인하고, 사안에 맞는 보호·신고·응급 절차를 먼저 진행해야 합니다. 이 응답만으로 발생 사실이나 현재 위험의 정도를 확정하지 않습니다.':d.safetyUnknown.length||d.pendingChecks.length?'현재 안전을 판단하는 데 필요한 미상·추가확인이 남아 있습니다. 안전하다는 결론을 미루고 학생에게 안전한 방식으로 확인하면서, 이미 확인된 생활상의 어려움은 함께 지원합니다.':'이번 응답에는 우선 안전 신호가 표시되지 않았습니다. 이는 안전이 입증되었다는 뜻은 아니므로 첫 접촉에서 현재 상황과 안전한 연락 방법을 확인합니다.';
 const overview=active.length?'이번 응답에서 보고된 주된 어려움은 '+(l=>l.length>1?l.slice(0,-1).join(', ')+' 및 '+l[l.length-1]:l.join(''))(active.slice(0,3).flatMap(g=>g.rows.map(f=>f.reported)))+'입니다. '+(active.length>3?'그 밖의 어려움은 아래 영역별 검토에서 함께 살핍니다. ':'')+(d.urgent?'지금은 일반 서비스계획보다 현재 안전과 보호를 먼저 다루어야 합니다.':d.incomplete?'미상 문항이 남아 있어 전체 지원 수준은 보류하되, 보고된 어려움의 생활 영향과 학생이 원하는 도움부터 확인하는 것이 적절합니다.':d.integrated?'여러 생활 영역이 함께 보고되어 학교와 지역기관이 학생의 하루 일과와 기존 지원을 함께 살피고 역할을 나눌 필요가 있습니다.':'학생이 실제로 불편한 상황과 바라는 변화를 듣고, 필요한 범위의 학교 지원과 지역 연계를 함께 정하는 것이 적절합니다.'):(d.incomplete?'아직 확인되지 않은 응답이 있어 학생의 전체 상황을 정리하기 어렵습니다. 미상은 어려움이 없다는 뜻이 아니므로 안전 관련 내용부터 확인하고, 학생이 먼저 말하고 싶은 생활과 도움을 듣습니다.':'점수가 확인된 문항은 모두 0점으로, 이번 평가에서 구체적인 어려움은 보고되지 않았습니다. 지원이 불필요하다고 단정하지 않고 학생의 생활, 바라는 도움, 힘이 되는 관계를 열린 질문으로 확인합니다.');
 const connections=I.analyze(a).slice(0,3).map(x=>({title:x.title,text:x.text,question:x.ask,evidence:x.evidence.map(n=>n+'번 '+a[n-1]+'점').join(' · ')}));
 if(!connections.length&&E){for(const x of E.evaluate(p,role).shown.slice(0,3))connections.push({title:x.title,text:x.interpretation,question:x.question,evidence:x.evidence});}
 const first=d.urgent?'현재 안전을 직접 확인하고 필요한 보호·신고·응급 대응과 인계를 먼저 진행합니다.':d.safetyUnknown.length||d.pendingChecks.length?'남아 있는 현재 안전 확인부터 진행하고, 확인된 생활 필요는 기다리지 않고 지원합니다.':active.length?active[0].rows[0].action:'학생이 먼저 원하는 도움과 현재 잘 이어가고 있는 생활·관계를 듣습니다.';
 const roles=role==='teacher'?'교사는 학생이 안전하게 이야기할 기회를 마련하고 수업·출결·관계에서 가능한 학교 조정을 맡습니다. 상담·교육복지 담당과 지원을 나누고, 지역기관에는 실제 지원 가능한 범위와 접수·회신 담당을 확인합니다.':'사례관리자는 담당·연계·회신을 조정하고 학생의 우선욕구·기존 서비스·이용 장벽을 사정합니다. 학교는 교육 참여와 학생의 경험을, 지역기관은 실제 접수·제공 가능 범위를 확인해 함께 계획을 정합니다.';
 const followup='학생이 바라는 변화와 현재 상태를 먼저 확인한 뒤, 누가 무엇을 언제까지 할지 함께 정합니다. 기관에 문의하거나 의뢰한 사실과 실제 접수·서비스 시작은 나누어 기록하고, 이후 학생이 느끼는 변화와 생활의 변화를 같은 기준으로 다시 살핍니다.';
 const uncertainty='학생이 직접 말한 우선욕구, 어려움의 시작·지속기간, 강점·지지관계, 기존 서비스와 실제 이용 결과는 아직 확인되지 않았습니다. 점수만으로 진단·원인·가족의 책임이나 서비스 자격을 단정하지 않습니다.';
 const status=d.incomplete?'전체 판단 보류 · 확인 '+d.knownCount+'/25문항 · 미상 '+d.unknownItems.length+'개':d.knownTotal+'/100점 · '+d.title;
 const severityNote=active.some(g=>g.peak>=3&&!g.safety)?'3~4점 응답은 실제 생활 영향과 시급한 도움을 먼저 확인할 단서입니다.':active.some(g=>g.peak===1&&!g.safety)?'가볍거나 일시적인 응답은 반복 여부와 학생이 느끼는 불편을 살피며 장기 서비스 필요를 단정하지 않습니다.':'';
 const connectionCaution='동시 응답만으로 인과관계를 확정하지 않습니다. 같은 사건의 중복인지, 별개 어려움인지 추가 확인합니다.';
 const text=['[학생 상황과 지원 방향]\n'+overview+'\n'+status+(severityNote?'\n'+severityNote:''),'[현재 안전과 첫 대응]\n'+safety+'\n'+first,'[생활의 어려움에 대한 사정]\n'+(active.length?active.map(g=>g.name+'\n'+g.text+'\n면담에서는 “'+g.question+'”를 중심으로 확인합니다.\n응답 근거: '+g.evidence).join('\n\n'):'보고된 어려움이 없어 특정 서비스계획을 자동으로 만들지 않습니다.'),...(connections.length?['[함께 살펴볼 맥락 · 인과확정 아님]\n'+connectionCaution+'\n'+connections.map(g=>g.text+'\n확인 질문: '+g.question).join('\n\n')]:[]),'[지원계획과 역할]\n'+roles,'[변화 점검과 추가 확인]\n'+followup+'\n'+uncertainty].join('\n\n');
 return {version:'2.2.0',decision:d,facts,areas,active,severityNote,overview,safety,first,connections,roles,followup,uncertainty,status,text};
}
function html(p,role='teacher'){const x=build(p,role);return '<section class="professional-response" aria-label="학생 상황에 대한 사례검토"><div class="v2-section-label">한국어 사례해석모델 v2.2 · 사례검토 서술</div><h3>학생의 상황을 이렇게 살펴볼 수 있습니다</h3><p>'+esc(x.overview)+'</p><p>'+esc(x.safety)+'</p><p><b>먼저 할 일</b> '+esc(x.first)+'</p>'+x.active.map(g=>'<details><summary>'+esc(g.name)+' · 생활 영향과 지원 방향</summary><p>'+esc(g.text)+'</p><p>'+esc(g.action)+'</p><p><b>학생에게 확인할 질문</b> '+esc(g.question)+'</p><small>응답 근거: '+esc(g.evidence)+'</small></details>').join('')+(x.connections.length?'<details><summary>여러 어려움이 함께 나타난 맥락</summary>'+'<p>동시 응답만으로 인과관계를 확정하지 않습니다. 같은 사건의 중복 여부는 한 번 더 확인합니다.</p>'+x.connections.map(g=>'<p>'+esc(g.text)+'</p><p>'+esc(g.question)+'</p>').join('')+'</details>':'')+'<details><summary>역할과 변화 점검</summary><p>'+esc(x.roles)+'</p><p>'+esc(x.followup)+'</p><p>'+esc(x.uncertainty)+'</p></details></section>';}
const api={version:'2.1.0',build,html,BANK};if(node)module.exports=api;else root.YouthNarrative=api;
})(typeof window!=='undefined'?window:globalThis);
