/* OY-RALS 가계도·생태도(2026-12-23 지훈 "가계도 생태도 제대로 그려라").
   네모 상자를 선으로 잇던 관계도(relations-v88.js의 svg, 이전 버전 화면이 계속 씀)를 새 6단계 화면에서는
   사회복지 실무에서 쓰는 표준 표기법의 두 그림으로 나눠 그린다.
   - genogram: 세대별 가로줄(조부모 → 부모 → 대상 학생·형제자매). 남성 □, 여성 ○, 성별 확인 전 ◇, 대상 학생 이중선,
     부부선과 자녀선, 별거(/)·이혼(//), 사망(✕), 동거 가족을 감싸는 점선 테두리, 정보 없는 부모 자리는 흐린 점선.
   - ecomap: 가운데 큰 원(대상 학생·동거 가족), 위쪽 가족, 아래쪽 외부체계·사례 개입체계, 왼쪽 사정 정보, 오른쪽 강점·보호요인.
     관계는 강한 지지(굵은 실선)·보통(실선)·약함(점선)·갈등(빗금선)·단절(끊긴 선)·미확인(흐린 점선), 자원 흐름은 화살표.
   입력은 실무자가 화면에서 고른 관계명·연결 정도뿐이며 실명·서술 원문은 받지 않는다. 저장하지 않는다. 점수·판정은 쓰지도 바꾸지도 않는다. */
