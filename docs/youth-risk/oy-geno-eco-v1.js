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
/* 2026-12-23 지훈 "선을 좀 곡선으로": 꺾이는 선은 모서리를 둥글게(r), 닫힌 테두리도 둥근 모서리로 그린다. pts=[[x,y],...] */
const f1=n=>Math.round(n*10)/10;
function roundPath(pts,r,closed){
 const P=pts.filter((p,i)=>!i||p[0]!==pts[i-1][0]||p[1]!==pts[i-1][1]);if(P.length<2)return '';
 const n=P.length,at=i=>P[(i+n)%n];let d='';
 const corner=(i)=>{const a=at(i-1),b=at(i),c=at(i+1),l1=Math.hypot(b[0]-a[0],b[1]-a[1])||1,l2=Math.hypot(c[0]-b[0],c[1]-b[1])||1,k=Math.min(r,l1/2,l2/2);
  return [[b[0]+(a[0]-b[0])*k/l1,b[1]+(a[1]-b[1])*k/l1],b,[b[0]+(c[0]-b[0])*k/l2,b[1]+(c[1]-b[1])*k/l2]]};
 if(!closed){d='M'+f1(P[0][0])+' '+f1(P[0][1]);for(let i=1;i<n-1;i++){const [s1,b,e]=corner(i);d+='L'+f1(s1[0])+' '+f1(s1[1])+'Q'+f1(b[0])+' '+f1(b[1])+' '+f1(e[0])+' '+f1(e[1])}d+='L'+f1(P[n-1][0])+' '+f1(P[n-1][1]);return d}
 const c0=corner(0);d='M'+f1(c0[2][0])+' '+f1(c0[2][1]);for(let i=1;i<=n;i++){const [s1,b,e]=corner(i);d+='L'+f1(s1[0])+' '+f1(s1[1])+'Q'+f1(b[0])+' '+f1(b[1])+' '+f1(e[0])+' '+f1(e[1])}return d+'Z';
}
/* 두 점 사이를 부드럽게 휘는 곡선(이차 베지어). bend는 길이 대비 휨 정도(+/-로 방향). */
function curve(a,b,bend){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,k=bend*L;
 return {c:[mx-dy/L*k,my+dx/L*k],d:'M'+f1(a[0])+' '+f1(a[1])+'Q'+f1(mx-dy/L*k)+' '+f1(my+dx/L*k)+' '+f1(b[0])+' '+f1(b[1])}}
const qAt=(a,c,b,t)=>[(1-t)*(1-t)*a[0]+2*(1-t)*t*c[0]+t*t*b[0],(1-t)*(1-t)*a[1]+2*(1-t)*t*c[1]+t*t*b[1]];
const qTan=(a,c,b,t)=>{const x=2*(1-t)*(c[0]-a[0])+2*t*(b[0]-c[0]),y=2*(1-t)*(c[1]-a[1])+2*t*(b[1]-c[1]),L=Math.hypot(x,y)||1;return [x/L,y/L]};

