// 1 Jan 2027, 08:30. Early morning: the thumb is on its phone before the rooster has crowed. Insights shows the first pickup at 06:02.
// The next morning coffee goes first, the first pickup moves to 08:40, and the rooster finally wins (and gets a medal).
const FL=1400, TX=262, BY=1330, RX=742, RY=1016;
const INH=.45, SEE=1.15, Z0=2.5,Z1=2.9, CARD=3.15, TICK=4.1, B0=5.25,B1=5.55, N0=5.5,N1=6.35, CROW=6.45, CUP=6.95, UP0=7.65,UP1=7.95, WIN=8.35;
const HAND=[470,1180,.27], BIG=[628,1020,.8], MED=[618,1202,.41], BEDS=[905,1262,.01];
const mix=(a,b,p)=>a.map((v,i)=>L(v,b[i],p)), bump=(t,a,b)=>Math.sin(Math.PI*P(t,a,b));
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)), cm=(a,b,p)=>{const x=hex(a),y=hex(b);return `rgb(${x.map((v,i)=>Math.round(L(v,y[i],C(p)))).join(',')})`};
// daylight: 0 night, 1 full morning
const day=t=>t<N0?.22+t*.012:t<N0+.4?L(.28,0,io(P(t,N0,N0+.4))):L(0,1,io(P(t,N0+.42,N1+.25)));
// minutes after midnight on the wall clock
const mins=t=>t<N0?362:L(362,362+24*60+138,io(P(t,N0,N1)))+20*io(P(t,N1+.4,UP0));
function rooster(x,y,{puff=0,open=0,droop=0,wow=0,r=0,medal=0,look=-1,s=1}={}){const hy=-178+droop*34-puff*14, hx=-52-droop*6-open*10;
 return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
 <path d="M52 -96C96 -130 90 -206 140 -214C128 -170 150 -140 118 -96C104 -70 76 -66 52 -76Z" fill="#48706E"/><path d="M58 -90C100 -100 120 -160 164 -150C146 -122 150 -84 108 -68Z" fill="#5E8C8A"/><path d="M58 -78C96 -76 124 -110 158 -92C138 -70 128 -48 86 -50Z" fill="#D9A441"/>
 <path d="M-14 -34V0h-18M20 -34V0h-18" stroke="#D9A441" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M${hx-26} ${hy+10}C${hx-34} ${hy+60} -72 -90 -62 -62C-48 -18 46 -18 70 -62C84 -92 62 -108 40 -102C14 -96 ${hx+40} ${hy+70} ${hx+30} ${hy+6}Z" fill="#F4E6D8"/>
 <ellipse cx="${-8-puff*14}" cy="${-74-puff*4}" rx="${56+puff*16}" ry="${44+puff*14}" fill="#F4E6D8"/><path d="M4 -84C30 -96 56 -84 58 -62C40 -46 12 -52 4 -84Z" fill="#DCC6AE"/>
 <g transform="translate(${hx} ${hy}) rotate(${droop*-10+open*16})"><path d="M-22 -22C-34 -58 -10 -62 -8 -38C-6 -70 18 -66 14 -36C26 -56 42 -40 26 -14Z" fill="#E8705A" transform="rotate(${droop*26})"/><circle r="33" fill="#F4E6D8"/>
 <path d="M-26 -8L-64 ${-2-open*16}L-28 6Z" fill="#E3B04F"/><path d="M-27 4L-58 ${6+open*24}L-22 16Z" fill="#C98F2E"/><path d="M-22 18Q-34 46 -18 50Q-4 44 -12 20Z" fill="#E8705A"/>
 ${open>.6?`<path d="M-14 -8q9 -10 18 0" stroke="#3A1D14" stroke-width="6" fill="none" stroke-linecap="round"/>`:`<circle cx="-5" cy="-7" r="${10+wow*5}" fill="#FFF"/><circle cx="${-5+look*4}" cy="${-6+droop*2}" r="${6-wow*1.5}" fill="#3A1D14"/>`}</g>
 ${medal>0?`<g transform="translate(-30 -94) scale(${medal})"><path d="M-22 -32L0 6L22 -32" stroke="#E8705A" stroke-width="11" fill="none"/><circle cy="18" r="25" fill="#F2C46B"/><circle cy="18" r="25" fill="none" stroke="#C98F2E" stroke-width="5"/><text y="31" text-anchor="middle" font-size="36" font-weight="800" fill="#8A5A1E">1</text></g>`:''}</g>`}
function wall(t){const d=day(t);let o=`<rect x="0" y="560" width="1080" height="840" fill="${cm('#2A211C','#4A382E',d)}"/>`;
 // window
 o+=`<clipPath id="wn"><rect x="470" y="610" width="470" height="420" rx="24"/></clipPath><g clip-path="url(#wn)"><rect x="470" y="610" width="470" height="420" fill="${d<.3?cm('#1F2A40','#54497A',d/.3):cm('#54497A','#E9B183',(d-.3)/.7)}"/><rect x="470" y="800" width="470" height="230" fill="${d<.3?cm('#2B3A58','#C98F78',d/.3):cm('#C98F78','#F3CF9A',(d-.3)/.7)}" opacity=".7"/>`;
 for(let i=0;i<12;i++)o+=`<circle cx="${490+(i*i*41+i*127)%430}" cy="${630+(i*i*23+i*71)%220}" r="4" fill="#FFF6EE" opacity="${C(1-d*2.6)*(.5+.5*Math.abs(Math.sin(t*2+i)))}"/>`;
 const sy=L(1010,700,io(C((d-.15)/.85)));o+=`<circle cx="575" cy="${sy}" r="74" fill="#F2C46B" opacity=".28"/><circle cx="575" cy="${sy}" r="48" fill="#F2C46B" opacity="${C(d*5)}"/>`;
 o+=`<ellipse cx="560" cy="1040" rx="260" ry="110" fill="${cm('#2C3A33','#8FA35B',d)}"/><ellipse cx="860" cy="1050" rx="240" ry="140" fill="${cm('#24312B','#7A8F55',d)}"/></g><path d="M470 820H940" stroke="#6B4A3A" stroke-width="0"/><rect x="470" y="610" width="470" height="420" rx="24" fill="none" stroke="#7A5543" stroke-width="18"/><rect x="450" y="1012" width="510" height="28" rx="10" fill="#A86F52"/>`;
 // wall clock
 const m=mins(t),ha=m/720*360,ma=m/60*360;o+=`<g transform="translate(262 740)"><circle r="98" fill="#FFFAF5" stroke="#5E8C8A" stroke-width="15"/>${[...Array(12)].map((_,i)=>`<path d="M0 -76V-${i%3?68:60}" stroke="#6B5D54" stroke-width="${i%3?5:8}" stroke-linecap="round" transform="rotate(${i*30})"/>`).join('')}<path d="M0 6V-38" stroke="#3A1D14" stroke-width="12" stroke-linecap="round" transform="rotate(${ha})"/><path d="M0 8V-58" stroke="#E8705A" stroke-width="8" stroke-linecap="round" transform="rotate(${ma})"/><circle r="8" fill="#3A1D14"/></g>`;
 return o}
function screen(t){ // insights, today
 if(t<Z0+.05){let o='';const off=(t*520)%330;for(let k=0;k<4;k++)o+=`<rect x="290" y="${650+k*330-off}" width="500" height="300" rx="34" fill="${COL[(k+Math.floor(t*520/330))*2%9]}"/><circle cx="540" cy="${800+k*330-off}" r="64" fill="#FFF6EE" opacity=".85"/>`;return o}
 const two=t>N1,c=two?1:back(P(t,CARD-.25,CARD+.1)),fl=two?0:bump(t,CARD+.9,CARD+1.25);let o=`<text x="300" y="752" font-size="68" font-weight="800" fill="#FFF6EE">Insights</text><text x="300" y="812" font-size="42" font-weight="600" fill="#C9AE97">Today</text>`;
 if(c>0)o+=`<g transform="translate(540 980) scale(${c*(1+fl*.06)}) translate(-540 -980)"><rect x="288" y="850" width="504" height="262" rx="40" fill="${two?'#5E8C8A':'#E8705A'}"/><text x="326" y="926" font-size="50" font-weight="700" fill="#FFF6EE">First pickup</text><text x="322" y="1066" font-size="144" font-weight="800" fill="#FFF6EE" letter-spacing="-4">${two?'08:40':'06:02'}</text></g>`;
 const n=two?1:1+Math.floor(C((t-TICK)/.9)*6),b=two?1:back(P(t,CARD+.15,CARD+.5));
 if(b>0){o+=`<g transform="translate(540 1290) scale(${b}) translate(-540 -1290)"><rect x="288" y="1146" width="504" height="300" rx="40" fill="#3A2D26"/><text x="326" y="1216" font-size="46" font-weight="700" fill="#C9AE97">Pickups</text><text x="754" y="1224" text-anchor="end" font-size="76" font-weight="800" fill="#FFF6EE">${n}</text>`;
  for(let i=0;i<8;i++){const h=two?(i==4?60:10):(i==1?30+n*18:10);o+=`<rect x="${326+i*54}" y="${1412-h}" width="36" height="${h}" rx="9" fill="${h>10?'#F09878':'#5B463B'}"/>`}o+='</g>'}
 return o}
function ph([cx,cy,s],inside,r=0){return `<g transform="translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(-540 -1080)">${phone(inside)}<rect x="236" y="618" width="608" height="924" rx="78" fill="none" stroke="#9A7A62" stroke-width="7"/></g>`}
function mug(x,y,s,t,r=0){let o=`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M44 -62h18a24 24 0 0 1 0 48h-20" fill="none" stroke="#FFFAF5" stroke-width="13"/><path d="M-50 -84H50V-20Q50 0 30 0H-30Q-50 0 -50 -20Z" fill="#FFFAF5"/><ellipse cy="-84" rx="50" ry="11" fill="#5B3B2E"/><path d="M0 -24C-28 -42 -10 -58 0 -44C10 -58 28 -42 0 -24Z" fill="#E8705A"/>`;
 for(let i=0;i<3;i++){const p=(t*.7+i/3)%1;o+=`<path d="M${-26+i*26} ${-104-p*70}q14 -16 0 -32t0 -32" stroke="#FFF6EE" stroke-width="8" stroke-linecap="round" fill="none" opacity="${Math.sin(p*Math.PI)*.6}"/>`}return o+'</g>'}
