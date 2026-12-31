// 31 Dec 2026, 08:30. Morning train: the thumb scrolls on the way to work while a jar of 15 minutes empties into the phone,
// the daily limit is reached, and the same schedule blocks 09:00 to 17:00, so the thumb watches the window scroll by instead (a cow).
const SEAT=1298, TX=380, TX2=225, TOPX=262, TOPY=1082, S=1.12;
const SMALL=[718,1078,.26,-6], BIG=[600,1045,.8,0];
const TL0=2.5, TL1=3.85, Z0=3.9, Z1=4.3, LOCK=4.05, SW=5.0, R1=5.3, R2=5.85, DAYS=6.35, B0=7.4, B1=7.8, JOY=8.85;
const JX=878, JY=1196;
const SWIPES=[-.15,.3,.75,1.2,1.65,2.1];
const TOK=[...SWIPES.map(s=>[s,.35]),...[0,1,2,3,4,5,6,7,8].map(i=>[TL0+i*.14,.25])];
const mix=(a,b,p)=>a.map((v,i)=>L(v,b[i],p));
function ph(q,inside){const [cx,cy,s,r]=q;return `<g transform="translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(-540 -1080)">${phone(inside)}</g>`}
const dist=t=>420*t+2600*io(P(t,TL0,TL1));
const COWX0=620+dist(JOY);
const gone=t=>TOK.filter(k=>t>=k[0]).length, arrived=t=>TOK.filter(k=>t>=k[0]+k[1]).length;
function pq(t){if(t<Z0)return SMALL;if(t<Z1)return mix(SMALL,BIG,io(P(t,Z0,Z1)));if(t<B0)return BIG;return mix(BIG,SMALL,io(P(t,B0,B1)))}
const LOCKI=`<path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#C9AE97" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/>`;
const token=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="16" fill="#E8705A"/><circle r="16" fill="none" stroke="#FFF6EE" stroke-width="3"/><path d="M0 -9V0H7" stroke="#FFF6EE" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
function cow(x,y){return `<g transform="translate(${x} ${y})"><path d="M48 -66Q70 -60 66 -30" stroke="#FFF6EE" stroke-width="6" fill="none"/>
 ${[-40,-16,18,40].map(lx=>`<rect x="${lx-7}" y="-40" width="14" height="40" rx="6" fill="#F4E6D8"/>`).join('')}
 <ellipse cx="0" cy="-62" rx="62" ry="36" fill="#FFF6EE"/><ellipse cx="14" cy="-72" rx="20" ry="14" fill="#3A2D26"/><ellipse cx="-24" cy="-52" rx="13" ry="10" fill="#3A2D26"/>
 <path d="M-78 -104q-8 -12 -2 -16M-52 -104q8 -12 2 -16" stroke="#F4E6D8" stroke-width="6" stroke-linecap="round" fill="none"/>
 <ellipse cx="-66" cy="-84" rx="26" ry="24" fill="#FFF6EE"/><ellipse cx="-70" cy="-68" rx="20" ry="12" fill="#E8A08A"/><circle cx="-74" cy="-92" r="4" fill="#3A1D14"/><circle cx="-56" cy="-92" r="4" fill="#3A1D14"/></g>`}
function scenery(t){const d=dist(t);
 let o=`<clipPath id=win><rect x="150" y="640" width="780" height="370" rx="36"/></clipPath><g clip-path="url(#win)"><rect x="150" y="640" width="780" height="370" fill="#C98F78"/><rect x="150" y="820" width="780" height="190" fill="#D9A27F"/>`;
 o+=`<circle cx="330" cy="${L(820,770,P(t,0,10))}" r="54" fill="#F2C46B"/><circle cx="330" cy="${L(820,770,P(t,0,10))}" r="76" fill="#F2C46B" opacity=".25"/>`;
 const hf=(d*.25)%520;for(let k=-1;k<4;k++)o+=`<ellipse cx="${150+k*520-hf+260}" cy="975" rx="330" ry="125" fill="#7A8F55"/>`;
 o+=`<rect x="150" y="950" width="780" height="60" fill="#8FA35B"/>`;
 const tf=d%300;for(let k=-1;k<5;k++){const x=230+k*300-tf;o+=`<rect x="${x-8}" y="905" width="16" height="50" fill="#6B4A3A"/><circle cx="${x}" cy="895" r="42" fill="#5E7A45"/><circle cx="${x-14}" cy="882" r="14" fill="#7A9A5A" opacity=".7"/>`}
 const cx=COWX0-d;if(cx>40&&cx<1040)o+=cow(cx,990);
 const pf=(d*1.7)%460;for(let k=-1;k<4;k++){const x=180+k*460-pf;o+=`<rect x="${x-7}" y="650" width="14" height="360" fill="#4A3F38"/><rect x="${x-30}" y="680" width="60" height="10" rx="4" fill="#4A3F38"/>`}
 o+=`<path d="M150 700Q540 730 930 700" stroke="#4A3F38" stroke-width="4" fill="none"/>`;
 const bl=Math.sin(Math.PI*P(t,TL0,TL1));if(bl>.05)for(let i=0;i<9;i++){const y=670+i*38,x=930-((t*3400+i*290)%1200);o+=`<rect x="${x}" y="${y}" width="${260+i%3*90}" height="7" rx="3" fill="#FFF6EE" opacity="${.35*bl}"/>`}
 return o+'</g>'}
