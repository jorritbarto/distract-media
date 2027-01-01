// 1 Jan 2027, 13:30. New Year's gym: the rest between sets has turned into scrolling (a spider moves in on the dumbbell).
// Turning the block off asks for 60 words, and every typed word is a plate on the bar. At word twelve it drops the bar: the dumbbell is lighter.
const FL=1400, BT=1292, DX=598;
const LOCK=1.7, Z0=2.45,Z1=2.85, TG=3.55, TY=3.75, M0=4.85,M1=5.2, BAR=5.22, W0=5.4,W1=7.0, NW=12, DROP=7.25, DN0=7.4,DN1=7.62, GRAB=7.75, PUMPS=[8.2,8.7,9.2];
const HAND=[468,1150,.27], BIG=[630,1016,.8], MED=[790,1188,.46];
const WORDS=['I','want','to','turn','off','this','block','in','the','middle','of','my'];
const mix=(a,b,p)=>a.map((v,i)=>L(v,b[i],p)), bump=(t,a,b)=>Math.sin(Math.PI*P(t,a,b));
const wt=i=>W0+(W1-W0)*i/(NW-1), typed=t=>{let n=0;for(let i=0;i<NW;i++)if(t>=wt(i))n=i+1;return n};
const LOCKI=`<path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#C9AE97" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/>`;
function ph([cx,cy,s],inside,r=0,k=1){const b=cy+462*s;return `<g transform="translate(${cx} ${b}) scale(1 ${k}) translate(${-cx} ${-b})"><g transform="translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(-540 -1080)">${phone(inside)}<rect x="236" y="618" width="608" height="924" rx="78" fill="none" stroke="#9A7A62" stroke-width="7"/></g></g>`}
function screen(t){let o='';
 if(t<LOCK){const q=t*620,off=q%330;for(let k=0;k<4;k++)o+=`<rect x="290" y="${650+k*330-off}" width="500" height="300" rx="34" fill="${COL[(k+Math.floor(q/330))*2%9]}"/><circle cx="540" cy="${800+k*330-off}" r="64" fill="#FFF6EE" opacity=".85"/>`;return o}
 if(t<Z0+.1)return `<g transform="translate(540 1040) scale(${2*back(P(t,LOCK,LOCK+.3))})">${LOCKI}</g>`;
 if(t<TY){const on=1-io(P(t,TG,TG+.14)),pr=1-.05*bump(t,TG-.03,TG+.15);
  return `<text x="540" y="790" text-anchor="middle" font-size="84" font-weight="800" fill="#FFF6EE">Social</text><text x="540" y="858" text-anchor="middle" font-size="48" font-weight="600" fill="#C9AE97">Apps are blocked</text>
  <g transform="translate(540 1050) scale(${pr})"><rect x="-190" y="-92" width="380" height="184" rx="92" fill="${on>.5?'#E8705A':'#5B463B'}"/><circle cx="${L(-98,98,on)}" r="74" fill="#FFF6EE"/></g><g transform="translate(540 1320) scale(1.15)">${LOCKI}</g>`}
 const p=back(P(t,TY,TY+.35)),n=typed(t),bb=Math.max(0,...WORDS.map((_,i)=>t>=wt(i)?Math.exp(-(t-wt(i))*14):0));
 o+=`<g transform="translate(540 1080) scale(${p}) translate(-540 -1080)"><text x="540" y="772" text-anchor="middle" font-size="66" font-weight="800" fill="#F09878">To turn it off</text><text x="540" y="1060" text-anchor="middle" font-size="${260*(1+bb*.1)}" font-weight="800" fill="#FFF6EE">${t<W0?60:n}</text><text x="540" y="1160" text-anchor="middle" font-size="74" font-weight="700" fill="#C9AE97">${t<W0?'words to type':'of 60 words'}</text>
 <rect x="300" y="1206" width="480" height="24" rx="12" fill="#5B463B"/><rect x="300" y="1206" width="${Math.max(24,480*n/60)}" height="24" rx="12" fill="#E8705A"/>`;
 const hot=bb>.35?(n*5)%12:-1;for(let r=0;r<2;r++)for(let c=0;c<6;c++){const id=r*6+c;o+=`<rect x="${290+c*86}" y="${1272+r*108}" width="72" height="92" rx="16" fill="${id==hot?'#E8705A':'#5B463B'}"/>`}
 return o+'</g>'}
