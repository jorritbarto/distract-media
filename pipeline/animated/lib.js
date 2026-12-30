
const C=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),P=(t,a,b)=>C((t-a)/(b-a)),L=(a,b,p)=>a+(b-a)*p;
const io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,out=p=>1-Math.pow(1-p,3),inn=p=>p*p*p;
const back=p=>1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2);
const COL=['#E8705A','#5E8C8A','#D9A441','#7A6BA8','#C98F78','#4F7396','#8FA35B','#B8577A','#6B5D54'];
const G=['<path d="M-20 -26L28 0L-20 26Z"/>','<circle r="27" fill="none" stroke-width="10" stroke="#FFF6EE"/>','<rect x="-28" y="-20" width="56" height="40" rx="12"/>','<path d="M0 26C-60 -14 -18 -44 0 -14C18 -44 60 -14 0 26Z"/>','<path d="M-26 22V-4M0 22V-24M26 22V6" stroke="#FFF6EE" stroke-width="12" stroke-linecap="round"/>','<circle r="13"/><circle cx="-26" cy="14" r="9"/><circle cx="26" cy="-14" r="9"/>','<path d="M-28 20L-6 -18L10 6L18 -6L30 20Z"/>','<path d="M-10 -24V16A12 10 0 1 1 -18 6M-10 -24L22 -30V-14L-10 -8" />','<path d="M-24 -14H24M-24 2H24M-24 18H6" stroke="#FFF6EE" stroke-width="9" stroke-linecap="round"/>'];
// thumb: feet at (x,y); eye 0 asleep .. 1 open; look -1..1; sq squash
function thumb(x,y,{r=0,eye=0,look=0,sq=1,step=0,z=0,mouth=0,book=0,s=1,wow=0}={}){
 const lx=Math.sin(step)*16, ly=Math.max(0,Math.sin(step))*18, ry=Math.max(0,-Math.sin(step))*18;
 const e=(cx)=>eye<.15?`<path d="M${cx-17} -118q17 15 34 0" fill="none" stroke="#3A1D14" stroke-width="8" stroke-linecap="round"/>`:
  `<ellipse cx="${cx}" cy="-120" rx="${17+wow*5}" ry="${(20+wow*7)*eye}" fill="#FFF9F3"/><circle cx="${cx+look*8}" cy="-118" r="${(10-wow*3)*Math.min(1,eye*1.3)}" fill="#3A1D14"/>`;
 return `<ellipse cx="${x}" cy="${y+4}" rx="${88*s}" ry="${12*s}" fill="#000" opacity=".28"/>
 <g transform="translate(${x} ${y}) rotate(${r}) scale(${1.24*s*(2-sq)} ${.96*s*sq})">
 <path d="M${-26+lx} -40V${-ly}h-14M${26-lx} -40V${-ry}h14" stroke="#A9523A" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
 <path d="M-66 -34C-74 -90 -60 -130 -62 -178C-62 -246 62 -246 62 -178C60 -130 74 -90 66 -34C60 -14 -60 -14 -66 -34Z" fill="#F09878"/>
 <path d="M34 -20C60 -20 72 -40 66 -80C60 -130 62 -150 62 -178C62 -200 50 -216 36 -224C48 -160 30 -90 34 -20Z" fill="#DC7F60"/>
 <path d="M-38 -170C-38 -240 38 -240 38 -170C36 -156 -36 -156 -38 -170Z" fill="#FFDCCB"/>
 <path d="M-22 -200C-16 -214 -6 -218 4 -218" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".8"/>
 ${e(-24)}${e(24)}
 ${mouth?`<ellipse cx="0" cy="-78" rx="${11*mouth}" ry="${15*mouth}" fill="#3A1D14"/>`:`<path d="M-12 -82q12 ${eye>.5?12:4} 24 0" fill="none" stroke="#3A1D14" stroke-width="7" stroke-linecap="round"/>`}
 ${book?`<g transform="translate(58 -70) rotate(8) scale(${book})"><rect x="-34" y="-46" width="74" height="96" rx="7" fill="#5E8C8A"/><rect x="-22" y="-46" width="9" height="96" fill="#48706E"/><rect x="0" y="-26" width="28" height="8" rx="4" fill="#F4E6D8"/></g>`:''}
 </g>${z?[0,1,2].map(i=>{const p=(z+i/3)%1;return `<text x="${x+66+p*46}" y="${y-210-p*90}" font-size="${26+p*26}" font-weight="800" fill="#F4E6D8" opacity="${Math.sin(p*Math.PI)*.9}">z</text>`}).join(''):''}`}