window.STORY={
 dur:12.4, end:9.9, beat:'09-bright-pop',
 vo:[{at:.03,text:'Up before the rooster. For your phone.'},{at:2.48,text:'Insights saw it. First pickup, six oh two.'},{at:5.33,text:'So tomorrow, coffee goes first.'},{at:7.65,text:'And the rooster finally wins one.'},{at:10.05,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.4,size:76,lines:['Up before the rooster.','<a>For your phone.</a>']},{from:2.48,to:5.2,lines:['Insights saw it.','<a>First pickup: 06:02.</a>'],size:78},{from:5.33,to:7.5,lines:['So tomorrow,','<a>coffee goes first.</a>']},{from:7.65,to:9.75,lines:['And the rooster','<a>finally wins one.</a>']}],
 sfx:[{at:0,name:'swipe'},{at:.6,name:'swipe'},{at:1.2,name:'swipe'},{at:SEE,name:'fall'},{at:Z0,name:'hop'},{at:CARD,name:'pop'},...[0,1,2,3,4,5].map(i=>({at:TICK+.15*(i+1),name:'tap'})),{at:B0,name:'swipe'},{at:N0,name:'swipe'},{at:CROW,name:'slam'},{at:CROW+.05,name:'hop'},{at:CROW+.3,name:'hop'},{at:CUP,name:'pop'},{at:UP0,name:'swipe'},{at:WIN,name:'pop'},{at:WIN+.35,name:'hop'},{at:9.93,name:'pop'}],
 scene(t){let o=`<g opacity="${1-io(P(t,9.65,9.9))}">`+wall(t);
 // rooster on the sill
 const inh=io(P(t,INH,SEE-.1))*(1-P(t,SEE,SEE+.12)),dr=io(P(t,SEE+.45,SEE+.9))*(1-io(P(t,N0,N0+.3))),cr=P(t,CROW-.05,CROW+.05)*(1-P(t,7.2,7.35)),w=t>WIN?1:0,dj=w*Math.abs(Math.sin((t-WIN)*8))*16;
 o+=rooster(RX,RY-dj,{s:1.12,puff:Math.max(inh,cr*.8,w*.6,bump(t,CROW-.35,CROW+.1)),open:cr?(.75+.25*Math.sin(t*40))*cr:inh*.55,droop:dr,wow:P(t,SEE,SEE+.08)*(1-P(t,SEE+.5,SEE+.8)),r:cr*Math.sin(t*36)*2+w*Math.sin((t-WIN)*8)*5,medal:back(P(t,WIN,WIN+.3)),look:-1});
 if(cr>0)for(let i=0;i<3;i++){const p=((t-CROW)*2.2+i/3)%1;o+=`<path d="M${RX-150-p*90} ${RY-260-p*26}Q${RX-176-p*104} ${RY-196} ${RX-150-p*90} ${RY-132+p*26}" stroke="#F2C46B" stroke-width="12" stroke-linecap="round" fill="none" opacity="${Math.sin(p*Math.PI)*cr}"/>`}
 // floor, bed, nightstand
 o+=`<rect x="0" y="${FL}" width="1080" height="520" fill="#241B16"/><rect x="0" y="${FL}" width="1080" height="14" fill="#6B4436"/>
 <rect x="810" y="1262" width="180" height="20" rx="8" fill="#A86F52"/><rect x="826" y="1280" width="148" height="124" fill="#7A4E3C"/><rect x="842" y="1300" width="116" height="40" rx="8" fill="#6B4436"/><circle cx="900" cy="1320" r="7" fill="#D9A441"/>
 <rect x="70" y="1130" width="34" height="276" rx="14" fill="#7A4E3C"/><rect x="742" y="1256" width="30" height="150" rx="12" fill="#7A4E3C"/><rect x="92" y="1316" width="660" height="66" rx="18" fill="#F4E6D8"/><rect x="100" y="1262" width="150" height="76" rx="34" fill="#FFFAF5"/>`;
 const zp=io(P(t,Z0,Z1)), inHand=t<Z0, lit=inHand;
 if(lit)o+=`<radialGradient id="gl"><stop offset="0" stop-color="#BFD4E8"/><stop offset="1" stop-color="#BFD4E8" stop-opacity="0"/></radialGradient><ellipse cx="420" cy="1180" rx="320" ry="280" fill="url(#gl)" opacity="${.34+.05*Math.sin(t*12)}"/>`;
 // thumb
 let x=TX,y=BY,k={s:1.12,eye:1,look:1,sq:1,r:0};
 const wk=P(t,CROW,CROW+.1);
 if(t<Z0){const sw=Math.max(...[0,.6,1.2,1.8].map(a=>bump(t,a-.08,a+.25)));k.r=7+sw*7;k.eye=.62+.2*sw;k.look=1;k.sq=.97-sw*.04;if(t>SEE+.55&&t<SEE+1.05){k.look=.9;k.eye=.95}}
 else if(t<B0){const j=bump(t,CARD,CARD+.3);x=L(TX,214,io(P(t,Z0,Z1)));y-=j*46;k.wow=P(t,CARD,CARD+.1)*(1-P(t,TICK+1,TICK+1.1));k.mouth=k.wow*.8;k.look=.9;k.r=Math.sin(t*7)*2;k.eye=Math.abs(t-5.1)<.06?0:1}
 else if(t<CROW){const q=P(t,N0-.1,N0+.12);x=L(214,TX,io(P(t,B0,B1)));k.eye=1-q;k.z=q>.9?t*.9+.1:0;k.sq=1-q*.05+Math.sin(t*6)*.02*q;k.r=-q*6}
 else if(t<CUP){const p=P(t,CROW,CROW+.38);y+=hop(p,110);k.wow=1-P(t,CROW+.35,CUP);k.mouth=k.wow;k.r=L(-6,4,p);k.look=.8;k.sq=p<1?1.06:L(.86,1,back(P(t,CROW+.38,CROW+.5)))}
 else{const sip=bump(t,CUP+.25,CUP+.75)+bump(t,8.95,9.4);k.eye=sip>.25?0:1;k.look=t<UP0?.6:1;k.r=-sip*7;k.sq=1+Math.sin(t*6)*.015;y-=bump(t,WIN+.05,WIN+.4)*44}
 o+=thumb(x,y,k);
 if(t>=CUP){const sip=bump(t,CUP+.25,CUP+.75)+bump(t,8.95,9.4);o+=mug(L(x+104,x+62,sip),L(y-40,y-62,sip),.95*back(P(t,CUP,CUP+.25)),t,-sip*16)}
 // blanket over the feet
 const bw=Math.sin(t*3)*4;o+=`<path d="M150 1344Q${200+bw} 1296 ${300} 1312Q420 1330 520 1306Q660 1284 752 1322V1386H150Z" fill="#5E8C8A"/><path d="M150 1344Q${200+bw} 1296 300 1312Q420 1330 520 1306Q660 1284 752 1322V1340Q660 1306 520 1328Q420 1350 300 1334Q200 1320 150 1362Z" fill="#7DAAA7"/>`;
 // phone: in bed, big, away, back up
 if(t<Z0)o+=ph([HAND[0],HAND[1]+Math.sin(t*5)*3,HAND[2]],screen(t),-8);
 else if(t<B0)o+=ph(mix(HAND,BIG,zp),screen(t),-8*(1-zp));
 else if(t<B1){const p=io(P(t,B0,B1)),q=mix(BIG,[900,1215,.13],p);o+=ph(q,screen(t),p*80)}
 else if(t<UP0)o+=`<rect x="832" y="1244" width="136" height="18" rx="9" fill="#0B0908" stroke="#9A7A62" stroke-width="4"/>`;
 else{const p=back(P(t,UP0,UP1));o+=ph(mix([900,1215,.1],MED,p),screen(t),(1-p)*60)}
 if(t>WIN)for(let i=0;i<22;i++){const a=i*2.4,p=P(t,WIN,WIN+1.3),v=140+(i*53)%170;o+=`<rect x="${RX+Math.cos(a)*v*out(p)}" y="${RY-130+Math.sin(a)*v*out(p)+p*p*190}" width="15" height="21" rx="3" fill="${COL[i%9]}" opacity="${1-p*p}" transform="rotate(${t*200+i*50} ${RX+Math.cos(a)*v*out(p)} ${RY-120+Math.sin(a)*v*out(p)+p*p*190})"/>`}
 return o+'</g>'}};
