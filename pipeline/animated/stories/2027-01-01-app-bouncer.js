// 1 Jan 2027, 18:30. On the street at night the phone is a club with a bouncer. From nine to five the thumb is not on the list, after five
// it gets fifteen minutes on the dance floor, then the bouncer carries it out. And the thumb hired the bouncer itself: it is its own schedule.
const FL=1400, CX=618, CLUB=[CX,1018,.8], TX=226, DOOR=CX, SIDE=900;
const C0=2.35,C1=3.0, OPEN=3.05, IN0=3.3,IN1=3.75, D0=3.8,D1=5.05, LIM=5.1, B0=5.25,B1=5.5, O0=5.75,O1=6.45, PUT=6.55, BK=6.9, CARD=7.5, INK=8.35;
const bump=(t,a,b)=>Math.sin(Math.PI*P(t,a,b));
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)), cm=(a,b,p)=>{const x=hex(a),y=hex(b);return `rgb(${x.map((v,i)=>Math.round(L(v,y[i],C(p)))).join(',')})`};
const LOCKI=`<path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#C9AE97" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/>`;
const clk=t=>{const m=Math.round(L(624+Math.min(t,C0)*3,1020,io(P(t,C0,C1))));return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const left=t=>Math.max(0,15-Math.floor(C((t-D0)/(D1-D0))*15.99));
// the bouncer: a bigger thumb in a suit with sunglasses and an earpiece
function bouncer(x,y,k){const {r=0,sq=1,s=1.34}=k;return thumb(x,y,{...k,s,eye:1})+`<g transform="translate(${x} ${y}) rotate(${r}) scale(${1.24*s*(2-sq)} ${.96*s*sq})">
 <path d="M-66 -34C-70 -52 -68 -62 -66 -70Q0 -46 66 -70C68 -62 70 -52 66 -34C60 -14 -60 -14 -66 -34Z" fill="#2A3350"/><path d="M-20 -59L0 -24L20 -59Q0 -54 -20 -59Z" fill="#FFF6EE"/><path d="M-5 -54H5L8 -30L0 -22L-8 -30Z" fill="#E8705A"/>
 <path d="M-54 -138H-4V-120Q-6 -102 -28 -102Q-50 -102 -54 -120ZM4 -138H54V-120Q50 -102 28 -102Q6 -102 4 -120Z" fill="#14100E"/><path d="M-60 -136H60" stroke="#14100E" stroke-width="9" stroke-linecap="round"/><path d="M-44 -128L-32 -112M14 -128L26 -112" stroke="#FFF" stroke-width="5" stroke-linecap="round" opacity=".45"/>
 <path d="M60 -128q12 8 4 20t4 20t-4 18" stroke="#C9AE97" stroke-width="5" fill="none" stroke-linecap="round"/></g>`}
function screen(t){
 if(t<OPEN)return `<g><text x="540" y="800" text-anchor="middle" font-size="150" font-weight="800" fill="#FFF6EE" letter-spacing="-4">${clk(t)}</text><text x="540" y="876" text-anchor="middle" font-size="45" font-weight="700" fill="#F09878">Blocked 09:00 to 17:00</text></g><g transform="translate(540 1034) scale(1.05)">${LOCKI}</g>`;
 if(t<LIM){const a=P(t,OPEN,OPEN+.2),pl=Math.floor(t*6);let o=`<g opacity="${a}"><rect x="258" y="640" width="564" height="880" fill="#3A2450"/>`;
  for(let i=0;i<4;i++){const an=Math.sin(t*3+i*1.6)*28;o+=`<path d="M540 640L${400+i*20} 1520H${600+i*20}Z" fill="${COL[[0,2,1,7][i]]}" opacity=".26" transform="rotate(${an+(i-1.5)*18} 540 640)"/>`}
  for(let i=0;i<6;i++)for(let j=0;j<2;j++)o+=`<rect x="${258+i*94}" y="${1340+j*90}" width="94" height="90" fill="${COL[(i+j*2+pl)%8]}" opacity="${(i+j+pl)%2?.85:.35}"/>`;
  [0,2,5,7,3,1].forEach((c,i)=>{const b=Math.abs(Math.sin(t*9+i*1.1))*34;o+=tile(c,[330,750,320,760,410,670][i],[960,960,1160,1160,1060,1060][i]-b,.78)});
  o+=`<g transform="translate(540 770) scale(${1+.1*Math.exp(-((t*12)%1)*3)})"><rect x="-190" y="-74" width="380" height="148" rx="74" fill="#FFFAF5"/><text text-anchor="middle" y="33" font-size="94" font-weight="800" fill="#E8705A">${left(t)} min</text></g>`;
  return o+'</g>'}
 const q=P(t,CARD-.1,CARD+.05);let o='';
 if(q<1)o+=`<g opacity="${1-q}"><g transform="translate(540 974) scale(${1.35*back(P(t,LIM,LIM+.3))})">${LOCKI}</g><text x="540" y="775" text-anchor="middle" font-size="76" font-weight="800" fill="#FFF6EE">Limit reached</text><text x="540" y="1180" text-anchor="middle" font-size="56" font-weight="700" fill="#F09878">15 of 15 min used</text></g>`;
 if(q>0){const a=back(P(t,CARD,CARD+.3)),b=back(P(t,CARD+.2,CARD+.5)),s=back(P(t,INK,INK+.2));
  const row=(y,k,a1,a2,ic)=>`<g transform="translate(540 ${y}) scale(${k}) translate(-540 -${y})"><rect x="284" y="${y-100}" width="512" height="200" rx="36" fill="#3A2D26"/><g transform="translate(360 ${y+2}) scale(.48)">${ic}</g><text x="426" y="${y-18}" font-size="44" font-weight="600" fill="#C9AE97">${a1}</text><text x="426" y="${y+48}" font-size="52" font-weight="800" fill="#F09878">${a2}</text></g>`;
  o+=`<text x="296" y="760" font-size="74" font-weight="800" fill="#FFF6EE">My schedule</text>`+row(900,a,'Blocked','09:00 to 17:00',LOCKI)+row(1124,b,'Daily limit','15 min',`<circle r="82" fill="none" stroke="#FFF6EE" stroke-width="17"/><path d="M0 -50V4L36 26" stroke="#E8705A" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  o+=`<text x="296" y="1330" font-size="48" font-weight="700" fill="#C9AE97">Hired by:</text>`;
  if(s>0)o+=`<g transform="translate(600 1352) rotate(-10) scale(${L(1.7,1.12,C(s))})" opacity="${C(s*2)}" fill="none" stroke="#F09878" stroke-width="9" stroke-linecap="round"><path d="M-54 52V-14a54 62 0 0 1 108 0V52M-32 64V-10a32 40 0 0 1 64 0V64M-10 68V-8a10 18 0 0 1 20 0V68"/></g>`}
 return o}
window.STORY={
 dur:12.4, end:9.9, beat:'09-bright-pop',
 vo:[{at:.03,text:"Nine to five? You're not on the list."},{at:2.6,text:'After five, you get fifteen minutes.'},{at:5.15,text:'Then the bouncer walks you out.'},{at:7.5,text:'Best part? You hired the bouncer.'},{at:10.05,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.5,lines:['9 to 5? You\'re',"<a>not on the list.</a>"]},{from:2.6,to:5.05,lines:['After five, you get','<a>15 minutes.</a>']},{from:5.15,to:7.35,lines:['Then the bouncer','<a>walks you out.</a>']},{from:7.5,to:9.75,lines:['Best part? You','<a>hired the bouncer.</a>']}],
 sfx:[{at:0,name:'hop'},{at:.3,name:'tap'},{at:.75,name:'hop'},{at:1.05,name:'tap'},{at:1.5,name:'hop'},{at:1.8,name:'tap'},{at:C0,name:'swipe'},{at:OPEN,name:'pop'},{at:IN0,name:'hop'},...[0,1,2,3,4,5].map(i=>({at:D0+i*.21,name:i%2?'tap':'hop'})),{at:LIM,name:'slam'},{at:B0,name:'hop'},{at:O0,name:'hop'},{at:O0+.35,name:'hop'},{at:PUT,name:'fall'},{at:CARD,name:'pop'},{at:CARD+.2,name:'pop'},{at:INK,name:'tap'},{at:INK+.35,name:'hop'},{at:9.93,name:'pop'}],
 scene(t){const nt=io(P(t,C0,C1+.1)),th=t>LIM?Math.exp(-(t-LIM)*10)*Math.sin((t-LIM)*55)*8:0;
 let o=`<g opacity="${1-io(P(t,9.65,9.9))}"><g transform="translate(0 ${th})"><rect x="0" y="560" width="1080" height="840" fill="${cm('#B98A72','#232A42',nt)}"/>`;
 // sun goes down, moon and stars come up, houses
 o+=`<circle cx="170" cy="${L(700,1250,nt)}" r="54" fill="#F2C46B"/>`;
 for(let i=0;i<14;i++)o+=`<circle cx="${40+(i*i*67+i*151)%1000}" cy="${590+(i*i*29+i*61)%260}" r="4.5" fill="#FFF6EE" opacity="${nt*(.4+.5*Math.abs(Math.sin(t*2+i)))}"/>`;
 o+=`<g opacity="${nt}" transform="translate(190 ${L(900,690,nt)})"><path d="M14 -46A48 48 0 1 0 46 20A40 40 0 1 1 14 -46Z" fill="#F6E3B4"/></g>`;
 [[-20,960,200],[180,1040,190],[860,930,240]].forEach(([x,y,w],b)=>{o+=`<rect x="${x}" y="${y}" width="${w}" height="${FL-y}" fill="${cm('#8A6250','#171C2E',nt)}"/>`;for(let r=0;r<4;r++)for(let c=0;c<3;c++)o+=`<rect x="${x+26+c*(w-44)/3}" y="${y+34+r*84}" width="30" height="42" rx="5" fill="${nt>.5&&(b*5+r*3+c*7)%3?'#F2C46B':cm('#6E4C3E','#232A42',nt)}" opacity=".8"/>`});
 // street and carpet
 o+=`<rect x="0" y="${FL-6}" width="1080" height="530" fill="#241B16"/><rect x="0" y="${FL-6}" width="1080" height="16" fill="#6B5D54"/><path d="M${CX-170} ${FL-4}H${CX+170}L${CX+230} ${FL+70}H${CX-230}Z" fill="#B8462F"/>`;
 // the club: a phone with a neon sign glow
 const dance=t>OPEN&&t<LIM;if(dance)o+=`<rect x="${CX-290}" y="610" width="580" height="800" rx="110" fill="${COL[Math.floor(t*6)%8]}" opacity=".3"/>`;
 o+=`<g transform="translate(${CLUB[0]} ${CLUB[1]}) scale(${CLUB[2]}) translate(-540 -1080)">${phone(screen(t))}<rect x="236" y="618" width="608" height="924" rx="78" fill="none" stroke="#9A7A62" stroke-width="7"/></g>`;
 // thumb and bouncer choreography
 let x=TX,y=FL,k={s:1.06,eye:1,look:1,sq:1,r:0},bx=DOOR,by=FL,b={look:-1,sq:1,r:0};
 const HP=[-.12,.75,1.5];
 if(t<C0){const u=Math.max(...HP.map(a=>bump(t,a,a+.55))),i=HP.filter(a=>t>=a).length;x=TX+u*78;y=FL-u*[70,150,40][Math.max(0,i-1)];k.r=u*12;k.sq=1+u*.05;k.wow=Math.max(...HP.map(a=>P(t,a+.28,a+.34)*(1-P(t,a+.5,a+.7))));k.mouth=k.wow*.7;
  const v=Math.max(...HP.map(a=>bump(t,a+.08,a+.5)));bx=DOOR-v*36;by=FL-v*[14,90,0][Math.max(0,i-1)];b.r=Math.sin(t*16)*4*v-v*3;b.sq=1+v*.03}
 else if(t<IN0){bx=L(DOOR,SIDE,io(P(t,OPEN-.1,OPEN+.25)));by-=bump(t,OPEN-.1,OPEN+.25)*60;k.sq=1+Math.sin(t*9)*.02;k.wow=P(t,OPEN,OPEN+.1)*.7;k.eye=Math.abs(t-2.7)<.06?0:1}
 else if(t<LIM+.12){bx=SIDE;b.r=Math.sin(t*9)*2;b.sq=1+Math.sin(t*18)*.012;const p=P(t,IN0,IN1);x=L(TX,DOOR,io(p));y=FL-26*p+hop(p,120);if(t>D0){const d=Math.sin((t-D0)*Math.PI/.42);x=DOOR+d*62;y=FL-26-Math.abs(Math.cos((t-D0)*Math.PI/.42))*58;k.r=d*18;k.eye=Math.floor(t*2.4)%2?0:1;k.look=d;k.mouth=.7;k.sq=1+.05*Math.cos(t*15)}
  if(t>LIM){k.wow=1;k.mouth=1;k.r=0;k.eye=1;x=DOOR;y=FL-26}}
 else if(t<O0){const p=P(t,B0,B1);bx=L(SIDE,DOOR,io(p));by+=hop(p,50);k.wow=1;k.mouth=.8;k.look=.8;x=DOOR;const up=io(P(t,B1-.12,O0));y=L(FL-26,FL-264,up);k.s=1.06}
 else if(t<PUT){const p=P(t,O0,O1),w=t*18;bx=L(DOOR,398,io(p));by=FL-Math.abs(Math.sin(w))*14;b.step=w;b.r=Math.sin(w)*3;x=bx;y=by-264;k.r=Math.sin(w)*-5;k.eye=.7;k.look=.9}
 else if(t<BK){const p=P(t,PUT,PUT+.32);bx=398;x=L(398,TX-20,out(p));y=L(FL-264,FL,inn(p))-bump(p,0,1)*40;k.r=p<1?-20*(1-p):0;k.wow=1-p*.6;k.mouth=1-p;k.sq=t>PUT+.32?L(.82,1,back(P(t,PUT+.32,BK))):1;b.r=P(t,PUT,PUT+.1)*-8*(1-p)}
 else{const p=P(t,BK,BK+.5),w=t*18;x=TX-20;bx=L(398,SIDE,io(p));by=FL-(p<1?Math.abs(Math.sin(w))*16:0);b.step=p<1?w:0;b.look=-1;
  const e=P(t,INK+.1,INK+.2);k.wow=e*(1-P(t,INK+.7,INK+.9));k.mouth=k.wow*.9;k.look=1;y-=bump(t,INK+.3,INK+.62)*54;k.eye=Math.abs(t-7.3)<.06||Math.abs(t-9.45)<.06?0:1;const nod=bump(t,8.9,9.1)+bump(t,9.2,9.4);by-=nod*16;b.sq=1-nod*.05}
 // rope between two posts
 const rope=()=>{const h=P(t,OPEN-.05,OPEN+.2)*(1-P(t,BK+.3,BK+.5)),px=[CX-214,CX+214];let q=px.map(a=>`<rect x="${a-7}" y="${FL-118}" width="14" height="122" fill="#D9A441"/><circle cx="${a}" cy="${FL-124}" r="15" fill="#F2C46B"/><ellipse cx="${a}" cy="${FL+4}" rx="30" ry="8" fill="#B98530"/>`).join('');const ex=L(px[1],px[0]+14,h),ey=L(FL-112,FL-14,h);return q+`<path d="M${px[0]} ${FL-112}Q${(px[0]+ex)/2-h*40} ${FL-112+L(96,110,h)} ${ex} ${ey}" stroke="#E8705A" stroke-width="17" fill="none" stroke-linecap="round"/>`};
 const T=()=>thumb(x,y,k),B=()=>bouncer(bx,by,b);
 if(t<C0+.2)o+=B()+rope()+T();
 else if(t<LIM+.12)o+=B()+rope()+T();
 else if(t<PUT)o+=rope()+T()+B();
 else o+=B()+rope()+T();
 if(t>PUT+.3&&t<PUT+.7){const p=P(t,PUT+.3,PUT+.7);for(let i=0;i<7;i++)o+=`<circle cx="${x-90+i*30+(i-3)*16*p}" cy="${FL-4-Math.sin(p*3.1)*(20+i%3*12)}" r="${(10+i%3*4)*(1-p)}" fill="#C9AE97"/>`}
 return o+'</g></g>'}};