function dumbbell(x,y,r=0){return `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-44" y="-50" width="88" height="20" rx="8" fill="#C9AE97"/>${[-1,1].map(d=>`<rect x="${d*58-15}" y="-80" width="30" height="80" rx="10" fill="#5E8C8A"/><rect x="${d*82-11}" y="-66" width="22" height="52" rx="8" fill="#48706E"/>`).join('')}</g>`}
function spider(x,y,t,wow){const w=Math.sin(t*9)*3;return `<g transform="translate(${x} ${y})"><g stroke="#8A7A6E" stroke-width="5" fill="none" stroke-linecap="round">${[-1,1].map(d=>[0,1,2].map(i=>`<path d="M${d*12} ${-4+i*5}Q${d*(30+i*2)} ${-26+i*10+w} ${d*(38-i*2)} ${6+i*6}"/>`).join('')).join('')}</g><circle r="21" fill="#7A6BA8"/><circle cx="-8" cy="-4" r="${7+wow*2}" fill="#FFF"/><circle cx="8" cy="-4" r="${7+wow*2}" fill="#FFF"/><circle cx="-7" cy="-3" r="3.5" fill="#3A1D14"/><circle cx="9" cy="-3" r="3.5" fill="#3A1D14"/><path d="M-5 9q5 4 10 0" stroke="#FFF" stroke-width="3" fill="none" stroke-linecap="round"/></g>`}
function bar(x,y,n,sag,r){let o=`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-226 ${sag}Q0 ${-sag*.9} 226 ${sag}" stroke="#D8D2CA" stroke-width="15" stroke-linecap="round" fill="none"/>`;
 [-1,1].forEach(d=>{const c=Math.ceil(d<0?n/2:(n-1)/2);for(let i=0;i<Math.max(1,c);i++){const px=d*(108+i*20),py=sag*(Math.pow(px/226,2)*1.9-.9)*.55+sag*.2,h=i<1&&c<1?70:92+i*15;o+=`<rect x="${px-9}" y="${py-h/2}" width="18" height="${h}" rx="7" fill="${COL[(i*2+(d>0?1:0))%8]}"/>`}});
 return o+'</g>'}
