// 31 Dec 2026, 21:30. New Year's Eve: the thumb pins up the same resolution for the third year. This time it becomes the text to type
// before a blocked app opens. At 00:01 it is already typing, until the fireworks outside win.
const FY=1400, PINS=[[238,2025],[500,2026],[762,2027]], NYY=770;
const PIN=.3, PEEL=2.4, PAN0=2.6,PAN1=3.15, FLY0=3.35,FLY1=3.75, MID=5.0, T0=5.25,T1=6.85, BOOM=7.3, DN0=7.75,DN1=7.98, SIT=8.0;
const PH=[668,1112,.62];
const TXT='I want less scrolling in 2027.', STOP=16;
const bump=(t,a,b)=>Math.sin(Math.PI*P(t,a,b));
const typed=t=>t<T0?0:Math.min(STOP,1+Math.floor((t-T0)/(T1-T0)*(STOP-1)));
const HOPS=[];for(let i=0;i<8;i++)HOPS.push(T0+i*.2);
function hat(x,y,{r=0,sq=1,s=1}={}){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${1.24*s*(2-sq)} ${.96*s*sq})"><clipPath id="hc"><path d="M-42 -214Q0 -236 42 -214L4 -326Z"/></clipPath><g clip-path="url(#hc)"><rect x="-50" y="-330" width="100" height="130" fill="#7A6BA8"/><path d="M-60 -226L60 -262M-60 -262L60 -298M-60 -190L60 -226" stroke="#F2C46B" stroke-width="13"/></g><circle cx="4" cy="-326" r="14" fill="#F2C46B"/></g>`}
function note(x,y,yr,r,s,old){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-112" y="-128" width="224" height="264" rx="10" fill="#000" opacity=".25" transform="translate(6 9)"/><rect x="-112" y="-128" width="224" height="264" rx="10" fill="${['#FFFAF5','#EAD9C2','#D3BC9F'][old]}"/>${old?`<path d="M112 136L${76-old*8} 136L112 ${100-old*8}Z" fill="#A98F75"/><path d="M-90 ${40+old*20}L-30 ${60+old*10}M50 -110L84 -60" stroke="#B59C80" stroke-width="4" opacity=".7"/>`:''}
 <text text-anchor="middle" y="-48" font-size="66" font-weight="800" fill="#E8705A" opacity="${1-old*.18}">${yr}</text><g text-anchor="middle" font-size="47" font-weight="800" fill="#3A1D14" opacity="${1-old*.14}"><text y="26">Less</text><text y="78">scrolling</text></g><circle cy="-112" r="14" fill="${['#E8705A','#5E8C8A','#7A6BA8'][old]}"/><circle cx="-4" cy="-116" r="4" fill="#FFF" opacity=".7"/></g>`}
const FW=[[250,790,5.0,'#F2C46B',130],[560,720,5.45,'#E8705A',120],[190,900,5.95,'#8FC1BE',110],[380,730,6.4,'#F09878',130],[880,740,6.7,'#F2C46B',100],[520,850,BOOM,'#F2C46B',290],[800,760,7.8,'#E8705A',170],[290,760,8.15,'#8FC1BE',180],[640,880,8.5,'#B9A9E0',190],[420,730,8.9,'#F09878',180],[830,900,9.1,'#F2C46B',160],[230,900,9.35,'#E8705A',150]];
function fire(t){let o='';for(const [x,y,a,c,R] of FW){
 const l=P(t,a-.4,a);if(l>0&&l<1)o+=`<path d="M${x} ${L(1200,y,out(l))}v${50*(1-l)+10}" stroke="#FFF6EE" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
 const p=P(t,a,a+1.25);if(p>0&&p<1){const r=out(p)*R,n=R>200?22:14,f=1-p*p,g=p*p*40;o+=`<circle cx="${x}" cy="${y}" r="${R*1.3}" fill="${c}" opacity="${.16*(1-p)}"/>`;
  for(let i=0;i<n;i++){const an=i/n*6.283+R,k=i%2?1:.66,ca=Math.cos(an)*k,sa=Math.sin(an)*k,r0=r*L(.35,.86,p);o+=`<path d="M${x+ca*r0} ${y+sa*r0+g*.7}L${x+ca*r} ${y+sa*r+g}" stroke="${i%2?c:'#FFF6EE'}" stroke-width="${R>200?11:8}" stroke-linecap="round" opacity="${f}"/>`}}}
 return o}
