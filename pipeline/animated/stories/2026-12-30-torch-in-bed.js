// 30 Dec 2026, 21:30. Bed at night: the thumb tiptoes over its blanket with a torch to the phone on the nightstand,
// the app is blocked until 07:00, to get in it has to type its own reason back, yawns halfway through and goes back to bed.
const SMALL=[835,1182,.2,0], BIG=[600,1060,.9,0];
const NS=1280, FLOOR=1530, BEDY=1282, TX=215;
const HOP1=1.65, TAP0=2.1, Z0=2.45, Z1=2.85, BUMP=2.95, LOCK=3.1, RS=4.85, B0=7.35, B1=7.75, BED=7.8, COVER=8.0;
const REASON='Sleep first. The feed will still be there.';
const KT=[];for(let i=0;i<19;i++)KT.push(+(5.35+.06*i+.0025*i*i).toFixed(3));
const STEPS=[.1,.32,.54,.76,.98,1.2,1.42];
const mix=(a,b,p)=>a.map((v,i)=>L(v,b[i],p));
function ph(q,inside){const [cx,cy,s,r]=q;return `<g transform="translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(-540 -1080)">${phone(inside)}</g>`}
function pq(t){if(t<Z0)return SMALL;if(t<Z1)return mix(SMALL,BIG,io(P(t,Z0,Z1)));if(t<B0)return BIG;return mix(BIG,SMALL,io(P(t,B0,B1)))}
const typed=t=>KT.filter(k=>t>=k).length;
function torch(x,y,a,on){ // hand at x,y, angle a in degrees (0 = right)
 return `<g transform="translate(${x} ${y}) rotate(${a})">${on?`<path d="M30 0L480 -120Q520 0 480 120Z" fill="#F2C46B" opacity="${.2*on}"/><path d="M30 0L420 -50Q440 0 420 50Z" fill="#FFF0C9" opacity="${.14*on}"/>`:''}
 <rect x="-34" y="-14" width="56" height="28" rx="8" fill="#6B5D54"/><rect x="18" y="-19" width="16" height="38" rx="5" fill="#8A6A4F"/><rect x="31" y="-15" width="5" height="30" rx="2" fill="${on?'#FFF0C9':'#4A3F38'}"/></g>`}
function screen(t){
 if(t<TAP0+.05)return '';
 let o='';
 const lk=P(t,LOCK,LOCK+.12), rs=P(t,RS,RS+.2);
 if(lk<1){for(let i=0;i<9;i++){const pr=i==4?1-.14*P(t,BUMP,BUMP+.06)+.14*P(t,BUMP+.06,BUMP+.18):1;o+=tile(i,360+(i%3)*180,800+Math.floor(i/3)*190,pr)}
  if(t>BUMP&&t<LOCK+.2){const p=P(t,BUMP,BUMP+.35);o+=`<circle cx="540" cy="990" r="${L(40,140,p)}" fill="none" stroke="#FFF6EE" stroke-width="10" opacity="${1-p}"/>`}
  if(lk>0)o+=`<rect x="258" y="640" width="564" height="880" fill="#3A2D26" opacity="${lk}"/>`}
 if(lk>0&&rs<1){const s=back(P(t,LOCK,LOCK+.35));
  o+=`<g opacity="${1-rs}"><g transform="translate(540 980) scale(${s*1.25})"><path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#C9AE97" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/></g>
  <g transform="translate(700 760) scale(${s})"><path d="M0 -34A34 34 0 1 0 30 16A28 28 0 1 1 0 -34Z" fill="#F2C46B"/></g>
  <g text-anchor="middle" opacity="${P(t,LOCK+.2,LOCK+.4)}"><text x="540" y="1230" font-size="78" font-weight="800" fill="#FFF6EE">Blocked</text><text x="540" y="1310" font-size="54" font-weight="700" fill="#F09878">until 07:00</text></g></g>`}
 if(rs>0){o+=`<g opacity="${rs}"><rect x="258" y="640" width="564" height="880" fill="#3A2D26"/><text x="292" y="740" font-size="44" font-weight="800" fill="#FFF6EE">Type your reason</text>
  <rect x="284" y="780" width="512" height="300" rx="30" fill="#FFFAF5"/>`;
  const n=typed(t);let used=0,lines=[''];for(const w of REASON.split(' ')){if((lines.at(-1)+w).length>18)lines.push('');lines[lines.length-1]+=w+' '}
  lines.forEach((l,i)=>{const y=850+i*66,part=REASON.slice(used,used+l.length),k=C(n-used,0,l.length);
   o+=`<text x="312" y="${y}" font-size="48" font-weight="600" fill="#D8C7B8" xml:space="preserve">${l}</text>`;
   if(k>0)o+=`<text x="312" y="${y}" font-size="48" font-weight="600" fill="#2B1B14" xml:space="preserve">${part.slice(0,k)}</text>`;used+=l.length});
  // keyboard
  const last=KT.filter(k=>t>=k).length-1, hot=last>=0&&t-KT[last]<.09?(last*7)%27:-1;
  for(let r=0;r<3;r++)for(let c=0;c<9;c++){const id=r*9+c;o+=`<rect x="${282+c*58}" y="${1150+r*84}" width="48" height="68" rx="12" fill="${id==hot?'#E8705A':'#5B463B'}"/>`}
  o+=`<rect x="400" y="1408" width="280" height="64" rx="14" fill="#5B463B"/></g>`}
 return o}