(function(root){'use strict';
const VERSION='1.0.0-20261223';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FONT="SUIT, 'Apple SD Gothic Neo', Pretendard, 'Noto Sans KR', 'Malgun Gothic', sans-serif";
const INK='#1f2d3d',SUB='#5b6b7d',MUTE='#8a97a8',LINE='#33475c';

/* 관계명 → 세대·성별·자리. 모르는 이름은 '기타 가족'(부모 세대 옆자리, 성별 확인 전). */
function classify(label){
 const t=String(label||'').replace(/\s+/g,'');
 const side=/^친|친가/.test(t)?'father':/^외|외가/.test(t)?'mother':'';
 if(/할아버지|조부(?!모)/.test(t))return {gen:0,sex:'M',role:'grand',side};
 if(/할머니|조모/.test(t))return {gen:0,sex:'F',role:'grand',side};
 if(/새어머니|계모|새엄마/.test(t))return {gen:1,sex:'F',role:'step',side:'father'};
 if(/새아버지|계부|새아빠/.test(t))return {gen:1,sex:'M',role:'step',side:'mother'};
 if(/^(친)?어머니$|^엄마$|^모$|^생모$/.test(t))return {gen:1,sex:'F',role:'mother'};
 if(/^(친)?아버지$|^아빠$|^부$|^생부$/.test(t))return {gen:1,sex:'M',role:'father'};
 if(/이모|외숙모/.test(t))return {gen:1,sex:'F',role:'kin',side:'mother'};
 if(/외삼촌/.test(t))return {gen:1,sex:'M',role:'kin',side:'mother'};
 if(/고모|작은어머니|큰어머니|숙모/.test(t))return {gen:1,sex:'F',role:'kin',side:'father'};
 if(/삼촌|큰아버지|작은아버지|숙부|고모부/.test(t))return {gen:1,sex:'M',role:'kin',side:'father'};
 if(/이모부/.test(t))return {gen:1,sex:'M',role:'kin',side:'mother'};
 if(/보호자|후견|위탁/.test(t))return {gen:1,sex:'U',role:'guardian'};
 if(/언니|누나/.test(t))return {gen:2,sex:'F',role:'sib',order:'old'};
 if(/오빠|형(?!제)/.test(t))return {gen:2,sex:'M',role:'sib',order:'old'};
 if(/여동생/.test(t))return {gen:2,sex:'F',role:'sib',order:'young'};
 if(/남동생/.test(t))return {gen:2,sex:'M',role:'sib',order:'young'};
 if(/동생/.test(t))return {gen:2,sex:'U',role:'sib',order:'young'};
 if(/형제|자매|남매/.test(t))return {gen:2,sex:'U',role:'sib',order:''};
 if(/사촌/.test(t))return {gen:2,sex:'U',role:'kin2'};
 return {gen:1,sex:'U',role:'kin',side:''};
}
const sexOf=n=>n.sex==='M'||n.sex==='F'||n.sex==='U'?n.sex:classify(n.label).sex;

/* 기호 한 개. x,y는 가운데. s는 한 변(지름). */
function symbol(x,y,sex,o){
 const s=o.s||44,h=s/2,dash=o.ghost?' stroke-dasharray="5 4"':'',stroke=o.ghost?'#b6c1cf':LINE,fill=o.ghost?'#ffffff':(o.fill||'#ffffff'),w=o.ghost?1.4:2;
 const one=(k)=>{const g=h+k;
  if(sex==='M')return '<rect x="'+(x-g)+'" y="'+(y-g)+'" width="'+(2*g)+'" height="'+(2*g)+'" fill="'+(k?'none':fill)+'" stroke="'+stroke+'" stroke-width="'+w+'"'+dash+'/>';
  if(sex==='F')return '<circle cx="'+x+'" cy="'+y+'" r="'+g+'" fill="'+(k?'none':fill)+'" stroke="'+stroke+'" stroke-width="'+w+'"'+dash+'/>';
  return '<path d="M'+x+' '+(y-g-2)+'L'+(x+g+2)+' '+y+'L'+x+' '+(y+g+2)+'L'+(x-g-2)+' '+y+'Z" fill="'+(k?'none':fill)+'" stroke="'+stroke+'" stroke-width="'+w+'"'+dash+'/>'};
 let out=one(0);
 if(o.target)out+=one(6);
 if(sex==='U'&&!o.ghost)out+='<text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" font-size="17" fill="'+MUTE+'">?</text>';
 if(o.dead)out+='<path d="M'+(x-h-6)+' '+(y-h-6)+'L'+(x+h+6)+' '+(y+h+6)+'M'+(x+h+6)+' '+(y-h-6)+'L'+(x-h-6)+' '+(y+h+6)+'" stroke="'+INK+'" stroke-width="2"/>';
 return out;
}
function label(x,y,lines,o){
 const op=o||{};let out='';lines.filter(Boolean).forEach((t,i)=>{out+='<text x="'+x+'" y="'+(y+i*17)+'" text-anchor="middle" font-size="'+(i?12.5:14.5)+'" font-weight="'+(i?400:700)+'" fill="'+(i?SUB:(op.ghost?MUTE:INK))+'">'+esc(t)+'</text>'});return out;
}
const cut=(t,n)=>{t=String(t||'');return t.length>n?t.slice(0,n-1)+'…':t};

/* 가계도. nodes: [{kind:'family',label,sex?,event?('사망'),cohabit,side?}], meta: {studentSex:'M'|'F'|'U', parents:'확인 전'|'혼인·함께 삶'|'별거'|'이혼'} */
function genogram(nodes,meta){
 const m=meta||{},fam=(nodes||[]).filter(n=>n&&n.kind==='family'&&String(n.label||'').trim()).slice(0,24);
 const W=960,G0=96,G1=262,G2=436,S=44;
 const parts={grand:[],father:null,mother:null,guardian:[],kin:[],step:[],old:[],young:[],sib:[],kin2:[]};
 fam.forEach((n,i)=>{const c=classify(n.label),rec={n,i,c,sex:sexOf(n)};
  if(c.role==='father'&&!parts.father)parts.father=rec;else if(c.role==='mother'&&!parts.mother)parts.mother=rec;
  else if(c.role==='grand')parts.grand.push(rec);else if(c.role==='guardian')parts.guardian.push(rec);
  else if(c.role==='step')parts.step.push(rec);else if(c.role==='sib')(c.order==='old'?parts.old:c.order==='young'?parts.young:parts.sib).push(rec);
  else if(c.role==='kin2')parts.kin2.push(rec);else parts.kin.push(rec)});
 const FX=370,MX=590,MID=(FX+MX)/2,lineY=G1+S/2+22,sibY=G2-S/2-26;
 const out=[],pos=[];/* pos: 동거 테두리용 [x,y,rec] */
 out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' 672" width="'+W+'" height="672" font-family="'+esc(FONT)+'" role="img" aria-label="가계도">');
 out.push('<rect width="'+W+'" height="672" fill="#ffffff"/>');
 out.push('<text x="28" y="40" font-size="22" font-weight="700" fill="'+INK+'">가계도</text><text x="112" y="40" font-size="13.5" fill="'+SUB+'">세대별 가족 구조 · 관계명만 씁니다 · 면담으로 확인해 고쳐 주세요</text>');
 [['조부모',G0],['부모',G1],['자녀',G2]].forEach(([t,y])=>out.push('<text x="28" y="'+(y+5)+'" font-size="12.5" fill="'+MUTE+'">'+t+' 세대</text>'));
 const dead=r=>r&&r.n.event==='사망';
 const nameLines=(r,extra)=>[cut(r.n.label,9),[r.n.cohabit?'동거':'',r.n.status==='실무자 확인'?'':'확인 전',extra].filter(Boolean).join(' · ')];
 /* 부모 자리(정보 없으면 흐린 점선) */
 const parent=(r,x,sex,role)=>{
  if(r){out.push(symbol(x,G1,sex,{s:S,dead:dead(r)}),label(x,G1+S/2+38,nameLines(r)));pos.push([x,G1,r])}
  else out.push(symbol(x,G1,sex,{s:S,ghost:1}),label(x,G1+S/2+38,[role+' (정보 없음)'],{ghost:1}));
 };
 parent(parts.father,FX,parts.father?parts.father.sex:'M','아버지');parent(parts.mother,MX,parts.mother?parts.mother.sex:'F','어머니');
 /* 부부선: 두 기호 아래에서 내려와 가로로 잇는다. 별거 /, 이혼 // */
 const rel=m.parents||'확인 전',ghostLine=!parts.father||!parts.mother;
 out.push('<path d="M'+FX+' '+(G1+S/2)+'V'+lineY+'H'+MX+'V'+(G1+S/2)+'" fill="none" stroke="'+(ghostLine?'#b6c1cf':LINE)+'" stroke-width="2"'+(ghostLine||rel==='확인 전'?' stroke-dasharray="6 4"':'')+'/>');
 if(rel==='별거'||rel==='이혼'){const n=rel==='이혼'?2:1;for(let k=0;k<n;k++){const x=MID-14+k*12;out.push('<path d="M'+(x-7)+' '+(lineY+11)+'L'+(x+7)+' '+(lineY-11)+'" stroke="'+INK+'" stroke-width="2.2"/>')}}
 out.push('<text x="'+(MID+(rel==='별거'||rel==='이혼'?18:0))+'" y="'+(lineY-8)+'" text-anchor="'+(rel==='별거'||rel==='이혼'?'start':'middle')+'" font-size="12" fill="'+SUB+'">'+esc(rel==='확인 전'?'부모 관계 확인 전':rel)+'</text>');
 /* 자녀선: 부부선 가운데에서 내려와 형제 줄로 */
 const kids=[...parts.old.map(r=>({r})),{target:1},...parts.young.map(r=>({r})),...parts.sib.map(r=>({r}))];
 const step=Math.min(150,Math.max(96,(W-200)/Math.max(1,kids.length))),ti=parts.old.length;
 let x0=MID-ti*step;const lo=Math.max(150,Math.min(x0,W-80-(kids.length-1)*step));
 kids.forEach((k,i)=>{k.x=lo+i*step});
 const tx=kids[ti].x,minX=Math.min(...kids.map(k=>k.x)),maxX=Math.max(...kids.map(k=>k.x));
 out.push('<path d="M'+MID+' '+lineY+'V'+sibY+'" stroke="'+LINE+'" stroke-width="2"/>');
 out.push('<path d="M'+Math.min(minX,MID)+' '+sibY+'H'+Math.max(maxX,MID)+'" stroke="'+LINE+'" stroke-width="2"/>');
 kids.forEach(k=>{out.push('<path d="M'+k.x+' '+sibY+'V'+(G2-S/2-(k.target?6:0))+'" stroke="'+LINE+'" stroke-width="2"/>');
  if(k.target){out.push(symbol(k.x,G2,m.studentSex||'U',{s:S,target:1,fill:'#eef3ff'}),label(k.x,G2+S/2+42,['대상 학생','(Ct)']));pos.push([k.x,G2,{n:{cohabit:true},target:1}])}
  else{out.push(symbol(k.x,G2,k.r.sex,{s:S,dead:dead(k.r)}),label(k.x,G2+S/2+38,nameLines(k.r,k.r.c.order==='old'?'손위':k.r.c.order==='young'?'손아래':'순서 확인')));pos.push([k.x,G2,k.r])}});
 /* 조부모: 쪽이 정해지면 그 부모 위에, 아니면 가운데. 부부로 묶고 그 부모에게 내려 잇는다. */
 const sideOf=r=>r.n.side||r.c.side||'';
 const bySide={father:[],mother:[],'':[]};parts.grand.forEach(r=>(bySide[sideOf(r)]||bySide['']).push(r));
 const pair=(list,cx,toX,unknown)=>{if(!list.length)return;
  const gm=list.filter(r=>r.sex!=='F'),gf=list.filter(r=>r.sex==='F'),row=[...gm.slice(0,1),...gf.slice(0,1)],rest=list.filter(r=>!row.includes(r));
  const xs=row.length===2?[cx-62,cx+62]:[cx];
  row.forEach((r,i)=>{const left=row.length===2?i===0:cx<MID,lx=xs[i]+(left?-30:30),nl=nameLines(r);
   out.push(symbol(xs[i],G0,r.sex,{s:40,dead:dead(r)}));
   nl.filter(Boolean).forEach((t,j)=>out.push('<text x="'+lx+'" y="'+(G0-2+j*17)+'" text-anchor="'+(left?'end':'start')+'" font-size="'+(j?12.5:14.5)+'" font-weight="'+(j?400:700)+'" fill="'+(j?SUB:INK)+'">'+esc(t)+'</text>'));
   pos.push([xs[i],G0,r])});
  const ly=G0+20+60;
  if(row.length===2)out.push('<path d="M'+xs[0]+' '+(G0+20)+'V'+(G0+20+8)+'H'+xs[1]+'V'+(G0+20)+'" fill="none" stroke="'+LINE+'" stroke-width="2"/>');
  const dx=row.length===2?cx:xs[0],dy=row.length===2?G0+28:G0+20;
  if(unknown)out.push('<path d="M'+dx+' '+dy+'V'+(G1-S/2-30)+'" stroke="#9fb0c4" stroke-width="1.6" stroke-dasharray="4 4"/><text x="'+(dx+8)+'" y="'+(G1-S/2-34)+'" font-size="11.5" fill="'+MUTE+'">어느 쪽 조부모인지 확인</text>');
  else out.push('<path d="M'+dx+' '+dy+'V'+(ly+10)+'H'+toX+'V'+(G1-S/2)+'" fill="none" stroke="'+LINE+'" stroke-width="2"/>');
  rest.forEach((r,i)=>{const x=cx+(row.length===2?124:70)+i*70;out.push(symbol(x,G0,r.sex,{s:34,dead:dead(r)}),label(x,G0+17+32,[cut(r.n.label,7)]));pos.push([x,G0,r])});
 };
 pair(bySide.father,FX-40,FX);pair(bySide.mother,MX+40,MX);pair(bySide[''],bySide.father.length||bySide.mother.length?(bySide.father.length?MX+40:FX-40):MID,MID,true);
 /* 보호자·친척·새부모: 부모 세대 바깥쪽. 연결 대상이 정해지면 그 부모에게, 아니면 학생에게 점선 */
 const outer=[...parts.step,...parts.guardian,...parts.kin,...parts.kin2];
 const L=[],R=[];outer.forEach(r=>{const sd=r.n.side||r.c.side;(sd==='father'?L:sd==='mother'?R:(L.length<=R.length?L:R)).push(r)});
 const place=(list,dir)=>list.forEach((r,i)=>{const x=dir<0?FX-150-i*112:MX+150+i*112,y=r.c.gen===2?G2:G1;if(x<70||x>W-60)return;
  out.push(symbol(x,y,r.sex,{s:40,dead:dead(r)}),label(x,y+20+36,nameLines(r,r.c.role==='guardian'?'보호':r.c.role==='step'?'재혼 가정':'')));pos.push([x,y,r]);
  const to=r.c.role==='guardian'?[tx,G2-S/2-8]:(r.n.side||r.c.side)==='father'?[FX-S/2,G1]:(r.n.side||r.c.side)==='mother'?[MX+S/2,G1]:[tx,G2-S/2-8];
  out.push(r.c.role==='guardian'?'<path d="M'+x+' '+(y+20+50)+'V'+G2+'H'+(tx-(dir<0?36:-36))+'" fill="none" stroke="#9fb0c4" stroke-width="1.6" stroke-dasharray="3 5"/><text x="'+(x+(dir<0?6:-6))+'" y="'+(G2-6)+'" text-anchor="'+(dir<0?'start':'end')+'" font-size="11.5" fill="'+MUTE+'">보호·양육</text>'
   :'<path d="M'+(x+(dir<0?20:-20))+' '+y+'L'+to[0]+' '+to[1]+'" stroke="#9fb0c4" stroke-width="1.6" stroke-dasharray="3 5"/>')});
 place(L,-1);place(R,1);
 /* 동거 테두리: 동거로 고른 사람과 대상 학생을 하나의 점선으로 감싼다(볼록 껍질).
    껍질 안에 동거가 아닌 사람이 들어가면 오해가 생기므로, 그때는 세대별로 붙어 있는 동거 묶음마다 따로 감싼다. */
 const co=pos.filter(([,,r])=>r&&r.n&&r.n.cohabit),others=pos.filter(([,,r])=>!(r&&r.n&&r.n.cohabit));
 const boxOf=([x,y,r])=>{const w=r&&r.target?44:y===G0?36:62;return [[x-w,y-40],[x+w,y-40],[x+w,y+(y===G2?86:y===G0?30:74)],[x-w,y+(y===G2?86:y===G0?30:74)]]};
 const hull=pts=>{pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];
  for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}
  for(const p of pts.slice().reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
  return lo.slice(0,-1).concat(up.slice(0,-1))};
 const inside=(poly,[x,y])=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
 const draw=poly=>out.push('<path d="M'+poly.map(p=>p[0].toFixed(0)+' '+p[1].toFixed(0)).join('L')+'Z" fill="none" stroke="#3b63d5" stroke-width="1.8" stroke-dasharray="8 6" stroke-linejoin="round"/>');
 if(co.length>1){
  const H1=hull(co.flatMap(boxOf));
  if(!others.some(p=>inside(H1,p))){draw(H1);const top=H1.reduce((a,b)=>b[1]<a[1]||(b[1]===a[1]&&b[0]>a[0])?b:a);out.push('<text x="'+(top[0]+6)+'" y="'+(top[1]+14)+'" font-size="12" fill="#3b63d5">동거</text>')}
  else{[...new Set(co.map(p=>p[1]))].forEach(y=>{const row=pos.filter(p=>p[1]===y).sort((a,b)=>a[0]-b[0]);let run=[];
    const flush=()=>{if(run.length){draw(hull(run.flatMap(boxOf)));run=[]}};
    row.forEach(p=>{if(p[2]&&p[2].n&&p[2].n.cohabit)run.push(p);else flush()});flush()});
   out.push('<text x="'+(W-30)+'" y="40" text-anchor="end" font-size="12" fill="#3b63d5">점선 테두리 = 동거(세대별로 나눠 표시)</text>')}}
 /* 범례 */
 const ly=612;out.push('<line x1="24" y1="'+(ly-22)+'" x2="'+(W-24)+'" y2="'+(ly-22)+'" stroke="#e1e6ee"/>');
 let lx=30;const item=(svg,t,w)=>{out.push(svg(lx),'<text x="'+(lx+30)+'" y="'+(ly+5)+'" font-size="12.5" fill="'+SUB+'">'+t+'</text>');lx+=w};
 item(x=>symbol(x+10,ly,'M',{s:18}),'남성',72);item(x=>symbol(x+10,ly,'F',{s:18}),'여성',72);item(x=>'<path d="M'+(x+10)+' '+(ly-11)+'L'+(x+21)+' '+ly+'L'+(x+10)+' '+(ly+11)+'L'+(x-1)+' '+ly+'Z" fill="#fff" stroke="'+LINE+'" stroke-width="1.6"/>','성별 확인 전',112);
 item(x=>'<rect x="'+(x+2)+'" y="'+(ly-8)+'" width="16" height="16" fill="#fff" stroke="'+LINE+'" stroke-width="1.6"/><rect x="'+(x-2)+'" y="'+(ly-12)+'" width="24" height="24" fill="none" stroke="'+LINE+'" stroke-width="1.6"/>','대상 학생',96);
 item(x=>'<path d="M'+x+' '+(ly-9)+'L'+(x+20)+' '+(ly+9)+'M'+(x+20)+' '+(ly-9)+'L'+x+' '+(ly+9)+'" stroke="'+INK+'" stroke-width="2"/>','사망',72);
 item(x=>'<path d="M'+(x-2)+' '+ly+'H'+(x+24)+'M'+(x+8)+' '+(ly+8)+'L'+(x+14)+' '+(ly-8)+'" stroke="'+INK+'" stroke-width="1.8"/>','별거',72);
 item(x=>'<path d="M'+(x-2)+' '+ly+'H'+(x+24)+'M'+(x+4)+' '+(ly+8)+'L'+(x+10)+' '+(ly-8)+'M'+(x+12)+' '+(ly+8)+'L'+(x+18)+' '+(ly-8)+'" stroke="'+INK+'" stroke-width="1.8"/>','이혼',72);
 item(x=>'<rect x="'+(x-2)+'" y="'+(ly-10)+'" width="26" height="20" rx="4" fill="none" stroke="#3b63d5" stroke-width="1.6" stroke-dasharray="5 4"/>','동거 가족',96);
 item(x=>symbol(x+10,ly,'M',{s:18,ghost:1}),'정보 없음',96);
 out.push('<text x="30" y="'+(ly+38)+'" font-size="12" fill="'+MUTE+'">OY-RALS · 관계명만 쓰고 이름·서술기록은 넣지 않습니다 · 혼인·친생 관계는 실무자가 확인한 것만 확정합니다</text>');
 out.push('</svg>');return out.join('');
}