/* 가계도. nodes: [{kind:'family',label,sex?,event?('사망'),cohabit,side?}], meta: {studentSex:'M'|'F'|'U', parents:'확인 전'|'혼인·함께 삶'|'별거'|'이혼'} */
function genogram(nodes,meta){
 const m=meta||{},fam=(nodes||[]).filter(n=>n&&n.kind==='family'&&String(n.label||'').trim()).slice(0,24);
 /* 2026-12-23 지훈 "가계도 중심선도 제대로": 표준 가계도 선 규칙
    · 혼인선 정가운데에서 자녀선이 곧게 내려와 형제 가로선의 정가운데에 닿는다(형제 줄은 혼인선 가운데를 중심으로 배치).
    · 조부모는 부부로 그 자녀(부모) 바로 위에 두고, 조부모 혼인선 가운데에서 부모 기호 위 가운데로 곧게 내려온다. 한 분만 있으면 배우자 자리를 흐린 점선으로.
    · 별거 / · 이혼 // 은 자녀선과 겹치지 않게 혼인선 왼쪽 구간 가운데에.
    · 동거 테두리는 세대마다 가로로 감싸고 세대 사이는 곧게 이어 붙인 둥근 모서리 테두리(선과 비스듬히 겹치지 않음).
    · 기호 크기(44)와 이름 위치(기호 아래 가운데)는 모든 세대가 같다. 꺾이는 선은 모서리를 둥글게. */
 const W=960,S=44,G0=104,G1=284,G2=468,LBL=S/2+36,H=720;
 const parts={grand:[],father:null,mother:null,guardian:[],kin:[],step:[],old:[],young:[],sib:[],kin2:[]};
 fam.forEach((n,i)=>{const c=classify(n.label),rec={n,i,c,sex:sexOf(n)};
  if(c.role==='father'&&!parts.father)parts.father=rec;else if(c.role==='mother'&&!parts.mother)parts.mother=rec;
  else if(c.role==='grand')parts.grand.push(rec);else if(c.role==='guardian')parts.guardian.push(rec);
  else if(c.role==='step')parts.step.push(rec);else if(c.role==='sib')(c.order==='old'?parts.old:c.order==='young'?parts.young:parts.sib).push(rec);
  else if(c.role==='kin2')parts.kin2.push(rec);else parts.kin.push(rec)});
 const FX=330,MX=630,MID=(FX+MX)/2,lineY=G1+S/2+14,sibY=G2-S/2-30;
 const out=[],pos=[];
 out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" font-family="'+esc(FONT)+'" role="img" aria-label="가계도">');
 out.push('<rect width="'+W+'" height="'+H+'" fill="#ffffff"/>');
 out.push('<text x="28" y="40" font-size="22" font-weight="700" fill="'+INK+'">가계도</text><text x="112" y="40" font-size="13.5" fill="'+SUB+'">세대별 가족 구조 · 관계명만 씁니다 · 면담으로 확인해 고쳐 주세요</text>');
 [['조부모 세대',G0],['부모 세대',G1],['자녀 세대',G2]].forEach(([t,y])=>out.push('<text x="22" y="'+(y-S/2-8)+'" font-size="12.5" fill="'+MUTE+'">'+t+'</text>'));
 const dead=r=>r&&r.n.event==='사망';
 const lines=(r,extra)=>[cut(r.n.label,9),[r.n.cohabit?'동거':'',r.n.status==='실무자 확인'?'':'확인 전',extra].filter(Boolean).join(' · ')];
 const person=(x,y,r,sex,extra,o)=>{const op=o||{};
  if(r){out.push(symbol(x,y,sex,{s:S,dead:dead(r),target:op.target,fill:op.fill}),label(x,y+LBL+(op.target?6:0),op.target?['대상 학생','(Ct)']:lines(r,extra)));pos.push([x,y,r])}
  else out.push(symbol(x,y,sex,{s:S,ghost:1}),label(x,y+LBL,[op.ghostLabel||'정보 없음'],{ghost:1}))};
 const couple=(x1,x2,y,rel,ghost)=>{const ly=y+S/2+14;
  out.push('<path d="'+roundPath([[x1,y+S/2],[x1,ly],[x2,ly],[x2,y+S/2]],12)+'" fill="none" stroke="'+(ghost?'#b6c1cf':LINE)+'" stroke-width="2"'+(ghost||rel==='확인 전'?' stroke-dasharray="6 4"':'')+'/>');
  return ly};
 /* 부모 세대 */
 person(FX,G1,parts.father,parts.father?parts.father.sex:'M','',{ghostLabel:'아버지 (정보 없음)'});
 person(MX,G1,parts.mother,parts.mother?parts.mother.sex:'F','',{ghostLabel:'어머니 (정보 없음)'});
 const rel=m.parents||'확인 전';couple(FX,MX,G1,rel,!parts.father||!parts.mother);
 const markX=(FX+MID)/2;
 if(rel==='별거'||rel==='이혼'){const n=rel==='이혼'?2:1;for(let k=0;k<n;k++){const x=markX-(n-1)*6+k*12;out.push('<path d="M'+(x-7)+' '+(lineY+11)+'L'+(x+7)+' '+(lineY-11)+'" stroke="'+INK+'" stroke-width="2.2" stroke-linecap="round"/>')}}
 out.push('<text x="'+markX+'" y="'+(lineY-18)+'" text-anchor="middle" font-size="12" fill="'+SUB+'">'+esc(rel==='확인 전'?'부모 관계 확인 전':rel)+'</text>');
 /* 자녀 세대: 혼인선 가운데(MID)를 중심으로 손위 → 대상 학생 → 손아래 → 순서 확인 전 */
 const kids=[...parts.old.map(r=>({r})),{target:1},...parts.young.map(r=>({r})),...parts.sib.map(r=>({r}))];
 const step=Math.min(150,Math.max(104,(W-260)/Math.max(1,kids.length)));
 let x0=MID-(kids.length-1)*step/2;x0=Math.max(140,Math.min(x0,W-70-(kids.length-1)*step));
 kids.forEach((k,i)=>{k.x=x0+i*step});
 const L0=kids[0].x,R0=kids[kids.length-1].x,top=k=>G2-S/2-(k.target?6:0);
 out.push('<path d="M'+MID+' '+lineY+'V'+sibY+'" stroke="'+LINE+'" stroke-width="2"/>');
 if(kids.length===1)out.push('<path d="'+roundPath([[MID,sibY],[kids[0].x,sibY],[kids[0].x,top(kids[0])]],12)+'" fill="none" stroke="'+LINE+'" stroke-width="2"/>');
 else{out.push('<path d="'+roundPath([[L0,top(kids[0])],[L0,sibY],[R0,sibY],[R0,top(kids[kids.length-1])]],12)+'" fill="none" stroke="'+LINE+'" stroke-width="2"/>');
  kids.slice(1,-1).forEach(k=>out.push('<path d="M'+k.x+' '+sibY+'V'+top(k)+'" stroke="'+LINE+'" stroke-width="2"/>'))}
 kids.forEach(k=>{if(k.target){person(k.x,G2,{n:{cohabit:true},target:1},m.studentSex||'U','',{target:1,fill:'#eef3ff'});pos[pos.length-1][2]={n:{cohabit:true},target:1}}
  else person(k.x,G2,k.r,k.r.sex,k.r.c.order==='old'?'손위':k.r.c.order==='young'?'손아래':'순서 확인')});
 /* 조부모: 쪽이 정해진 부부는 그 부모 바로 위, 정해지지 않은 부부는 혼인선 가운데 위(점선, 확인 필요) */
 const sideOf=r=>r.n.side||r.c.side||'';const by={father:[],mother:[],'':[]};parts.grand.forEach(r=>(by[sideOf(r)]||by['']).push(r));
 const GP=62;
 const pair=(list,cx,toX,unknown)=>{if(!list.length)return;
  const gm=list.find(r=>r.sex!=='F'),gf=list.find(r=>r.sex==='F'),rest=list.filter(r=>r!==gm&&r!==gf);
  person(cx-GP,G0,gm||null,'M','',{ghostLabel:'정보 없음'});person(cx+GP,G0,gf||null,'F','',{ghostLabel:'정보 없음'});
  const ly=couple(cx-GP,cx+GP,G0,'혼인',!(gm&&gf));
  if(unknown)out.push('<path d="M'+cx+' '+ly+'V'+(G1-S/2-30)+'" stroke="#9fb0c4" stroke-width="1.6" stroke-dasharray="4 4"/><text x="'+cx+'" y="'+(G1-S/2-12)+'" text-anchor="middle" font-size="11.5" fill="'+MUTE+'">어느 쪽 조부모인지 확인</text>');
  else out.push('<path d="'+roundPath([[cx,ly],[cx,(ly+G1-S/2)/2],[toX,(ly+G1-S/2)/2],[toX,G1-S/2]],14)+'" fill="none" stroke="'+LINE+'" stroke-width="2"/>');
  rest.forEach((r,i)=>person(cx+GP+120+i*110,G0,r,r.sex,''));
 };
 const both=by.father.length&&by.mother.length;
 pair(by.father,both?FX-40:FX,FX);pair(by.mother,both?MX+40:MX,MX);
 if(by[''].length)pair(by[''],by.father.length?MX+40:by.mother.length?FX-40:MID,MID,true);
 /* 보호자·친척·새부모: 부모 세대 바깥쪽 */
 const outer=[...parts.kin,...parts.step,...parts.kin2,...parts.guardian];
 const Ls=[],Rs=[];outer.forEach(r=>{const sd=r.n.side||r.c.side;(sd==='father'?Ls:sd==='mother'?Rs:(Ls.length<=Rs.length?Ls:Rs)).push(r)});
 const tx=kids.find(k=>k.target).x;
 const place=(list,dir)=>list.forEach((r,i)=>{const x=dir<0?FX-130-i*104:MX+130+i*104,y=r.c.gen===2?G2:G1;if(x<118||x>W-70)return;
  person(x,y,r,r.sex,r.c.role==='guardian'?'보호':r.c.role==='step'?'재혼 가정':'');
  const sd=r.n.side||r.c.side;
  if(r.c.role==='guardian'){const g=curve([x,y+LBL+26],[tx+(dir<0?-S/2-8:S/2+8),G2-S/2-8],dir<0?-.18:.18);out.push('<path d="'+g.d+'" fill="none" stroke="#9fb0c4" stroke-width="1.6" stroke-dasharray="3 5"/><text x="'+(x+(dir<0?10:-10))+'" y="'+(y+LBL+44)+'" text-anchor="'+(dir<0?'start':'end')+'" font-size="11.5" fill="'+MUTE+'">보호·양육</text>')}
  else{const to=sd==='father'?[FX-S/2-4,G1]:sd==='mother'?[MX+S/2+4,G1]:[tx,G2-S/2-8];out.push('<path d="'+curve([x+(dir<0?S/2:-S/2),y],to,dir<0?-.16:.16).d+'" fill="none" stroke="#9fb0c4" stroke-width="1.6" stroke-dasharray="3 5"/>')}});
 place(Ls,-1);place(Rs,1);
 /* 동거 테두리 */
 const co=pos.filter(([,,r])=>r&&r.n&&r.n.cohabit);
 if(co.length>1){
  const rows=[...new Set(co.map(p=>p[1]))].sort((a,b)=>a-b).map(y=>{const xs=co.filter(p=>p[1]===y).map(p=>p[0]);return {y,a:Math.min(...xs)-74,b:Math.max(...xs)+74,t:y-S/2-14,u:y+LBL+(y===G2?38:24)}});
  for(let i=0;i+1<rows.length;i++){const A=rows[i],B=rows[i+1];if(B.b<A.a+90)B.b=A.a+90;if(B.a>A.b-90)B.a=A.b-90}
  const n=rows.length-1,mid=i=>(rows[i].u+rows[i+1].t)/2,pts=[[rows[0].a,rows[0].t],[rows[0].b,rows[0].t]];
  for(let i=0;i<n;i++){pts.push([rows[i].b,mid(i)],[rows[i+1].b,mid(i)])}
  pts.push([rows[n].b,rows[n].u],[rows[n].a,rows[n].u]);
  for(let i=n-1;i>=0;i--){pts.push([rows[i+1].a,mid(i)],[rows[i].a,mid(i)])}
  out.push('<path d="'+roundPath(pts,18,true)+'" fill="none" stroke="#3b63d5" stroke-width="1.8" stroke-dasharray="8 6"/>');
  out.push('<text x="'+(rows[0].a+10)+'" y="'+(rows[0].t+16)+'" font-size="12" fill="#3b63d5">동거</text>')}
 /* 범례 */
 const ly=H-92;out.push('<line x1="24" y1="'+(ly-24)+'" x2="'+(W-24)+'" y2="'+(ly-24)+'" stroke="#e1e6ee"/>');
 let lx=30;const item=(svg,t,w)=>{out.push(svg(lx),'<text x="'+(lx+30)+'" y="'+(ly+5)+'" font-size="12.5" fill="'+SUB+'">'+t+'</text>');lx+=w};
 item(x=>symbol(x+10,ly,'M',{s:18}),'남성',72);item(x=>symbol(x+10,ly,'F',{s:18}),'여성',72);item(x=>'<path d="M'+(x+10)+' '+(ly-11)+'L'+(x+21)+' '+ly+'L'+(x+10)+' '+(ly+11)+'L'+(x-1)+' '+ly+'Z" fill="#fff" stroke="'+LINE+'" stroke-width="1.6"/>','성별 확인 전',112);
 item(x=>'<rect x="'+(x+2)+'" y="'+(ly-8)+'" width="16" height="16" fill="#fff" stroke="'+LINE+'" stroke-width="1.6"/><rect x="'+(x-2)+'" y="'+(ly-12)+'" width="24" height="24" fill="none" stroke="'+LINE+'" stroke-width="1.6"/>','대상 학생',96);
 item(x=>'<path d="M'+x+' '+(ly-9)+'L'+(x+20)+' '+(ly+9)+'M'+(x+20)+' '+(ly-9)+'L'+x+' '+(ly+9)+'" stroke="'+INK+'" stroke-width="2"/>','사망',72);
 item(x=>'<path d="M'+(x-2)+' '+ly+'H'+(x+24)+'M'+(x+8)+' '+(ly+8)+'L'+(x+14)+' '+(ly-8)+'" stroke="'+INK+'" stroke-width="1.8"/>','별거',72);
 item(x=>'<path d="M'+(x-2)+' '+ly+'H'+(x+24)+'M'+(x+4)+' '+(ly+8)+'L'+(x+10)+' '+(ly-8)+'M'+(x+12)+' '+(ly+8)+'L'+(x+18)+' '+(ly-8)+'" stroke="'+INK+'" stroke-width="1.8"/>','이혼',72);
 item(x=>'<rect x="'+(x-2)+'" y="'+(ly-10)+'" width="26" height="20" rx="7" fill="none" stroke="#3b63d5" stroke-width="1.6" stroke-dasharray="5 4"/>','동거 가족',96);
 item(x=>symbol(x+10,ly,'M',{s:18,ghost:1}),'정보 없음',96);
 out.push('<text x="30" y="'+(ly+38)+'" font-size="12" fill="'+MUTE+'">OY-RALS · 관계명만 쓰고 이름·서술기록은 넣지 않습니다 · 혼인·친생 관계는 실무자가 확인한 것만 확정합니다</text>');
 out.push('</svg>');return out.join('');
}