function feed(t){let o='';const off=(t*300+3200*io(P(t,TL0,TL1)))%300;for(let k=0;k<4;k++){const y=660+k*300-off;o+=`<rect x="290" y="${y}" width="500" height="270" rx="34" fill="${COL[(k*3+1)%9]}"/><circle cx="540" cy="${y+120}" r="64" fill="#FFF6EE" opacity=".85"/>`}return o}
function screen(t){
 if(t>B0+.2)return '';
 let o='';
 if(t<LOCK+.15)o+=feed(Math.min(t,LOCK));
 const lk=P(t,LOCK,LOCK+.15);
 if(lk>0){const sw=io(P(t,SW,SW+.3)),s=back(P(t,LOCK,LOCK+.35));
  o+=`<rect x="258" y="640" width="564" height="880" fill="#2B211C" opacity="${lk}"/>`;
  if(sw<1)o+=`<g transform="translate(${-sw*600} 0)"><g transform="translate(540 960) scale(${s*1.2})">${LOCKI}</g>
  <g text-anchor="middle" opacity="${P(t,LOCK+.15,LOCK+.35)}"><text x="540" y="1200" font-size="64" font-weight="800" fill="#FFF6EE">Limit reached</text><text x="540" y="1275" font-size="44" font-weight="700" fill="#F09878">15 of 15 min used</text></g></g>`;
  if(sw>0){o+=`<g transform="translate(${600-sw*600} 0)"><text x="296" y="738" font-size="50" font-weight="800" fill="#FFF6EE">Workdays</text>`;
   const r1=back(P(t,R1,R1+.3)),r2=back(P(t,R2,R2+.3));
   if(r1>0)o+=`<g transform="translate(540 885) scale(${r1}) translate(-540 -885)"><rect x="288" y="790" width="504" height="190" rx="34" fill="#3A2D26"/><g transform="translate(358 885) scale(.45)">${LOCKI}</g><text x="420" y="868" font-size="40" font-weight="600" fill="#C9AE97">Blocked</text><text x="420" y="930" font-size="48" font-weight="800" fill="#F09878">09:00 to 17:00</text></g>`;
   if(r2>0)o+=`<g transform="translate(540 1105) scale(${r2}) translate(-540 -1105)"><rect x="288" y="1010" width="504" height="190" rx="34" fill="#3A2D26"/><g transform="translate(358 1105)"><rect x="-28" y="-28" width="56" height="64" rx="14" fill="none" stroke="#FFF6EE" stroke-width="6"/><rect x="-32" y="-40" width="64" height="13" rx="6" fill="#A86F52"/><rect x="-18" y="12" width="36" height="17" rx="6" fill="#E8705A"/></g><text x="420" y="1088" font-size="40" font-weight="600" fill="#C9AE97">Daily limit</text><text x="420" y="1150" font-size="48" font-weight="800" fill="#F09878">15 min</text></g>`;
   if(r2>.5)o+=`<g transform="translate(540 995) scale(${r2})"><circle r="30" fill="#E8705A"/><path d="M-13 0H13M0 -13V13" stroke="#FFF6EE" stroke-width="7" stroke-linecap="round"/></g>`;
   'MTWTFSS'.split('').forEach((c,i)=>{const p=back(P(t,DAYS+i*.08,DAYS+i*.08+.25));if(p>0){const on=i<5;o+=`<g transform="translate(${312+i*76} 1300) scale(${p})"><circle r="31" fill="${on?'#E8705A':'none'}" stroke="${on?'#E8705A':'#5B463B'}" stroke-width="5"/><text y="13" text-anchor="middle" font-size="36" font-weight="800" fill="${on?'#FFF6EE':'#8A7A6E'}">${c}</text></g>`}});
   o+='</g>'}}
 return o}