window.STORY={
 dur:12.4, end:9.9, beat:'08-boom-bap',
 vo:[{at:.03,text:'Resting between sets, or just scrolling?'},{at:2.5,text:'Turning off the block? Sixty words first.'},{at:5.3,text:'Word twelve. Already sweating.'},{at:7.65,text:'Fine. The dumbbell is lighter.'},{at:10.05,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.4,size:76,lines:['Resting between sets,','<a>or just scrolling?</a>']},{from:2.5,to:5.2,size:76,lines:['Turning off the block?','<a>60 words first.</a>']},{from:5.3,to:7.5,lines:['Word twelve.','<a>Already sweating.</a>']},{from:7.65,to:9.75,lines:['Fine. The dumbbell','<a>is lighter.</a>']}],
 sfx:[...[0,.45,.9,1.35].map(a=>({at:a,name:'swipe'})),{at:LOCK,name:'slam'},{at:Z0,name:'hop'},{at:TG-.3,name:'hop'},{at:TG,name:'tap'},{at:TY,name:'pop'},{at:M0,name:'swipe'},{at:BAR,name:'tap'},...WORDS.map((_,i)=>({at:wt(i),name:'key'})),{at:DROP+.25,name:'slam'},{at:DN1,name:'tap'},{at:GRAB,name:'hop'},...PUMPS.map(a=>({at:a,name:'hop'})),{at:9.93,name:'pop'}],
 scene(t){const thud=t>DROP+.25?Math.exp(-(t-DROP-.25)*9)*Math.sin((t-DROP-.25)*55)*12:0;
 let o=`<g opacity="${1-io(P(t,9.65,9.9))}"><g transform="translate(0 ${thud})"><rect x="0" y="560" width="1080" height="840" fill="#30261F"/><rect x="0" y="1180" width="1080" height="220" fill="#48706E" opacity=".35"/><rect x="0" y="1174" width="1080" height="10" fill="#5E8C8A" opacity=".6"/>`;
 // rest timer, far too long
 const work=t>GRAB+.3,sec=work?0:Math.round(60+Math.min(t,7.6)*190),reps=PUMPS.filter(a=>t>a+.2).length;
 o+=`<g transform="translate(246 708) scale(.82)"><rect x="-176" y="-88" width="352" height="176" rx="26" fill="#0B0908" stroke="#5B463B" stroke-width="8"/><text text-anchor="middle" y="-28" font-size="42" font-weight="800" fill="${work?'#8FA35B':'#E8705A'}">${work?'REPS':'REST'}</text><text text-anchor="middle" y="62" font-size="96" font-weight="800" fill="#F2C46B">${work?reps:String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')}</text></g>`;
 // rack with weights on the wall
 o+=`<g transform="translate(46 0)"><rect x="600" y="800" width="340" height="16" rx="6" fill="#6B5D54"/><rect x="600" y="1000" width="340" height="16" rx="6" fill="#6B5D54"/>${[0,1,2].map(i=>`<circle cx="${664+i*104}" cy="${752}" r="${46-i*5}" fill="${COL[[5,2,3][i]]}"/><circle cx="${664+i*104}" cy="752" r="12" fill="#30261F"/>`).join('')}${[0,1].map(i=>`<path d="M${690+i*150-22} 940q-4 -44 22 -44t22 44" stroke="#8A7A6E" stroke-width="12" fill="none"/><circle cx="${690+i*150}" cy="962" r="38" fill="${COL[[0,1][i]]}"/>`).join('')}</g>`;
 // floor and bench
 o+=`<rect x="0" y="${FL-4}" width="1080" height="530" fill="#241B16"/><rect x="0" y="${FL-4}" width="1080" height="14" fill="#5B463B"/><path d="M170 1320V1398M420 1320V1398" stroke="#6B5D54" stroke-width="16"/><rect x="120" y="1290" width="350" height="42" rx="18" fill="#7A6BA8"/><rect x="136" y="1297" width="318" height="9" rx="4" fill="#9C8EC6"/>`;
 const zp=t<Z1?io(P(t,Z0,Z1)):1, big=t>=Z0;
 // thumb state
 let x=250,y=BT,k={s:1.12,eye:1,look:1,sq:1,r:0};const n=typed(t),load=n/NW;
 if(t<LOCK){const sw=Math.max(...[0,.45,.9,1.35].map(a=>bump(t,a-.08,a+.24)));k.r=6+sw*8;k.eye=.7;k.sq=.97-sw*.05}
 else if(t<Z0){const w=P(t,LOCK,LOCK+.1);k.wow=w;k.mouth=w*.9;y-=bump(t,LOCK,LOCK+.35)*50;k.sq=1.03}
 else if(t<M0){const u=io(P(t,TG-.3,TG))-io(P(t,TG+.05,TG+.35));x=L(L(250,216,zp),352,u);y-=u*70+bump(t,TG-.3,TG)*40;k.r=u*22;const w=P(t,TY+.1,TY+.2)*(1-P(t,M0-.25,M0));k.wow=w;k.mouth=w*.9;k.eye=Math.abs(t-3.05)<.06?0:1;k.sq=1+Math.sin(t*6)*.02}
 else if(t<M1){const p=P(t,M0,M1);x=L(216,340,io(p));y=L(BT,FL,p)+hop(p,90);k.sq=1.05}
 else if(t<DROP){const hit=Math.exp(-Math.max(0,t-BAR)*9)*(t>BAR);x=340+Math.sin(t*46)*6*load*load;y=FL;k.sq=1-hit*.1-load*.13;k.eye=1-load*.25;k.look=load>.9?0:.8;k.mouth=load>.5?.7+.3*Math.sin(t*20):0;k.r=Math.sin(t*9)*5*load;k.wow=load>.85?.5:0}
 else if(t<GRAB){const p=P(t,DROP,DROP+.35);x=340;y=FL-bump(t,DROP+.05,DROP+.4)*60;k.sq=t<DROP+.4?1.08:1;k.eye=t<DROP+.4?.15:1;k.look=1;k.mouth=t<7.65?.6:0}
 else{const p=P(t,GRAB,GRAB+.3);x=L(340,470,io(p));y=FL+hop(p,90);const u=Math.max(...PUMPS.map(a=>bump(t,a,a+.4)));k.sq=p<1?1.04:.94+u*.14;k.look=0;k.eye=u>.5?0:1}
 const top=y-226*.96*k.s*k.sq;
 // dumbbell with web and spider
 const held=P(t,GRAB+.15,GRAB+.35),u=Math.max(...PUMPS.map(a=>bump(t,a,a+.4)));
 const dx=L(DX,x,held),dy=L(FL-4,top+34-u*62,held)-bump(held,0,1)*60;
 const sp=io(P(t,-.5,1.5));
 const drawD=()=>{let d=dumbbell(dx,dy,held?Math.sin(t*12)*3:0);
  if(!held){const q=P(t,.2,2.0);d+=`<g stroke="#FFF6EE" stroke-width="3" fill="none" opacity=".75" pathLength="1"><path pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-q}" d="M${DX-58} ${FL-84}L${DX-120} ${FL-4}M${DX-58} ${FL-84}L${DX-92} ${FL-4}M${DX-72} ${FL-60}Q${DX-84} ${FL-50} ${DX-76} ${FL-42}M${DX-84} ${FL-42}Q${DX-100} ${FL-28} ${DX-90} ${FL-20}"/><path pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-q}" d="M${DX-44} ${FL-76}Q${DX} ${FL-44} ${DX+44} ${FL-76}M${DX-44} ${FL-64}Q${DX} ${FL-20} ${DX+44} ${FL-64}M${DX} ${FL-58}V${FL-34}"/></g>`}
  const sy=held?dy-72:L(700,FL-74,sp);if(!held&&t<2.4)d+=`<path d="M${DX} 560V${sy}" stroke="#FFF6EE" stroke-width="3" opacity=".6"/>`;
  return d+spider(dx,sy,t,held||t>LOCK&&t<2.3?1:0)};
 if(t<GRAB)o+=drawD();
 // thumb
 if(t<Z0)o+=`<radialGradient id="gl"><stop offset="0" stop-color="#BFD4E8"/><stop offset="1" stop-color="#BFD4E8" stop-opacity="0"/></radialGradient><ellipse cx="430" cy="1150" rx="240" ry="230" fill="url(#gl)" opacity=".25"/>`;
 const phn=()=>t<Z0?ph([HAND[0],HAND[1]+Math.sin(t*6)*3,HAND[2]],screen(t),-7):t<M0?ph(mix(HAND,BIG,zp),screen(t),-7*(1-zp)):t<DN1?ph(mix(BIG,MED,io(P(t,M0,M1))),screen(t),0,t<DN0?1:L(1,.06,inn(P(t,DN0,DN1)))):`<rect x="650" y="${FL-28}" width="280" height="24" rx="12" fill="#0B0908" stroke="#9A7A62" stroke-width="4"/>`;
 if(t<TG-.3||t>M0)o+=phn()+thumb(x,y,k);else o+=phn()+thumb(x,y,k);
 if(t>=GRAB)o+=drawD();
 // the bar of words
 if(t>=M1-.1){let bx=x,by=top-4,r=Math.sin(t*9)*4*load,sg=load*46;
  if(t<BAR)by=L(700,top-4,inn(P(t,M1-.1,BAR)));
  if(t>=DROP){const p=P(t,DROP,DROP+.25);bx=L(340,250,p)-io(P(t,DROP+.25,DROP+.9))*620;by=L(top-4,FL-86,inn(p));r=-8*p-P(t,DROP+.25,DROP+.9)*20;sg*=1-p}
  if(bx>-300)o+=bar(bx,by,n,sg,r)}
 // words fly from the phone to the bar
 if(t>W0-.3&&t<W1+.05)WORDS.forEach((w,i)=>{const p=P(t,wt(i)-.3,wt(i));if(p>0&&p<1){const d=i%2?1:-1,wx=L(700,x+d*(120+i*9),p),wy=L(1080,top-10,p)+hop(p,110),W=30+w.length*23;o+=`<g transform="translate(${wx} ${wy}) scale(${L(.7,1,p)})"><rect x="${-W/2}" y="-29" width="${W}" height="58" rx="14" fill="#FFFAF5"/><text text-anchor="middle" y="14" font-size="40" font-weight="800" fill="#3A1D14">${w}</text></g>`}});
 // sweat
 if(t>W0+.7&&t<DROP+.2)for(let i=0;i<5;i++){const p=(t*1.5+i/5)%1,d=i%2?1:-1;o+=`<path d="M0 -14C10 0 10 12 0 12C-10 12 -10 0 0 -14Z" transform="translate(${x+d*(70+p*70)} ${top+70-Math.sin(p*3.1)*50+p*60}) rotate(${d*-25}) scale(${1.2})" fill="#8FC1E0" opacity="${(1-p)*load}"/>`}
 if(t>DROP+.25&&t<DROP+.75){const p=P(t,DROP+.25,DROP+.75);for(let i=0;i<9;i++)o+=`<circle cx="${60+i*52+(i-4)*16*p}" cy="${FL-6-Math.sin(p*3.1)*(26+i%3*16)}" r="${(12+i%3*5)*(1-p)}" fill="#C9AE97"/>`}
 return o+'</g></g>'}};
