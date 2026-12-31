// 31 Dec 2026, 18:30. Dinner table: a waiter thumb lifts the cloche and the phone is served. Bite, scroll, bite, scroll, until the
// thumb forks an app instead of its pasta. Block now for 1 hour, the cloche goes back over the phone, and the pasta wins.
const TX=236,TY=1420, PLX=560,PLY=1405, WX=868,WY=1392, NX=262,NY=1545;
const SM=[PLX,PLY-166-6,.36], BG=[622,1030,.8];
const BITE1=2.5,SCR1=3.05,BITE2=3.5,STAB=3.95,EAT=4.3, Z0=4.95,Z1=5.3, TAP=6.15, LOCK=6.3, B0=7.15,B1=7.45, CL0=7.4,CL1=7.72, SL=8.05, JOY=8.95;
const mix=(a,b,p)=>a.map((v,i)=>L(v,b[i],p));
const bump=(t,a,b)=>Math.sin(Math.PI*P(t,a,b));
const LOCKI=`<path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#C9AE97" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/>`;
function ph([cx,cy,s],inside){return `<g transform="translate(${cx} ${cy}) scale(${s}) translate(-540 -1080)">${phone(inside)}<rect x="236" y="618" width="608" height="924" rx="78" fill="none" stroke="#9A7A62" stroke-width="7"/></g>`}
const OPT=['15 min','30 min','1 hour','2 hours'];
function screen(t){let o='';
 if(t<Z0){const sc=-150*(io(P(t,SCR1+.1,SCR1+.35)))*1;
  for(let i=0;i<12;i++){if(i==5&&t>STAB+.12)continue;o+=tile(i%9,360+(i%3)*180,800+Math.floor(i/3)*190+sc,1.08)}
  return o}
 if(t<LOCK){const p=back(P(t,Z0+.1,Z0+.45));
  o+=`<text x="540" y="790" text-anchor="middle" font-size="84" font-weight="800" fill="#FFF6EE">Block now</text>`;
  OPT.forEach((l,i)=>{const on=i==2&&t>TAP,k=(on?1-.06*bump(t,TAP,TAP+.15):1)*C(back(P(t,Z0+.12+i*.08,Z0+.4+i*.08)),0,1.1),y=910+i*152;
   o+=`<g transform="translate(540 ${y}) scale(${k})"><rect x="-240" y="-62" width="480" height="124" rx="38" fill="${on?'#E8705A':'#4A3A32'}"/><text y="21" text-anchor="middle" font-size="60" font-weight="800" fill="#FFF6EE">${l}</text></g>`});
  return o}
 const s=back(P(t,LOCK,LOCK+.35)),sec=59-Math.floor(Math.max(0,t-LOCK));
 return `<g transform="translate(540 930) scale(${s*1.9})">${LOCKI}</g><g text-anchor="middle"><text x="540" y="1270" font-size="92" font-weight="800" fill="#FFF6EE">Blocked</text><text x="540" y="1390" font-size="84" font-weight="800" fill="#F09878">59:${sec}</text></g>`}
function plate(x,y,rx){return `<ellipse cx="${x}" cy="${y+12}" rx="${rx+6}" ry="${rx*.2}" fill="#000" opacity=".25"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx*.2}" fill="#F4E6D8"/><ellipse cx="${x}" cy="${y-3}" rx="${rx*.72}" ry="${rx*.13}" fill="#E2CBB5"/>`}
function pasta(x,y,w){let o=plate(x,y,158);
 o+=`<path d="M${x-112} ${y-4}C${x-104} ${y-70} ${x-50} ${y-96} ${x} ${y-96}C${x+56} ${y-96} ${x+104} ${y-66} ${x+112} ${y-4}Q${x} ${y+26} ${x-112} ${y-4}Z" fill="#E3B04F"/>`;
 for(let i=0;i<6;i++){const a=x-92+i*30,q=Math.sin(w*4+i)*3;o+=`<path d="M${a} ${y-6}q${12+q} -${44+(i%3)*12} ${40} -${34+(i%2)*20}t${26} ${34}" stroke="${i%2?'#F6D588':'#C98F2E'}" stroke-width="8" fill="none" stroke-linecap="round"/>`}
 o+=`<path d="M${x-52} ${y-78}Q${x-20} ${y-116} ${x+30} ${y-100}Q${x+66} ${y-88} ${x+58} ${y-66}Q${x+34} ${y-50} ${x+14} ${y-66}Q${x-16} ${y-44} ${x-52} ${y-78}Z" fill="#D9543F"/><circle cx="${x-14}" cy="${y-98}" r="23" fill="#8A4A35"/><circle cx="${x+30}" cy="${y-92}" r="20" fill="#7A3F2D"/><circle cx="${x-21}" cy="${y-105}" r="6" fill="#B06A50"/><path d="M${x+4} ${y-114}q20 -24 38 -8q-14 20 -38 8Z" fill="#8FA35B"/>`;
 return o}