const LOCKI=`<path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#C9AE97" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/>`;
function screen(t){let o='';const mid=t>=MID,cp=1+.25*bump(t,MID,MID+.35);
 o+=`<g transform="translate(540 742) scale(${cp})"><text text-anchor="middle" y="20" font-size="92" font-weight="800" fill="${mid?'#F2C46B':'#FFF6EE'}">${mid?'00:01':'23:58'}</text></g>`;
 const c=back(P(t,FLY1-.05,FLY1+.3));
 if(c<1)o+=`<g opacity="${1-P(t,FLY1-.05,FLY1+.1)}"><g transform="translate(540 1040) scale(1.7)">${LOCKI}</g><text x="540" y="1330" text-anchor="middle" font-size="88" font-weight="800" fill="#FFF6EE">Blocked</text></g>`;
 if(c>0){const n=typed(t),W=['I want less','scrolling','in 2027.'];let used=0;
  o+=`<g transform="translate(540 1000) scale(${c}) translate(-540 -1000)"><text x="540" y="862" text-anchor="middle" font-size="52" font-weight="700" fill="#F09878">Type this to unlock</text><rect x="284" y="896" width="512" height="292" rx="36" fill="#FFFAF5"/>`;
  W.forEach((w,i)=>{const k=C(n-used,0,w.length);o+=`<text x="318" y="${976+i*82}" font-size="74" font-weight="800" fill="#C9B8A8" xml:space="preserve"><tspan fill="#E8705A">${w.slice(0,k)}</tspan>${w.slice(k)}</text>`;used+=w.length+1});
  o+='</g>';
  const kp=back(P(t,FLY1+.15,FLY1+.5)),hot=t>T0&&t<T1?(n*5)%18:-1;
  if(kp>0)for(let r=0;r<3;r++)for(let q=0;q<6;q++){const id=r*6+q;o+=`<rect x="${288+q*86}" y="${1228+r*92+(1-kp)*300}" width="74" height="78" rx="16" fill="${id==hot?'#E8705A':'#5B463B'}"/>`}}
 return o}
function roomA(t){ // wall with the notes
 let o=`<rect x="0" y="560" width="1080" height="840" fill="#30261F"/>`;
 // bunting
 o+=`<path d="M0 590Q540 660 1080 590" stroke="#6B5D54" stroke-width="5" fill="none"/>`;for(let i=0;i<10;i++){const x=54+i*108,y=590+35*(1-Math.pow((x-540)/540,2)),w=Math.sin(t*3+i)*5;o+=`<path d="M${x-26} ${y}H${x+26}L${x+w} ${y+44}Z" fill="${COL[[0,2,1,3][i%4]]}"/>`}
 PINS.forEach(([x,yr],i)=>{if(i==2){if(t<PEEL)o+=note(x,NYY+18,yr,L(-14,3,back(P(t,-.1,PIN)))+(t>PIN?Math.sin(t*4)*.8:0),L(1.22,1.06,io(P(t,-.1,PIN))),0)}else{const j=bump(t,1.0+i*.28,1.3+i*.28);o+=note(x,NYY+18+(i?6:0)-j*14,yr,(i?3:-4)+j*5+Math.sin(t*2+i)*.8,.98,2-i)}});
 // side table with glass
 o+=`<rect x="60" y="1290" width="190" height="20" rx="8" fill="#A86F52"/><path d="M90 1310V1400M220 1310V1400" stroke="#7A4E3C" stroke-width="14"/><path d="M128 1190H176L166 1240Q152 1254 138 1240ZM152 1250V1288M130 1288H174" stroke="#D8D2CA" stroke-width="6" fill="#F2C46B" fill-opacity=".6" stroke-linejoin="round"/>`;
 for(let i=0;i<4;i++){const p=(t*.8+i/4)%1;o+=`<circle cx="${146+i*4}" cy="${1236-p*40}" r="3" fill="#FFF6EE" opacity="${1-p}"/>`}
 return o}
