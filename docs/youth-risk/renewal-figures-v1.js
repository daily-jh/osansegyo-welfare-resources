/* OY-RALS 그림 고해상도 저장(2026-12-23 지훈 "남은 두 가지도"). 예전 7단계 화면의 단계별 그림 저장을 새 6단계 화면에 맞게 다시 만든다.
   - barsSvg: 2단계 영역별 응답을 인쇄·발표용 막대그림(SVG)으로 그린다. 점수는 OYRenewal.build의 bars 값을 그대로 쓴다.
   - inline: 화면의 SVG(가계도·생태도, 관점별 그림 등)는 CSS 클래스로 색을 입히므로, 계산된 스타일을 속성으로 옮겨 따로 열어도 같게 보이게 한다.
   - png: SVG를 흰 바탕 PNG로 3배 이상(가로 최소 2000px) 키워 내려받는다. 학생 이름·서술기록은 그림에 들어가지 않는다. */
(function(root){'use strict';
const node=typeof module!=='undefined'&&module.exports;
const VERSION='1.0.0-20261223';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FONT="-apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', Pretendard, 'Noto Sans KR', 'Malgun Gothic', sans-serif";
const BAND=r=>r==null?'':r<.25?'낮음':r<.5?'주의':r<.75?'상승':'현저';
const COLOR={낮음:'#9fb3c8',주의:'#e0a93b',상승:'#e07b39',현저:'#c0392b','':'#d5dde6'};

/* 영역별 응답 막대그림. bars: OYRenewal.build(...).bars, title·sub: 그림 위 두 줄(판정 문구 등, 이름 없이). */
function barsSvg(bars,o){
 const opt=o||{},rows=(bars||[]).filter(Boolean),W=900,top=opt.sub?112:84,rowH=52,left=250,right=170,bw=W-left-right,H=top+rows.length*rowH+70;
 const out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" font-family="'+esc(FONT)+'" role="img" aria-label="'+esc(opt.title||'영역별 응답')+'">',
  '<rect width="'+W+'" height="'+H+'" fill="#ffffff"/>',
  '<text x="32" y="48" font-size="26" font-weight="700" fill="#15202e">'+esc(opt.title||'영역별 응답')+'</text>',
  opt.sub?'<text x="32" y="82" font-size="17" fill="#4b5a6c">'+esc(opt.sub)+'</text>':''];
 [0,25,50,75,100].forEach(t=>{const x=left+bw*t/100;out.push('<line x1="'+x+'" y1="'+(top-14)+'" x2="'+x+'" y2="'+(top+rows.length*rowH-8)+'" stroke="#e1e6ee" stroke-width="1"/>','<text x="'+x+'" y="'+(top-20)+'" font-size="13" fill="#6b7a8c" text-anchor="middle">'+t+'%</text>')});
 rows.forEach((b,i)=>{
  const y=top+i*rowH,pct=b.ratio==null?null:Math.round(b.ratio*100),band=BAND(b.ratio),w=pct==null?0:Math.max(2,bw*pct/100);
  out.push('<text x="'+(left-14)+'" y="'+(y+24)+'" font-size="17" font-weight="600" fill="#15202e" text-anchor="end">'+esc(b.name)+'</text>');
  if(b.safety)out.push('<text x="'+(left-14)+'" y="'+(y+42)+'" font-size="12" fill="#b42318" text-anchor="end">안전 영역</text>');
  out.push('<rect x="'+left+'" y="'+(y+8)+'" width="'+bw+'" height="24" rx="6" fill="#f3f5f9"/>');
  if(pct!=null)out.push('<rect x="'+left+'" y="'+(y+8)+'" width="'+w.toFixed(1)+'" height="24" rx="6" fill="'+COLOR[band]+'"'+(b.safety?' stroke="#b42318" stroke-width="2"':'')+'/>');
  out.push('<text x="'+(left+bw+12)+'" y="'+(y+26)+'" font-size="15" fill="#15202e">'+(b.max?esc(b.sum+'/'+b.max+' · '+pct+'% '+band):'응답 없음')+(b.unknown?esc(' · 미상 '+b.unknown):'')+'</text>');
 });
 const ly=top+rows.length*rowH+16;let lx=32;
 ['낮음','주의','상승','현저'].forEach(k=>{out.push('<rect x="'+lx+'" y="'+ly+'" width="16" height="16" rx="3" fill="'+COLOR[k]+'"/>','<text x="'+(lx+22)+'" y="'+(ly+13)+'" font-size="14" fill="#4b5a6c">'+k+'</text>');lx+=86});
 out.push('<text x="'+(lx+10)+'" y="'+(ly+13)+'" font-size="13" fill="#6b7a8c">막대는 영역 합계 비율이며 위험확률이 아닙니다 · 붉은 테두리 = 안전 영역</text>');
 out.push('<text x="32" y="'+(H-12)+'" font-size="12" fill="#8a97a8">OY-RALS · 학생 이름과 서술기록은 들어 있지 않습니다</text>','</svg>');
 return out.join('');
}

/* 화면 SVG를 따로 열어도 같게 보이도록 계산된 스타일을 옮긴다(브라우저 전용). */
const PROPS=['fill','fill-opacity','stroke','stroke-width','stroke-opacity','stroke-dasharray','stroke-linecap','stroke-linejoin','opacity','font-family','font-size','font-weight','font-style','text-anchor','dominant-baseline','letter-spacing','display','visibility','paint-order'];
function inline(svg){
 const clone=svg.cloneNode(true),src=[svg,...svg.querySelectorAll('*')],dst=[clone,...clone.querySelectorAll('*')];
 src.forEach((el,i)=>{const d=dst[i];if(!d||!d.setAttribute)return;let cs;try{cs=getComputedStyle(el)}catch(_){return}
  const css=PROPS.map(k=>{const v=cs.getPropertyValue(k);return v?k+':'+v:''}).filter(Boolean).join(';');
  if(el.tagName.toLowerCase()==='svg'){d.setAttribute('style',css+';background:#ffffff')}else d.setAttribute('style',css);
  if(cs.display==='none'&&el!==svg)d.setAttribute('display','none')});
 clone.querySelectorAll('script,foreignObject').forEach(x=>x.remove());
 clone.setAttribute('xmlns','http://www.w3.org/2000/svg');
 return clone;
}
function sizeOf(svg){
 const vb=(svg.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number);
 if(vb.length===4&&vb[2]>0&&vb[3]>0)return {w:vb[2],h:vb[3]};
 const r=svg.getBoundingClientRect?svg.getBoundingClientRect():{width:0,height:0};return {w:r.width||800,h:r.height||600};
}
/* SVG 글(또는 요소)을 PNG로 내려받는다. 가로 최소 2000px, 화면 배율의 2배 이상. 결과는 Promise(true/false). */
function png(svgOrText,name){
 return new Promise(resolve=>{
  let txt,s;
  if(typeof svgOrText==='string'){txt=svgOrText;const m=/viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(txt);s=m?{w:+m[1],h:+m[2]}:{w:900,h:600}}
  else{const c=inline(svgOrText);s=sizeOf(svgOrText);c.setAttribute('width',s.w);c.setAttribute('height',s.h);txt=new XMLSerializer().serializeToString(c)}
  const scale=Math.max(3,Math.ceil((root.devicePixelRatio||1)*2),Math.ceil(2000/s.w)),W=Math.round(s.w*scale),H=Math.round(s.h*scale);
  const url=URL.createObjectURL(new Blob([txt],{type:'image/svg+xml;charset=utf-8'})),img=new Image();
  img.onload=()=>{try{const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,W,H);g.imageSmoothingQuality='high';g.drawImage(img,0,0,W,H);URL.revokeObjectURL(url);
   cv.toBlob(b=>{if(!b){resolve(false);return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=String(name||'OY-RALS-그림').replace(/[\\/:*?"<>|]+/g,'-').slice(0,80)+'.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);resolve(true)},'image/png')}catch(e){URL.revokeObjectURL(url);resolve(false)}};
  img.onerror=()=>{URL.revokeObjectURL(url);resolve(false)};
  img.src=url;
 });
}
const api=Object.freeze({VERSION,barsSvg,inline,png,sizeOf});
if(node)module.exports=api;else root.OYRenewalFigures=api;
})(typeof window!=='undefined'?window:globalThis);
