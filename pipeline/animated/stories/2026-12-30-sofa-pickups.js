// 30 Dec 2026, 18:30. Sofa after work: the thumb keeps picking its phone up while a pickup counter climbs and the clock races,
// the phone zooms in on the free insights (pickups, first pickup, by hour, this week next to last week), then a pillow lands on the phone, book up.
const SEAT=1305, TX=400, TX2=250, S=1.15;
const RP=[700,1195,.2,6], UP=[580,1010,.25,-12], BIG=[600,1045,.8,0];
const LIFT=[.35,.85,1.35], LAND=[.225,.725,1.225];
const TL0=1.5, TL1=2.45, Z0=2.45, Z1=2.85, SW=5.0, B0=7.5, B1=7.9, PIL=7.95, BOOK=8.3, LAMP=8.8;
const TICKS=[];for(let i=0;i<21;i++)TICKS.push({at:+(TL0+.02+i*.044).toFixed(3),name:'key'});
const mix=(a,b,p)=>a.map((v,i)=>L(v,b[i],p));
function ph(q,inside){const [cx,cy,s,r]=q;return `<g transform="translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(-540 -1080)">${phone(inside)}</g>`}
function pose(t){ // [phone position, screen on 0..1]
 if(t<TL0){const u=((t+.15)/.5)%1,a=u<.55?out(P(u,0,.18)):1-io(P(u,.55,.75));return [mix(RP,UP,a),a]}
 if(t<Z0){const a=1-.3*Math.abs(Math.sin(t*22))*P(t,TL0,TL0+.12)*(1-P(t,2.25,Z0));return [mix(RP,UP,a),a]}
 if(t<Z1)return [mix(UP,BIG,io(P(t,Z0,Z1))),1];
 if(t<B0)return [BIG,1];
 return [mix(BIG,RP,io(P(t,B0,B1))),1-P(t,B0+.2,B1)];
}
const count=t=>t<TL0?23+Math.floor((t+.15)/.5):Math.round(L(26,47,io(P(t,TL0,TL1))));
const feed=t=>{let o='';const off=(t*260)%300;for(let k=0;k<4;k++){const y=660+k*300-off;o+=`<rect x="290" y="${y}" width="500" height="270" rx="34" fill="${COL[(k*3+2)%9]}"/><circle cx="540" cy="${y+120}" r="64" fill="#FFF6EE" opacity=".85"/>`}return o};
const HRS=[.15,.5,.3,.2,.45,.35,.6,.4,.7,.95,.8,.55];
function insights(t){
 const sw=io(P(t,SW,SW+.3));let o=`<g transform="translate(${-sw*600} 0)">`;
 o+=`<text x="300" y="735" font-size="46" font-weight="800" fill="#FFF6EE">Today</text>
 <rect x="290" y="775" width="500" height="330" rx="36" fill="#3A2D26"/><text x="330" y="845" font-size="40" font-weight="600" fill="#C9AE97">Pickups</text>`;
 const n=Math.round(47*out(P(t,2.85,3.6)));
 o+=`<g transform="translate(330 1000) scale(${1+.15*Math.sin(Math.PI*P(t,3.6,3.85))})"><text font-size="170" font-weight="800" fill="#F09878" letter-spacing="-4">${n}</text></g>`;
 o+=`<text x="330" y="1068" font-size="36" font-weight="600" fill="#FFF6EE" opacity="${P(t,3.85,4.05)}">First pickup 07:12</text>`;
 o+=`<text x="300" y="1190" font-size="34" font-weight="600" fill="#C9AE97">By hour</text>`;
 HRS.forEach((h,i)=>{const g=out(P(t,3.3+i*.06,3.7+i*.06)),hh=h*230*g;if(hh>1)o+=`<rect x="${300+i*41}" y="${1460-hh}" width="30" height="${hh}" rx="10" fill="${i==9?'#E8705A':'#5E8C8A'}"/>`});
 o+=`<rect x="296" y="1462" width="490" height="6" rx="3" fill="#4A3A32"/>`;
 // page 2: this week next to last week
 const lw=out(P(t,5.5,5.9))*250, tw=back(P(t,6.1,6.6))*370;
 o+=`<g transform="translate(600 0)"><text x="300" y="735" font-size="46" font-weight="800" fill="#FFF6EE">Screen time</text>`;
 if(lw>1)o+=`<rect x="330" y="${1400-lw}" width="170" height="${lw}" rx="24" fill="#5E8C8A"/>`;
 if(tw>1)o+=`<rect x="580" y="${1400-tw}" width="170" height="${tw}" rx="24" fill="#E8705A"/>`;
 o+=`<rect x="310" y="1402" width="460" height="6" rx="3" fill="#4A3A32"/><g text-anchor="middle" font-weight="700"><text x="415" y="1455" font-size="34" fill="#C9AE97">Last week</text><text x="665" y="1455" font-size="34" fill="#FFF6EE">This week</text>
 <text x="415" y="${1376-lw}" font-size="50" font-weight="800" fill="#FFF6EE" opacity="${P(t,5.8,5.95)}">19h</text><text x="665" y="${1376-tw}" font-size="50" font-weight="800" fill="#F09878" opacity="${P(t,6.5,6.65)}">26h</text></g></g>`;
 return o+'</g>'}