window.STORY={
 dur:12.4, end:9.8, beat:'09-bright-pop',
 vo:[{at:.03,text:"Fifteen minutes a day. That's the deal."},{at:2.55,text:'The morning train eats them all.'},{at:4.85,text:'One schedule. Blocked from nine to five.'},{at:7.4,text:'Good thing the window scrolls too.'},{at:9.9,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.45,lines:['<a>15 minutes</a> a day.',"That's the deal."]},{from:2.55,to:4.75,lines:['The morning train','<a>eats them all.</a>']},{from:4.85,to:7.3,lines:['One schedule.','<a>Blocked 9 to 5.</a>']},{from:7.4,to:9.62,size:76,lines:['Good thing the','<a>window scrolls too.</a>']}],
 sfx:[...SWIPES.slice(1).map(a=>({at:a,name:'swipe'})),...TOK.map(k=>({at:Math.max(0,k[0]+k[1]),name:'key'})),{at:TL0,name:'swipe'},{at:Z0,name:'hop'},{at:LOCK,name:'slam'},{at:SW,name:'swipe'},{at:R1,name:'pop'},{at:R2,name:'pop'},...[0,1,2,3,4].map(i=>({at:DAYS+i*.08,name:'tap'})),{at:B0,name:'swipe'},{at:B0+.05,name:'hop'},{at:JOY,name:'pop'},{at:9.83,name:'pop'}],
 scene(t){ let o='';
 o+=`<g opacity="${1-io(P(t,9.55,9.8))}">`;
 // carriage wall, grab bar with swaying straps
 o+=`<rect x="0" y="560" width="1080" height="980" fill="#30261F"/><rect x="0" y="596" width="1080" height="12" rx="6" fill="#5B463B"/>`;
 const sway=Math.sin(t*3.1)*7+Math.sin(t*30)*5*Math.sin(Math.PI*P(t,TL0,TL1));
 [110,970].forEach((x,i)=>{o+=`<g transform="rotate(${sway*(i?1:-1)} ${x} 602)"><rect x="${x-6}" y="602" width="12" height="40" fill="#6B5D54"/><path d="M${x-26} 642H${x+26}L${x} 690Z" fill="none" stroke="#8A7A6E" stroke-width="10" stroke-linejoin="round"/></g>`});
 // window
 o+=scenery(t)+`<rect x="150" y="640" width="780" height="370" rx="36" fill="none" stroke="#5B463B" stroke-width="18"/><rect x="132" y="1004" width="816" height="26" rx="10" fill="#4A3A32"/>`;
 // floor, seat, fold-down table
 o+=`<rect x="0" y="1530" width="1080" height="390" fill="#241B16"/>
 <rect x="120" y="1080" width="500" height="240" rx="40" fill="#48706E"/><rect x="140" y="1080" width="460" height="50" rx="25" fill="#5E8C8A"/><path d="M170 1170H570M170 1230H570" stroke="#3E6260" stroke-width="8" stroke-linecap="round"/>
 <rect x="100" y="1290" width="540" height="100" rx="30" fill="#5E8C8A"/><rect x="130" y="1388" width="480" height="142" fill="#2A201B"/><rect x="150" y="1300" width="440" height="14" rx="7" fill="#7DAAA7" opacity=".5"/>
 <path d="M912 1218H960V1340Z" fill="#6B4436"/><rect x="630" y="1196" width="330" height="24" rx="8" fill="#A86F52"/><rect x="636" y="1218" width="318" height="8" rx="4" fill="#7A4E3C"/>`;
 // jar of minutes
 const g=gone(t), inJar=15-g;
 o+=`<g transform="translate(${JX} ${JY}) scale(1.25) translate(${-JX} ${-JY})"><rect x="${JX-58}" y="${JY-160}" width="116" height="160" rx="24" fill="#F4E6D8" opacity=".1"/>`;
 for(let i=0;i<inJar;i++){const c=i%3,r=Math.floor(i/3);o+=token(JX-34+c*34+(r%2?5:-5),JY-22-r*28)}
 o+=`<rect x="${JX-58}" y="${JY-160}" width="116" height="160" rx="24" fill="none" stroke="#F4E6D8" stroke-width="6" opacity=".7"/><rect x="${JX-64}" y="${JY-176}" width="128" height="20" rx="8" fill="#A86F52"/><path d="M${JX-38} ${JY-130}V${JY-60}" stroke="#FFF" stroke-width="7" stroke-linecap="round" opacity=".45"/></g>`;
 // phone
 const q=pq(t), on=t<B0+.2;
 if(on&&t<Z0+.1)o+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="130" ry="170" fill="#F4E6D8" opacity=".1"/>`;
 o+=ph(q,on?screen(t):'');
 if(q[2]<.5)o+=`<rect x="${q[0]-304*q[2]-3}" y="${q[1]-462*q[2]-3}" width="${608*q[2]+6}" height="${924*q[2]+6}" rx="${78*q[2]+3}" fill="none" stroke="#9A7A62" stroke-width="4" transform="rotate(${q[3]} ${q[0]} ${q[1]})"/>`;
 // thumb
 let th;
 if(t<Z0){let f=0;SWIPES.forEach(s=>{f=Math.max(f,Math.sin(Math.PI*P(t,s,s+.3)))});const tl=Math.sin(Math.PI*P(t,TL0-.1,TL1+.05)),bob=Math.abs(Math.sin(t*7))*6;
  th=thumb(TX,SEAT-bob-f*10*(1-tl),{s:S,eye:L(1,.55,tl),look:1,r:6+f*8*(1-tl)+Math.sin(t*26)*3*tl,sq:1-f*.06-tl*.08})}
 else if(t<Z1){const p=P(t,Z0,Z1);th=thumb(L(TX,TX2,io(p)),SEAT+hop(p,170),{s:S,eye:1,wow:1,look:.8,sq:1.05,r:L(0,-10,p)})}
 else if(t<B0){const sh=P(t,LOCK,LOCK+.1)*(1-P(t,4.6,4.85)),n1=Math.sin(Math.PI*P(t,R1,R1+.25)),n2=Math.sin(Math.PI*P(t,R2,R2+.25)),n3=Math.sin(Math.PI*P(t,DAYS+.2,DAYS+.5)),bl=Math.abs(t-4.95)<.06||Math.abs(t-6.95)<.06;
  th=thumb(TX2,SEAT-(n1+n2)*22-n3*40,{s:S,eye:bl?0:1,look:.9,wow:Math.max(sh,1-P(t,Z1,Z1+.3)),mouth:sh>.3?sh*.9:0,sq:t<Z1+.15?L(.84,1,back(P(t,Z1,Z1+.15))):1+n3*.04,r:sh*Math.sin(t*34)*4})}
 else if(t<B1){const p=P(t,B0,B1);th=thumb(L(TX2,TOPX,io(p)),L(SEAT,TOPY,p)+hop(p,200),{s:S,eye:1,look:1,sq:1.05,r:L(-4,6,p)})}
 else{const cx=COWX0-dist(t),lk=C((cx-TOPX)/300,-1,1),j=P(t,JOY,JOY+.32),bob=Math.abs(Math.sin(t*7))*5;
  th=thumb(TOPX,TOPY-bob+hop(j,60),{s:S,eye:1,look:lk,wow:Math.sin(Math.PI*j)*.8,sq:t<B1+.15?L(.84,1,back(P(t,B1,B1+.15))):1+.03*Math.sin(t*5),r:Math.sin(t*3)*3});
  if(t>JOY){const h=P(t,JOY,JOY+1);th+=`<g transform="translate(${TOPX+80} ${TOPY-300-h*120}) scale(${back(P(t,JOY,JOY+.25))*1.4})" opacity="${1-P(t,JOY+.6,JOY+1)}"><path d="M0 26C-60 -14 -18 -44 0 -14C18 -44 60 -14 0 26Z" fill="#E8705A"/></g>`}}
 o+=th;
 // minutes flying from the jar into the phone
 if(t<Z0)TOK.forEach(([a,f])=>{const p=P(t,a,a+f);if(p>0&&p<1)o+=token(L(JX,q[0]+10,p),L(JY-190,q[1]-40,p)+hop(p,120),L(1.5,.8,p))});
 // badge: minutes left today
 const bs=1-inn(P(t,Z0,Z0+.2));
 if(bs>0){const left=15-arrived(t);let bump=0;TOK.forEach(([a,f])=>{if(t>a+f)bump=Math.max(bump,Math.sin(Math.PI*P(t,a+f,a+f+.18)))});
  o+=`<g transform="translate(740 880) scale(${bs*(1+.12*bump)})"><rect x="-170" y="-54" width="340" height="108" rx="54" fill="#FFFAF5"/><text x="-132" y="14" font-size="38" font-weight="800" fill="#6B5D54">min left</text><text x="140" y="24" text-anchor="end" font-size="70" font-weight="800" fill="#E8705A">${left}</text></g>`}
 o+='</g>';
 return o}};
