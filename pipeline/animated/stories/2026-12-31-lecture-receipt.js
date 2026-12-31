// NOT POSTED (31 Dec 2026 13:30 run): 3 full renders were stopped by the voice-overlap check, so per the rules no post was made.
// Line 2 is now shortened to 'Hard mode: sixty words first.' (measured voice: 1.96, 2.18, 2.50, 1.64 s, all fit). Gag not used yet: a later run may render it.
// 31 Dec 2026, 13:30. Lecture: the thumb sneaks to its phone during class, the app is blocked, Hard mode wants 60 words,
// and the text to type prints out of the phone like a receipt, all the way down the desk. By word twenty the board says EXAM,
// so the phone goes face down and the notebook comes out.
const DESK=1345, PH=[760,1150,.42,0];
const TAP=1.45, LOCK=1.62, RS=2.5, PR0=2.6, PR1=4.3, HOP2=4.75, EX=6.15, LOOK=6.3, RT0=7.25, RT1=7.45, FL0=7.5, FL1=7.68, GO=7.75, JOY=8.6;
const KT=[];for(let i=0;i<20;i++)KT.push(+(4.95+.06*i).toFixed(3));
const typed=t=>KT.filter(k=>t>=k).length;
const CH='#E9EFE6', CY='#F2C46B';
function ph(q,inside,k=1){const [cx,cy,s]=q,bot=cy+462*s;return `<g transform="translate(${cx} ${bot}) scale(1 ${k}) translate(${-cx} ${-bot})"><g transform="translate(${cx} ${cy}) scale(${s}) translate(-540 -1080)">${phone(inside)}</g></g>`}
const LOCKI=`<path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#C9AE97" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/>`;
function stripLen(t){if(t<PR0)return 0;let n=L(0,640,out(P(t,PR0,PR1)))+40*Math.max(0,Math.min(t,RT0)-PR1);return n*(1-io(P(t,RT0,RT1)))}
function screen(t){
 let o='';
 if(t<LOCK){for(let i=0;i<9;i++){const pr=i==4?1-.16*P(t,TAP,TAP+.07)+.16*P(t,TAP+.07,TAP+.17):1;o+=tile(i,360+(i%3)*180,800+Math.floor(i/3)*190,pr)}return o}
 const rs=P(t,RS,RS+.15);
 if(rs<1){const s=back(P(t,LOCK,LOCK+.35));o+=`<g opacity="${1-rs}"><g transform="translate(540 960) scale(${s*1.7})">${LOCKI}</g><text x="540" y="1270" text-anchor="middle" font-size="100" font-weight="800" fill="#FFF6EE">Blocked</text></g>`}
 if(rs>0){const n=typed(t),bump=KT.reduce((m,k)=>t>=k?Math.max(m,Math.exp(-(t-k)*16)):m,0);
  o+=`<g opacity="${rs}"><text x="540" y="770" text-anchor="middle" font-size="76" font-weight="800" fill="#F09878">Hard</text>
  <text x="540" y="${1040}" text-anchor="middle" font-size="${210*(1+bump*.12)}" font-weight="800" fill="#FFF6EE">${n}</text>
  <text x="540" y="1140" text-anchor="middle" font-size="70" font-weight="700" fill="#C9AE97">of 60 words</text>
  <rect x="300" y="1180" width="480" height="22" rx="11" fill="#5B463B"/><rect x="300" y="1180" width="${Math.max(22,480*n/60)}" height="22" rx="11" fill="#E8705A"/>`;
  const last=n-1,hot=last>=0&&t-KT[last]<.09?(last*5)%12:-1;
  for(let r=0;r<2;r++)for(let c=0;c<6;c++){const id=r*6+c;o+=`<rect x="${290+c*86}" y="${1250+r*110}" width="72" height="92" rx="16" fill="${id==hot?'#E8705A':'#5B463B'}"/>`}
  o+=`</g>`}
 return o}