function tile(i,x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-66" y="-66" width="132" height="132" rx="32" fill="${COL[i]}"/><g fill="#FFF6EE" stroke-linejoin="round">${G[i]}</g></g>`}

const hop=(p,h)=>-Math.sin(p*Math.PI)*h;
const DEFS=`<defs><clipPath id=scr><rect x="258" y="640" width="564" height="880" rx="58"/></clipPath><radialGradient id=g><stop offset="0" stop-color="#4A2F24"/><stop offset="1" stop-color="#4A2F24" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="1920" fill="#1B1613"/><ellipse cx="540" cy="1080" rx="760" ry="720" fill="url(#g)"/>`;
// phone frame; `inside` is drawn on the screen (x 258..822, y 640..1520)
const phone=(inside)=>`<rect x="236" y="618" width="608" height="924" rx="78" fill="#0B0908" stroke="#5B463B" stroke-width="5"/><g clip-path="url(#scr)"><rect x="258" y="640" width="564" height="880" fill="#2B211C"/>${inside}</g>`;
function captions(t){let o='';for(const c of STORY.captions){const a=c.from,b=c.to,ls=c.lines;if(t>=a-(a?.1:0)&&t<b){const p=a?back(P(t,a-.1,a+.18)):1,q=P(t,b-.1,b);
 o+=`<g class=cap transform="translate(540 430) scale(${L(.86,1,p)})" opacity="${Math.min(a?P(t,a-.1,a+.05):1,1-q)}" text-anchor="middle" font-size="${c.size||80}" font-weight="800" fill="#FFF6EE" letter-spacing="-1.5">${ls.map((l,i)=>`<text y="${i*98-20}">${l.replace('<a>','<tspan fill="#F09878">').replace('</a>','</tspan>')}</text>`).join('')}</g>`}}return o}
// end card from second e on: icon, name, Free on the App Store, the thumb walks in with its book
function endcard(t,e){if(t<=e)return'';const p=back(P(t,e,e+.38)),q=out(P(t,e+.48,e+.78));let o=`<g transform="translate(540 800) scale(${p})"><clipPath id=ic><rect x="-150" y="-150" width="300" height="300" rx="68"/></clipPath><image href="/icon.png" x="-150" y="-150" width="300" height="300" clip-path="url(#ic)"/></g><g text-anchor="middle" opacity="${P(t,e+.08,e+.28)}"><text x="540" y="1090" font-size="124" font-weight="800" fill="#FFF6EE" letter-spacing="-3">Distract</text></g><g text-anchor="middle" opacity="${q}" transform="translate(0 ${(1-q)*30})"><text x="540" y="1180" font-size="52" font-weight="600" fill="#F09878">Free on the App Store</text></g>`;
 const s=e+.78;if(t>s){const pp=P(t,s,s+.7);o+=thumb(L(-120,300,out(pp)),1500-Math.abs(Math.sin(pp*9))*20*(1-pp),{step:pp<1?pp*18:0,book:1,eye:Math.abs(t-e-1.78)<.07?0:1,look:.6})}return o}
window.draw=t=>{document.getElementById('s').innerHTML=DEFS+STORY.scene(t)+captions(t)+endcard(t,STORY.end)};