function roomB(t){ // big window over the city
 let o=`<rect x="0" y="560" width="1080" height="840" fill="#30261F"/><clipPath id="wn"><rect x="96" y="600" width="888" height="700" rx="26"/></clipPath><g clip-path="url(#wn)"><rect x="96" y="600" width="888" height="700" fill="#1F2A40"/><rect x="96" y="900" width="888" height="400" fill="#2B3A58" opacity=".6"/>`;
 for(let i=0;i<16;i++)o+=`<circle cx="${120+(i*i*61+i*197)%840}" cy="${625+(i*i*37+i*83)%330}" r="4" fill="#FFF6EE" opacity="${.35+.45*Math.abs(Math.sin(t*2+i))}"/>`;
 o+=fire(t);
 [[96,1120,130],[220,1050,110],[330,1150,120],[450,1090,100],[550,1170,130],[680,1070,120],[800,1130,90],[890,1060,110]].forEach(([x,y,w],b)=>{o+=`<rect x="${x}" y="${y}" width="${w}" height="260" fill="#141B2B"/>`;for(let r=0;r<3;r++)for(let c=0;c<3;c++)if((b*7+r*3+c*5)%4)o+=`<rect x="${x+16+c*(w-32)/3}" y="${y+22+r*46}" width="16" height="22" rx="3" fill="#F2C46B" opacity="${.35+.3*((b+r+c)%2)}"/>`});
 o+=`<rect x="96" y="600" width="888" height="700" fill="#F2C46B" opacity="${.3*Math.exp(-Math.max(0,t-BOOM)*5)*(t>=BOOM)}"/></g><rect x="96" y="600" width="888" height="700" rx="26" fill="none" stroke="#6B4A3A" stroke-width="20"/>`;
 return o}