function cloche(x,y,r){return `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-186 0C-190 -250 -120 -372 0 -372C120 -372 190 -250 186 0Z" fill="#B9B2AA"/><path d="M60 -350C140 -300 178 -190 186 0H120C120 -170 110 -270 60 -350Z" fill="#938C85"/><path d="M-138 -70C-138 -190 -110 -270 -62 -312" stroke="#FFF" stroke-width="20" stroke-linecap="round" fill="none" opacity=".65"/><rect x="-204" y="-14" width="408" height="26" rx="13" fill="#D8D2CA"/><rect x="-9" y="-396" width="18" height="30" fill="#938C85"/><circle cy="-404" r="21" fill="#D8D2CA"/></g>`}
function fork(x,y,r,load){return `<g transform="translate(${x} ${y}) rotate(${r})"><g stroke="#D8D2CA" stroke-linecap="round" fill="none"><path d="M0 40V150" stroke-width="13"/><path d="M-20 -14V14Q-20 40 0 40Q20 40 20 14V-14M0 -14V36" stroke-width="9"/></g>${load||''}</g>`}
const LOADP=`<g><path d="M-26 0q26 -34 52 0q-6 28 -26 26q-22 0 -26 -26Z" fill="#E3B04F"/><path d="M-22 4q22 -16 44 0M-18 14q18 -10 36 0" stroke="#F6D588" stroke-width="6" fill="none"/></g>`;
window.STORY={
 dur:12.4, end:9.88, beat:'01-late-night-lofi',
 vo:[{at:.03,text:'Dinner is served. So is your phone.'},{at:2.4,text:'One bite, one scroll. Then you mix them up.'},{at:5.15,text:'Block now. One tap, one hour.'},{at:7.45,text:'Apps are off the menu. Pasta is on.'},{at:10.05,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.3,lines:['Dinner is served.','<a>So is your phone.</a>']},{from:2.4,to:5.05,size:74,lines:['One bite, one scroll.','<a>Then you mix them up.</a>']},{from:5.15,to:7.35,lines:['<a>Block now.</a>','One tap, one hour.']},{from:7.45,to:9.75,lines:['Apps are off the menu.','<a>Pasta is on.</a>'],size:74}],
 sfx:[{at:0,name:'swipe'},{at:.55,name:'pop'},{at:1.15,name:'hop'},{at:1.7,name:'hop'},{at:BITE1+.2,name:'key'},{at:SCR1+.1,name:'swipe'},{at:BITE2+.2,name:'key'},{at:STAB+.12,name:'tap'},{at:EAT+.1,name:'fall'},{at:Z0,name:'swipe'},{at:TAP-.3,name:'hop'},{at:TAP,name:'tap'},{at:LOCK,name:'slam'},{at:B0,name:'swipe'},{at:CL1,name:'slam'},{at:SL,name:'swipe'},{at:SL+.4,name:'swipe'},{at:JOY,name:'pop'},{at:9.91,name:'pop'}],
 scene(t){let o='';
 const sh=(t>CL1?Math.exp(-(t-CL1)*10)*Math.sin((t-CL1)*55)*9:0);
 o+=`<g opacity="${1-io(P(t,9.63,9.88))}"><rect x="0" y="560" width="1080" height="800" fill="#30261F"/>`;
 // window with moon and stars, picture frame, swinging lamp
 o+=`<rect x="130" y="640" width="250" height="330" rx="22" fill="#27344A"/><circle cx="310" cy="730" r="34" fill="#F6E3B4"/><circle cx="324" cy="720" r="30" fill="#27344A"/>${[[180,700],[225,790],[330,850],[170,900],[270,920]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5" fill="#FFF6EE" opacity="${.4+.5*Math.abs(Math.sin(t*2+i*1.7))}"/>`).join('')}<path d="M255 640V970M130 805H380" stroke="#6B4A3A" stroke-width="10"/><rect x="130" y="640" width="250" height="330" rx="22" fill="none" stroke="#6B4A3A" stroke-width="16"/>`;
 o+=`<g transform="rotate(${Math.sin(t*1.8)*3} 540 560)"><path d="M540 560V690" stroke="#6B5D54" stroke-width="8"/><path d="M400 980L480 770H600L680 980Z" fill="#F2C46B" opacity=".08"/><path d="M462 775Q470 690 540 690Q610 690 618 775Z" fill="#E8705A"/><ellipse cx="540" cy="776" rx="78" ry="13" fill="#F6E3B4"/></g>`;
 // table
 o+=`<g transform="translate(0 ${sh})"><path d="M60 1340H1020L1080 1610H0Z" fill="#A86F52"/><path d="M200 1340H880L930 1610H150Z" fill="#5E8C8A"/><path d="M236 1340H254L212 1610H190ZM826 1340H844L890 1610H868Z" fill="#7DAAA7"/><rect x="0" y="1606" width="1080" height="46" fill="#7A4E3C"/><rect x="0" y="1650" width="1080" height="270" fill="#241B16"/>`;
 // waiter thumb with moustache and bow tie, balances the cloche on its head
 const lf=t<CL0?io(P(t,-.36,.4)):1-io(P(t,CL0,CL1)), wj=bump(t,CL0-.1,CL1), wb=Math.abs(Math.sin(t*3))*5, wy=WY-wb-wj*50, bl=[1.6,4.4,6.8,8.6].some(b=>Math.abs(t-b)<.07);
 o+=thumb(WX,wy,{s:.92,eye:bl?0:1,look:t>CL1&&t<8.3?-.8:-.7,sq:1-.05*(1-Math.min(1,lf))*0,r:Math.sin(t*2.2)*2});
 o+=`<g transform="translate(${WX} ${wy})"><path d="M0 -84C-10 -98 -34 -92 -44 -74C-26 -70 -10 -72 0 -80C10 -72 26 -70 44 -74C34 -92 10 -98 0 -84Z" fill="#3A1D14"/><path d="M0 -36L-34 -54V-16ZM0 -36L34 -54V-16Z" fill="#E8705A"/><circle cy="-36" r="9" fill="#B8462F"/></g>`;
 // served phone
 const zp=t<Z1?io(P(t,Z0,Z1)):1-io(P(t,B0,B1)), q=mix(SM,BG,zp);
 o+=plate(PLX,PLY,196);
 const cx=L(PLX,WX,lf),cy=L(PLY-2,wy-206,lf)-bump(lf,0,1)*90, cl=cloche(cx,cy,lf*5+(lf>.98?Math.sin(t*2.6)*2.5:0));
 const steam=[0,1,2].map(i=>{const p=(t*.55+i/3)%1;return `<path d="M${PLX-70+i*70} ${1040-p*130}q18 -22 0 -44t0 -44" stroke="#FFF6EE" stroke-width="9" stroke-linecap="round" fill="none" opacity="${Math.sin(p*Math.PI)*.5}"/>`}).join('');
 const jig=t>STAB&&t<STAB+.3?Math.sin((t-STAB)*50)*5:0; q[0]+=jig;
 if(zp>0){o+=cl+ph(q,screen(t))}else if(t<CL1+.02){o+=(t<Z0&&t>.2?steam:'')+ph(q,screen(t))+cl}else o+=cl;
 if(t>CL1&&t<CL1+.4){const p=P(t,CL1,CL1+.4);for(let i=0;i<8;i++){const a=i/7;o+=`<circle cx="${PLX-200+a*400+(a-.5)*110*p}" cy="${PLY+8-Math.sin(p*3.1)*(24+i%3*14)}" r="${(11+i%3*4)*(1-p)}" fill="#F4E6D8"/>`}}
 // thumb and its fork
 let x=TX,y=TY,k={s:1.06,eye:1,look:1,sq:1,r:0}, f=[352,1300,8,''];
 if(t<BITE1){const j=bump(t,-.12,.42)+bump(t,1.15,1.5)+bump(t,1.7,2.05);y-=j*52;k.wow=1-P(t,.7,1);k.mouth=t<.9?1:0;k.r=Math.sin(t*9)*4;k.sq=1+j*.05;k.look=1;k.eye=Math.abs(t-1.02)<.06?0:1;f=[352,1290-j*60,10+Math.sin(t*9)*10,'']}
 else if(t<STAB){for(const b of [BITE1,BITE2])if(t>=b&&t<b+.5){const p=P(t,b,b+.5);k.look=-.1;
    if(p<.4){f=[L(352,290,io(p/.4)),L(1300,1440,io(p/.4)),L(8,165,io(p/.4)),''];k.r=6}else{const u=io((p-.4)/.6);f=[L(290,262,u),L(1440,1338,u),L(165,-30,u),u<.96?LOADP:''];k.mouth=bump(p,.6,1.05)*1.6}}
  if(t>=SCR1&&t<BITE2){const p=P(t,SCR1,BITE2);x=TX+bump(p,0,1)*110;y=TY-bump(p,0,1)*60;k.r=bump(p,0,1)*18;f=[x+100,1300,14,'']}}
 else if(t<EAT){const p=P(t,STAB,STAB+.14),u=io(P(t,STAB+.14,EAT));x=TX+(p-u)*70;k.r=(p-u)*14;const T=tile(5,0,-10,L(.45,.78,u));
  f=[L(L(352,PLX+65,p),x+78,u),L(L(1300,1210,p),1322,u),L(70,-20,u)*Math.min(1,p*2+.2),t>STAB+.12?T:''];k.mouth=u*1.5}
 else if(t<Z0){const p=P(t,EAT,Z0),ch=Math.sin(p*26);k.wow=P(t,EAT+.2,EAT+.3);k.look=.9;k.mouth=.9;k.r=ch*5;k.sq=1+ch*.02;f=[x+78,1322+ch*4,-20,tile(5,0,-10,.78)]}
 else if(t<B0){const j=P(t,TAP-.3,TAP),d=P(t,TAP+.05,TAP+.4),u=io(j)-io(d);x=L(TX,352,u);x-=30*zp*(1-u);y=TY-u*140-bump(t,TAP-.3,TAP)*50;k.r=u*22;k.sq=1+.04*Math.sin(t*6);k.look=1;k.wow=bump(t,LOCK,LOCK+.5)*.8;k.eye=Math.abs(t-5.6)<.06||Math.abs(t-6.95)<.06?0:1;f=null}
 else if(t<SL){const j=bump(t,CL1,CL1+.28);y-=j*44;x=TX;k.look=t<7.9?1:0;k.wow=j*.7;f=null}
 else{const j=bump(t,JOY,JOY+.35);y-=j*50;k.look=-.1;k.mouth=t<JOY-.08?.8:0;k.eye=t<JOY-.08?.6+.4*Math.abs(Math.sin(t*8)):0;k.sq=1+.04*Math.sin(t*14);k.r=Math.sin(t*5)*4;f=null}
 o+=thumb(x,y,k);
 if(t>=SL&&t<JOY){const p=P(t,SL,JOY-.08),yb=NY-90,ym=y-86;[-1,1].forEach((d,i)=>{const w=Math.sin(t*22+i*2)*12*(1-p);o+=`<path d="M${x} ${ym}C${x+d*26+w} ${L(ym,yb,.4)} ${x+d*18-w} ${L(ym,yb,.7)} ${L(NX,x,p)+d*20} ${L(yb,ym+6,inn(p))}" stroke="${i?'#F6D588':'#E3B04F'}" stroke-width="10" fill="none" stroke-linecap="round"/>`})}
 o+=pasta(NX,NY+ (t>SL?Math.sin(t*20)*2*(t<JOY):0),t);
 if(f)o+=fork(f[0],f[1],f[2],f[3]);
 if(t>JOY){const h=P(t,JOY,JOY+.8);o+=`<g transform="translate(${TX+84} ${TY-290-h*90}) scale(${back(P(t,JOY,JOY+.22))*1.4})"><path d="M0 26C-60 -14 -18 -44 0 -14C18 -44 60 -14 0 26Z" fill="#E8705A"/></g>`}
 return o+'</g></g>'}};
