// 1 Jan 2027, 21:30. Movie night on the sofa. The thumb scrolls through the whole film, makes everyone rewind and still misses the dragon.
// Block now for two hours: the phone locks, the dragon leans out of the film and pops the popcorn.
const FL=1440, SX=110,SY=585,SW=860,SH=450, PHS=[590,1247,.42], PHB=[610,1060,.8], BX=812;
const RW=2.5, PAU=3.75, Z0=5.05,Z1=5.4, TAP=5.95, Y0=7.2,Y1=7.55, UP=7.6, LEAN=8.25, FIRE=8.62, FEND=9.35;
const bump=(t,a,b)=>Math.sin(Math.PI*P(t,a,b));
const LOCKI=`<path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#C9AE97" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/>`;
// dragon, front view, centred on its head
function dragon(x,y,s,{flap=0,mouth=0,look=0,ly=0,lid=1,r=0,body=1,wink=0}={}){
 const w=sg=>`<g transform="scale(${sg} 1) translate(60 120) rotate(${-flap*28})"><path d="M0 0Q90 -150 250 -120Q232 -70 246 -20Q190 -40 168 24Q130 -6 92 52Q60 20 0 50Z" fill="#3F6B62"/><path d="M0 0Q90 -150 250 -120M20 10L246 -20M20 20L168 24M14 30L92 52" stroke="#2C4D47" stroke-width="8" fill="none"/></g>`;
 const eye=sg=>{const c=sg*50,l=wink&&sg>0?0:lid;return l<.15?`<path d="M${c-26} -52q26 20 52 0" stroke="#1E332F" stroke-width="10" fill="none" stroke-linecap="round"/>`:`<circle cx="${c}" cy="-56" r="37" fill="#FFF9F3"/><circle cx="${c+look*14}" cy="${-54+ly*13}" r="16" fill="#1E332F"/>${l<1?`<path d="M${c-39} ${-60+(1-l)*8}A39 39 0 0 1 ${c+39} ${-60+(1-l)*8}Z" fill="#4D8472"/><path d="M${c-37} ${-60+(1-l)*8}H${c+37}" stroke="#1E332F" stroke-width="7" stroke-linecap="round"/>`:''}`};
 return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body?w(1)+w(-1)+`<path d="M-62 60Q-110 190 -62 250Q0 290 62 250Q110 190 62 60Z" fill="#5E9C86"/><path d="M-34 80Q-62 180 -30 240Q0 258 30 240Q62 180 34 80Z" fill="#F2DDA4"/><path d="M-44 120H44M-50 160H50M-46 200H46" stroke="#D9BE7C" stroke-width="7"/>`:''}
 <path d="M-62 -84Q-104 -130 -84 -178Q-50 -160 -30 -96ZM62 -84Q104 -130 84 -178Q50 -160 30 -96Z" fill="#F2DDA4"/><path d="M-18 -92L0 -142L18 -92Z" fill="#E8705A"/>
 ${mouth?`<path d="M-72 40Q-70 ${70+mouth*90} 0 ${76+mouth*94}Q70 ${70+mouth*90} 72 40Z" fill="#4D8472"/><path d="M-54 44Q-50 ${56+mouth*74} 0 ${60+mouth*76}Q50 ${56+mouth*74} 54 44Z" fill="#7A2B22"/>`:''}
 <path d="M-92 -50C-96 -116 96 -116 92 -50C92 -20 104 10 96 38C84 82 -84 82 -96 38C-104 10 -92 -20 -92 -50Z" fill="#5E9C86"/><ellipse cy="36" rx="82" ry="34" fill="#77B29B"/><ellipse cx="-30" cy="22" rx="9" ry="7" fill="#1E332F"/><ellipse cx="30" cy="22" rx="9" ry="7" fill="#1E332F"/>
 ${mouth?'<path d="M-52 60l12 24 12 -18ZM52 60l-12 24 -12 -18Z" fill="#FFF9F3"/>':'<path d="M-44 48Q0 62 44 48" stroke="#1E332F" stroke-width="7" fill="none" stroke-linecap="round"/>'}${eye(-1)}${eye(1)}</g>`}
// flame from (x1,y1) to (x2,y2)
function flame(x1,y1,x2,y2,k,w,t){if(k<=0)return'';const a=Math.atan2(y2-y1,x2-x1)*57.3,d=Math.hypot(x2-x1,y2-y1)*k;let o=`<g transform="translate(${x1} ${y1}) rotate(${a})">`;
 [['#E8705A',1,1],['#F2A24B',.84,.66],['#FFE3A1',.62,.34]].forEach(([c,l,h],i)=>{const f=1+.07*Math.sin(t*34+i*2);o+=`<path d="M0 ${-12*h}C${d*.4*l} ${-w*h*1.1*f} ${d*.8*l} ${-w*h*1.3} ${d*l*f} ${Math.sin(t*26+i)*12}C${d*.8*l} ${w*h*1.3} ${d*.4*l} ${w*h*1.1*f} 0 ${12*h}Z" fill="${c}"/>`});return o+'</g>'}
const corn=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><circle cx="-13" cy="3" r="15" fill="#FFF2D6"/><circle cx="12" cy="6" r="15" fill="#FFF9EA"/><circle cx="1" cy="-11" r="16" fill="#FFFDF6"/><circle cx="1" cy="4" r="6" fill="#F2C46B"/></g>`;
function bucket(t,px){const pop=C((t-FIRE-.18)/.3);let o='';
 // before: bare kernels, after: a mountain of popcorn
 if(!pop)for(let i=0;i<9;i++)o+=`<circle cx="${BX-56+i*14}" cy="${FL-154-(i%3)*7}" r="10" fill="${i%2?'#D9A441':'#F2C46B'}"/>`;
 else for(let i=0;i<22;i++){const row=i<8?0:i<14?1:i<19?2:3,n=[8,6,5,3][row],j=i-[0,8,14,19][row];o+=corn(BX+(j-(n-1)/2)*25,FL-156-row*27,back(C(pop*2.2-row*.28))*1.08,i*47)}
 return o+`<path d="M${BX-76} ${FL-158}H${BX+76}L${BX+58} ${FL}H${BX-58}Z" fill="#FFF6EE"/>`+[-1,0,1].map(i=>`<path d="M${BX+i*48-13} ${FL-158}h26l${-i*4-3} 158h-20Z" fill="#D9573F"/>`).join('')}
