// 2 Jan 2027, 08:30. Breakfast: the thumb scrolls while the toaster burns slice after slice. Now opening the app means typing its own reason back:
// "I would rather eat charcoal." Halfway it changes its mind, and the toast comes out golden.
const FL=1440, PHS=[578,1247,.42], PHB=[556,1060,.8], TO=806, PL=206;
const LAND=.95, IN=2.55, Z0=2.75,Z1=3.1, TYPE=5.1,STOP=6.75, Y0=7.3,Y1=7.6, POP=8.0, CATCH=8.55, BUT=8.95;
const TXT='I would rather eat charcoal.', NT=23; // letters typed before it stops
const bump=(t,a,b)=>Math.sin(Math.PI*P(t,a,b));
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)), cm=(a,b,p)=>{const x=hex(a),y=hex(b);return `rgb(${x.map((v,i)=>Math.round(L(v,y[i],C(p)))).join(',')})`};
// toast, upright, centre bottom at 0,0 ; c = colour of the crumb
const toast=(x,y,r,c,e,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-56 0Q-62 0 -62 -8V-66Q-84 -74 -80 -98Q-74 -124 0 -124Q74 -124 80 -98Q84 -74 62 -66V-8Q62 0 56 0Z" fill="${e}"/><path d="M-46 -12V-74Q-66 -80 -64 -96Q-58 -111 0 -111Q58 -111 64 -96Q66 -80 46 -74V-12Z" fill="${c}"/></g>`;
const BURNT=['#2E2622','#17110F'], GOLD=['#F0BE6A','#B9742F'];
const flat=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-74" y="-30" width="148" height="30" rx="13" fill="#17110F"/><rect x="-66" y="-30" width="132" height="12" rx="6" fill="#3B302B"/><path d="M-40 -14h22M8 -16h34" stroke="#4A3D37" stroke-width="5" stroke-linecap="round"/></g>`;
const puff=(x,y,t,n,a)=>{let o='';for(let i=0;i<n;i++){const p=(t*.75+i/n)%1;o+=`<circle cx="${x+Math.sin(p*6+i*2)*22+(i%3-1)*26}" cy="${y-p*300}" r="${20+p*40}" fill="#4B4442" opacity="${a*.62*Math.sin(Math.PI*C(p*.96+.04))}"/>`}return o};
// toaster with a face; mood: -1 worried, 0 neutral, 1 happy ; lev 0 up .. 1 down ; hot 0..1
function toaster(x,y,{sq=1,r=0,mood=0,look=-1,lev=0,hot=0,wink=0,slice=''}={}){
 const e=c=>wink&&c>0?`<path d="M${c-15} -100q15 14 30 0" stroke="#2B2A33" stroke-width="7" fill="none" stroke-linecap="round"/>`:`<ellipse cx="${c}" cy="-102" rx="19" ry="${mood<0?22:20}" fill="#FFF9F3"/><circle cx="${c+look*8}" cy="-99" r="9" fill="#2B2A33"/>${mood<0?`<path d="M${c-20*Math.sign(c)*-1} ${-138}L${c-20*Math.sign(c)} ${-130}" stroke="#2B2A33" stroke-width="7" stroke-linecap="round"/>`:''}`;
 return `<ellipse cx="${x}" cy="${y+3}" rx="104" ry="11" fill="#000" opacity=".25"/><g transform="translate(${x} ${y}) rotate(${r}) scale(${2-sq} ${sq})"><rect x="-70" y="-14" width="30" height="16" rx="6" fill="#2B2A33"/><rect x="40" y="-14" width="30" height="16" rx="6" fill="#2B2A33"/><path d="M-62 -178H62V-160H-62Z" fill="#1B1613"/>${slice}
 <path d="M-96 -40V-120Q-96 -168 -48 -168H48Q96 -168 96 -120V-40Q96 -10 66 -10H-66Q-96 -10 -96 -40Z" fill="${cm('#7FB8B4','#E8705A',hot*.55)}"/><path d="M-84 -128Q-78 -156 -46 -156H20" stroke="#FFF" stroke-width="9" stroke-linecap="round" fill="none" opacity=".5"/><rect x="92" y="${-140+lev*70}" width="24" height="18" rx="6" fill="#2B2A33"/>
 ${e(-32)}${e(32)}${mood>0?'<path d="M-22 -66Q0 -38 22 -66Z" fill="#2B2A33"/>':mood<0?`<path d="M-20 -52q10 -12 20 0t20 0" stroke="#2B2A33" stroke-width="7" fill="none" stroke-linecap="round"/>`:'<path d="M-14 -60h28" stroke="#2B2A33" stroke-width="7" stroke-linecap="round"/>'}</g>`}
function feed(t){let o='';const sc=Math.min(t,IN)*900;for(let i=0;i<9;i++){const y=((i*300-sc)%2700+2700)%2700+500;if(y<1700)o+=`<rect x="290" y="${y-132}" width="500" height="264" rx="36" fill="${COL[(i*2+3)%8]}"/><circle cx="376" cy="${y-60}" r="34" fill="#FFF6EE"/><path d="M436 ${y-60}H720M350 ${y+30}H730M350 ${y+78}H610" stroke="#FFF6EE" stroke-width="26" stroke-linecap="round" opacity=".8"/>`}return o}
const typed=t=>t<TYPE?0:Math.min(NT,Math.floor((t-TYPE)/(STOP-TYPE)*NT+.001)+1);
function screen(t){if(t<Z0)return feed(t);
 const n=typed(t),cur=Math.floor(t*3)%2||t<STOP&&t>TYPE;let o=`<g transform="translate(350 760) scale(.62)"><path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#C9AE97" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/></g><text x="420" y="766" font-size="62" font-weight="800" fill="#FFF6EE">Type your</text><text x="420" y="830" font-size="62" font-weight="800" fill="#F09878">own reason</text>`;
 o+=`<rect x="284" y="880" width="512" height="330" rx="38" fill="#3F3029"/>`;
 let c=0;['I would','rather eat','charcoal.'].forEach((l,i)=>{const on=C(n-c,0,l.length),y=968+i*92;o+=`<text x="320" y="${y}" font-size="80" font-weight="800" letter-spacing="-1"><tspan fill="#FFF6EE">${l.slice(0,on)}</tspan><tspan fill="#8A7466">${l.slice(on)}</tspan></text>`;c+=l.length+1});
 return o+`<rect x="320" y="1244" width="440" height="20" rx="10" fill="#3F3029"/><rect x="320" y="1244" width="${Math.max(20,440*n/TXT.length)}" height="20" rx="10" fill="#E8705A"/>`}
window.STORY={
 dur:12.4, end:9.9, beat:'09-bright-pop',
 vo:[{at:.03,text:'Did your phone burn the toast again?'},{at:2.4,text:'Now unlocking takes my own reason.'},{at:5.15,text:'I would rather eat charcoal.'},{at:7.5,text:"Actually, no. I wouldn't."},{at:10.05,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.3,lines:['Did your phone burn','<a>the toast again?</a>'],size:78},{from:2.4,to:5,lines:['Now unlocking takes','<a>my own reason.</a>'],size:78},{from:5.15,to:7.3,lines:['"I would rather','<a>eat charcoal."</a>']},{from:7.5,to:9.75,lines:['Actually, no.',"<a>I wouldn't.</a>"]}],
 sfx:[{at:0,name:'pop'},{at:.35,name:'swipe'},{at:LAND,name:'slam'},{at:1.35,name:'swipe'},{at:1.85,name:'swipe'},{at:IN,name:'hop'},{at:IN+.25,name:'tap'},{at:Z0,name:'pop'},...Array.from({length:11},(_,i)=>({at:TYPE+i*(STOP-TYPE)/11,name:'key'})),{at:Y0,name:'swipe'},{at:POP,name:'pop'},{at:CATCH,name:'hop'},{at:BUT,name:'tap'},{at:BUT+.3,name:'hop'},{at:9.93,name:'pop'}],
 scene(t){let o=`<g opacity="${1-io(P(t,9.65,9.9))}"><rect y="560" width="1080" height="880" fill="#E3B88F"/>`;
 // kitchen: tiles, window with the morning sun, shelf, counter
 for(let i=0;i<7;i++)o+=`<path d="M0 ${1100+i*56}H1080" stroke="#D3A47A" stroke-width="5"/>`;for(let r=0;r<6;r++)for(let c=0;c<10;c++)o+=`<path d="M${c*112+(r%2)*56} ${1100+r*56}v56" stroke="#D3A47A" stroke-width="5"/>`;
 o+=`<rect x="120" y="610" width="360" height="390" rx="18" fill="#FFF6EE"/><rect x="142" y="632" width="316" height="346" fill="#A9D3DC"/><circle cx="230" cy="${L(900,770,P(t,0,10))}" r="52" fill="#FFE08A"/><path d="M142 920Q220 860 300 910T458 890V978H142Z" fill="#8FA35B"/><path d="M300 632V978M142 805H458" stroke="#FFF6EE" stroke-width="14"/><rect x="100" y="992" width="400" height="24" rx="8" fill="#FFF6EE"/>`;
 o+=`<rect x="600" y="800" width="330" height="20" rx="6" fill="#8A5A3C"/><rect x="630" y="716" width="60" height="84" rx="12" fill="#E8705A"/><rect x="706" y="700" width="60" height="100" rx="12" fill="#5E8C8A"/><path d="M800 742h70v34q0 24 -24 24h-22q-24 0 -24 -24ZM870 752q26 0 22 18t-24 14" fill="#FFF6EE" stroke="#FFF6EE" stroke-width="4"/>`;
 o+=`<rect y="${FL-10}" width="1080" height="500" fill="#7A4B33"/><rect y="${FL-10}" width="1080" height="34" fill="#9C6344"/><path d="M360 ${FL+40}V1920M720 ${FL+40}V1920" stroke="#5F3826" stroke-width="10"/>`;
 // smoke
 const sm=t<IN?1-P(t,1.9,2.6):0;
 // tower of burnt slices on a plate
 o+=`<ellipse cx="${PL}" cy="${FL-4}" rx="100" ry="13" fill="#FFF6EE"/>`;const hit=t>LAND?Math.exp(-(t-LAND)*7)*Math.sin((t-LAND)*38)*7:0;
 for(let i=0;i<4;i++)o+=flat(PL+[0,7,-6,4][i]+hit*(i+1)*.5,FL-8-i*29,[0,-2,2,-1][i]);
 if(t>LAND)o+=flat(PL-2+hit*2.5,FL-124,3);
 // phone zoom
 const z=io(P(t,Z0,Z1))*(1-io(P(t,Y0,Y1))),px=L(PHS[0],PHB[0],z),py=L(PHS[1],PHB[1],z),ps=L(PHS[2],PHB[2],z);
 o+=puff(TO,FL-190,t+1,9,sm);
 o+=`<g transform="translate(${px} ${py}) scale(${ps}) translate(-540 -1080)">${phone(screen(t))}<rect x="236" y="618" width="608" height="924" rx="78" fill="none" stroke="#5B463B" stroke-width="9"/></g>`;
 // toaster and its slice
 const br=P(t,IN+.3,POP),cr=cm(br<.5?'#FBE9C6':'#F6D596',br<.5?'#F6D596':GOLD[0],br<.5?br*2:br*2-1),ed=cm('#D9A868',GOLD[1],br);
 let sl='',air='',tk={mood:0,look:-1};
 const fall=P(t,IN,IN+.28);
 if(t>=IN&&t<IN+.28)air=toast(TO,L(FL-620,FL-112,inn(fall)),L(-25,0,fall),'#FBE9C6','#D9A868',.72);
 else if(t>=IN+.28&&t<POP)sl=toast(0,-112+bump(t,IN+.28,IN+.5)*12,0,cr,ed,.72);
 const sweat=t>TYPE&&t<Y0;
 if(t<IN){tk={mood:-1,look:-1,hot:1-P(t,1,2),r:Math.sin(t*46)*2.2*(1-P(t,.5,1.4)),sq:t<.35?L(1.14,1,P(t,0,.35)):1+Math.sin(t*9)*.015}}
 else if(t<POP){tk={mood:sweat?-1:0,look:-1,lev:P(t,IN+.28,IN+.4),hot:.35*P(t,IN+.3,IN+1)+.15*Math.sin(t*8),sq:1-bump(t,IN+.26,IN+.5)*.1+(t>POP-.18?-.14*P(t,POP-.18,POP):0),r:sweat?Math.sin(t*30)*1.2:0}}
 else tk={mood:1,look:-1,wink:t>9.2,sq:1+Math.exp(-(t-POP)*6)*Math.cos((t-POP)*26)*.14,r:t>CATCH?Math.sin(t*12)*3:0};
 tk.slice=sl;o+=toaster(TO,FL,tk);
 if(sweat)o+=`<path d="M0 -16Q13 4 0 12Q-13 4 0 -16Z" transform="translate(${TO+112} ${FL-170+((t*1.6)%1)*50}) scale(1.3)" fill="#7FB8E0" opacity="${1-((t*1.6)%1)}"/>`;
 if(t<LAND){const p=(t+.3)/(LAND+.3);air=p<1?toast(L(TO,PL,p),L(FL-210,FL-134,p)-Math.sin(p*Math.PI)*500,-p*450,BURNT[0],BURNT[1],.95)+puff(L(TO,PL,p),L(FL-260,FL-180,p)-Math.sin(p*Math.PI)*500+90,t,4,.7):''}
 o+=air;
 // thumb
 let x=378,y=FL,k={s:1,eye:1,look:1,sq:1,r:0};
 if(t<IN){const u=((t+.18)%.5)/.5,s=Math.sin(Math.PI*C(u*1.5));x=372+s*40;y=FL-s*80;k.r=8+s*15;k.sq=1+s*.06}
 else if(t<Y0){x=L(378,218,io(P(t,Z0,Z1)));k.wow=P(t,Z1,Z1+.1)*(1-P(t,4,4.2));k.mouth=k.wow*.7;if(z>.5)y=FL;k.eye=Math.abs(t-4.5)<.06?0:1;
  if(t>TYPE&&t<STOP){const s=Math.abs(Math.sin((t-TYPE)*Math.PI*5.5));y=FL-s*58;x=222+s*34;k.r=s*15}
  if(t>=STOP){k.wow=.8*P(t,STOP,STOP+.1);k.look=1;k.mouth=.45*P(t,STOP,STOP+.1);k.r=-5*P(t,STOP,STOP+.15)}}
 else{x=L(218,380,io(P(t,Y0,Y1+.1)));y=FL-bump(t,Y0,Y1+.1)*80;k.sq=t>CATCH&&t<CATCH+.3?L(.84,1,back(P(t,CATCH,CATCH+.3))):1;k.wow=P(t,POP,POP+.1)*(1-P(t,CATCH+.1,CATCH+.3));k.mouth=k.wow;k.look=t<CATCH?1:.6;k.eye=t>CATCH+.5&&t<CATCH+.62?0:1;if(t>BUT+.15){y-=Math.abs(Math.sin((t-BUT-.15)*9))*30;k.r=Math.sin((t-BUT)*9)*5}}
 o+=thumb(x,y,k);
 // golden slice lands on the thumb's head, butter follows
 if(t>=POP){const p=P(t,POP,CATCH),hy=y-222*k.sq;const tx=L(TO,x,p),ty=p<1?L(FL-180,hy,p)-Math.sin(p*Math.PI)*360:hy,tr=p<1?-360*p:k.r;
  o+=toast(tx,ty,tr,GOLD[0],GOLD[1],.95);
  if(t>BUT-.3){const b=P(t,BUT-.3,BUT);o+=`<g transform="translate(${x} ${L(700,hy-62,inn(b))}) rotate(${-8+k.r})"><path d="M-30 14Q-40 40 -20 34Q-8 52 6 32Q24 44 32 14Z" fill="#FFE58A" opacity="${P(t,BUT,BUT+.25)}"/><rect x="-28" y="-22" width="56" height="42" rx="9" fill="#FFE58A"/><path d="M-16 -12h22" stroke="#FFF9DC" stroke-width="7" stroke-linecap="round"/></g>`}
  if(t>CATCH)for(let i=0;i<8;i++){const q=P(t,CATCH,CATCH+.5),a=-Math.PI*i/7;if(q<1)o+=`<circle cx="${x+Math.cos(a)*(70+q*80)}" cy="${hy-40+Math.sin(a)*(60+q*90)}" r="${9*(1-q)}" fill="#F0BE6A"/>`}}
 return o+'</g>'}};
