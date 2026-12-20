/* OY-RALS cross-lens interpretation v1 (2026-12-16 지훈 요청).
   The same 25 responses read through five professional lenses — 임상심리, 사례관리·사회복지, 가족복지,
   관련법·제도·지침, 아동발달 — plus a score-profile reading, where the lenses converge, the protective-factor frame,
   further assessment, and the limits of the reading.
   Interpretation only: nothing here feeds scores, CORE levels, the 5-level index or the decision chain.
   Body text holds no item numbers or scores; citations are source ids, each with a link button to the source. */
(function(root){'use strict';
const node=typeof module!=='undefined'&&module.exports;
const opt=(path,name)=>{try{return node?require(path):(root[name]||null)}catch(_){return null}};
const K=node?require('./oy-item-knowledge-v1.js'):root.OYItemKnowledge;
const OC=node?require('./oy-constants-v1.js'):root.OYConstants;
const EV=opt('./oy-evidence-v1.js','OYEvidence');
const GL=opt('./oy-grade-lens-v1.js','OYGradeLens');
// The scale library loads after this file on the page, so it is looked up when a reading is built.
const SLnow=()=>opt('./oy-scale-library-v1.js','OYScaleLibrary');
const VERSION='1.1.0-20261217';
const CHECKED='2026-12-16';
const REF='references.html';
// New sources used only by this reading. Law articles were checked against public pages on CHECKED.
const SOURCES=[
 {id:'X01',kind:'law',short:'아동복지법 제3조 제7호·제17조',ref:'아동복지법 제3조 제7호(아동학대의 정의), 제17조(금지행위).',url:'https://www.law.go.kr/법령/아동복지법',use:'아동학대는 신체적·정서적·성적 학대와 유기·방임을 포함합니다. 이 시스템은 학대 여부를 판정하지 않고 신고·조사 경로로 연결합니다.'},
 {id:'X02',kind:'law',short:'아동학대처벌법 제10조',ref:'아동학대범죄의 처벌 등에 관한 특례법 제10조(아동학대범죄 신고의무와 절차) 제2항 제20호(초·중등교육법에 따른 학교의 장과 그 종사자).',url:'https://www.law.go.kr/법령/아동학대범죄의처벌등에관한특례법/제10조',use:'교직원 등 신고의무자는 직무 중 학대를 알게 되거나 의심이 있으면 즉시 신고합니다. 기존 참고문헌 [14]와 같은 조문입니다.'},
 {id:'X03',kind:'guide',short:'경기도교육청 학교안전 업무매뉴얼',ref:'경기도교육청 (2025.11). 학교안전 업무매뉴얼 — 아동학대 신고·사안보고 절차.',url:'https://www.goe.go.kr/resource/goe/na/bbs_2530/2025/11/f09b237f-0a32-49ec-9558-987f41cb7dd8.pdf',use:'신고처는 시·군·구 아동학대전담공무원 또는 수사기관(112), 중대 사안은 학교장이 교육지원청에 보고, 신고의무자 교육은 매년 실시(아동복지법 제26조).'},
 {id:'X04',kind:'law',short:'학교폭력예방법 제20조',ref:'학교폭력예방 및 대책에 관한 법률 제20조(학교폭력의 신고의무).',url:'https://www.law.go.kr/법령/학교폭력예방및대책에관한법률/제20조',use:'학교폭력 현장을 보거나 사실을 알게 된 사람은 학교 등 관계 기관에 즉시 신고합니다. 평가 점수와 사안처리 절차는 따로 진행합니다.'},
 {id:'X05',kind:'law',short:'청소년성보호법 제34조',ref:'아동·청소년의 성보호에 관한 법률 제34조(아동·청소년대상 성범죄의 신고) 제2항 제2호(초·중등교육법에 따른 학교).',url:'https://www.law.go.kr/법령/아동ㆍ청소년의성보호에관한법률/제34조',use:'학교 등 신고의무기관의 장과 종사자는 직무상 아동·청소년대상 성범죄 발생 사실을 알게 되면 수사기관에 신고합니다.'},
 {id:'X06',kind:'law',short:'청소년복지 지원법 제2조·제14조',ref:'청소년복지 지원법 제2조 제4호(위기청소년의 정의), 제14조(위기청소년 특별지원).',url:'https://www.law.go.kr/법령/청소년복지지원법',use:'생활·학업·의료 등에 어려움이 있는 위기청소년에게 물품·서비스·금전 형태의 특별지원 근거가 있습니다.'},
 {id:'X07',kind:'law',short:'자살예방법 제3조·제12조의2·제17조',ref:'자살예방 및 생명존중문화 조성을 위한 법률 제3조 제2항(자살 위험이 높은 사람을 발견하면 구조되도록 조치), 제12조의2(자살시도자 정보를 자살예방센터·정신건강복지센터로 연계), 제13조(자살예방센터), 제17조(학교·사회복지시설의 자살예방 교육). 제20조의2(취약계층 지원기관이 본인 동의로 자살위험자 정보를 연계)는 2027.4.21 시행.',url:'https://www.law.go.kr/법령/자살예방및생명존중문화조성을위한법률/제3조',use:'자살 위험이 높은 사람을 발견한 사람은 구조되도록 조치하고, 지역 자살예방센터·정신건강복지센터로 연계하는 체계의 근거입니다.'},
 {id:'X08',kind:'law',short:'개인정보 보호법 제23조',ref:'개인정보 보호법 제23조(민감정보의 처리 제한).',url:'https://www.law.go.kr/법령/개인정보보호법/제23조',use:'건강·정신건강 정보는 민감정보로, 공유는 지원에 필요한 사람과 범위로 한정합니다.'},
 {id:'X09',kind:'law',short:'특수교육법 제14조·제15조·제16조',ref:'장애인 등에 대한 특수교육법 제2조 제2호(특수교육 관련서비스: 상담·가족·치료지원, 보조공학기기 등), 제14조 제3항(학교장은 보호자의 사전 동의를 받아 교육장·교육감에게 진단·평가 의뢰), 제15조(특수교육대상자 선정), 제16조(특수교육지원센터 진단·평가와 교육지원 내용 결정).',url:'https://www.law.go.kr/법령/장애인등에대한특수교육법/제14조',use:'학교장이 진단·평가를 의뢰할 때는 보호자의 사전 동의가 필요하고, 선정 여부와 관련서비스 내용은 특수교육지원센터 진단·평가를 거쳐 정해집니다.'},
 {id:'X10',kind:'law',short:'긴급복지지원법 제2조·제7조·제9조',ref:'긴급복지지원법 제2조(위기상황: 주소득자 소득 상실, 가구 구성원의 방임·유기·학대, 가정폭력 등), 제7조 제3항(교원·사회복지시설 종사자 등은 직무 중 긴급지원대상자를 발견하면 시·군·구에 신고), 제8조(현장 확인과 선지원), 제9조(생계·의료·주거·교육지원 등).',url:'https://www.law.go.kr/법령/긴급복지지원법/제7조',use:'갑작스러운 생계·주거 위기에 지원을 먼저 하고 나중에 조사하는 긴급 지원의 근거이며, 교원은 직무 중 발견한 긴급지원대상자를 시·군·구에 신고할 의무가 있습니다.'},
 {id:'X11',kind:'book',short:'Achenbach 2001',ref:'Achenbach, T. M., & Rescorla, L. A. (2001). Manual for the ASEBA School-Age Forms & Profiles. University of Vermont, Research Center for Children, Youth, & Families.',url:'',use:'아동·청소년 문제를 내재화(정서)와 외현화(행동) 두 축으로 나누어 읽는 틀입니다.'},
 {id:'X12',kind:'paper',short:'De Los Reyes 2005',ref:'De Los Reyes, A., & Kazdin, A. E. (2005). Informant discrepancies in the assessment of childhood psychopathology: A critical review, theoretical framework, and recommendations for further study. Psychological Bulletin, 131(4), 483–509.',url:'https://doi.org/10.1037/0033-2909.131.4.483',use:'평가자마다 보고가 다른 것은 오류가 아니라 장면별 차이를 보여 주는 정보입니다.'},
 {id:'X13',kind:'paper',short:'Cicchetti 1996',ref:'Cicchetti, D., & Rogosch, F. A. (1996). Equifinality and multifinality in developmental psychopathology. Development and Psychopathology, 8(4), 597–600.',url:'https://doi.org/10.1017/S0954579400007318',use:'같은 결과가 여러 경로에서 생기고(동일결과성), 같은 위험이 서로 다른 결과로 이어집니다(다중결과성).'},
 {id:'X14',kind:'paper',short:'Conger 2002',ref:'Conger, R. D., & Conger, K. J. (2002). Resilience in Midwestern families: Selected findings from the first decade of a prospective, longitudinal study. Journal of Marriage and Family, 64(2), 361–373.',url:'https://doi.org/10.1111/j.1741-3737.2002.00361.x',use:'가족 스트레스 모델: 경제적 압박이 보호자 정서 소진과 양육 갈등을 거쳐 자녀 적응에 영향을 줍니다.'},
 {id:'X15',kind:'paper',short:'Walsh 2003',ref:'Walsh, F. (2003). Family resilience: A framework for clinical practice. Family Process, 42(1), 1–18.',url:'https://doi.org/10.1111/j.1545-5300.2003.00001.x',use:'가족의 신념·조직·소통 방식을 회복의 자원으로 보는 가족 회복탄력성 관점입니다.'},
 {id:'X16',kind:'paper',short:'Saleebey 1996',ref:'Saleebey, D. (1996). The strengths perspective in social work practice: Extensions and cautions. Social Work, 41(3), 296–305.',url:'https://doi.org/10.1093/sw/41.3.296',use:'강점 관점: 개입은 결핍보다 학생·가족이 가진 자원에서 출발합니다.'}
];
const KINDS={law:'법령',guide:'공식 지침',paper:'학술지 논문',book:'도서·매뉴얼'};
// Older reference numbers ([1]~[18] in references.html) used here, with a short button label.
const OLD={'4':'청소년 자해 보호요인 연구 2024','5':'청소년 자살 보호요인 델파이 2023','10':'학생맞춤통합지원법','11':'교육부 통합지원 안전망','12':'교육부 학생맞춤통합지원 Q&A','13':'교육부 학교폭력 사안처리 가이드북','14':'아동학대처벌법 제10조','15':'일상돌봄 서비스 안내','16':'WHO 아동학대·방임'};
const E_SHORT={E44:'가족돌봄지원법',E45:'청소년성보호법 제15조의2',E47:'유엔 아동권리협약 제12조',E10:'USPSTF 2022 우울',E11:'USPSTF 2022 불안',E12:'PFA-S 2012',E17:'SAMHSA 2014',E22:'Thorn 2024',E24:'WHO 유럽 2024',E30:'CAST UDL',V3:'아동권리보장원 신고의무자 교육'};
const S_SHORT={S7:'2022 개정 교육과정 총론',S8:'청소년건강행태조사 2024',S9:'학교폭력 실태조사 2024',S10:'스마트폰 과의존 실태조사 2024',S11:'학업중단 공시 분석 2026',S12:'가족돌봄청년 실태조사 2022'};
const byX=Object.fromEntries(SOURCES.map(s=>[s.id,s]));
function shortOf(ref){const m=String(ref).match(/^([^,(]+?)[,(][\s\S]*?\((\d{4})/);return m?m[1].trim()+' '+m[2]:String(ref).split(/[.(]/)[0].trim()}
// One citation id → {id,label,href,title}. ids: X01.., E01.., S1.., or '#14' for references [14].
function resolve(id){
 if(id[0]==='#'){const n=id.slice(1);return {id:'['+n+']',label:OLD[n]||'참고문헌 ['+n+']',href:REF+'#source-'+n,title:'참고문헌 ['+n+']'}}
 if(byX[id]){const s=byX[id];return {id,label:s.short,href:s.url&&s.url!=='https://www.law.go.kr/'?s.url:REF+'#'+id,title:s.ref}}
 if(/^[EVK]\d/.test(id)&&EV&&EV.byId[id]){const s=EV.byId[id];return {id,label:E_SHORT[id]||s.short||shortOf(s.ref),href:s.url&&s.url!=='https://www.law.go.kr/'?s.url:REF+'#'+id,title:s.ref}}
 if(/^S\d/.test(id)&&GL){const s=GL.SOURCES.find(x=>x.id===id);if(s)return {id,label:S_SHORT[id]||shortOf(s.ref),href:REF+'#'+id,title:s.ref}}
 return null;
}
const isNum=v=>typeof v==='number';
const LEVELS=['보고 없음','경미','주의','상승','현저'];
const SAFETY=(OC&&OC.SAFETY_ITEMS)||[1,2,7,25];
const CL={int:[6,7,8],vic:[1,2,3,4,25],ext:[5,12,13],sch:[9,10,11],env:[14,15,16,18,19,20,21],rel:[17,22,23],dig:[24]};
const OWNER={protect:'아동보호',school:'학교',specialist:'정신건강 전문기관',welfare:'지역복지',crisis:'위기대응'};
const LENSES=[
 {id:'clinical',name:'임상심리',deck:'정서·행동 증상의 양상과 위험 평가 경로'},
 {id:'casework',name:'사례관리·사회복지',deck:'욕구의 폭, 체계 간 조정, 서비스 이용 장벽'},
 {id:'family',name:'가족복지',deck:'보호·돌봄 기능과 가족 스트레스, 가족 자원'},
 {id:'law',name:'관련법·제도·지침',deck:'신고·보호 의무, 지원 제도, 기록과 공유'},
 {id:'develop',name:'아동발달',deck:'학년별 발달 과업과 이 시기의 취약성'}
];
const FOCUS={safety:'자해·죽음 관련 안전',protection:'보호자 위해·보호 확인',caregap:'돌봄 공백',peer:'또래 피해·폭력',exploit:'온라인 성적 요구·착취',emotion:'정서 고통(내재화)',trauma:'피해 뒤 정서 반응',behavior:'행동 위험(외현화)',substance:'물질 사용',digital:'디지털 이용',school:'학교 적응·출결',basic:'생활 기반 결핍',access:'지원 이용 장벽',support:'지지 관계 부족',carer:'가족돌봄 부담',stress:'가족 스트레스',coord:'다기관 조정'};
const FOCUS_ORDER=Object.keys(FOCUS);
// Safety and protection foci always lead the convergence list, whatever their lens count.
const URGENT_FOCUS=k=>['safety','protection','exploit','peer'].includes(k)?1:0;

function ctx(p){
 const values=p.answers.slice();
 const v=n=>{const x=values[n-1];return isNum(x)?x:-1};
 const peak=ns=>Math.max(-1,...ns.map(v));
 let off=0;
 const doms=K.DOMAIN_SIZES.map((size,d)=>{const items=Array.from({length:size},(_,k)=>off+k+1);off+=size;
  const known=items.filter(n=>isNum(values[n-1])),unk=items.filter(n=>values[n-1]==='unknown');
  return {id:d,name:K.DOMAIN_NAMES[d],items,peak:known.length?Math.max(...known.map(n=>values[n-1])):null,unk,clear:!unk.length&&known.length===size&&known.every(n=>values[n-1]===0)}});
 const grade=GL&&p.student&&p.student.grade?GL.normalize(p.student.grade):null;
 const band=!grade?null:/^초[1-3]/.test(grade)?'el-low':/^초/.test(grade)?'el-high':/^중/.test(grade)?'mid':'high';
 const safetyOn=SAFETY.some(n=>v(n)>=1)||(p.explicit||[]).length>0;
 const unknown=values.map((x,i)=>x==='unknown'?i+1:0).filter(Boolean);
 const d1=doms.filter(d=>d.peak!==null&&d.peak>=1),d2=doms.filter(d=>d.peak!==null&&d.peak>=2),d3=doms.filter(d=>d.peak!==null&&d.peak>=3);
 const owners=[...new Set(values.map((x,i)=>isNum(x)&&x>=2?K.item(i+1).owner:null).filter(Boolean))];
 const weight=ns=>ns.reduce((a,n)=>a+(v(n)>=2?v(n)-1:0),0);
 const w={int:weight(CL.int),ext:weight(CL.ext),vic:weight(CL.vic),sch:weight(CL.sch),env:weight(CL.env),rel:weight(CL.rel),dig:weight(CL.dig)};
 const total=Object.values(w).reduce((a,b)=>a+b,0);
 return {values,v,peak,doms,grade,band,safetyOn,unknown,d1,d2,d3,owners,w,total,econ:peak([19,20,21])>=2};
}

// Score profile: breadth, where the weight sits, how safety drives the reading, and what the numbers can and cannot say.
function shape(c){
 const n2=c.d2.length,n3=c.d3.length,n1=c.d1.length;
 // 2026-12-16: 확인된 응답이 하나도 없으면 무보고로 읽지 않는다(미상은 0이 아님).
 if(c.unknown.length>=25)return {name:'확인 응답 없음',lines:[{text:'확인된 응답이 없어 점수의 모양을 읽을 수 없습니다. 미상은 어려움이 없다는 뜻이 아니므로, 안전 문항부터 학생과 가까운 어른에게 확인해 다시 평가합니다.',ev:['E39']}]};
 const name=n2===0?(n1===0?'무보고 프로파일':'경미 분산형'):(n2>=6||n3>=5)?'전반 상승형':n2>=3?'다영역 복합형':n2===2?'이중 영역형':'단일 영역 집중형';
 const lines=[];
 if(n1)lines.push({text:'10개 생활영역 가운데 어려움이 보고된 영역은 '+n1+'개이고, 그중 주의 수준 이상이 '+n2+'개, 상승 수준 이상이 '+n3+'개입니다'+(n2?' ('+c.d2.map(d=>d.name).join(', ')+').':'.'),ev:[]});
 else lines.push({text:'확인된 모든 영역에서 어려움이 보고되지 않았습니다. 실제로 어려움이 적은 학생일 수도 있고 평가자가 학생의 생활을 볼 기회가 적었을 수도 있어, 무보고 자체를 안전의 근거로 쓰지 않고 정기 안부로 변화를 지켜봅니다.',ev:['E39']});
 const t=c.total||1,share=k=>c.w[k]/t;
 let weight='';
 if(c.total>0){
  if(share('env')+share('rel')>=0.45)weight='어려움의 무게가 학생 개인의 증상보다 돌봄·생계·주거·관계 같은 생활환경 쪽에 실려 있습니다. 이런 프로파일에서는 상담보다 환경을 채우는 서비스 연계가 '+(c.safetyOn?'안전 확인 다음의 ':'')+'첫 지렛대입니다.';
  else if(share('vic')>=0.4)weight='어려움의 무게가 다른 사람에게서 받은 피해(보호자·또래·온라인) 쪽에 실려 있습니다. 이런 프로파일에서는 학생의 행동을 바꾸는 것보다 피해를 멈추고 보호하는 일이 먼저입니다.';
  else if(share('int')+share('ext')>=0.45)weight=c.w.int&&c.w.ext?'어려움의 무게가 학생 개인의 정서 고통과 행동 문제 양쪽에 함께 실린 혼합형입니다. 행동만 다루는 대응으로는 유지 고리가 끊기지 않습니다.':c.w.int?'어려움의 무게가 학생 내면의 정서 고통(내재화) 쪽에 실려 있습니다. 겉으로 드러나는 문제가 적어 주변에서 놓치기 쉬운 양상입니다.':'어려움의 무게가 겉으로 드러나는 행동(외현화) 쪽에 실려 있습니다. 행동 뒤의 정서와 상황을 함께 사정해야 합니다.';
  else if(share('sch')>=0.4)weight='어려움의 무게가 출결·학습·학교 소속감 같은 학교 적응 쪽에 실려 있습니다. 학교 기능 저하는 다른 어려움의 결과로 나타나는 경우가 많아 원인 영역을 함께 찾습니다.';
  else weight='어려움이 개인·관계·환경 여러 층에 고르게 나뉘어 있어, 한 영역의 개입만으로 전체가 나아지기 어려운 구조입니다.';
  lines.push({text:weight,ev:['X11','E37']});
 }
 if(c.safetyOn)lines.push({text:n2<=2?'영역의 폭은 좁지만 안전 문항이 판단을 이끄는 응답입니다. 이런 경우 어려움이 보고된 영역 수가 적다는 이유로 대응 수준을 낮추지 않습니다.':'안전 신호와 여러 영역의 어려움이 함께 있어, 안전 확인과 복합 욕구 조정을 동시에 진행해야 하는 구조입니다.',ev:['E01','E33']});
 else if(n2>=3)lines.push({text:'어려움이 겹친 영역이 늘수록 결과가 누적적으로 나빠진다는 누적 위험 연구에 따라, 영역 하나하나의 수준보다 겹친 개수 자체를 개입 강도의 근거로 봅니다.',ev:['E33','E14']});
 lines.push({text:'OY-RALS는 또래 평균과 비교하는 규준(백분위)이 없는 기준참조형 척도입니다. 따라서 이 결과는 또래보다 높다는 뜻이 아니라, 각 수준의 기준 문장이 서술하는 상태가 평가자에게 관찰되거나 보고되었다는 뜻으로 읽습니다.',ev:['E41']});
 if(c.unknown.length)lines.push({text:'미상 '+c.unknown.length+'문항은 0으로 계산하지 않았고, 해당 영역의 수준은 확인된 문항만으로 읽었습니다.',ev:[]});
 return {name,lines};
}

// Each lens: ordered rules, the first three that fire are shown. Each line carries a focus key for convergence.
function clinical(c){
 const {v,peak}=c,out=[];
 if(v(7)>=1)out.push({focus:'safety',text:'자해·죽음 관련 신호가 보고되었습니다. 자살 관련 행동은 위험요인의 개수로 예측하기 어려워, 다른 영역의 높낮이와 별개로 현재의 생각·계획·수단 접근·과거 시도·보호요인을 구조화된 면담으로 직접 묻는 별도 경로로 다룹니다. 직접 묻는 것이 생각을 늘리지 않는다는 연구가 이 방식의 근거입니다. 국내 학교상담자 연구에서도 자해로 외로움이 풀리지 않을 때 자살시도로 이어질 수 있어, 자해만 보고된 경우에도 죽음에 대한 생각을 따로 묻습니다.',ev:['E03','E02','E04','K02','K01']});
 if(v(6)>=2||v(8)>=2){
  const both=v(6)>=2&&v(8)>=2,fn=peak(CL.sch)>=2;
  out.push({focus:'emotion',text:(both?'정서적 고통과 수면·불안 변화가 함께 보고되어 우울·불안 계열 내재화 증상의 양상을 보입니다. ':v(6)>=2?'정서적 고통이 보고되어 내재화 증상의 양상을 보입니다. ':'수면·불안·혼란 변화가 보고되었습니다. 신체 건강·생활환경 변화도 함께 살핍니다. ')+(fn?'출결·학습 같은 학교 기능 저하도 함께 보고되어, 증상이 일상 기능에 영향을 주는 단계로 읽히며 정신건강 전문기관 평가 연계가 필요한 수준입니다.':'아직 학교 기능 저하는 보고되지 않아, 학교 상담 안에서 표준화 척도로 증상 수준을 측정하며 경과를 봅니다.')+' 이 응답만으로 진단명을 붙이지 않습니다. 낙인 걱정이 학교 상담 도움 요청을 가로막는다는 국내 연구가 있어, 어른이 먼저 만남을 제안합니다.',ev:['X11','E42','E10','E11','K06']});
 }
 if(peak(CL.vic)>=2&&(peak(CL.int)>=2||v(7)>=1))out.push({focus:'trauma',text:'다른 사람에게서 받은 피해와 정서·안전 신호가 함께 보고되었습니다. 외상 정보에 기반한 접근에서는 증상을 학생의 성격 문제로 보지 않고 무슨 일이 있었는지에서 출발하며, 침습·회피·과각성 같은 외상 후 반응을 선별 도구로 따로 확인합니다. 국내 청소년 자료에서 폭력 피해 경험은 자살시도 가능성을 높였고 따돌림은 자존감을 거쳐 학교적응을 흔들어, 안전 확인과 함께 자존감 회복을 계획에 넣습니다.',ev:['E17','E15','E19','K16','K14','K04']});
 if(peak(CL.ext)>=2&&peak(CL.int)>=2)out.push({focus:'behavior',text:'공격·충동·위험행동과 정서적 고통이 함께 보고된 혼합형입니다. 청소년의 외현화 행동은 내재화 고통과 함께 나타나는 경우가 많아, 행동이 무엇을 피하거나 얻게 해 주는지(행동의 기능)를 함께 사정합니다. 학교폭력도 피해와 가해를 함께 겪는 유형이 있고 시간이 지나며 유형이 바뀌어, 행동한 학생이 겪은 피해를 같은 무게로 확인합니다.',ev:['X11','E40','K13']});
 else if(peak(CL.ext)>=2)out.push({focus:'behavior',text:'겉으로 드러나는 행동 문제가 중심인 양상입니다. 행동 위험은 점수 하나보다 행동 앞뒤의 상황·촉발요인·보호요인을 함께 볼 때 계획에 쓸 수 있어, 구조화된 전문가 판단 방식으로 맥락을 기록합니다. 정서적 고통이 보고되지 않은 점은 면담에서 한 번 더 살핍니다.',ev:['E40','X11']});
 if(v(13)>=2)out.push({focus:'substance',text:'물질 사용·건강 위해 행동이 보고되었습니다. 청소년 물질 사용 선별 도구로 사용 빈도와 위험 상황을 짧게 확인하고, 결과에 따라 간단한 개입이나 전문기관 의뢰로 이어 갑니다. 국내 청소년 자료에서 전자담배·약물 사용은 불안·자살생각과 함께 나타나, 사용 여부만 다루지 않고 마음 상태를 함께 묻습니다.',ev:['E25','K33','K32']});
 if(v(24)>=2&&(v(6)>=2||v(8)>=2))out.push({focus:'digital',text:'디지털 이용 조절 어려움과 정서·수면 변화가 함께 보고되었습니다. 이용 시간 자체와 정신건강의 관련은 작다는 연구가 많아, 시간보다 수면 지장과 감정 조절 수단으로 쓰이는지를 봅니다. 국내 연구에서 과의존은 우울·외로움·불안과 함께 나타나고 부모의 사용 습관이 자녀에게 이어지는 경향이 있어, 가족이 함께하는 시간을 늘리는 방법을 보호자와 함께 찾습니다.',ev:['E23','E24','K31','K30']});
 return out.length?out:[{text:'임상적 주의가 필요한 정서·행동 증상 신호는 두드러지게 보고되지 않았습니다. 정서 상태는 정기 안부 속에서 살피고, 변화가 보이면 표준화 선별 도구로 확인합니다.',ev:['E39']}];
}
function casework(c){
 const {v,peak}=c,out=[],sys=c.owners.map(o=>OWNER[o]).filter(Boolean);
 if(c.d2.length>=2)out.push({focus:'coord',text:'욕구가 '+c.d2.length+'개 생활영역에 걸쳐 있고 '+(sys.length>=2?sys.join(', ')+' 등 '+sys.length+'개 체계가':'여러 지원 주체가')+' 함께 관여해야 합니다. 욕구가 여러 체계에 걸치면 기관별로 따로 돕기보다 한 명의 사례관리자와 한 장의 공동 계획으로 움직이는 방식(래퍼라운드)이 효과가 있습니다. 2026년부터는 학생맞춤통합지원의 학교 안 협의와 교육지원청 학생맞춤통합지원센터가 학교 쪽 창구가 되므로, 복지관 계획과 학교 계획을 한 장으로 맞춥니다.',ev:['E38','E33','E37','K37','K36']});
 const env=c.total?(c.w.env+c.w.rel)/c.total:0;
 if(env>=0.45&&c.total>0)out.push({focus:'basic',text:'개인의 증상보다 돌봄·생계·주거 같은 환경 결핍이 더 크게 보고된 사례입니다. 환경 속의 인간 관점에서 '+(c.safetyOn?'안전 확인 다음의 ':'')+'첫 개입은 생활 기반을 채우는 서비스 연계이며, 기본 욕구가 채워져야 정서·학습 지원도 효과를 냅니다. 국내 아동종합실태조사에서도 아동 행복감의 계층 간 격차가 이어졌습니다.',ev:['E37','E32','K27','K28']});
 if(v(21)>=2||v(15)>=2)out.push({focus:'access',text:'필요한 지원이 있어도 비용이나 접근 문제로 이용하지 못하는 상태가 보고되었습니다. 자원이 없는 것이 아니라 이용 장벽의 문제이므로, 연계할 때 비용 지원·이동 동행·신청 대행을 함께 계획해야 연계가 실제 이용으로 이어집니다.',ev:['E37']});
 if(v(23)>=2)out.push({focus:'support',text:'믿을 어른과 실제 도움이 부족하다고 보고되었습니다. 비공식 지지가 얇은 학생은 공식 서비스만으로 지원이 이어지기 어려워, 사례관리자가 첫 신뢰 관계를 맡고 학생이 고른 어른 한 명을 정기 접촉자로 세우는 것이 계획의 중심입니다. 국내 중학생 자료에서도 교사와의 관계가 학업무기력을 거쳐 우울에 영향을 주었습니다.',ev:['E35','E34','K34']});
 const clear=c.doms.filter(d=>d.clear);
 if(!c.safetyOn&&clear.length&&out.length<3)out.push({text:'어려움이 보고되지 않은 영역('+clear.map(d=>d.name).join(', ')+')은 강점 관점에서 개입의 출발점 후보입니다. 보고 없음은 강점이 확인되었다는 뜻이 아니므로, 면담에서 실제 자원인지 확인한 뒤 계획에 넣습니다.',ev:['X16','E34']});
 return out.length?out:[{text:'어려움이 한두 영역에 한정되어 담당자 한 명 중심의 선별 지원으로 다룰 수 있는 범위입니다. 지원 효과를 2~4주 단위로 기록해 단계를 조정합니다.',ev:['E29','E39']}];
}
function family(c){
 const {v,peak}=c,out=[];
 if(v(1)>=1)out.push({focus:'protection',text:'보호자에 의한 위해 신호가 있어, 가족을 협력자로 초대하기 전에 아동의 안전을 먼저 확인합니다. 보호자와 학생은 따로 면담하고, 보호자에게 평가 내용을 알리는 시점은 신고·조사 절차를 해치지 않도록 보호기관과 상의해 정합니다. 반복 면담과 유도질문은 아동 진술의 정확성을 떨어뜨리므로 학교에서는 같은 이야기를 여러 번 묻지 않습니다.',ev:['E46','E16','K11']});
 if(v(2)>=2||v(16)>=2)out.push({focus:'caregap',text:'돌봄 공백이 보고되었습니다. 방임 여부는 보호자의 의도보다 아동에게 필요한 돌봄이 실제로 제공되는지로 보며, 빈곤·보호자 질병·장시간 노동에서 오는 공백과 보호 소홀을 구분해 생활 지원 경로와 신고 경로 가운데 맞는 길을 고릅니다. 정서적 방임은 판단 기준이 없어 놓치기 쉬우므로, 학생이 집에서 위로받거나 이야기할 사람이 있는지도 관찰한 사실로 기록합니다.'+(c.econ?' 경제적 어려움이 함께 보고되어, 경제 문항만으로 방임을 짐작하지 않고 돌봄이 비는 구체적 장면을 기록합니다.':''),ev:['#16','X01','K10']});
 if(v(17)>=2)out.push({focus:'stress',text:'가족관계·양육 스트레스가 보고되었습니다. 가족복지 관점에서는 보호자도 지원 대상입니다.'+(c.econ?' 생계 압박이 함께 보고되어, 가족 스트레스 모델이 설명하는 경로(경제적 압박 → 보호자 정서 소진 → 양육 일관성 저하 → 자녀의 정서·행동 어려움)를 사례회의에서 검토하고 보호자 상담과 생계 지원을 함께 엮습니다.':' 보호자의 양육 부담과 지지 자원을 따로 사정해 보호자 상담이나 양육 지원을 함께 연결합니다.'),ev:['X14']});
 if(v(18)>=2)out.push({focus:'carer',text:'가족돌봄 책임이 과중하게 보고되었습니다. 가족을 돌보는 청소년은 도움을 주는 사람으로 보여 지원 대상에서 빠지기 쉽고, 나이에 맞지 않는 책임(부모화)이 학업·휴식·또래 관계를 밀어냅니다. 학생에게 쉬라고 하기보다 학생 대신 돌볼 어른과 서비스를 먼저 연결해야 휴식이 생깁니다. 국내 연구에서 가족돌봄청년은 필요한 진료를 받지 못한 경험이 더 많았고 친구와 있을 때 가장 편안했어, 학생 본인의 진료와 또래 시간을 계획에 넣습니다.',ev:['E31','E44','#15','K25','K24']});
 const fam=c.doms[6],prot=c.doms[0];
 if(!out.length&&fam.clear&&prot.clear&&!c.safetyOn)out.push({text:'가족·돌봄과 보호 영역에서 어려움이 보고되지 않아, 가족을 지원의 협력 주체로 초대할 여지가 있습니다. 가족 회복탄력성 관점에서 가족이 이미 쓰고 있는 대처 방식과 믿음을 면담에서 확인해 계획에 반영합니다.',ev:['X15']});
 if(!out.length)out.push({text:fam.unk.length||prot.unk.length?'가족·보호 영역 일부가 미상이라, 가족 기능은 면담으로 확인한 뒤 해석합니다.':'가족 영역에서 두드러진 어려움은 보고되지 않았습니다. 보호자 면담은 학생이 동의한 범위 안에서 협력 요청으로 시작합니다.',ev:['X15','E36']});
 return out;
}
function law(c){
 const {v,peak}=c,out=[];
 if(v(1)>=1||v(2)>=2)out.push({focus:'protection',text:'학대가 의심되는 응답이 있습니다. 아동복지법은 아동학대를 신체적·정서적·성적 학대와 유기·방임으로 정의하고(제3조 제7호), 아동학대처벌법 제10조는 교직원을 신고의무자로 두어 확신이 아니라 의심만으로도 신고하도록 합니다. 경기도교육청 학교안전 업무매뉴얼은 신고처를 시·군·구 아동학대전담공무원이나 수사기관으로 안내하며, 교직원은 조사하지 않고 들은 말을 그대로 기록해 넘깁니다. 이 해석은 학대 여부를 판정하지 않습니다.',ev:['X01','X02','X03','V3']});
 if(v(3)>=2||v(4)>=2||v(5)>=2)out.push({focus:'peer',text:'학교폭력 피해·강요·가해와 관련된 응답이 있습니다. 학교폭력예방법 제20조는 학교폭력을 알게 된 사람의 신고 의무를 두며, 교육부 학교폭력 사안처리 가이드북의 절차(피해 학생 보호, 사안 접수·조사)는 이 평가의 점수와 따로 진행합니다. 단순 갈등과 폭력 사안은 사실관계로 구분해 기록합니다. 절차의 현행 기준은 교육부 2026년 학교폭력 사안처리 가이드북입니다.',ev:['X04','#13','K17']});
 if(v(25)>=1)out.push({focus:'exploit',text:'온라인 성적 요구·착취 관련 응답이 있습니다. 청소년성보호법은 성착취 목적의 대화·유인 자체를 처벌하고(제15조의2), 학교 같은 신고의무기관 종사자가 직무상 아동·청소년대상 성범죄를 알게 되면 수사기관에 신고하도록 합니다(제34조). 학생에게 사진이나 대화를 다시 보이게 하지 않고, 자료 보존은 수사기관 안내를 따릅니다.',ev:['X05','E45','E22']});
 if(v(7)>=1)out.push({focus:'safety',text:'자해·죽음 관련 신호가 있습니다. 자살예방법은 자살 위험이 높은 사람을 발견한 사람이 그 사람이 구조되도록 조치하게 하고(제3조 제2항), 자살예방센터·정신건강복지센터를 중심으로 사후관리를 잇습니다(제12조의2·제13조). 이에 따라 학교 위기 절차와 지역 정신건강복지센터로 연결합니다. 보호자 연락은 학생 안전에 필요한 범위에서 하되, 보호자가 위해의 원인으로 의심되면 보호기관과 먼저 상의합니다. 2026년 10월 발표된 제6차 자살예방기본계획도 자살위험군을 자살예방센터 등으로 발굴·연계하는 방향을 담고 있습니다.',ev:['X07','E12','K05']});
 if(v(18)>=2)out.push({focus:'carer',text:'가족돌봄 등 위기아동·청년 지원에 관한 법률(2026년 3월 시행)로 가족돌봄 아동·청소년의 발굴과 지원 연계가 법적 근거를 갖게 되었습니다. 세부 대상 연령과 지원 내용은 시행령과 지자체 안내에 따라 연결합니다.',ev:['E44','#15','K26']});
 if(peak([16,19,20,21])>=2)out.push({focus:'basic',text:'생활 기반 결핍이 보고되었습니다. 청소년복지 지원법은 위기청소년을 정의하고(제2조 제4호) 생활·학업·의료 등을 돕는 특별지원 근거를 둡니다(제14조). 긴급복지지원법은 소득 상실이나 가구 안의 방임·학대 같은 위기상황을 정하고(제2조), 교원이 직무 중 긴급지원대상자를 발견하면 시·군·구에 신고하도록 하며(제7조 제3항), 현장 확인 뒤 생계·의료·주거·교육지원을 먼저 합니다(제8조·제9조). 갑작스러운 생계·주거 위기는 이 경로로 함께 연결합니다.',ev:['X06','X10']});
 if(v(14)>=2||v(15)>=2)out.push({focus:'access',text:'학습 편의·서비스 접근 어려움이 보고되었습니다. 특수교육 대상자 선정 여부와 별개로 학교 안에서 설명·평가·보조 수단을 먼저 조정하고, 선정이나 보조공학 지원이 필요하면 특수교육법 절차를 밟습니다. 학교장이 진단·평가를 의뢰할 때는 보호자의 사전 동의가 필요하고(제14조 제3항), 선정 여부와 상담·가족·치료지원 같은 관련서비스는 특수교육지원센터의 진단·평가를 거쳐 정해집니다(제15조·제16조). 경계선지능처럼 특수교육 대상이 아닌 학습 어려움은 2024년 범부처 지원 대책에 따라 학교 학습지원으로 연결합니다.',ev:['E30','X09','K23']});
 if(c.d2.length>=2&&c.owners.length>=2)out.push({focus:'coord',text:'여러 영역의 어려움이 겹쳐 학생맞춤통합지원법(2026년 3월 시행)의 학교 내 협의 → 교육지원청 지원 → 지역사회 연계 절차로 논의할 대상입니다. 교육부 안내대로 판정 책임을 교사 한 명에게 두지 않고 학교 협의 자리에서 정합니다.',ev:['#10','#11','#12','K37','K35']});
 out.push({text:'기록과 공유: 건강·정신건강 정보는 개인정보 보호법 제23조의 민감정보에 해당해, 공유는 지원에 필요한 사람과 범위로 한정합니다. 학생의 의견은 유엔 아동권리협약 제12조에 따라 계획에 반영하고, 그 의견이 계획을 어떻게 바꿨는지 학생에게 알려 줍니다.',ev:['X08','E47','E36']});
 return out;
}
function develop(c){
 const {v,peak,band,grade}=c,out=[],teen=band==='mid'||band==='high',el=band==='el-low'||band==='el-high';
 const pre=grade?'':'학년 정보가 없어 일반 청소년기 기준으로 읽습니다. ';
 if(peak(CL.sch)>=2){
  if(grade==='중1'||grade==='초6'||grade==='고1')out.push({focus:'school',text:'학교급이 바뀌는 시기 전후에 출결·학습·소속감 어려움이 보고되었습니다. 단계-환경 적합성 연구는 자율과 관계 욕구가 커지는 시기에 통제가 늘고 교사와의 관계가 엷어지는 학교 환경이 학습 동기를 떨어뜨린다고 봅니다. 학생 탓보다 새 환경에서 관계 맺을 자리를 먼저 만듭니다.',ev:['S4','S2']});
  else if(el)out.push({focus:'school',text:'초등 시기의 결석과 학습 어려움은 학생 혼자 정한 일이 아닐 수 있어 보호자의 아침 돌봄과 함께 봅니다. 근면성이 자라는 시기에 반복된 학습 실패는 나는 못한다는 자기상으로 굳기 쉬워, 작은 성공 경험을 계획에 넣습니다.',ev:['S2','S1']});
  else out.push({focus:'school',text:pre+'청소년기의 학업 지속 부담은 진로 정체감 형성과 맞물려 있습니다. 결석을 줄이는 목표와 함께 학생이 학교에 남을 이유(관계·진로)를 찾는 대화를 합니다.',ev:['S2','E27']});
 }
 if(peak(CL.ext)>=2)out.push({focus:'behavior',text:el?'초등 시기의 충동·공격 행동은 자기조절 기술이 아직 자라는 중이라, 행동 기술을 가르치고 학교와 보호자가 같은 방식으로 반응하는 것이 우선입니다.':(pre&&!out.length?pre:'')+'청소년기는 보상과 또래 평가에 민감한 체계가 자기조절 체계보다 먼저 성숙해, 또래와 함께 있을 때 위험 감수가 커지는 시기입니다. 처벌만으로는 효과가 작아 감독·구조화된 활동·또래 맥락 조정을 함께 씁니다.',ev:el?['S1','S3']:['S5','S6']});
 if(peak([22,23])>=2)out.push({focus:'support',text:el?'믿을 어른과의 관계가 감정 조절의 바탕이 되는 시기라, 담임처럼 매일 보는 어른과의 짧은 정기 만남이 특히 중요합니다.':'또래 소속과 사회적 평가에 특히 민감한 시기라 고립은 정서 어려움으로 빠르게 번질 수 있습니다. 학생이 원하는 활동 하나로 소속 자리를 만드는 것이 발달적으로 효과가 큽니다.',ev:el?['S1','E34']:['S6','S2']});
 if(v(18)>=2)out.push({focus:'carer',text:'이 시기의 발달과업(학업·또래 관계·자기 탐색)이 놓일 자리를 돌봄 책임이 차지하고 있습니다. 가족돌봄청년 실태조사에서도 학업·진로 준비의 어려움이 함께 보고됩니다.',ev:['S12','S1']});
 if(v(24)>=2&&teen)out.push({focus:'digital',text:'디지털 공간은 이 시기 또래 관계의 주요 무대라, 사용 금지보다 잠·수업·만남에 지장을 주는 지점을 학생과 함께 조정합니다.',ev:['S10','S6']});
 return out.length?out:[{text:pre+'학년 발달과업 관점에서 두드러지게 벗어난 모습은 보고되지 않았습니다.',ev:['S1']}];
}
const RUN={clinical,casework,family,law,develop};

function convergence(lenses){
 const hits={};
 lenses.forEach(l=>l.all.forEach(x=>{if(x.focus){(hits[x.focus]=hits[x.focus]||new Set()).add(l.name)}}));
 return Object.keys(hits).filter(k=>hits[k].size>=2).sort((a,b)=>URGENT_FOCUS(b)-URGENT_FOCUS(a)||hits[b].size-hits[a].size||FOCUS_ORDER.indexOf(a)-FOCUS_ORDER.indexOf(b))
  .map(k=>({focus:k,label:FOCUS[k],lenses:[...hits[k]]}));
}
function protect(c){
 const frame='회복탄력성 연구가 꼽는 네 가지 보호 체계(돌보는 어른과의 관계, 스스로 해낼 수 있다는 유능감, 소속된 집단, 감정·행동 조절)';
 if(c.safetyOn)return {text:'안전 신호가 있어 응답 점수에서 강점을 짐작하지 않습니다. 안전을 확인한 뒤 '+frame+'를 면담에서 직접 확인합니다.',ev:['E34','#4','#5']};
 const clear=c.doms.filter(d=>d.clear).map(d=>d.name);
 return {text:(clear.length?'보고 없음 영역은 '+clear.join(', ')+'입니다. ':'')+'보고 없음은 어려움이 보고되지 않았다는 뜻이지 보호요인이 확인되었다는 뜻이 아니므로, '+frame+'를 면담에서 확인해 확인된 것만 계획의 자원으로 씁니다.',ev:['E34','X16']};
}
function assess(c){
 const {v,peak}=c,want=[];
 const add=(id,why)=>{if(!want.some(w=>w.id===id))want.push({id,why})};
 if(v(7)>=1){add('asq','자해·죽음 신호의 현재 위험을 짧게 선별');add('cssrs','생각·계획·행동의 심각도를 구조화해 확인')}
 if(v(6)>=2||v(8)>=2){add('phq','정서 고통의 증상 수준 측정');add('gad7','불안 증상 수준 측정')}
 if(peak(CL.vic)>=2&&(peak(CL.int)>=2||v(7)>=1))add('cries','피해 뒤 침습·회피 반응 선별');
 if(v(13)>=2)add('crafft','물질 사용 빈도와 위험 상황 선별');
 if(v(24)>=2)add('smart','디지털 이용의 조절 실패와 일상 지장 측정');
 if(v(10)>=2||v(14)>=2)add('basic','학습 결손 영역과 수준 확인');
 if(peak(CL.ext)>=2)add('sdq','행동·정서·또래 문제와 생활 지장을 함께 선별');
 if(v(18)>=2)add('maca','가족돌봄의 양과 그 영향 측정');
 if(peak([22,23])>=2)add('cyrm','개인·관계 차원의 회복 자원 확인');
 if(!want.length&&c.d2.length)add('sdq','강점과 어려움을 함께 보는 전반 선별');
 const SL=SLnow(),list=SL&&SL.SCALES?SL.SCALES:[];
 return want.map(w=>{const s=list.find(x=>x.id===w.id);return {id:w.id,name:s?(s.name||s.title):w.id,why:w.why}}).filter(x=>x.name!==x.id).slice(0,7);
}
function limits(c){
 const out=[
  {text:'기준참조형: 규준이 없어 또래 대비 위치(백분위)를 말할 수 없습니다.',ev:['E41']},
  {text:'단일 평가자: 응답은 한 평가자의 관찰과 전해 들은 내용에 기댑니다. 학생 자기보고나 보호자 보고와 다를 수 있고, 정보원 사이의 차이는 오류가 아니라 장면별 차이를 보여 주는 정보로 다룹니다.',ev:['X12']},
  {text:'수준 기준 문장과 평가자 사이 일치도는 아직 연구로 확인되지 않아, 경계에 놓인 응답은 면담 내용으로 보완합니다.',ev:['E41']},
  {text:'같은 어려움이 서로 다른 경로에서 생기고 같은 위험이 학생마다 다른 결과로 이어지므로, 응답 조합만으로 원인을 정하지 않고 면담으로 경로를 확인합니다.',ev:['X13']},
  {text:'이 결과는 최근 관찰 기간의 상태입니다. 위기 상황은 하루 사이에도 바뀌므로 재평가 시점을 정해 둡니다.',ev:['E39']}
 ];
 if(c.unknown.length)out.push({text:'미상 문항이 있어 해당 영역의 해석은 부분적입니다.',ev:[]});
 return out;
}
function build(p){
 if(!p||!Array.isArray(p.answers)||p.answers.length!==25)throw Error('CROSS_LENS_INPUT_INVALID');
 const c=ctx(p);
 const lenses=LENSES.map(L=>{const all=RUN[L.id](c);return {id:L.id,name:L.name,deck:L.deck,all,lines:all}});
 return {version:VERSION,checked:CHECKED,grade:c.grade,shape:shape(c),lenses,convergence:convergence(lenses),protect:protect(c),assess:assess(c),limits:limits(c),
  basis:'이 해석은 25문항 응답, 문항별 수준 기준 문장, 교차 패턴 규칙'+(c.grade?', 학년('+c.grade+')':'')+'에 기대며, 점수·CORE 판정·개입 수준은 바꾸지 않습니다. 각 해석 아래 버튼은 그 문장의 근거가 된 법령·지침·문헌으로 연결됩니다. 법령 조문은 '+CHECKED+' 확인 기준이며, 법적 판단은 관할 기관이 합니다.'};
}
const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function refs(ev){
 const r=(ev||[]).map(resolve).filter(Boolean);
 if(!r.length)return '';
 return '<p class="oxl-refs"><span class="oxl-refs-label">관련 근거</span>'+r.map(x=>'<a class="oxl-ref" href="'+esc(x.href)+'" target="_blank" rel="noopener noreferrer" title="'+esc(x.title)+'">'+esc(x.label)+' ↗</a>').join('')+'</p>';
}
const line=x=>'<li><p>'+esc(x.text)+'</p>'+refs(x.ev)+'</li>';
function shapeHtml(m){return '<p class="oxl-shape-name">'+esc(m.shape.name)+'</p><ul class="oxl-lines">'+m.shape.lines.map(line).join('')+'</ul>'}
function convHtml(m){
 return m.convergence.length?'<p class="odi-muted">여러 관점이 같은 지점을 가리킬수록 그 지점이 이 사례의 핵심 개입 대상입니다.</p><ul class="oxl-conv">'+m.convergence.map(x=>'<li><strong>'+esc(x.label)+'</strong> '+x.lenses.map(n=>'<span class="oxl-lens-chip">'+esc(n)+'</span>').join('')+'</li>').join('')+'</ul>'
  :'<p>두 관점 이상이 겹치는 지점은 없어, 영역별 지원으로 시작합니다.</p>';
}
// Full block for the scale report (02) and the print view.
function html(m,opts){
 const o=opts||{},h=o.heading||'h3';
 if(o.compact){
  return '<div class="oxl oxl-compact">'+(o.heading===false?'':'<'+h+'>다관점 교차 해석</'+h+'>')+convHtml(m)
   +m.lenses.map(l=>'<details class="oxl-lens"><summary><strong>'+esc(l.name)+'</strong> <span class="odi-muted">'+esc(l.deck)+'</span></summary><ul class="oxl-lines">'+l.lines.slice(0,2).map(line).join('')+'</ul></details>').join('')+'</div>';
 }
 return '<div class="oxl">'
  +'<section class="odi-sec oxl-sec oxl-s-conv"><'+h+'>관점 수렴</'+h+'>'+convHtml(m)+'</section>'
  +m.lenses.map(l=>'<section class="odi-sec oxl-sec oxl-s-'+l.id+'"><'+h+'>'+esc(l.name)+' 관점 <small class="odi-muted">'+esc(l.deck)+'</small></'+h+'><ul class="oxl-lines">'+l.lines.map(line).join('')+'</ul></section>').join('')
  +'<section class="odi-sec oxl-sec oxl-s-protect"><'+h+'>보호요인 확인 틀</'+h+'><ul class="oxl-lines">'+line(m.protect)+'</ul></section>'
  +(m.assess.length?'<section class="odi-sec oxl-sec oxl-s-assess"><'+h+'>추가 평가 권고</'+h+'><p class="odi-muted">선별·보조 평가 도구이며, 결과 해석과 진단은 자격을 갖춘 전문가가 합니다. 도구 배포처와 사용 조건은 척도 자료실에 있습니다.</p><ul class="oxl-lines">'+m.assess.map(a=>'<li><p><strong>'+esc(a.name)+'</strong> '+esc(a.why)+'</p></li>').join('')+'</ul></section>':'')
  +'<section class="odi-sec oxl-sec oxl-s-limits"><'+h+'>해석의 한계</'+h+'><ul class="oxl-lines">'+m.limits.map(line).join('')+'</ul></section>'
  +'<p class="odi-muted oxl-basis">'+esc(m.basis)+' <a href="'+REF+'#evidence-lens" target="_blank" rel="noopener noreferrer">근거 목록 전체 보기 ↗</a></p></div>';
}
const cite=ev=>{const r=(ev||[]).map(resolve).filter(Boolean);return r.length?' [근거: '+r.map(x=>x.label).join(', ')+']':''};
function shapeText(m){return [m.shape.name,...m.shape.lines.map(x=>'- '+x.text)]}
function text(m){
 const L=['관점 수렴',...(m.convergence.length?m.convergence.map(x=>'- '+x.label+': '+x.lenses.join(', ')):['- 두 관점 이상이 겹치는 지점은 없어, 영역별 지원으로 시작합니다.'])];
 m.lenses.forEach(l=>{L.push('▸ '+l.name+' 관점 ('+l.deck+')');l.lines.forEach(x=>L.push('  - '+x.text+cite(x.ev)))});
 L.push('▸ 보호요인 확인 틀','  - '+m.protect.text+cite(m.protect.ev));
 if(m.assess.length){L.push('▸ 추가 평가 권고 (선별·보조 도구, 해석은 자격을 갖춘 전문가)');m.assess.forEach(a=>L.push('  - '+a.name+': '+a.why))}
 L.push('▸ 해석의 한계',...m.limits.map(x=>'  - '+x.text+cite(x.ev)),m.basis);
 return L;
}
const api=Object.freeze({VERSION,CHECKED,SOURCES,KINDS,OLD,LENSES,FOCUS,build,resolve,html,shapeHtml,text,shapeText,refs});
if(node)module.exports=api;else root.OYCrossLens=api;
})(typeof window!=='undefined'?window:globalThis);