window.STORY={
 dur:12.4, end:9.8, beat:'08-boom-bap',
 vo:[{at:.03,text:'Who else sneaks one last scroll?'},{at:2.55,text:'But your apps are blocked at night.'},{at:4.85,text:'To get in, type your own reason back.'},{at:7.4,text:'Halfway through, bed sounds better.'},{at:9.9,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.45,lines:['Who else sneaks','<a>one last scroll?</a>']},{from:2.55,to:4.75,lines:['But your apps are','<a>blocked at night.</a>']},{from:4.85,to:7.3,size:72,lines:['To get in, type','<a>your own reason</a> back.']},{from:7.4,to:9.62,lines:['Halfway through,','<a>bed sounds better.</a>']}],
 sfx:[...STEPS.map(a=>({at:a,name:'key'})),{at:HOP1,name:'hop'},{at:TAP0,name:'tap'},{at:Z0,name:'swipe'},{at:Z0+.05,name:'hop'},{at:BUMP,name:'tap'},{at:LOCK,name:'slam'},{at:RS,name:'swipe'},...KT.map(a=>({at:a,name:'key'})),{at:B0,name:'swipe'},{at:B0+.05,name:'hop'},{at:COVER,name:'swipe'},{at:8.6,name:'pop'},{at:9.83,name:'pop'}],
 scene(t){ let o='';
 o+=`<g opacity="${1-io(P(t,9.55,9.8))}">`;
 // window with the moon
 o+=`<rect x="160" y="640" width="260" height="250" rx="16" fill="#1F2A3A" stroke="#5B463B" stroke-width="12"/><path d="M290 646V884M166 765H414" stroke="#5B463B" stroke-width="8"/>
 <path d="M372 680A40 40 0 1 0 400 742A33 33 0 1 1 372 680Z" fill="#F4E6D8"/>${[[200,700],[250,830],[340,815],[215,790]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${5+Math.sin(t*4+i*2)*2}" fill="#F4E6D8" opacity=".8"/>`).join('')}`;
 // digital clock on the wall
 const clk=t<B0?'00:47':'00:53';
 o+=`<rect x="690" y="880" width="200" height="96" rx="20" fill="#0B0908" stroke="#5B463B" stroke-width="5"/><text x="790" y="947" text-anchor="middle" font-size="58" font-weight="800" fill="#E8705A" letter-spacing="2">${clk}</text>`;
 // floor, bed, nightstand
 o+=`<rect x="0" y="${FLOOR}" width="1080" height="390" fill="#2A201B"/>
 <rect x="96" y="1060" width="44" height="420" rx="18" fill="#6B4A3A"/><rect x="104" y="1380" width="540" height="64" rx="14" fill="#6B4A3A"/><rect x="120" y="1444" width="26" height="86" fill="#5B3B2E"/><rect x="604" y="1444" width="26" height="86" fill="#5B3B2E"/>
 <rect x="130" y="1290" width="500" height="96" rx="24" fill="#F0DFCE"/><ellipse cx="215" cy="1262" rx="82" ry="40" fill="#FFF6EE"/><ellipse cx="200" cy="1252" rx="40" ry="12" fill="#F0DFCE"/>
 <path d="M268 1300Q268 1268 300 1268H608Q634 1268 634 1296V1386H268Z" fill="#48706E"/><path d="M300 1300H600M300 1340H600" stroke="#5E8C8A" stroke-width="10" stroke-linecap="round"/>
 <rect x="662" y="${NS}" width="244" height="250" rx="12" fill="#7A4E3C"/><rect x="662" y="${NS}" width="244" height="26" rx="10" fill="#A86F52"/><rect x="690" y="1350" width="188" height="70" rx="10" fill="#6B4436"/><circle cx="784" cy="1385" r="9" fill="#D9A441"/>
 <path d="M808 1272H862L870 ${NS}H800Z" fill="#4A3F38"/>`;
 // phone (glow while on)
 const q=pq(t), on=t>TAP0+.05&&t<B0+.2;
 if(on)o+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="${330*q[2]+40}" ry="${480*q[2]+40}" fill="#F4E6D8" opacity=".07"/>`;
 o+=ph(q,on?screen(t):'');
 if(q[2]<.5)o+=`<rect x="${q[0]-304*q[2]-3}" y="${q[1]-462*q[2]-3}" width="${608*q[2]+6}" height="${924*q[2]+6}" rx="${78*q[2]+3}" fill="none" stroke="#9A7A62" stroke-width="4"/>`;
 // thumb + torch
 let th='',tc='';
 if(t<HOP1){const p=P(t,-.3,HOP1),x=L(290,570,p),y=BEDY-Math.abs(Math.sin(t*Math.PI/.22))*14,sw=Math.sin(t*3)*14;
  th=thumb(x,y,{eye:1,look:1,sq:.9,step:t*Math.PI/.22,r:Math.sin(t*Math.PI/.22)*4});tc=torch(x+70,y-118,18+sw,1)}
 else if(t<TAP0){const p=P(t,HOP1,TAP0-.1),x=L(570,735,io(p)),y=L(BEDY,NS,p)+hop(p,150);
  th=thumb(x,y,{eye:1,look:1,sq:1.05,r:L(-6,4,p)});tc=torch(x+70,y-118,25,1)}
 else if(t<Z0){const lean=Math.sin(Math.PI*P(t,TAP0-.05,TAP0+.25));
  th=thumb(735+lean*14,NS,{eye:1,look:1,r:lean*10,wow:P(t,TAP0+.1,TAP0+.25),sq:1-lean*.06});tc=torch(805+lean*14,NS-118,30,1-P(t,TAP0,TAP0+.15))}
 else if(t<Z1){const p=P(t,Z0,Z1);th=thumb(L(735,TX,io(p)),L(NS,FLOOR,p)+hop(p,200),{eye:1,wow:.6,look:1,sq:1.05,r:L(0,-12,p)})}
 else if(t<RS){const b=Math.sin(Math.PI*P(t,BUMP-.12,BUMP+.16)),lk=P(t,LOCK,LOCK+.1)*(1-P(t,3.9,4.2)),bl=Math.abs(t-4.35)<.06;
  th=thumb(TX+b*34,FLOOR-b*30,{eye:bl?0:1,look:1,r:b*12,wow:lk,mouth:lk>.3?lk*.9:0,sq:t<Z1+.15?L(.82,1,back(P(t,Z1,Z1+.15))):1-lk*.1})}
 else if(t<B0){let f=0;KT.forEach(k=>{if(t>=k)f=Math.max(f,Math.exp(-(t-k)*18))});
  const tired=P(t,5.7,7.1),yawn=Math.sin(Math.PI*P(t,6.45,7.0));
  th=thumb(TX+8,FLOOR-f*30,{eye:1-tired*.6,look:.9,r:6+f*6,sq:1-f*.06,mouth:yawn>.1?yawn:0})}
 else if(t<B1){const p=P(t,B0,B1);th=thumb(L(TX,340,io(p)),L(FLOOR,BEDY,p)+hop(p,220),{eye:.5,look:-.2,sq:1.05,r:L(4,-6,p),mouth:Math.sin(Math.PI*P(t,B0,B0+.35))*.9})}
 else{const sl=P(t,8.15,8.4),br=Math.sin(t*3);
  th=thumb(340,BEDY,{eye:.5*(1-sl),look:-.3,sq:t<BED+.15?L(.84,1,back(P(t,B1,BED+.15))):1+br*.02,z:t>8.5?(t-8.5)*.7:0,r:br*1.5})}
 o+=th+tc;
 // blanket pulled up over the thumb at the end
 const cv=out(P(t,COVER,COVER+.3));
 if(cv>0){const top=L(1300,1190,cv);o+=`<path d="M250 ${top+30}Q250 ${top} 290 ${top}Q340 ${top-20} 400 ${top}H612Q638 ${top} 638 ${top+30}V1386H250Z" fill="#48706E"/><path d="M280 ${top+40}H608" stroke="#FFF6EE" stroke-width="12" stroke-linecap="round" opacity=".5"/><path d="M290 ${top+90}H600M290 ${top+140}H600" stroke="#5E8C8A" stroke-width="10" stroke-linecap="round"/>`}
 o+='</g>';
 return o}};
