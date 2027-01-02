// 2 Jan 2027, 13:30. Variation 1 of 2026-12-31-train-jar: again a jar of 15 minutes that empties into the phone, now at a picnic table at lunch.
// New obstacle: the thumb tries to refill the jar, but the lid shuts and raising the limit takes 60 typed words. New ending: a pigeon ate its lunch.
const FL=1440, JX=806, PX=600, PHS=[PX,1246,.42,0], PHB=[636,1107,.72,0];
const LOCK=2.3, UP0=2.55,UP1=2.95, POUR=3.25, LID=3.95, DN0=4.7,DN1=5.05, TYPE=5.7, Y0=7.2,Y1=7.5, SEE=7.75, BURP=8.75;
const PECK=[.75,1.7,2.9,3.9,5.5,6.3,7.0];
const TOK=Array.from({length:15},(_,i)=>[.02+i*.138,.3]);
const bump=(t,a,b)=>Math.sin(Math.PI*P(t,a,b));
const LOCKI=`<path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#C9AE97" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/>`;
const token=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="23" fill="#E8705A"/><circle r="22" fill="none" stroke="#FFF6EE" stroke-width="4"/><path d="M0 -12V0H9" stroke="#FFF6EE" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
// glass jar, lid: 1 open (lifted, tilted) .. 0 shut
function jar(n,lid,sh){let o=`<g transform="translate(${JX+sh} ${FL})"><ellipse cy="3" rx="96" ry="11" fill="#000" opacity=".22"/><rect x="-88" y="-226" width="176" height="226" rx="34" fill="#FFF6EE" opacity=".3"/>`;
 for(let i=0;i<n;i++){const r=Math.floor(i/3),c=i%3;o+=token(-50+c*50+(r%2?5:-5),-27-r*42)}
 return o+`<rect x="-88" y="-226" width="176" height="226" rx="34" fill="none" stroke="#FFF6EE" stroke-width="9"/><path d="M-64 -186V-70" stroke="#FFF" stroke-width="10" stroke-linecap="round" opacity=".6"/><g transform="translate(${92*(lid?1:1)} ${-228-lid*16}) rotate(${lid*72})"><rect x="-188" y="-30" width="192" height="34" rx="11" fill="#A8553D"/><rect x="-188" y="-30" width="192" height="12" rx="6" fill="#C9745A"/></g></g>`}
// pigeon facing right; fat 0..1, peck 0..1
function pigeon(x,y,fat,pk,{eye=1,puff=0,r=0}={}){const w=62+fat*44,h=50+fat*38,cy=-32-h;
 return `<ellipse cx="${x}" cy="${y+3}" rx="${w*.9}" ry="9" fill="#000" opacity=".22"/><g transform="translate(${x} ${y}) rotate(${r})"><path d="M-16 0V${cy+h-6}M14 0V${cy+h-6}M-16 0h16M14 0h16" stroke="#E8705A" stroke-width="8" stroke-linecap="round" fill="none"/>
 <path d="M${-w+16} ${cy-8}L${-w-36} ${cy+18}L${-w+22} ${cy+30}Z" fill="#5B6478"/><ellipse cy="${cy}" rx="${w}" ry="${h}" fill="#8A93A8"/><path d="M${-w*.72} ${cy-10}Q0 ${cy-h*.35} ${w*.28} ${cy+10}Q${-w*.1} ${cy+h*.72} ${-w*.78} ${cy+14}Z" fill="#6E778E"/>
 <g transform="translate(${w*.5} ${cy-h*.45}) rotate(${pk*88})"><path d="M-24 26Q-20 -40 0 -52H22Q34 -10 24 30Z" fill="#5E8C8A"/><circle cx="14" cy="-58" r="31" fill="#6E778E"/><path d="M42 -66L72 -54L42 -44Z" fill="#F2C46B"/>${eye?`<circle cx="22" cy="-64" r="11" fill="#F2A24B"/><circle cx="24" cy="-64" r="5" fill="#1B1613"/>`:`<path d="M10 -62q12 10 24 0" stroke="#1B1613" stroke-width="6" fill="none" stroke-linecap="round"/>`}</g></g>`+(puff>0&&puff<1?[0,1,2].map(i=>`<circle cx="${x+w*.5+86+i*22*(1+puff)}" cy="${y+cy-h*.45-60-i*16*puff}" r="${(9+i*4)*(1-puff*.4)}" fill="#FFF6EE" opacity="${.85*(1-puff)}"/>`).join(''):'')}
