// 30 Dec 2026, 13:30. Desk at work: app tiles escape the phone and poke the thumb while it types,
// it stomps a giant Block now button, picks 30 minutes, every tile falls away and the work gets done.
const DESK=1400, LX=455, BX=610, PX0=720, PX1=900, PY0=930, PY1=1300;
const POPS=[-.25,.9,1.7], TI=[0,3,5], SLOT=[1,4,6];
const HOV=[[700,800],[560,760],[850,770]];
const BUMP=[2.85,3.35,3.85,4.3];
const DOME=4.6, HOP1=4.9, STOMP=5.3, CHIP=6.1, FALL=6.6, BACK=7.5, CHECK=8.85;
const KEYS=[];for(let k=0;k<2.3;k+=.16)KEYS.push({at:+k.toFixed(2),name:'key'});for(let k=7.95;k<8.8;k+=.15)KEYS.push({at:+k.toFixed(2),name:'key'});
const domeRy=t=>t<STOMP?64:t<BACK+.05?L(64,34,out(P(t,STOMP,STOMP+.06))):L(34,64,back(P(t,BACK+.05,BACK+.3)));
const domeS=t=>back(P(t,DOME,DOME+.3))*(1-inn(P(t,8.0,8.3)));
function tilePos(k,t){ // position of an escaped tile
 const [sx,sy]=[768+(SLOT[k]%3)*42,1000+Math.floor(SLOT[k]/3)*54];
 const p=P(t,POPS[k],POPS[k]+.45),[hx,hy]=HOV[k];
 let x=L(sx,hx,out(p)),y=L(sy,hy,p)+hop(p,160)+Math.sin(t*4+k)*14,s=L(.32,.55,out(p)),r=Math.sin(t*3+k)*10;
 // orbit the thumb's head, dive in on the bumps
 const cx=thumbX(t),q=io(P(t,2.45,2.9));
 if(q>0){const a=t*2.4+k*2.094,ox=cx+Math.cos(a)*190,oy=L(1110,950,io(P(t,HOP1,STOMP))-io(P(t,BACK,BACK+.4)))+Math.sin(a)*70;x=L(x,ox,q);y=L(y,oy,q);
  BUMP.forEach((b,i)=>{if(i%3==k){const d=Math.sin(Math.PI*P(t,b-.14,b+.14));x=L(x,cx+(x>cx?60:-60),d);y=L(y,1170,d)}})}
 const f=t-FALL-k*.12;if(f>0){y+=f*f*2600;x+=(k-1)*f*160;r+=f*260}
 return [x,y,s,r]}