/* 생태도의 관계선 모양 */
const STYLE={
 '강한 지지':{w:5.5,c:'#2f5bb7'},'보통 지지':{w:2.6,c:'#2f5bb7'},'약한 지지':{w:2,c:'#2f5bb7',dash:'8 6'},
 '갈등':{w:2.2,c:'#c0392b',hatch:1},'단절':{w:2,c:'#8a97a8',cut:1},'미확인':{w:1.6,c:'#a5b1c2',dash:'2 5'}};
function relLine(a,b,strength,flow,bendIn){
 const st=STYLE[strength]||STYLE['미확인'],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
 const p1=[a[0]+ux*a[2],a[1]+uy*a[2]],p2=[b[0]-ux*b[2],b[1]-uy*b[2]];
 /* 곡선: 가운데에서 바깥으로 살짝 휘게(왼쪽 원은 한쪽, 오른쪽 원은 반대쪽으로) */
 const bend=bendIn!=null?bendIn:(dx>=0?-.12:.12),C=curve(p1,p2,bend),c=C.c;
 const me=flow==='in'||flow==='both'?' marker-start="url(#oge-arrow)"':'',ms=flow==='out'||flow==='both'?' marker-end="url(#oge-arrow)"':'';
 let out='';
 if(st.cut){/* 단절: 곡선을 가운데에서 끊고 두 줄 막대 */
  const t1=.44,t2=.56,m1=qAt(p1,c,p2,t1),m2=qAt(p1,c,p2,t2),cA=[(p1[0]+c[0])/2,(p1[1]+c[1])/2],cB=[(c[0]+p2[0])/2,(c[1]+p2[1])/2];
  out+='<path d="M'+f1(p1[0])+' '+f1(p1[1])+'Q'+f1(cA[0]*0+ (p1[0]+ (c[0]-p1[0])*t1))+' '+f1(p1[1]+(c[1]-p1[1])*t1)+' '+f1(m1[0])+' '+f1(m1[1])+'" fill="none" stroke="'+st.c+'" stroke-width="'+st.w+'"'+me+'/>'
   +'<path d="M'+f1(m2[0])+' '+f1(m2[1])+'Q'+f1(c[0]+(p2[0]-c[0])*t2)+' '+f1(c[1]+(p2[1]-c[1])*t2)+' '+f1(p2[0])+' '+f1(p2[1])+'" fill="none" stroke="'+st.c+'" stroke-width="'+st.w+'"'+ms+'/>';
  [t1,t2].forEach(t=>{const m=qAt(p1,c,p2,t),tg=qTan(p1,c,p2,t);out+='<line x1="'+f1(m[0]-tg[1]*9)+'" y1="'+f1(m[1]+tg[0]*9)+'" x2="'+f1(m[0]+tg[1]*9)+'" y2="'+f1(m[1]-tg[0]*9)+'" stroke="'+st.c+'" stroke-width="2.2" stroke-linecap="round"/>'});return out}
 out+='<path d="'+C.d+'" fill="none" stroke="'+st.c+'" stroke-width="'+st.w+'" stroke-linecap="round"'+(st.dash?' stroke-dasharray="'+st.dash+'"':'')+me+ms+'/>';
 if(st.hatch){/* 갈등: 곡선을 따라 빗금 */const L=len,n=Math.max(1,Math.floor((L-28)/14));for(let i=0;i<n;i++){const t=(16+i*14)/L;if(t>.95)break;const m=qAt(p1,c,p2,t),tg=qTan(p1,c,p2,t);
  out+='<line x1="'+f1(m[0]-tg[1]*7+tg[0]*3)+'" y1="'+f1(m[1]+tg[0]*7+tg[1]*3)+'" x2="'+f1(m[0]+tg[1]*7-tg[0]*3)+'" y2="'+f1(m[1]-tg[0]*7-tg[1]*3)+'" stroke="'+st.c+'" stroke-width="1.8" stroke-linecap="round"/>'}}
 return out;
}
function recLine(a,b,color){const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
 const C=curve([a[0]+ux*a[2],a[1]+uy*a[2]],[b[0]-ux*b[2],b[1]-uy*b[2]],dx>=0?-.12:.12);
 return '<path d="'+C.d+'" fill="none" stroke="'+color+'" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="1 6" stroke-linecap="round"/>'}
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
 let lx=30;const sample=(k,t,w)=>{out.push(relLine([lx-40,ly+3,40],[lx+40+40,ly+3,40],k,'',.14),'<text x="'+(lx+48)+'" y="'+(ly+5)+'" font-size="12.5" fill="'+SUB+'">'+t+'</text>');lx+=w};
 sample('강한 지지','강한 관계',128);sample('보통 지지','보통',92);sample('약한 지지','약한 관계',128);sample('갈등','갈등·스트레스',150);sample('단절','단절',90);sample('미확인','미확인',100);
 out.push('<path d="'+curve([lx-2,ly+3],[lx+38,ly+3],.14).d+'" fill="none" stroke="#2f5bb7" stroke-width="2.4" marker-end="url(#oge-arrow)"/><text x="'+(lx+46)+'" y="'+(ly+5)+'" font-size="12.5" fill="'+SUB+'">자원 흐름</text>');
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