// sandwich with bites from the left; e 0..1 eaten
function lunch(x,e){let o=`<ellipse cx="${x}" cy="${FL-5}" rx="98" ry="13" fill="#FFF6EE"/><ellipse cx="${x}" cy="${FL-7}" rx="70" ry="7" fill="#E4D5C4"/>`;
 if(e<.99){const xe=-76+e*152;o+=`<mask id="bite"><rect x="-90" y="-130" width="180" height="140" fill="#fff"/>${e>0?`<rect x="-95" y="-130" width="${xe+95}" height="140" fill="#000"/>${[0,1,2,3].map(i=>`<circle cx="${xe}" cy="${-12-i*30}" r="18" fill="#000"/>`).join('')}`:''}</mask><g transform="translate(${x} ${FL-10})"><g mask="url(#bite)"><rect x="-74" y="-30" width="148" height="30" rx="12" fill="#D99A4E"/><rect x="-80" y="-42" width="160" height="16" rx="8" fill="#E8705A"/><path d="M-82 -46q14 -18 28 0t28 0t28 0t28 0t28 0t24 0V-38H-82Z" fill="#8FA35B"/><rect x="-78" y="-62" width="156" height="14" rx="4" fill="#F2C46B"/><path d="M-74 -62Q-76 -112 0 -112Q76 -112 74 -62Z" fill="#D99A4E"/><path d="M-30 -94l10 4M8 -98l10 3M40 -84l9 5" stroke="#FBE9C6" stroke-width="6" stroke-linecap="round"/></g></g>`}
 else o+=`<g fill="#D99A4E"><circle cx="${x-28}" cy="${FL-14}" r="6"/><circle cx="${x+4}" cy="${FL-12}" r="8"/><circle cx="${x+34}" cy="${FL-14}" r="5"/></g><path d="M${x+14} ${FL-16}q14 -16 28 0" stroke="#8FA35B" stroke-width="8" fill="none" stroke-linecap="round"/>`;
 return o}
const arrived=t=>TOK.filter(k=>t>=k[0]+k[1]).length,gone=t=>TOK.filter(k=>t>=k[0]).length;
const words=t=>t<TYPE?0:Math.min(4,1+Math.floor((t-TYPE)/.3));
function screen(t){
 if(t<LOCK){let o='';const sc=t*1100;for(let i=0;i<5;i++){const y=((i*300-sc)%1500+1500)%1500+500;o+=`<rect x="290" y="${y-132}" width="500" height="264" rx="36" fill="${COL[(i*3+1)%8]}"/><circle cx="540" cy="${y}" r="66" fill="#FFF6EE" opacity=".85"/>`}return o}
 if(t<DN0){const s=back(P(t,LOCK,LOCK+.3));return `<g transform="translate(540 1000) scale(${1.9*s})">${LOCKI}</g><g text-anchor="middle" font-weight="800"><text x="540" y="1330" font-size="92" fill="#FFF6EE">Limit</text><text x="540" y="1424" font-size="92" fill="#F09878">reached</text></g>`}
 const n=words(t);let o=`<text x="300" y="752" font-size="66" font-weight="800" fill="#FFF6EE">More minutes?</text><text x="300" y="838" font-size="66" font-weight="800" fill="#F09878">Type 60 words</text><rect x="284" y="880" width="512" height="300" rx="34" fill="#3F3029"/>`;
 let k=0;[[96,150,120],[170,90,110],[120,140,100],[80,160,130],[150,110,90]].forEach((row,r)=>{let x=314;row.forEach(w=>{o+=`<rect x="${x}" y="${908+r*52}" width="${w}" height="28" rx="14" fill="${k<n?'#FFF6EE':'#6B5648'}"/>`;x+=w+20;k++})});
 return o+`<text x="392" y="1258" font-size="62" font-weight="800" fill="#FFF6EE">${n} of 60</text>`}