function thumbX(t){if(t<HOP1)return LX;if(t<STOMP)return L(LX,BX,io(P(t,HOP1,STOMP)));if(t<BACK)return BX;return L(BX,LX,io(P(t,BACK,BACK+.4)))}
window.STORY={
 dur:12.3, end:9.75, beat:'08-boom-bap',
 vo:[{at:.03,text:'Can you work ten minutes without your phone?'},{at:2.5,text:'But your apps keep poking you.'},{at:4.8,text:'One tap on Block now. Thirty minutes.'},{at:7.3,text:"Gone. Now it's just you and the work."},{at:9.85,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.4,size:64,lines:['Can you work ten minutes','<a>without your phone?</a>']},{from:2.5,to:4.7,lines:['But your apps','<a>keep poking you.</a>']},{from:4.8,to:7.2,size:70,lines:['One tap on <a>Block now.</a>','Thirty minutes.']},{from:7.3,to:9.4,lines:["Gone. Now it's just",'<a>you and the work.</a>']}],
 sfx:[{at:0,name:'hop'},...KEYS,{at:.9,name:'pop'},{at:1.7,name:'pop'},...BUMP.map(b=>({at:b,name:'tap'})),{at:DOME,name:'pop'},{at:HOP1,name:'hop'},{at:STOMP,name:'slam'},{at:CHIP,name:'pop'},{at:FALL,name:'fall'},{at:FALL+.15,name:'fall'},{at:FALL+.3,name:'fall'},{at:BACK,name:'hop'},{at:CHECK,name:'pop'},{at:9.78,name:'pop'}],
 scene(t){ let o='';
 const fade=1-io(P(t,9.5,9.75));
 o+=`<g opacity="${fade}">`;
 // wall: pinboard with sticky notes and a clock at half past one
 o+=`<rect x="150" y="650" width="250" height="190" rx="14" fill="#6B4A3A" stroke="#5B463B" stroke-width="6"/>`;
 [[200,712,-6,2],[290,700,5,1],[345,780,-3,0],[220,790,4,4]].forEach(([x,y,r,c])=>{o+=`<g transform="translate(${x} ${y}) rotate(${r+Math.sin(t*2+x)*1.5})"><rect x="-34" y="-30" width="68" height="62" rx="4" fill="${COL[c]}"/><rect x="-20" y="-10" width="40" height="7" rx="3" fill="#FFF6EE" opacity=".7"/><rect x="-20" y="4" width="28" height="7" rx="3" fill="#FFF6EE" opacity=".5"/><circle cy="-22" r="6" fill="#B8577A"/></g>`});
 const sa=t*36;
 o+=`<circle cx="800" cy="740" r="66" fill="#F0DFCE" stroke="#5B463B" stroke-width="9"/>${[0,1,2,3].map(i=>`<rect x="796" y="684" width="8" height="16" rx="4" fill="#C9AE97" transform="rotate(${i*90} 800 740)"/>`).join('')}
 <path d="M800 740L834 706" stroke="#3A1D14" stroke-width="10" stroke-linecap="round"/><path d="M800 740V792" stroke="#3A1D14" stroke-width="7" stroke-linecap="round"/>
 <path d="M800 740L800 688" stroke="#E8705A" stroke-width="4" stroke-linecap="round" transform="rotate(${sa} 800 740)"/><circle cx="800" cy="740" r="7" fill="#3A1D14"/>`;
 // desk
 o+=`<rect x="0" y="${DESK}" width="1080" height="42" fill="#A86F52"/><rect x="0" y="${DESK+42}" width="1080" height="520" fill="#7A4E3C"/><rect x="0" y="${DESK+42}" width="1080" height="8" fill="#5B3B2E"/>`;
 // laptop with a document that only grows while the thumb can work
 const prog=t<2.4?L(1.3,3.2,t/2.4):t<7.95?3.2:L(3.2,8,P(t,7.95,8.8));
 o+=`<ellipse cx="265" cy="${DESK+4}" rx="180" ry="12" fill="#000" opacity=".28"/><rect x="130" y="1150" width="270" height="215" rx="14" fill="#0B0908" stroke="#5B463B" stroke-width="5"/><rect x="146" y="1166" width="238" height="183" rx="6" fill="#F0DFCE"/>`;
 [120,180,150,196,130,170,190,110].forEach((w,i)=>{const fr=C(prog-i);if(fr>0)o+=`<rect x="166" y="${1184+i*20}" width="${w*fr}" height="${i?10:14}" rx="5" fill="${i?'#C9AE97':'#E8705A'}"/>`});
 const ck=back(P(t,CHECK,CHECK+.3));
 if(ck>0)o+=`<g transform="translate(352 1318) scale(${ck})"><circle r="24" fill="#8FA35B"/><path d="M-11 0L-3 8L12 -8" fill="none" stroke="#FFF6EE" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 o+=`<path d="M112 1365H418L436 ${DESK}H94Z" fill="#6B5D54"/><rect x="150" y="1378" width="230" height="7" rx="3" fill="#4A3F38"/>`;
 // phone on a stand, buzzing each time a tile escapes
 let rot=0,buzz=0;POPS.forEach(p=>{if(t>p&&t<p+.8){const d=t-p;rot+=Math.sin(d*70)*4*Math.exp(-d*6);buzz=Math.max(buzz,Math.exp(-d*4))}});
 o+=`<ellipse cx="810" cy="${DESK+4}" rx="70" ry="10" fill="#000" opacity=".28"/><path d="M786 ${PY1-6}H834L850 ${DESK}H770Z" fill="#5B463B"/>`;
 o+=`<g transform="rotate(${rot} 810 ${PY1})"><rect x="${PX0}" y="${PY0}" width="180" height="${PY1-PY0}" rx="30" fill="#0B0908" stroke="#5B463B" stroke-width="5"/>
 <clipPath id=ps><rect x="${PX0+12}" y="${PY0+12}" width="156" height="${PY1-PY0-24}" rx="20"/></clipPath><g clip-path="url(#ps)"><rect x="${PX0+12}" y="${PY0+12}" width="156" height="${PY1-PY0-24}" fill="#2B211C"/>`;
 for(let i=0;i<9;i++){const k=SLOT.indexOf(i);if(k>=0&&t>POPS[k])continue;
  const x=768+(i%3)*42,y=1000+Math.floor(i/3)*54,d=Math.max(0,t-FALL-(i%3)*.05-Math.floor(i/3)*.05);
  o+=tile(i,x+(d>0?(i%3-1)*d*40:0),y+d*d*2200,.32)}
 // Block now sheet
 const sh=out(P(t,STOMP,STOMP+.3))-io(P(t,6.95,7.25));
 if(sh>0){const sy=L(PY1,1090,sh);
  o+=`<rect x="${PX0+12}" y="${sy}" width="156" height="240" rx="18" fill="#FFFAF5"/><text x="810" y="${sy+40}" text-anchor="middle" font-size="24" font-weight="800" fill="#2B1B14">Block now</text>`;
  [['15m',0,0],['30m',1,0],['1h',0,1],['2h',1,1]].forEach(([l,cx,cy])=>{const on=l=='30m'&&t>CHIP,b=on?back(P(t,CHIP,CHIP+.25)):1;const x=770+cx*80,y=sy+80+cy*52;
   o+=`<g transform="translate(${x} ${y}) scale(${on?L(1,1.12,b)-.12*P(t,CHIP+.25,CHIP+.4):1})"><rect x="-34" y="-19" width="68" height="38" rx="19" fill="${on?'#E8705A':'#F0DFCE'}"/><text y="9" text-anchor="middle" font-size="22" font-weight="800" fill="${on?'#FFF6EE':'#6B5D54'}">${l}</text></g>`})}
 // countdown after the tiles are gone
 const rg=P(t,7.05,7.35);
 if(rg>0){const left=1800-Math.max(0,Math.floor(t-7.6)),mm=Math.floor(left/60),ss=String(left%60).padStart(2,'0');const pr=(1800-left+ (t>7.6?(t-7.6)%1:0))/1800;
  o+=`<g opacity="${rg}" transform="translate(810 1080) scale(${L(.7,1,back(rg))})"><circle r="58" fill="none" stroke="#4A3A32" stroke-width="12"/><circle r="58" fill="none" stroke="#E8705A" stroke-width="12" stroke-linecap="round" stroke-dasharray="${364*(1-pr)} 400" transform="rotate(-90)"/><text y="12" text-anchor="middle" font-size="34" font-weight="800" fill="#FFF6EE">${mm}:${ss}</text></g>
  <g opacity="${rg}" transform="translate(810 1196)"><path d="M-14 -8V-18a14 14 0 0 1 28 0V-8" fill="none" stroke="#C9AE97" stroke-width="7"/><rect x="-22" y="-10" width="44" height="34" rx="8" fill="#E8705A"/><circle cy="5" r="5" fill="#FFF6EE"/></g>`}
 o+=`</g></g>`;
 if(buzz>.05)[0,1].forEach(i=>{const r=26+i*22;o+=`<path d="M${PX1+14+i*18} ${1040-r*.6}q${r*.5} ${r*.6} 0 ${r*1.2}M${PX0-14-i*18} ${1040-r*.6}q${-r*.5} ${r*.6} 0 ${r*1.2}" fill="none" stroke="#F09878" stroke-width="7" stroke-linecap="round" opacity="${buzz*(1-i*.35)}"/>`});
 // giant Block now button on the desk
 const ds=domeS(t);
 if(ds>0){const ry=domeRy(t);o+=`<g transform="translate(${BX} ${DESK}) scale(${ds}) translate(${-BX} ${-DESK})"><ellipse cx="${BX}" cy="${DESK+4}" rx="124" ry="12" fill="#000" opacity=".3"/>
  <path d="M${BX-96} ${DESK-46}A96 ${ry} 0 0 1 ${BX+96} ${DESK-46}Z" fill="#E8705A"/><path d="M${BX-96} ${DESK-46}A96 ${ry*.35} 0 0 0 ${BX+96} ${DESK-46}Z" fill="#C95A47"/><path d="M${BX-52} ${DESK-46-ry*.62}q30 ${-ry*.28} 66 ${-ry*.3}" stroke="#FFF6EE" stroke-width="10" stroke-linecap="round" fill="none" opacity=".6"/>
  <rect x="${BX-116}" y="${DESK-50}" width="232" height="50" rx="12" fill="#4A3F38"/><text x="${BX}" y="${DESK-14}" text-anchor="middle" font-size="31" font-weight="800" fill="#FFF6EE" letter-spacing="1">BLOCK NOW</text></g>`}
 // thumb
 const x=thumbX(t);let th;
 if(t<2.45){const f=Math.abs(Math.sin((t+.12)*Math.PI*2.9)),gl=POPS.some(p=>t>p+.05&&t<p+.5);
  th=thumb(x,DESK-f*34,{eye:1,look:gl?1:-.9,wow:gl?.6:0,sq:1+f*.05,r:gl?4:-f*5,mouth:gl?.5:0})}
 else if(t<HOP1){let hit=0,side=1,look=0;BUMP.forEach((b,i)=>{if(t>=b){const h=Math.exp(-(t-b)*9);if(h>hit){hit=h;side=i%2?1:-1}}});
  const dv=BUMP.find(b=>t>b-.3&&t<b+.1);if(dv!==undefined){const k=BUMP.indexOf(dv)%3;look=C((tilePos(k,t)[0]-x)/120,-1,1)}else look=Math.sin(t*5)*.8;
  const dm=P(t,DOME,DOME+.15);
  th=thumb(x,DESK,{eye:1,look:dm>0?.9:look,wow:Math.max(hit*.7,dm),sq:1-hit*.18,r:side*12*hit,mouth:dm>0?.8:t>2.9?.55:0})}
 else if(t<STOMP){const p=P(t,HOP1,STOMP);th=thumb(x,L(DESK,DESK-110,p)+hop(p,220),{eye:1,look:.5,sq:1.07,r:L(-6,8,p),wow:.5})}
 else if(t<BACK){const fy=DESK-46-domeRy(t),st=P(t,STOMP,STOMP+.35),fl=P(t,FALL,FALL+.25);
  th=thumb(x,fy,{eye:1,look:t<FALL?.95:Math.sin((t-FALL)*6)*.9,sq:L(.74,1,back(st)),mouth:t<STOMP+.3?.8:t<FALL?0:t<7.1?1:0,wow:fl*(1-P(t,7.0,7.2)),r:0})}
 else if(t<BACK+.4){const p=P(t,BACK,BACK+.4);th=thumb(x,L(DESK-80,DESK,p)+hop(p,150),{eye:1,look:-.6,sq:1.06,r:L(-8,0,p)})}
 else{const f=t<8.8?Math.abs(Math.sin((t-7.9)*Math.PI*3.2))*(t>7.9?1:0):0,pr=P(t,9.0,9.35),bl=Math.abs(t-8.98)<.06;
  th=thumb(x,DESK-f*28+hop(pr,60),{eye:bl?0:1,look:t<CHECK+.1?-.9:L(-.9,0,P(t,CHECK+.1,CHECK+.3)),sq:t<7.98?L(.82,1,back(P(t,BACK+.4,7.98))):1+f*.05,r:-f*4})}
 o+=th;
 // escaped tiles, in front of everything
 for(let k=0;k<3;k++){if(t<=POPS[k])continue;const [tx,ty,ts,tr]=tilePos(k,t);if(ty<2100)o+=`<g transform="rotate(${tr} ${tx} ${ty})">${tile(TI[k],tx,ty,ts)}</g>`}
 o+='</g>';
 return o}};