function board(t){
 let o=`<rect x="140" y="592" width="800" height="400" rx="18" fill="#6B4A3A"/><rect x="160" y="612" width="760" height="360" rx="8" fill="#2E4A3F"/><rect x="160" y="612" width="760" height="360" rx="8" fill="#FFF" opacity=".03"/>
 <rect x="300" y="975" width="480" height="18" rx="6" fill="#5B3B2E"/><rect x="360" y="966" width="44" height="12" rx="4" fill="#F4E6D8"/>`;
 o+=`<g font-weight="600" fill="${CH}" opacity=".85"><text x="210" y="700" font-size="54">y = 3x + 2</text><text x="210" y="808" font-size="54">a² + b² = c²</text><text x="210" y="912" font-size="46" opacity=".7">x = (2 + 7) ÷ 3</text></g>
 <path d="M640 690q30 -26 60 0t60 0t60 0M640 760q30 -26 60 0t60 0M640 900q30 -26 60 0t60 0t60 0" stroke="${CH}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/>`;
 // exam: circle, arrow, word
 const c=P(t,EX,EX+.3),a=P(t,EX+.25,EX+.4),w=back(P(t,EX+.3,EX+.55));
 if(c>0)o+=`<path d="M185 790a190 62 0 1 0 380 0a190 62 0 1 0 -380 0" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-c}" stroke="${CY}" stroke-width="9" fill="none" stroke-linecap="round" transform="rotate(-3 375 790)"/>`;
 if(a>0)o+=`<path d="M690 840L590 812M590 812l30 -16M590 812l22 26" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-a}" stroke="${CY}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(w>0)o+=`<g transform="translate(735 885) rotate(-7) scale(${w})"><text text-anchor="middle" font-size="94" font-weight="800" fill="${CY}">EXAM!</text></g>`;
 const k=P(t,JOY,JOY+.25);if(k>0)o+=`<path d="M640 700l26 28l54 -62" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-k}" stroke="${CH}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 // the lecturer's pointer, from off screen right
 let tx,ty;
 if(t<EX){const tap=Math.abs(Math.sin(t*5))*14;tx=560+Math.sin(t*1.1)*90-tap;ty=720+Math.sin(t*.7+1)*80+tap*.4}else{const p=io(P(t,EX,EX+.35));tx=L(560,1120,p);ty=L(740,1000,p)}
 o+=`<path d="M1100 1010L${tx} ${ty}" stroke="#A86F52" stroke-width="12" stroke-linecap="round"/><circle cx="${tx}" cy="${ty}" r="8" fill="#F4E6D8"/>`;
 return o}