window.STORY={
 dur:12.4, end:9.9, beat:'08-boom-bap',
 vo:[{at:.03,text:'One jar, fifteen minutes. Gone by lunch.'},{at:2.75,text:'So I tried to sneak in more.'},{at:5.05,text:'More minutes? Type sixty words first.'},{at:7.72,text:"Fine, I'll just eat my lunch."},{at:10.05,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.6,lines:['One jar, 15 minutes.','<a>Gone by lunch.</a>'],size:78},{from:2.72,to:4.9,lines:['So I tried to','<a>sneak in more.</a>']},{from:5.05,to:7.5,lines:['More minutes?','<a>Type 60 words first.</a>'],size:78},{from:7.68,to:9.75,lines:["Fine, I'll just",'<a>eat my lunch.</a>']}],
 sfx:[...TOK.filter((_,i)=>i%2==0).map(k=>({at:k[0]+k[1],name:'key'})),{at:.05,name:'swipe'},{at:1,name:'swipe'},{at:LOCK,name:'slam'},{at:UP0,name:'hop'},{at:POUR,name:'swipe'},{at:LID,name:'slam'},...[0,1,2].map(i=>({at:LID+.15+i*.14,name:'key'})),{at:DN0,name:'swipe'},...[0,1,2,3].map(i=>({at:TYPE+i*.3,name:'key'})),{at:Y0,name:'swipe'},{at:SEE,name:'fall'},{at:BURP,name:'pop'},{at:9.93,name:'pop'}],
 scene(t){let o=`<g opacity="${1-io(P(t,9.65,9.9))}"><rect y="560" width="1080" height="900" fill="#A9D3DC"/>`;
 // park: sun, clouds, hills, trees, picnic table
 o+=`<circle cx="770" cy="680" r="62" fill="#FFE08A"/>`;[[200,660,1],[520,740,.8]].forEach(([x,y,s],i)=>{const q=x+((t*12+i*50)%400)-60;o+=`<g transform="translate(${q} ${y}) scale(${s})" fill="#FFF6EE" opacity=".9"><ellipse rx="86" ry="28"/><circle cx="-28" cy="-20" r="32"/><circle cx="22" cy="-28" r="40"/></g>`});
 o+=`<ellipse cx="220" cy="1330" rx="560" ry="330" fill="#9DB56A"/><ellipse cx="900" cy="1380" rx="560" ry="330" fill="#8FA35B"/>`;[[110,1060,1.1],[470,1030,.8],[975,1090,1.2]].forEach(([x,y,s])=>{o+=`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="0" width="24" height="120" fill="#7A4B33"/><circle cy="-50" r="78" fill="#5E7A45"/><circle cx="-26" cy="-74" r="26" fill="#7A9A5A" opacity=".7"/></g>`});
 o+=`<rect y="${FL-12}" width="1080" height="500" fill="#8FA35B"/><rect x="-20" y="${FL-12}" width="1120" height="62" fill="#B9774A"/><rect x="-20" y="${FL-12}" width="1120" height="14" fill="#D1905F"/><path d="M0 ${FL+22}H1080" stroke="#9A5F39" stroke-width="6"/><path d="M200 ${FL+50}L120 1920H190L270 ${FL+50}ZM880 ${FL+50}L960 1920H890L810 ${FL+50}Z" fill="#8A5433"/><rect x="40" y="1690" width="1000" height="52" rx="10" fill="#A8683F"/>`;
 // pigeon steals lunch, bite by bite
 const nb=PECK.filter(p=>t>=p+.12).length,e=nb/PECK.length,pk=Math.max(...PECK.map(p=>bump(t,p-.1,p+.3))),fat=PECK.reduce((a,p)=>a+io(P(t,p+.1,p+.35)),0)/PECK.length;
 const gx=L(76,196,fat);o+=lunch(236,e)+pigeon(gx,FL,fat,pk,{eye:t>SEE&&(t<8.2||t>BURP&&t<BURP+.3)?1:t>SEE?0:1,puff:P(t,BURP,BURP+.6),r:bump(t,BURP-.1,BURP+.2)*-7});
 const z=io(P(t,DN0,DN1))*(1-io(P(t,Y0,Y1))),q=PHS.map((v,i)=>L(v,PHB[i],z));
 const phn=`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]}) translate(-540 -1080)">${phone(screen(t))}<rect x="236" y="618" width="608" height="924" rx="78" fill="none" stroke="#5B463B" stroke-width="9"/></g>`;
 const lid=t<LID?1:1-C((t-LID)/.07),sh=t>LID?Math.exp(-(t-LID)*6)*Math.sin((t-LID)*50)*7:0;
 o+=phn+jar(t<LOCK?15-gone(t):0,lid,sh);
 // badge
 const bs=back(P(t,-.5,0))*(1-P(t,UP0,UP0+.15));if(bs>0){const n=15-arrived(t),b=Math.max(...TOK.map(k=>t>=k[0]+k[1]?bump(t,k[0]+k[1],k[0]+k[1]+.14):0));o+=`<g transform="translate(786 926) scale(${bs*(1+b*.1)})"><rect x="-134" y="-62" width="268" height="124" rx="62" fill="#FFFAF5"/><text text-anchor="middle" y="26" font-size="76" font-weight="800" fill="#E8705A">${n} min</text></g>`}
 // thumb
 let x=420,y=FL,k={s:1,eye:1,look:1,sq:1,r:0};
 const TOP=FL-388,bk=t>=UP0&&t<DN0;
 if(t<UP0){const u=((t+.15)%.42)/.42,s=Math.sin(Math.PI*C(u*1.4))*(t<LOCK?1:0);x=412+s*38;y=FL-s*70;k.r=8+s*14;k.sq=1+s*.06;if(t>=LOCK){k.wow=1;k.mouth=.9;k.r=-6}}
 else if(t<DN0){const p=P(t,UP0,UP1);x=L(412,590,io(p));y=L(FL,TOP,io(p))-bump(p,0,1)*170;k.sq=p>=1?L(.84,1,back(P(t,UP1,UP1+.2))):1.05;k.eye=p>=1&&t<LID?.6:1;if(t>POUR-.1&&t<LID){k.r=9*P(t,POUR-.1,POUR+.1)}if(t>LID){k.wow=1;k.mouth=.9;k.r=-5;x+=Math.sin(t*50)*3*(1-P(t,LID,LID+.3))}}
 else if(t<Y0){const p=P(t,DN0,DN1);x=L(590,388,io(p));y=L(TOP,FL,inn(p))-bump(p,0,1)*90;k.sq=p>=1?L(.84,1,back(P(t,DN1,DN1+.2))):1;k.wow=P(t,DN1,DN1+.15)*(1-P(t,TYPE-.15,TYPE));if(t>TYPE&&t<TYPE+1.2){const s=Math.abs(Math.sin((t-TYPE)*Math.PI/.3));y=FL-s*56;x=388+s*26;k.r=s*13}if(t>TYPE+1.2){const d=P(t,TYPE+1.2,TYPE+1.45);k.eye=L(1,.45,d);k.sq=L(1,.9,d);k.r=-4*d}}
 else{const p=P(t,Y0,Y1);x=L(388,452,io(p));k.look=L(1,-1,P(t,Y1,Y1+.15));const w=P(t,SEE,SEE+.12);k.wow=w;k.mouth=w*(t<BURP?1:.5);y=FL-bump(t,SEE,SEE+.35)*70;k.sq=1+w*.04;k.r=w*5;if(t>BURP+.35){k.eye=.5;k.wow=0;k.mouth=0;k.sq=.94;k.r=0}}
 o+=thumb(x,y,k);
 // bucket of smuggled minutes, tipped over the jar
 if(bk){const a=P(t,UP0,UP0+.2),tip=io(P(t,POUR-.1,POUR+.2));const bx=x+96,by=y-92;o+=`<g transform="translate(${bx} ${by}) rotate(${L(0,100,tip)}) scale(${a})">${t<POUR+.55?token(-22,-62,.9)+token(18,-64,.9)+token(-2,-78,.9):''}<path d="M-56 -60H56L42 48H-42Z" fill="#5E8C8A"/><rect x="-62" y="-68" width="124" height="18" rx="9" fill="#48706E"/><text text-anchor="middle" y="16" font-size="46" font-weight="800" fill="#FFF6EE">+15</text></g>`;
  for(let i=0;i<11;i++){const s=POUR+.12+i*.1,u=t-s,ly=FL-284,fall=.34;if(u<0)continue;const x0=bx+70,y0=by+20;if(u<fall)o+=token(L(x0,JX-20+i%3*20,u/fall),L(y0,ly,inn(u/fall)*.6+u/fall*.4),.95)
   else{const v=u-fall,dir=i%2?1:-.6,nx=JX-20+i%3*20+dir*(190+i*14)*v,ny=ly-330*v+1300*v*v;if(ny<FL-20&&nx<1060)o+=token(nx,ny,.95)}}}
 // minutes flying into the phone
 if(t<LOCK+.2)TOK.forEach(([a,f])=>{const p=P(t,a,a+f);if(p>0&&p<1)o+=token(L(JX,PX,p),L(FL-215,FL-215,p)-Math.sin(p*Math.PI)*150,L(1.15,.8,p))});
 return o+'</g>'}};