window.STORY={
 dur:12.4, end:9.8, beat:'01-late-night-lofi',
 vo:[{at:.03,text:'One quick check. Then another one.'},{at:2.6,text:'Free insights count every pickup.'},{at:5.1,text:'And your week, next to last week.'},{at:7.25,text:'Phone down. Book up. Sofa wins.'},{at:9.9,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.45,lines:['One quick check.','<a>Then another one.</a>']},{from:2.6,to:4.95,lines:['<a>Free insights</a> count','every pickup.']},{from:5.1,to:7.18,lines:['And your week,','<a>next to last week.</a>']},{from:7.25,to:9.62,size:70,lines:['Phone down. Book up.','<a>Sofa wins.</a>']}],
 sfx:[{at:0,name:'swipe'},...LIFT.map(a=>({at:a,name:'swipe'})),...LAND.map(a=>({at:a,name:'tap'})),...TICKS,{at:Z0,name:'swipe'},{at:Z1,name:'pop'},{at:3.6,name:'pop'},{at:3.85,name:'tap'},{at:SW,name:'swipe'},{at:5.85,name:'pop'},{at:6.55,name:'pop'},{at:B0,name:'hop'},{at:PIL,name:'fall'},{at:PIL+.25,name:'tap'},{at:BOOK,name:'pop'},{at:LAMP,name:'tap'},{at:9.83,name:'pop'}],
 scene(t){ let o='';
 o+=`<g opacity="${1-io(P(t,9.55,9.8))}">`;
 // wall clock at 18:00, racing during the time lapse
 const mn=t*30+1440*io(P(t,TL0,TL1)),hr=180+mn/12;
 o+=`<circle cx="230" cy="760" r="64" fill="#F0DFCE" stroke="#5B463B" stroke-width="9"/>${[0,1,2,3].map(i=>`<rect x="226" y="704" width="8" height="16" rx="4" fill="#C9AE97" transform="rotate(${i*90} 230 760)"/>`).join('')}
 <path d="M230 760V726" stroke="#3A1D14" stroke-width="10" stroke-linecap="round" transform="rotate(${hr} 230 760)"/><path d="M230 760V708" stroke="#3A1D14" stroke-width="7" stroke-linecap="round" transform="rotate(${mn} 230 760)"/><circle cx="230" cy="760" r="7" fill="#3A1D14"/>`;
 // floor lamp behind the sofa, switches on at the end
 const lo=P(t,LAMP,LAMP+.12);
 if(lo>0)o+=`<ellipse cx="905" cy="900" rx="320" ry="280" fill="#F2C46B" opacity="${.14*lo}"/>`;
 o+=`<rect x="898" y="785" width="14" height="300" fill="#5B463B"/><path d="M835 790L975 790L945 690L865 690Z" fill="${lo>.5?'#F2C46B':'#8A6A4F'}"/>`;
 // floor and sofa
 o+=`<rect x="0" y="1535" width="1080" height="385" fill="#2A201B"/><ellipse cx="540" cy="1640" rx="420" ry="60" fill="#3A2D26"/>
 <rect x="120" y="1050" width="840" height="280" rx="70" fill="#48706E"/><rect x="170" y="1078" width="740" height="18" rx="9" fill="#5E8C8A" opacity=".6"/>
 <rect x="190" y="1290" width="352" height="110" rx="34" fill="#6E9E9B"/><rect x="538" y="1290" width="352" height="110" rx="34" fill="#6E9E9B"/>
 <rect x="80" y="1190" width="140" height="300" rx="60" fill="#5E8C8A"/><rect x="860" y="1190" width="140" height="300" rx="60" fill="#5E8C8A"/>
 <rect x="150" y="1390" width="780" height="110" rx="30" fill="#48706E"/><rect x="210" y="1498" width="26" height="40" rx="8" fill="#1B1613"/><rect x="844" y="1498" width="26" height="40" rx="8" fill="#1B1613"/>`;
 // phone
 const [q,on]=pose(t);
 if(t<Z0+.1&&on>.4)o+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="150" ry="190" fill="#F4E6D8" opacity="${.12*on}"/>`;
 const inside=t<Z0+.2?(on>.4?feed(t):''):t<B0+.25?insights(t):'';
 o+=ph(q,inside);
 // pillow lands on the phone
 if(t>=PIL){const pl=P(t,PIL,PIL+.25),y=L(640,1200,inn(pl)),d=t-PIL-.25,sq=d>0?1-.16*Math.exp(-d*10)*Math.cos(d*30):1;
  o+=`<g transform="translate(700 ${y}) rotate(${L(-30,7,pl)}) scale(${2-sq} ${sq})"><rect x="-125" y="-100" width="250" height="200" rx="64" fill="#D9A441"/><rect x="-96" y="-72" width="192" height="144" rx="44" fill="none" stroke="#B98530" stroke-width="6" stroke-dasharray="14 12"/><circle r="10" fill="#B98530"/></g>`}
 // thumb
 let th;
 if(t<Z0){const a=pose(t)[1],tl=P(t,TL0,TL1);
  th=thumb(TX,SEAT-a*14*(1-tl),{s:S,eye:L(L(.75,1,a),.55,tl),look:L(.2,1,a),sq:L(1,.86,tl)+a*.03*(1-tl),r:L(-3,6,a)*(1-tl)+Math.sin(t*22)*2*tl})}
 else if(t<Z1){const p=P(t,Z0,Z1);th=thumb(L(TX,TX2,io(p)),SEAT+hop(p,170),{s:S,eye:1,wow:1,look:.8,sq:1.05,r:L(0,-10,p)})}
 else if(t<B0){const k1=Math.sin(Math.PI*P(t,3.6,3.95)),k2=P(t,6.5,6.7)*(1-P(t,7.2,7.45)),br=Math.sin(t*3.4),bl=Math.abs(t-4.6)<.06;
  th=thumb(TX2,SEAT-k1*40-Math.max(0,Math.sin((t-Z1)*6.5))*12*(1-k2),{s:S,eye:bl?0:1,look:.9,wow:Math.max(k1,k2,1-P(t,Z1,Z1+.4)),sq:1-k2*.12+br*.02,mouth:k2>.3?k2:0,r:k2*Math.sin(t*30)*4+(1-k2)*br*3})}
 else if(t<B1){const p=P(t,B0,B1);th=thumb(L(TX2,TX,io(p)),SEAT+hop(p,180),{s:S,eye:1,look:1,sq:1.05,r:L(-8,4,p)})}
 else{const bk=back(P(t,BOOK,BOOK+.25)),hp=P(t,8.95,9.3),bl=Math.abs(t-9.25)<.06;
  th=thumb(TX,SEAT+hop(hp,70),{s:S,eye:bl?0:1,look:t<BOOK?1:L(1,-.4,P(t,BOOK,BOOK+.3)),wow:t>PIL+.2&&t<BOOK?.6:0,sq:t<B1+.15?L(.84,1,back(P(t,B1,B1+.15))):1+.04*Math.sin(t*5),book:bk})}
 o+=th;
 // the thumb's own pickup counter
 const bs=1-inn(P(t,Z0,Z0+.2));
 if(bs>0){let bump=0;LIFT.forEach(l=>{if(t>l)bump=Math.max(bump,Math.sin(Math.PI*P(t,l,l+.2)))});if(t>TL0&&t<TL1)bump=.5*Math.abs(Math.sin(t*40));
  o+=`<g transform="translate(560 690) scale(${1.25*bs*(1+.15*bump)})"><rect x="-170" y="-54" width="340" height="108" rx="54" fill="#FFFAF5"/><text x="-130" y="14" font-size="38" font-weight="800" fill="#6B5D54">pickups</text><text x="140" y="24" text-anchor="end" font-size="70" font-weight="800" fill="#E8705A">${count(t)}</text></g>`}
 o+='</g>';
 return o}};