window.STORY={
 dur:11.8, end:9.42, beat:'08-boom-bap',
 vo:[{at:.03,text:'Just one app during the lecture.'},{at:2.45,text:'Hard mode: sixty words first.'},{at:4.78,text:'By word twenty, class got interesting.'},{at:7.42,text:'Phone down. Notebook out.'},{at:9.55,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.35,lines:['Just one app','during the <a>lecture.</a>']},{from:2.45,to:4.68,lines:['<a>Hard mode:</a>','sixty words first.']},{from:4.78,to:7.32,size:74,lines:['By word twenty,','<a>class got interesting.</a>']},{from:7.42,to:9.3,lines:['Phone down.','<a>Notebook out.</a>']}],
 sfx:[{at:0,name:'key'},{at:.27,name:'key'},{at:.54,name:'key'},{at:.81,name:'key'},{at:1.08,name:'key'},{at:TAP,name:'tap'},{at:LOCK,name:'slam'},{at:RS,name:'swipe'},{at:2.55,name:'hop'},...[0,1,2,3,4,5,6].map(i=>({at:PR0+i*.24,name:'swipe'})),{at:HOP2,name:'hop'},...KT.map(a=>({at:a,name:'key'})),{at:EX,name:'swipe'},{at:EX+.32,name:'pop'},{at:LOOK,name:'hop'},{at:RT0,name:'swipe'},{at:FL1,name:'slam'},{at:GO,name:'hop'},{at:JOY,name:'pop'},{at:9.45,name:'pop'}],
 scene(t){ let o='';
 const endp=io(P(t,9.2,9.42)), sh=t>FL1?Math.exp(-(t-FL1)*10)*Math.sin((t-FL1)*55)*8:0;
 o+=`<g opacity="${1-endp}">`;
 o+=`<rect x="0" y="560" width="1080" height="780" fill="#30261F"/>`+board(t);
 o+=`<g transform="translate(0 ${sh})">`;
 // desk: top and front, pencil
 o+=`<rect x="30" y="1318" width="1020" height="56" rx="14" fill="#A86F52"/><rect x="50" y="1324" width="980" height="8" rx="4" fill="#C08463"/><rect x="30" y="1370" width="1020" height="560" fill="#7A4E3C"/><path d="M30 1470H1050M30 1620H1050" stroke="#6B4436" stroke-width="8"/>
 <g transform="translate(150 1330) rotate(-4)"><rect x="0" y="-9" width="120" height="18" rx="4" fill="#D9A441"/><path d="M120 -9L146 0L120 9Z" fill="#F0DFCE"/><rect x="-14" y="-9" width="16" height="18" rx="4" fill="#E8705A"/></g>`;
 // phone: glows, then falls on its back
 const k=t<FL0?1:L(1,.07,inn(P(t,FL0,FL1)));
 if(k>.5)o+=`<ellipse cx="${PH[0]}" cy="${PH[1]}" rx="190" ry="250" fill="#F4E6D8" opacity=".07"/>`;
 o+=ph(PH,t<FL0?screen(t):'',k);
 if(k<1)o+=`<rect x="${PH[0]-128}" y="${DESK-3-k*388}" width="256" height="${Math.max(6,k*388)}" rx="${Math.min(30,k*388/2)}" fill="#0B0908" opacity="${P(t,FL0,FL1)}"/>`;
 // receipt of words
 const n=stripLen(t);
 if(n>2){const top=1325,end=top+n,x0=PH[0]-74,wv=x=>x;
  o+=`<rect x="${x0}" y="${top}" width="148" height="${n}" fill="#FFFAF5"/><rect x="${x0}" y="${top}" width="148" height="10" fill="#000" opacity=".12"/>`;
  for(let j=0;;j++){const y=end-26-j*30;if(y<top+12)break;const wd=60+((j*37)%62);o+=`<rect x="${x0+16}" y="${y}" width="${wd}" height="9" rx="4" fill="#C9AE97"/>`}
  o+=`<ellipse cx="${PH[0]}" cy="${end}" rx="80" ry="20" fill="#F0DFCE"/><ellipse cx="${PH[0]}" cy="${end}" rx="80" ry="20" fill="none" stroke="#D8C7B8" stroke-width="4"/>`}
 o+='</g>';
 // thumb
 let th;
 if(t<TAP-.1){const p=P(t,-.25,TAP-.1),ph2=t*Math.PI/.27,lk=t<.55?-1:t<.85?1:t<1.1?-1:1;
  th=thumb(L(250,520,p),DESK-Math.abs(Math.sin(ph2))*24,{eye:1,look:lk,sq:.9,step:ph2,r:Math.sin(ph2)*4})}
 else if(t<RS+.05){const lean=Math.sin(Math.PI*P(t,TAP-.15,TAP+.2)),wow=P(t,LOCK,LOCK+.12)*(1-P(t,2.05,2.4)),bl=Math.abs(t-2.25)<.06;
  th=thumb(520+lean*22,DESK,{eye:bl?0:1,look:1,r:lean*12,wow,mouth:wow>.3?wow*.7:0,sq:1-wow*.08})}
 else if(t<3.0){const p=P(t,RS+.05,3.0);th=thumb(L(520,455,io(p)),DESK+hop(p,130),{eye:1,wow:1,mouth:1,look:1,sq:1.05,r:L(0,-10,p)})}
 else if(t<HOP2){const land=L(.84,1,back(P(t,3.0,3.15))),shake=Math.sin(Math.PI*P(t,3.55,4.4));
  th=thumb(455,DESK,{eye:1,wow:L(1,.5,P(t,3.2,4.3)),mouth:L(1,.4,P(t,3.2,4.3)),look:.7,sq:land,r:Math.sin(t*16)*6*shake})}
 else if(t<4.95){const p=P(t,HOP2,4.95);th=thumb(L(455,530,io(p)),DESK+hop(p,70),{eye:1,look:1,sq:1.04})}
 else if(t<LOOK){let f=0;KT.forEach(k2=>{if(t>=k2)f=Math.max(f,Math.exp(-(t-k2)*18))});th=thumb(530,DESK-f*22,{eye:.85,look:1,r:6+f*8,sq:1-f*.06})}
 else if(t<FL0-.1){const p=P(t,LOOK,LOOK+.25),bl=Math.abs(t-7.0)<.06;th=thumb(530,DESK+hop(p,70),{eye:bl?0:1,look:t<7.15?-1:1,wow:t<7.15?1:0,mouth:t<7.0?.8:0,sq:t<LOOK+.3?1.05:1})}
 else if(t<GO){const lean=Math.sin(Math.PI*P(t,FL0-.1,GO));th=thumb(530+lean*24,DESK,{eye:1,look:1,r:lean*16,sq:1-lean*.05})}
 else{const p=P(t,GO,8.15),j=P(t,JOY,JOY+.3),bl=Math.abs(t-9.0)<.06;
  th=thumb(L(530,400,io(p)),DESK+hop(p,120)+hop(j,50),{eye:bl?0:1,look:-1,book:back(P(t,7.85,8.1)),sq:t<8.3&&t>8.15?L(.86,1,back(P(t,8.15,8.3))):1+.03*Math.sin(t*6),r:L(-6,0,p)})}
 o+=th;
 o+='</g>';
 return o}};
