// First animated story (30 Dec 2026). Use it as the example for new stories.
const TXT='I blocked this because my evenings are for reading.';
const T0=5.0,T1=6.9;
window.STORY={
 dur:11.8, end:9.42, beat:'09-bright-pop',
 vo:[{at:.03,text:'Your thumb opens apps before you do.'},{at:2.35,text:'So put a door in front of them.'},{at:4.4,text:'Want in? Type why you blocked it.'},{at:7.15,text:'And sometimes, you just walk away.'},{at:9.55,text:'Distract. Free on the App Store.'}],
 captions:[{from:0,to:2.3,lines:['Your thumb opens','apps <a>before you do.</a>']},{from:2.35,to:4.3,lines:['So put <a>a door</a>','in front of them.']},{from:4.4,to:7.05,size:64,lines:['Want in?','<a>Type why</a> you blocked it.']},{from:7.15,to:9.3,lines:['And sometimes,','<a>you just walk away.</a>']}],
 sfx:[{at:0,name:'hop'},{at:.8,name:'tap'},{at:1.25,name:'swipe'},{at:1.67,name:'swipe'},{at:2.09,name:'swipe'},{at:2.51,name:'swipe'},{at:2.95,name:'slam'},{at:3.0,name:'fall'},...[...TXT].map((c,i)=>({at:T0+(T1-T0)*i/TXT.length,name:'key'})),{at:7.6,name:'pop'},{at:9.45,name:'pop'}],
 scene(t){ let o='';
const slam=t>=2.95?Math.exp(-(t-2.95)*9)*Math.sin((t-2.95)*60)*16:0;
 const endp=io(P(t,9.2,9.42));
 o+=`<g transform="translate(0 ${slam-endp*0})" opacity="${1-endp}">`;
 o+=`<rect x="236" y="618" width="608" height="924" rx="78" fill="#0B0908"/><rect x="236" y="618" width="608" height="924" rx="78" fill="none" stroke="#5B463B" stroke-width="5"/><g clip-path="url(#scr)"><rect x="258" y="640" width="564" height="880" fill="#2B211C"/>`;
 for(let i=0;i<9;i++)o+=tile(i,360+(i%3)*180,790+Math.floor(i/3)*190, i==4?1-.12*P(t,.75,.82)+.12*P(t,.82,.95):1);
 // feed opens from tile 4 at .85
 const op=out(P(t,.85,1.15));
 if(op>0){const w=L(132,564,op),h=L(132,880,op),x=L(474,258,op),y=L(914,640,op);
  o+=`<clipPath id=fd><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${L(32,58,op)}"/></clipPath><g clip-path="url(#fd)"><rect x="258" y="640" width="564" height="880" fill="#C98F78"/>`;
  const st=Math.min(t,2.95),n=Math.max(0,(st-1.2)/.42),off=(Math.floor(n)+io(n%1))*600;
  for(let k=0;k<7;k++){const yy=660+k*600-off;if(yy>-600&&yy<1540)o+=`<rect x="280" y="${yy}" width="520" height="570" rx="36" fill="${COL[(k*2+1)%9]}"/><circle cx="540" cy="${yy+235}" r="86" fill="#FFF6EE" opacity=".9"/><path d="M-26 -36L40 0L-26 36Z" transform="translate(540 ${yy+235})" fill="${COL[(k*2+1)%9]}"/><circle cx="336" cy="${yy+490}" r="30" fill="#FFF6EE" opacity=".8"/><rect x="384" y="${yy+470}" width="230" height="16" rx="8" fill="#FFF6EE" opacity=".8"/><rect x="384" y="${yy+500}" width="150" height="14" rx="7" fill="#FFF6EE" opacity=".5"/>`}
  o+='</g>'}
 // door
 const dp=t<2.7?0:inn(P(t,2.7,2.95));
 if(dp>0){const dy=(dp-1)*900;
  o+=`<g transform="translate(0 ${dy})"><rect x="258" y="640" width="564" height="880" fill="#F0DFCE"/><rect x="258" y="1496" width="564" height="24" fill="#C9AE97"/>
  <rect x="300" y="684" width="222" height="236" rx="16" fill="#E2CBB5"/><rect x="558" y="684" width="222" height="236" rx="16" fill="#E2CBB5"/><rect x="300" y="1262" width="222" height="204" rx="16" fill="#E2CBB5"/><rect x="558" y="1262" width="222" height="204" rx="16" fill="#E2CBB5"/>
  <circle cx="764" cy="1094" r="30" fill="#B98530"/><circle cx="764" cy="1088" r="27" fill="#E3B04F"/><circle cx="755" cy="1079" r="8" fill="#FFF0C9"/>`;
  const lk=1-out(P(t,4.3,4.6));
  if(lk>0)o+=`<g transform="translate(540 1086) scale(${lk})" opacity="${lk}"><path d="M-46 -20V-62a46 46 0 0 1 92 0V-20" fill="none" stroke="#8A5A45" stroke-width="20"/><rect x="-76" y="-28" width="152" height="122" rx="26" fill="#E8705A"/><circle cy="24" r="15" fill="#FFF6EE"/><rect x="-6" y="28" width="12" height="32" rx="6" fill="#FFF6EE"/></g>`;
  const fp=back(P(t,4.45,4.8));
  if(t>4.45){const n=t<T0?0:Math.min(TXT.length,Math.floor((t-T0)/(T1-T0)*TXT.length)+1);const s=TXT.slice(0,n);
   const words=TXT.split(' ');let lines=[''];for(const w of words){if((lines.at(-1)+w).length>20)lines.push('');lines[lines.length-1]+=w+' '}
   let used=0,tx='',cx=316,cy=1010;lines.forEach((l,i)=>{const part=s.slice(used,used+l.length);tx+=`<text x="316" y="${1024+i*58}" font-size="43" font-weight="600" fill="#2B1B14" xml:space="preserve">${part}</text>`;if(part.length){cx=null;cy=i;window._l=part}used+=l.length});
   o+=`<g transform="translate(540 1086) scale(${fp}) translate(-540 -1086)"><rect x="286" y="952" width="508" height="282" rx="30" fill="#FFFAF5" stroke="#E8705A" stroke-width="6"/>${tx}${n==0&&Math.floor(t*4)%2?`<rect x="318" y="986" width="5" height="46" fill="#E8705A"/>`:''}</g>`}
  o+='</g>'}
 o+='</g>';
 if(t>2.95&&t<3.4){const p=P(t,2.95,3.4);for(let i=0;i<10;i++){const a=i/9,x=L(262,818,a),d=(a-.5)*150*p;o+=`<circle cx="${x+d}" cy="${1530-Math.sin(p*3.1)*(24+i%3*14)}" r="${(12+i%4*4)*(1-p)}" fill="#C9AE97"/>`}}
 o+='</g>';
 // thumb choreography
 let th='';
 if(t<.8){const p=P(t,-.35,.8);th=thumb(L(330,540,p),L(1430,1080,p)+hop(p,210),{r:L(-14,6,p),eye:0,z:t*.7+.2,sq:1.06,step:1.2})}
 else if(t<1.2){const p=P(t,.8,1.2);th=thumb(540,L(1080,1330,io(p)),{eye:0,sq:t<.92?.82:1,z:t*.7+.2})}
 else if(t<2.95){const n=((t-1.2)/.42)%1,f=Math.sin(n*Math.PI);th=thumb(540,1370-f*90,{r:-f*10,eye:t<2.72?0:P(t,2.72,2.82),wow:P(t,2.75,2.85),sq:1+f*.06,z:t<2.65?t*.7+.2:0})}
 else if(t<3.6){const p=P(t,2.95,3.6);th=thumb(L(540,390,out(p)),L(1370,1640,p)+hop(p,260),{r:L(0,-360,out(p)),eye:1,wow:1,mouth:1})}
 else if(t<4.9){const p=P(t,3.6,3.8),b=P(t,4.0,4.1)-P(t,4.12,4.22);const q=io(P(t,4.45,4.9));th=thumb(L(390,540,q),1640+hop(q,70),{eye:b>.5?0:1,look:.8*(1-q),sq:L(.8,1,back(p)),wow:1-P(t,3.7,4.1),r:0})}
 else if(t<7.05){const k=(t-T0)/(T1-T0)*17,f=t>T0&&t<T1?Math.abs(Math.sin(k*Math.PI)):0;const tired=P(t,6.2,7);th=thumb(540+Math.sin(k*2.1)*(t<T1?70:0)*P(t,5,5.3)*(1-P(t,6.6,6.9)),1640-f*46*(1-tired*.6),{sq:1-(1-f)*.08*(t<T1),eye:1-tired*.45,look:Math.sin(k*2.1),mouth:t>6.4?.7:0,r:Math.sin(k*2.1)*6})}
 else if(t<9.8){const y=P(t,7.05,7.6),w=P(t,7.9,9.35);const x=L(540,1230,w*w*.35+w*.65);th=thumb(x,1640-Math.abs(Math.sin(w*16))*16,{step:w>0?w*32:0,look:t<7.7?-.2:1,eye:t<7.55?.6-Math.sin(y*3.1)*.5:1,mouth:t<7.55?Math.sin(y*3.1)*1.4:0,book:back(P(t,7.6,7.9)),r:w>0?5:0})}
 o+=th;
 return o}};