/* 생태도의 관계선 모양 */
const STYLE={
 '강한 지지':{w:5.5,c:'#2f5bb7'},'보통 지지':{w:2.6,c:'#2f5bb7'},'약한 지지':{w:2,c:'#2f5bb7',dash:'8 6'},
 '갈등':{w:2.2,c:'#c0392b',hatch:1},'단절':{w:2,c:'#8a97a8',cut:1},'미확인':{w:1.6,c:'#a5b1c2',dash:'2 5'}};
function relLine(a,b,strength,flow){
 const st=STYLE[strength]||STYLE['미확인'],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
 const p1=[a[0]+ux*a[2],a[1]+uy*a[2]],p2=[b[0]-ux*b[2],b[1]-uy*b[2]];
 const me=flow==='in'||flow==='both'?' marker-start="url(#oge-arrow)"':'',ms=flow==='out'||flow==='both'?' marker-end="url(#oge-arrow)"':'';
 let out='';
 if(st.cut){const mx=(p1[0]+p2[0])/2,my=(p1[1]+p2[1])/2,g=9;
  out+='<line x1="'+p1[0].toFixed(1)+'" y1="'+p1[1].toFixed(1)+'" x2="'+(mx-ux*g).toFixed(1)+'" y2="'+(my-uy*g).toFixed(1)+'" stroke="'+st.c+'" stroke-width="'+st.w+'"'+me+'/>'
   +'<line x1="'+(mx+ux*g).toFixed(1)+'" y1="'+(my+uy*g).toFixed(1)+'" x2="'+p2[0].toFixed(1)+'" y2="'+p2[1].toFixed(1)+'" stroke="'+st.c+'" stroke-width="'+st.w+'"'+ms+'/>';
  [-g,g].forEach(o=>{const cx=mx+ux*o,cy=my+uy*o;out+='<line x1="'+(cx-uy*9).toFixed(1)+'" y1="'+(cy+ux*9).toFixed(1)+'" x2="'+(cx+uy*9).toFixed(1)+'" y2="'+(cy-ux*9).toFixed(1)+'" stroke="'+st.c+'" stroke-width="2.2"/>'});return out}
 out+='<line x1="'+p1[0].toFixed(1)+'" y1="'+p1[1].toFixed(1)+'" x2="'+p2[0].toFixed(1)+'" y2="'+p2[1].toFixed(1)+'" stroke="'+st.c+'" stroke-width="'+st.w+'"'+(st.dash?' stroke-dasharray="'+st.dash+'"':'')+me+ms+'/>';
 if(st.hatch){const L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]);for(let t=16;t<L-12;t+=14){const cx=p1[0]+ux*t,cy=p1[1]+uy*t;out+='<line x1="'+(cx-uy*7+ux*3).toFixed(1)+'" y1="'+(cy+ux*7+uy*3).toFixed(1)+'" x2="'+(cx+uy*7-ux*3).toFixed(1)+'" y2="'+(cy-ux*7-uy*3).toFixed(1)+'" stroke="'+st.c+'" stroke-width="1.8"/>'}}
 return out;
}
function recLine(a,b,color){const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
 return '<line x1="'+(a[0]+ux*a[2]).toFixed(1)+'" y1="'+(a[1]+uy*a[2]).toFixed(1)+'" x2="'+(b[0]-ux*b[2]).toFixed(1)+'" y2="'+(b[1]-uy*b[2]).toFixed(1)+'" stroke="'+color+'" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="1 6" stroke-linecap="round"/>'}