function feed(t){let o='';const n=t<RW?t:RW+(t-PAU>0?(t-PAU)*.6:0),sc=n*900;for(let i=0;i<9;i++){const y=((i*300-sc)%2700+2700)%2700+500;if(y<1700)o+=`<rect x="290" y="${y-132}" width="500" height="264" rx="36" fill="${COL[(i*2)%8]}" opacity=".95"/><circle cx="376" cy="${y-60}" r="34" fill="#FFF6EE"/><path d="M436 ${y-60}H720M350 ${y+30}H730M350 ${y+78}H610" stroke="#FFF6EE" stroke-width="26" stroke-linecap="round" opacity=".8"/>`}return o}
function screen(t){if(t<Z0)return feed(t);
 const k=P(t,TAP,TAP+.05);if(t<TAP+.16){let o=`<text x="540" y="790" text-anchor="middle" font-size="92" font-weight="800" fill="#FFF6EE">Block now</text>`;
  ['30 min','1 hour','2 hours'].forEach((l,i)=>{const y=930+i*190,on=i==2;o+=`<g transform="translate(540 ${y}) scale(${on?1-.07*k:1})"><rect x="-236" y="-78" width="472" height="156" rx="46" fill="${on?(k?'#FFF6EE':'#E8705A'):'#46362E'}"/><text text-anchor="middle" y="27" font-size="76" font-weight="800" fill="${on&&k?'#E8705A':'#FFF6EE'}">${l}</text></g>`});return o}
 const a=back(P(t,TAP+.16,TAP+.42));return `<g transform="translate(540 1054) scale(${1.85*a}) rotate(${Math.sin(t*50)*6*(1-P(t,TAP+.2,TAP+.6))})">${LOCKI}</g><text x="540" y="780" text-anchor="middle" font-size="92" font-weight="800" fill="#FFF6EE">2 hours</text><text x="540" y="1330" text-anchor="middle" font-size="62" font-weight="700" fill="#F09878">Blocked until</text><text x="540" y="1444" text-anchor="middle" font-size="116" font-weight="800" fill="#FFF6EE">23:30</text>`}