window.STORY={
 dur:12.4, end:9.9, beat:'08-boom-bap',
 vo:[{at:.03,text:'Same resolution as last year?'},{at:2.4,text:'This time, you type it to open blocked apps.'},{at:5.0,text:'One minute past midnight. Already typing.'},{at:7.75,text:'Or you just watch the fireworks.'},{at:10.05,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.3,lines:['Same resolution','<a>as last year?</a>']},{from:2.4,to:4.95,lines:['This time, <a>you type it</a>','to open blocked apps.'],size:72},{from:5.0,to:7.65,size:65,lines:['One minute past midnight.','<a>Already typing.</a>']},{from:7.75,to:9.75,lines:['Or you just','<a>watch the fireworks.</a>']}],
 sfx:[{at:PIN,name:'tap'},{at:.32,name:'hop'},{at:1.0,name:'key'},{at:1.28,name:'key'},{at:PEEL,name:'swipe'},{at:PAN0,name:'hop'},{at:FLY0,name:'swipe'},{at:FLY1,name:'pop'},{at:MID,name:'pop'},...Array.from({length:STOP},(_,i)=>({at:T0+(T1-T0)*i/(STOP-1),name:'key'})),{at:BOOM,name:'slam'},{at:DN1,name:'tap'},{at:8.15,name:'pop'},{at:8.5,name:'pop'},{at:8.9,name:'pop'},{at:9.93,name:'pop'}],
 scene(t){let o=`<g opacity="${1-io(P(t,9.65,9.9))}">`;
 const pan=io(P(t,PAN0,PAN1))*1080;
 if(pan<1080)o+=`<g transform="translate(${-pan} 0)">${roomA(t)}</g>`;
 if(pan>0)o+=`<g transform="translate(${1080-pan} 0)">${roomB(t)}</g>`;
 o+=`<rect x="0" y="1396" width="1080" height="34" fill="#A86F52"/><rect x="0" y="1428" width="1080" height="500" fill="#241B16"/><rect x="0" y="1428" width="1080" height="14" fill="#000" opacity=".25"/>`;
 // confetti
 if(t>MID)for(let i=0;i<26;i++){const d=(t-MID)*(170+i%5*34)-(i*61)%500;if(d>0&&d<800)o+=`<rect x="${110+(i*137)%860+Math.sin(t*3+i)*18}" y="${590+d}" width="15" height="22" rx="3" fill="${COL[i%9]}" transform="rotate(${t*160+i*40} ${117+(i*137)%860+Math.sin(t*3+i)*18} ${601+d})" opacity="${1-P(d,650,800)}"/>`}
 // phone, comes in with the second room, lies down at the end
 if(pan>0){const k=t<DN0?1:L(1,.06,inn(P(t,DN0,DN1))),[cx,cy,s]=PH,bot=cy+462*s;
  const nd=t>T0&&t<T1?Math.exp(-((t-T0)%.2)*16)*4:0;
  o+=`<g transform="translate(${1080-pan+nd} 0)">`;
  if(k>.3)o+=`<g transform="translate(${cx} ${bot}) scale(1 ${k}) translate(${-cx} ${-bot})"><g transform="translate(${cx} ${cy}) scale(${s}) translate(-540 -1080)">${phone(screen(t))}<rect x="236" y="618" width="608" height="924" rx="78" fill="none" stroke="#9A7A62" stroke-width="6"/></g></g>`;
  else o+=`<rect x="${cx-188}" y="${FY-26}" width="376" height="26" rx="13" fill="#0B0908" stroke="#9A7A62" stroke-width="4"/>`;
  o+='</g>'}
 // thumb
 let x,y=FY,k={s:1.16,eye:1,look:0,sq:1,r:0};
 if(t<PEEL){const j=bump(t,-.25,.62);x=700;y-=j*130;
  if(t<.62){k.r=8;k.look=.6;k.mouth=.6;k.sq=1.05}
  else if(t<1.0){k.sq=L(.84,1,back(P(t,.62,.8)));k.look=.6}
  else if(t<1.7){k.look=-1;k.r=-6;k.wow=P(t,1.25,1.35)}
  else{const b=Math.abs(t-2.0)<.07;k.look=0;k.eye=b?0:1;k.wow=.35;k.mouth=t<1.95?.5:0;k.sq=.95+Math.sin(t*9)*.02}}
 else if(t<PAN1){const p=P(t,PEEL,PAN1);x=L(700,262,io(p));y+=hop(p,150);k.look=1;k.r=L(-8,8,p);k.sq=1.04}
 else if(t<MID){x=262;k.look=1;const n=bump(t,FLY1,FLY1+.35);y-=n*46;k.sq=t<PAN1+.15?L(.84,1,back(P(t,PAN1,PAN1+.15))):1+Math.sin(t*6)*.02;k.eye=Math.abs(t-4.5)<.06?0:1;k.r=Math.sin(t*5)*2}
 else if(t<T1+.1){const q=io(P(t,MID,T0));let f=0;HOPS.forEach(h=>f=Math.max(f,bump(t,h,h+.2)));x=L(262,384,q);y-=(q<1?bump(t,MID,T0)*70:f*44);k.r=q*5+f*7;k.look=1;k.eye=.85;k.sq=1-f*.05;k.wow=t<T0?.6:0}
 else if(t<BOOM){x=384;k.r=5*(1-P(t,T1+.1,BOOM));k.look=1;k.eye=.9;k.sq=.97}
 else if(t<SIT){const p=P(t,BOOM+.12,SIT-.1);x=L(384,262,io(p));y+=hop(p,80);k.wow=1;k.mouth=1;k.look=p<.5?.6:.8;k.r=L(-10,0,p)}
 else{const j=bump(t,8.5,8.85)+bump(t,8.95,9.3);x=262;y-=j*60;k.wow=.75;k.mouth=j>.1?1:.0;k.look=t<8.35?.9:t<8.8?.2:.9;k.r=Math.sin(t*4)*5;k.sq=1+j*.04}
 o+=thumb(x,y,k)+hat(x,y,k);
 // the 2027 note travels along and flies into the phone
 if(t>=PEEL&&t<FLY1){const p=io(P(t,FLY0,FLY1)),hx=L(762,x+130,io(P(t,PEEL,PEEL+.3))),hy=L(NYY+18,y-250,io(P(t,PEEL,PEEL+.3)));o+=note(L(hx,PH[0],p),L(hy,PH[1]-30,p)-bump(p,0,1)*80,2027,L(8,0,p)+Math.sin(t*9)*3*(1-p),L(1.06,.75,p)*(p>.9?1-(p-.9)*4:1),0)}
 return o+'</g>'}};