function lines3(t,n){const out=[];t=String(t||'');while(t&&out.length<3){out.push(t.slice(0,n));t=t.slice(n)}if(t)out[2]=out[2].slice(0,n-1)+'…';return out}
function wrap(t,n){t=String(t||'');if(t.length<=n)return [t];const cut=t.lastIndexOf(' ',n)>2?t.lastIndexOf(' ',n):n;return [t.slice(0,cut).trim(),cut2(t.slice(cut).trim(),n)]}
const cut2=(t,n)=>t.length>n?t.slice(0,n-1)+'…':t;
/* 생태도 위쪽 가족 순서(왼쪽→오른쪽): 손위 형제, 아버지 쪽, 조부모, 어머니 쪽, 보호자·기타, 손아래 형제 */
function famOrder(n){const c=classify(n.label),sd=n.side||c.side;
 if(c.role==='sib')return c.order==='old'?0:c.order==='young'?9:8;
 if(c.role==='father')return 2;if(c.role==='mother')return 6;
 if(c.role==='grand')return sd==='father'?3:sd==='mother'?5:4;
 if(c.role==='step'||c.role==='kin')return sd==='father'?1:sd==='mother'?7:7.5;
 return 7.5}
/* 외부체계 영역별 색(2026-12-23 지훈 "외부체계는 기관별 영역별로 색"). 이름으로 영역을 정하고, 모르면 화면의 구분(sector)으로. */
const CATS=[
 {k:'school',t:'학교·교육',fill:'#e4f5ea',stroke:'#2e8b57',re:/학교|담임|교사|Wee|위센터|교육지원청|교육복지|학맞통|학생맞춤|대안교육|학교밖/},
 {k:'protect',t:'보호·안전',fill:'#fde9e6',stroke:'#c0392b',re:/아동보호|학대|경찰|112|해바라기|성폭력|가정폭력|쉼터|보호기관|법률|피해/},
 {k:'health',t:'보건·정신건강',fill:'#e0f3f4',stroke:'#1f8a92',re:/정신건강|보건소|병원|의원|의료|치료|자살예방|중독|마인드케어|발달센터|심리발달/},
 {k:'counsel',t:'상담',fill:'#e6eefc',stroke:'#3b63d5',re:/상담|1388|청소년상담복지|가족센터|건강가정/},
 {k:'admin',t:'행정·공공',fill:'#fdf1dc',stroke:'#c98a1b',re:/행정복지센터|주민센터|시청|구청|희망복지|통합사례관리|고용|공공/},
 {k:'welfare',t:'복지기관',fill:'#efe8fb',stroke:'#7b52c7',re:/복지관|지역아동센터|드림스타트|아동센터|그룹홈|복지센터|청소년수련|청소년문화|돌봄|다함께/},
 {k:'community',t:'지역사회·민간',fill:'#fbeef4',stroke:'#b4547f',re:/친구|또래|종교|교회|성당|절|동아리|멘토|이웃|봉사|후원|민간|단체/}];