function film(t){ // inside the projector picture
 const X=SX+SW/2;let o=`<rect x="${SX}" y="${SY}" width="${SW}" height="${SH}" fill="#E9A25E"/><rect x="${SX}" y="${SY+250}" width="${SW}" height="220" fill="#F2C46B"/><circle cx="${SX+660}" cy="${SY+250}" r="92" fill="#FFF0C4"/><path d="M${SX} ${SY+360}L260 ${SY+230}L400 ${SY+350}L560 ${SY+250}L760 ${SY+370}L970 ${SY+260}V1040H${SX}Z" fill="#B9674A"/>`;
 // castle
 o+=`<g fill="#5B3546"><path d="M170 1040V800h24v-22h22v22h24v-22h22v22h24v90h80v-20h22v20h24v150Z"/><path d="M158 800L228 700L298 800Z" fill="#7A3F36"/><rect x="212" y="840" width="32" height="50" rx="16" fill="#F2C46B"/></g>`;
 // film time runs, rewinds, then stands still
 const ft=t<RW?t:t<PAU?L(RW,.15,(t-RW)/(PAU-RW)):.15;
 if(t<UP){const x=L(560,800,.5-.5*Math.cos(ft*2.6)),y=SY+168+Math.sin(ft*5)*26,fl=Math.sin(ft*13);const close=io(P(t,PAU,PAU+.3));
  const f=t<PAU?.55+.45*Math.sin(ft*4+1.2):0;
  if(f>.25)o+=flame(x-20,y+62,250,SY+190,f,44,t);
  o+=dragon(L(x,600,close),L(y,SY+230,close),L(.78,1.45,close),{flap:fl*(1-close),mouth:t<PAU?.75:0,look:close?-.35:-.8,ly:close*.9,lid:close>.5?.45:1,r:t<PAU?-7:0});
  if(t>RW&&t<PAU+.05){for(let i=0;i<4;i++)o+=`<rect x="${SX}" y="${SY+((t*1400+i*120)%SH)}" width="${SW}" height="20" fill="#FFF" opacity=".38"/>`}
 }
 return o}
window.STORY={
 dur:12.4, end:9.9, beat:'01-late-night-lofi',
 vo:[{at:.03,text:"You saw the movie. Your thumb didn't."},{at:2.5,text:'Wait, rewind. Who is that guy?'},{at:5.1,text:'Block now. One tap, two hours.'},{at:7.55,text:'Turns out, there was a dragon.'},{at:10.05,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.4,lines:['You saw the movie.',"<a>Your thumb didn't.</a>"]},{from:2.5,to:4.95,lines:['"Wait, rewind.','<a>Who is that guy?"</a>']},{from:5.1,to:7.3,lines:['Block now.','<a>One tap, 2 hours.</a>']},{from:7.55,to:9.75,lines:['Turns out, there','<a>was a dragon.</a>']}],
 sfx:[{at:0,name:'swipe'},{at:.5,name:'swipe'},{at:1,name:'swipe'},{at:1.5,name:'swipe'},{at:2,name:'swipe'},{at:RW,name:'hop'},{at:RW+.15,name:'swipe'},{at:PAU,name:'tap'},{at:4.4,name:'hop'},{at:Z0,name:'pop'},{at:TAP,name:'tap'},{at:TAP+.16,name:'slam'},{at:Y0,name:'swipe'},{at:LEAN,name:'hop'},{at:FIRE,name:'swipe'},...[0,1,2,3,4,5].map(i=>({at:FIRE+.18+i*.09,name:'pop'})),{at:9.93,name:'pop'}],
 scene(t){let o=`<g opacity="${1-io(P(t,9.65,9.9))}"><rect y="555" width="1080" height="885" fill="#231A2B"/>`;
 // projector picture with its glow
 o+=`<rect x="${SX-40}" y="${SY-34}" width="${SW+80}" height="${SH+74}" rx="40" fill="#E9A25E" opacity=".16"/><clipPath id="film"><rect x="${SX}" y="${SY}" width="${SW}" height="${SH}" rx="14"/></clipPath><g clip-path="url(#film)">${film(t)}</g>`;
 const ic=(d,w)=>`<g transform="translate(886 650)"><circle r="46" fill="#1B1613" opacity=".8"/><path d="${d}" fill="#FFF6EE"/></g>`;
 if(t>RW&&t<PAU)o+=ic('M-4 -20V20L-30 0ZM24 -20V20L-2 0Z');else if(t>=PAU&&t<UP)o+=ic('M-18 -20h13v40h-13ZM5 -20h13v40H5Z');
 // the dragon leaves the film
 let hx=0,hy=0;const q=io(P(t,LEAN,LEAN+.35)),fk=P(t,FIRE,FIRE+.14)*(1-P(t,FEND-.15,FEND));
 if(t>=UP){const a=back(P(t,UP,UP+.4));hx=L(600,600,q);hy=L(SY+620-a*390,SY+290,q)+Math.sin(t*4)*6;const sc=L(1.3,1.62,q),fl=Math.sin(t*9);
  const D=dragon(hx,hy,sc,{flap:fl,mouth:fk>0?1:P(t,LEAN,LEAN+.2)*(1-P(t,FEND,FEND+.1))*.5,look:t<LEAN?-.6:fk>0?.8:-.6,ly:.7,wink:t>FEND+.02,r:q*-4});
  if(q<.02)o+=`<g clip-path="url(#film)">${D}</g>`;else o+=D}
 // sofa
 o+=`<path d="M-20 ${FL-16}Q-20 ${FL-40} 10 ${FL-40}H1070Q1100 ${FL-40} 1100 ${FL-16}V1920H-20Z" fill="#5A3340"/><rect x="-20" y="${FL-14}" width="1120" height="500" fill="#6E3F4B"/><path d="M360 ${FL+8}V1920M730 ${FL+8}V1920" stroke="#4A2934" stroke-width="10"/><rect x="-20" y="${FL-14}" width="1120" height="12" fill="#8A5260"/>`;
 // phone, small on the sofa, big for Block now
 const z=io(P(t,Z0,Z1))*(1-io(P(t,Y0,Y1))),px=L(PHS[0],PHB[0],z),py=L(PHS[1],PHB[1],z),ps=L(PHS[2],PHB[2],z);
 const sm=t>Y1?io(P(t,UP,UP+.2)):0;
 const ph=`<g transform="translate(${px+sm*-28} ${py+sm*18}) scale(${ps*(1-sm*.08)}) translate(-540 -1080)">${phone(screen(t))}<rect x="236" y="618" width="608" height="924" rx="78" fill="none" stroke="#9A7A62" stroke-width="9"/></g>`;
 // thumb
 let x=330,y=FL,k={s:1.06,eye:1,look:1,sq:1,r:0};
 if(t<RW){const u=(t+.18)%.5/.5,s=Math.sin(Math.PI*C(u*1.5));x=330+s*52;y=FL-s*96;k.r=10+s*16;k.sq=1+s*.06;k.mouth=0}
 else if(t<Z0){const h=bump(t,RW,RW+.35)+bump(t,4.35,4.65)*.7;x=L(330,290,io(P(t,RW,RW+.3)));y=FL-h*90;k.wow=t<4.9?.8:0;k.mouth=t<4.7?.5+.4*Math.abs(Math.sin(t*11)):0;k.look=.5;k.r=Math.sin(t*7)*4;k.eye=Math.abs(t-4.1)<.06?0:1}
 else if(t<Y0){x=L(290,215,io(P(t,Z0,Z1)));const j=P(t,TAP-.34,TAP),b=P(t,TAP+.1,TAP+.42);if(t<TAP+.1){x=L(215,322,io(j));y=FL-io(j)*128-bump(j,0,1)*60;k.r=j*24}else{x=L(322,205,out(b));y=L(FL-128,FL,inn(b));k.r=24*(1-b)}k.sq=b>=1?L(.86,1,back(P(t,TAP+.42,TAP+.65))):1}
 else{x=L(205,290,io(P(t,Y0,Y1)));k.look=.6;k.wow=P(t,UP+.15,UP+.3);k.mouth=k.wow*.9;const j=bump(t,LEAN+.1,LEAN+.4);y=FL-j*70;x-=q*20;if(fk>0){x+=Math.sin(t*60)*3;k.r=-9}if(t>FEND){k.mouth=0;k.wow=.3;k.r=Math.sin(t*12)*5;y-=Math.abs(Math.sin((t-FEND)*13))*26}}
 if(z>.02)o+=bucket(t)+ph+thumb(x,y,k);else o+=ph+bucket(t)+thumb(x,y,k);
 if(fk>0)o+=flame(hx+8,hy+150,BX,FL-170,fk,60,t);
 // flying popcorn, one piece lands on the thumb
 const f0=FIRE+.2;if(t>f0){for(let i=0;i<16;i++){const u=(t-f0-i*.025);if(u<0)continue;const vx=(i*73%17-9)*34,vy=-520-(i*41%9)*58,cx=BX+vx*u,cy=FL-190+vy*u+1050*u*u;if(cy<FL+40&&cx<1060)o+=corn(cx,cy,1.05,u*400+i*40)}
  const p=P(t,f0,f0+.62);o+=corn(L(BX,x,p),p<1?L(FL-200,FL-252,p)-Math.sin(p*3.14)*210:y-252,1.5,p*360)}
 return o+'</g>'}};