const OTHER={k:'other',t:'기타',fill:'#f1f4f8',stroke:'#7b8a9c'};
function category(n){const t=String(n&&n.label||'');for(const c of CATS)if(c.re.test(t))return c;
 const sec=n&&n.sector||'';return sec==='학교'?CATS[0]:sec==='공공기관'?CATS[5]:sec==='복지기관'?CATS[4]:sec==='비공식 지지인'?CATS[6]:OTHER}
const CAT_ORDER=['school','counsel','welfare','admin','health','protect','community','other'];
const FILL={family:'#fff4e8'};
/* 생태도. info: {concerns:[영역 이름], strengths:[강점 이름]} — 화면이 판정 모델에서 뽑아 넘긴다(점수·서술 원문 없음). */
function ecomap(nodes,meta,info){
 const list=(nodes||[]).filter(n=>n&&String(n.label||'').trim()).slice(0,24),fam=list.filter(n=>n.kind==='family').map((n,i)=>({n,i,k:famOrder(n)})).sort((a,b)=>a.k-b.k||a.i-b.i).map(x=>x.n),svc=list.filter(n=>n.kind!=='family')
  .slice(0,12);
 const rec=((info&&info.recommend)||[]).filter(r=>r&&r.label&&!list.some(n=>n.label===r.label)).slice(0,5).map(r=>({...r,kind:'service',rec:true}));
 const byCat=a=>a.map((n,i)=>({n,i,k:CAT_ORDER.indexOf(category(n).k)})).sort((a,b)=>a.k-b.k||a.i-b.i).map(x=>x.n);
 /* 실제 연결된 외부체계는 안쪽 줄, 추천 기관(연결 전)은 바깥 줄 */
 const ext=[...byCat(svc),...byCat(rec)];
 const W=960,H=1010,CX=480,CY=392,RC=96,inf=info||{};
 const out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" font-family="'+esc(FONT)+'" role="img" aria-label="생태도">',
  '<defs><marker id="oge-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="15" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#2f5bb7"/></marker></defs>',
  '<rect width="'+W+'" height="'+H+'" fill="#ffffff"/>',
  '<text x="28" y="40" font-size="22" font-weight="700" fill="'+INK+'">생태도</text><text x="112" y="40" font-size="13.5" fill="'+SUB+'">대상 학생과 가족·외부체계의 관계와 자원 흐름 · 면담으로 확인해 고쳐 주세요</text>',
  '<text x="'+CX+'" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="'+MUTE+'">가족관계</text>',
  '<text x="'+CX+'" y="'+(H-150)+'" text-anchor="middle" font-size="13" font-weight="700" fill="'+MUTE+'">외부체계 · 사례 개입체계</text>'];
 const arc=(items,a0,a1,rx,ry)=>items.map((n,i)=>{const a=items.length===1?(a0+a1)/2:a0+(a1-a0)*i/(items.length-1),r=a*Math.PI/180;return [CX+rx*Math.cos(r),CY+ry*Math.sin(r)]});
 const famR=fam.length>6?38:44,svcR=svc.length>8?42:svc.length>6?48:54,recR=44;
 const fp=arc(fam,fam.length>4?208:222,fam.length>4?332:318,330,258),sp=[...arc(svc,svc.length>5?18:34,svc.length>5?162:146,350,250),...arc(rec,rec.length>3?44:62,rec.length>3?136:118,410,372)];
 /* 선 먼저(원이 선 위에 오도록) */
 const center=[CX,CY,RC];
 fam.forEach((n,i)=>out.push(relLine(center,[fp[i][0],fp[i][1],famR],n.strength||'미확인',n.flow||'')));
 ext.forEach((n,i)=>out.push(n.rec?recLine(center,[sp[i][0],sp[i][1],recR],category(n).stroke):relLine(center,[sp[i][0],sp[i][1],svcR],n.strength||'미확인',n.flow||'')));
 /* 가운데 원: 대상 학생 + 동거 가족 */
 const co=fam.filter(n=>n.cohabit).map(n=>n.label);
 out.push('<circle cx="'+CX+'" cy="'+CY+'" r="'+RC+'" fill="#eef3ff" stroke="'+LINE+'" stroke-width="2.4"/><circle cx="'+CX+'" cy="'+CY+'" r="'+(RC-7)+'" fill="none" stroke="'+LINE+'" stroke-width="1.2"/>');
 out.push('<text x="'+CX+'" y="'+(CY-(co.length?14:2))+'" text-anchor="middle" font-size="20" font-weight="700" fill="'+INK+'">대상 학생</text><text x="'+CX+'" y="'+(CY+(co.length?8:22))+'" text-anchor="middle" font-size="13" fill="'+SUB+'">(Ct)</text>');
 if(co.length){const t='동거: '+co.join('·');wrap(t,11).forEach((l,i)=>out.push('<text x="'+CX+'" y="'+(CY+34+i*16)+'" text-anchor="middle" font-size="12.5" fill="#3b63d5">'+esc(l)+'</text>'))}
 /* 가족 원 */
 fam.forEach((n,i)=>{const [x,y]=fp[i],sx=sexOf(n),mark=sx==='M'?'□':sx==='F'?'○':'◇';
  out.push('<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+famR+'" fill="'+FILL.family+'" stroke="'+LINE+'" stroke-width="1.6"'+(n.status==='실무자 확인'?'':' stroke-dasharray="5 4"')+'/>');
  wrap(n.label,6).forEach((l,j,arr)=>out.push('<text x="'+x.toFixed(1)+'" y="'+(y-(arr.length-1)*8+4+j*16).toFixed(1)+'" text-anchor="middle" font-size="14" font-weight="700" fill="'+INK+'">'+esc(l)+'</text>'));
  out.push('<text x="'+x.toFixed(1)+'" y="'+(y+famR-9).toFixed(1)+'" text-anchor="middle" font-size="11" fill="'+SUB+'">'+mark+(n.event==='사망'?' 사망':n.cohabit?' 동거':'')+'</text>')});
 /* 외부체계 원 */
 const usedCats=[],svcR0=svcR;
 ext.forEach((n,i)=>{const [x,y]=sp[i],c=category(n),svcR=n.rec?recR:svcR0;if(!usedCats.includes(c))usedCats.push(c);
  out.push('<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+svcR+'" fill="'+(n.rec?'#ffffff':c.fill)+'" stroke="'+c.stroke+'" stroke-width="'+(n.rec?2:1.8)+'"'+(n.rec?' stroke-dasharray="3 4"':n.status==='실무자 확인'?'':' stroke-dasharray="6 4"')+'/>');
  if(n.rec)out.push('<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(svcR-5)+'" fill="'+c.fill+'" fill-opacity=".55" stroke="none"/>');
  const fs=svcR<46?12:13,lines=lines3(String(n.label).replace(/^오산시\s?/,''),svcR<46?6:7);lines.forEach((l,j)=>out.push('<text x="'+x.toFixed(1)+'" y="'+(y-(lines.length-1)*7.5-4+j*15).toFixed(1)+'" text-anchor="middle" font-size="'+fs+'" font-weight="700" fill="'+INK+'">'+esc(l)+'</text>'));
  out.push('<text x="'+x.toFixed(1)+'" y="'+(y+svcR-11).toFixed(1)+'" text-anchor="middle" font-size="11" font-weight="'+(n.rec?700:400)+'" fill="'+c.stroke+'">'+esc(n.rec?'추천':c.t)+'</text>')});
 if(!list.length)out.push('<text x="'+CX+'" y="'+(CY+RC+60)+'" text-anchor="middle" font-size="14" fill="'+MUTE+'">아직 그림에 넣은 가족·기관이 없습니다. 오른쪽에서 더해 주세요.</text>');
 /* 왼쪽·오른쪽 사정 정보 */
 const box=(x,title,items,empty,tone)=>{const rows=(items||[]).slice(0,4),h=42+Math.max(1,rows.length)*38;
  out.push('<rect x="'+x+'" y="'+(CY-h/2)+'" width="170" height="'+h+'" rx="12" fill="'+(tone==='warn'?'#fff6f2':'#f2fbf6')+'" stroke="'+(tone==='warn'?'#f1c8b6':'#bfe3cd')+'"/>',
   '<text x="'+(x+14)+'" y="'+(CY-h/2+26)+'" font-size="13" font-weight="700" fill="'+(tone==='warn'?'#a8431f':'#1d7a4a')+'">'+esc(title)+'</text>');
  if(!rows.length)out.push('<text x="'+(x+14)+'" y="'+(CY-h/2+56)+'" font-size="12" fill="'+MUTE+'">'+esc(empty)+'</text>');
  rows.forEach((t,i)=>wrap(t,10).forEach((l,j)=>out.push('<text x="'+(x+(j?24:14))+'" y="'+(CY-h/2+56+i*38+j*15)+'" font-size="12.5" fill="'+INK+'">'+(j?'':'· ')+esc(l)+'</text>')))};
 box(18,'사정 정보 · 주요 어려움',inf.concerns,'평가 결과에서 채워집니다','warn');box(W-188,'강점 · 보호요인',inf.strengths,'강점 평정 전','ok');
 /* 범례 */
 const ly=H-106;out.push('<line x1="24" y1="'+(ly-26)+'" x2="'+(W-24)+'" y2="'+(ly-26)+'" stroke="#e1e6ee"/>');
 let lx=30;const sample=(k,t,w)=>{out.push(relLine([lx-40,ly,40],[lx+40+40,ly,40],k,''),'<text x="'+(lx+48)+'" y="'+(ly+5)+'" font-size="12.5" fill="'+SUB+'">'+t+'</text>');lx+=w};
 sample('강한 지지','강한 관계',128);sample('보통 지지','보통',92);sample('약한 지지','약한 관계',128);sample('갈등','갈등·스트레스',150);sample('단절','단절',90);sample('미확인','미확인',100);
 out.push('<line x1="'+(lx-2)+'" y1="'+ly+'" x2="'+(lx+38)+'" y2="'+ly+'" stroke="#2f5bb7" stroke-width="2.4" marker-end="url(#oge-arrow)"/><text x="'+(lx+46)+'" y="'+(ly+5)+'" font-size="12.5" fill="'+SUB+'">자원 흐름</text>');
 let cx2=30;const cy2=ly+32;
 usedCats.forEach(c=>{out.push('<circle cx="'+(cx2+8)+'" cy="'+cy2+'" r="8" fill="'+c.fill+'" stroke="'+c.stroke+'" stroke-width="1.8"/><text x="'+(cx2+22)+'" y="'+(cy2+4.5)+'" font-size="12.5" fill="'+SUB+'">'+esc(c.t)+'</text>');cx2+=34+c.t.length*12.5});
 if(rec.length){out.push('<circle cx="'+(cx2+8)+'" cy="'+cy2+'" r="8" fill="#fff" stroke="'+MUTE+'" stroke-width="1.8" stroke-dasharray="3 3"/><text x="'+(cx2+22)+'" y="'+(cy2+4.5)+'" font-size="12.5" fill="'+SUB+'">추천 기관(연결 전)</text>')}
 if(rec.length&&inf.dongNote)out.push('<text x="'+(W-28)+'" y="'+(H-150)+'" text-anchor="end" font-size="12" fill="'+MUTE+'">'+esc(inf.dongNote)+'</text>');
 out.push('<text x="30" y="'+(ly+62)+'" font-size="12" fill="'+MUTE+'">점선 원 = 실무자 확인 전 · 가운데 원 = 대상 학생과 동거 가족 · OY-RALS · 관계명만 쓰고 이름·서술기록은 넣지 않습니다</text>');
 out.push('</svg>');return out.join('');
}
const api=Object.freeze({VERSION,classify,category,CATS,genogram,ecomap,STRENGTHS:Object.keys(STYLE)});
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.OYGenoEco=api;
})(typeof window!=='undefined'?window:globalThis);
