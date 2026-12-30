// testi nelle animazioni: la pagina in inglese usa questa tabella
const EN=document.documentElement.lang==='en',DIZ={'colpi, 6-3 6-4': 'shots, 6-3 6-4', 'colpi, 6-3': 'shots, 6-3', 'colpi': 'shots', 'Macchina A': 'Machine A', 'Macchina B': 'Machine B', 'Macchina C': 'Machine C', 'si sistema': 'recovering', 'in attesa': 'waiting', 'deve fermarsi': 'needs to stop', 'in funzione': 'running', 'tocca a me': 'my turn', 'messaggio vecchio': 'old message', 'tocca a te': 'your turn'},tr=x=>EN&&DIZ[x]||x;
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
const seg=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;if(still)document.documentElement.classList.add('still');
const prog=(e,end)=>{if(still)return end;const r=e.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))};
const near=e=>{const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0};
const cap=(box,i)=>{if(!still)[...box.children].forEach((c,k)=>c.classList.toggle('on',k===i))};
const T=(e,x,y,s,o=1,r=0)=>{e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);e.setAttribute('opacity',o)};
// i titoli giganti stanno sempre nello schermo
function fit(){for(const[e,m]of[$('l1'),$('l2')].map(e=>[e,innerWidth>640?.265:.31])){e.style.fontStretch='125%';e.style.fontSize='100px';e.style.fontSize=Math.min(innerWidth*.92/e.offsetWidth*100,innerHeight*m)+'px'}const f=Math.min(parseFloat($('l1').style.fontSize),parseFloat($('l2').style.fontSize));$('l1').style.fontSize=$('l2').style.fontSize=f+'px'}
// apertura: [x, y, larghezza] come frazioni dello schermo, poi rotazione e uscita
const obs=[...document.querySelectorAll('.ob')],rat=[236/360,190/260,380/240,1,620/300],
big=[[.16,.73,.42,-6,-1.1,.5,-24],[.25,.44,.21,-4,-1,-.6,0],[.8,.51,.16,10,1,.1,50],[.89,.22,.21,10,.9,-.9,60],[.52,.49,.215,7,0,1.5,16]],
mid=[[.17,.62,.29,-6,-1.1,.4,-24],[.21,.37,.18,-4,-1,-.6,0],[.85,.6,.12,10,1,.3,50],[.8,.35,.13,10,.9,-.9,60],[.52,.49,.215,7,0,1.5,16]],
sm=[[.25,.645,.2,-7,-1.1,.7,-24],[.2,.25,.145,-4,-1,-.7,0],[.86,.62,.1,10,1.1,.6,50],[.86,.245,.115,10,1,-.9,60],[.52,.475,.2,6,0,1.5,16]];
function hero(){const p=prog($('top'),0),W=innerWidth,H=innerHeight,g=seg(p,.03,.6),L=W<=640?sm:W/H<1.42?mid:big;
 obs.forEach((e,i)=>{const[x,y,w,r,dx,dy,dr]=L[i],k=Math.min(w*H,W*(W>640?.3:.66)),q=i===4?seg(p,.1,.62):g;e.style.width=k+'px';
  e.style.transform=`translate(${x*W-k/2+dx*W*.62*q}px,${y*H-k*rat[i]/2+dy*H*.85*q}px) rotate(${r+dr*q}deg) scale(${1+(i===4?0:.5)*q})`});
 $('l1').style.fontStretch=$('l2').style.fontStretch=mix(125,62,seg(p,0,.4))+'%';
 $('l1').style.transform=`translateY(${-g*H*.5}px)`;$('l2').style.transform=`translateY(${g*H*.6}px)`;
 if(!still){document.querySelector('.foot').style.opacity=1-seg(p,.01,.09);const o=seg(p,.34,.62);$('who').style.opacity=o;$('who').style.transform=`scale(${mix(.8,1,o)})`}}
// WARD: posizioni misurate sugli screenshot, in percentuale dello schermo [sinistra, alto, larghezza]
const pg=[[10.1,34.5,81.3],[18.8,13.7,62.4],[18.3,32.1,35.1]];
function ward(){const p=prog($('progetti'),1),S=$('scr'),w=S.clientWidth/100,h=S.clientHeight/100,
 put=(e,[x,y,k],o,dy=0,r=0)=>{e.style.cssText=`width:${k}%;left:0;top:0;opacity:${o};transform:translate(${x*w}px,${y*h+dy}px) rotate(${r}deg)`},
 a=seg(p,.12,.2),b=seg(p,.2,.34),c=seg(p,.64,.76),j=pg[0].map((v,i)=>mix(mix(v,pg[1][i],b),pg[2][i],c));
 $('s1').style.opacity=1-a;$('s2').style.opacity=p<.6?seg(p,.34,.38):0;$('s2v').style.opacity=1-seg(p,.62,.7);
 put($('gg'),j,p<.03?0:1,-Math.sin(b*Math.PI)*h*3-Math.sin(c*Math.PI)*h*3,Math.sin(b*Math.PI)*-4);
 const f=(e,t,v,r)=>put(e,v,t?1:0,(1-t)*h*70,(1-t)*r);
 f($('gf'),seg(p,.7,.82),[44.4,31.05,30.2],14);f($('gj'),seg(p,.74,.86),[44,45.5,22.55],-12);f($('gs'),seg(p,.78,.9),[53.32,59.99,25.95],25);
 $('s4').style.opacity=seg(p,.91,.95);
 const z=seg(p,.42,.5)*(1-seg(p,.56,.63)),R=$('rg');R.style.opacity=z>.01?1:0;R.style.transform=`translateY(${-z*h*4}px) scale(${1+z*(innerWidth>640?.42:.5)})`;R.style.boxShadow=`0 ${z*22}px ${z*40}px rgba(40,14,4,${z*.45})`;
 cap($('wc'),p<.15?0:p<.4?1:p<.65?2:3)}
// PadelHits: la partita del 23 dicembre, con la linea del battito ricavata dallo screenshot
const HR=[98,100,86,78,58,56,56,52,48,44,47,45,38,38,47,53,58,50,40,43,47,43,40,33,32,37,38,43,42,39,37,32,31,34,39,40,37,33,28,37,47,55,59,59,51,42,39,38,37,33,27,27,28,27,17,11,18,22,34,43,52,60,51,41,34,28,30,30,34,34,37,34,30,23,24,24,23,28,28,20,21,27,23,28,42,52,61,58,42,30,29,26,28,31,24,16,17,23,34,39,41,40,32,27,29,27,30,33,36,27,28,40,49,52,58,62,64,61,56,45,33,25,29,40,42,39,42,43,38,40,48,57,62,59,51,45,46,45,43,39,34,34,28,20,21,22,29,32,27,25,23,26,29,30,39,53,60,49,41,35,35,41,39,33,28,30,29,20,25,29,28,30,22,22,25,30,32,32,27,19,20,33,45,53,57,53,43,34,41,39,30,32,35,31,28,33,37,37,33,33,29,31,36,31,28,28,35,43,49,50,39,33,31,24,23,19,23,31,31,29,35,34,32,24,21,23,20,21,27,30,36,33,33,27,31,42,49,47,40,36,35,38,32,20,19,22,7,5,3,1,0,1,3,5,7,51,56,59,59,58],PK=250,rows=[[1,1],[3,2],[3,3],[4,3],[5,3],[4,3],[4,2],[3,2]],dots=[];
rows.forEach(([a,b],r)=>{for(let i=0;i<a+b;i++)dots.push([318+(i-(a+b-1)/2)*50.5,592+46.2*r,i>=a])});
$('ds').innerHTML=dots.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15"/>`).join('');
const dc=[...$('ds').children],HT=[[250,700],[400,650],[340,860],[210,800],[450,790],[318,745]];
// ogni foro si accende al colpo piu vicino a lui
const own=dots.map(([x,y])=>HT.map(([a,b],i)=>[Math.hypot(a-x,b-y),i]).sort((a,b)=>a[0]-b[0])[0]);
$('hb').firstElementChild.setAttribute('d','M'+HR.map((v,i)=>`${(i/(HR.length-1)*1000).toFixed(1)} ${v}`).join('L'));
function padel(){const p=prog($('padel'),.78),W=innerWidth,H=$('padel').firstElementChild.clientHeight,m=W<=640,t=$('pt'),
 x0=m?0:W*.5,rw=W-x0,y0=m?t.offsetTop+t.offsetHeight+8:58,rh=H-y0,cx=x0+rw/2;
 const mv=(e,x,y,w,r=0,o=1)=>{e.style.width=w+'px';e.style.transform=`translate(${x}px,${y}px) rotate(${r}deg)`;e.style.opacity=o;e.style.visibility=o>.005?'visible':'hidden'};
 // orologio: tocco, poi schermo spento mentre registra
 const wh=Math.min(rh*.92,rw*1.45),ww=wh*240/380,out=seg(p,.14,.27),sw=mix(ww,ww*(m?.42:.5),out);
 const wx=mix(cx-ww/2,m?W*.04:x0-sw*.1,out),wy=mix(y0+(rh-wh)/2,y0+rh*(m?.02:.06),out)+seg(p,.44,.52)*-H;
 mv($('pw'),wx,wy,sw,-6*out,p<.53?1:0);
 $('pd').setAttribute('opacity',seg(p,.16,.24)*.93);const tp=cl((p-.07)/.07);$('tp').setAttribute('opacity',tp>0&&tp<1?.75*(1-tp):0);$('tp').setAttribute('r',14+tp*60);
 // telefono
 const fh=Math.min(rh*(m?1.0:.9),800),fw=fh*1206/2622,up=seg(p,.46,.57),dn=seg(p,.8,.88),fx=cx-fw/2,fy=y0+(rh-fh)/2+(m?rh*.03:0)+(1-up)*H*1.1+dn*H*1.2;
 mv($('ph'),fx,fy,fw,0,p>.45&&p<.89?1:0);$('p1').style.opacity=p>=.635?1:0;
 const z=seg(p,.67,.73),g=$('pg');g.style.opacity=p>=.65?1:0;g.style.transform=`scale(${1+z*(m?.42:.5)})`;g.style.boxShadow=`0 ${z*24}px ${z*44}px rgba(4,10,40,${z*.5})`;
 // racchetta: grande, poi vola nella riga del 23 dicembre
 const rh0=rh*(m?.7:.71),r0=rh0*462/656,inn=seg(p,.17,.27),fly=seg(p,.52,.63),u=cl((p-.26)/.2)*6,n=Math.floor(u),f=u-n,
 bx=m?W*.56-r0/2:cx-r0*.32,by=y0+rh*(m?.02:.03),kick=u>0&&u<6?Math.max(0,1-f*5)*3:0,
 rx=mix(bx+(1-inn)*W*.6,fx+fw*(957.6/1185),fly),ry=mix(by,fy+fh*(976.5/2576),fly),rs=mix(r0,fw*119/1185,fly),rr=mix((1-inn)*40+8+kick,0,fly);
 mv($('pr'),rx,ry,rs,rr,inn>0&&p<.64?1:0);$('hd2').setAttribute('opacity',1-seg(p,.56,.63));
 dc.forEach((c,i)=>{const[d,k]=own[i],on=u>=k+Math.min(d/260,.8);c.setAttribute('class',on&&dots[i][2]?'d':'');c.style.opacity=on?1:.35});
 // pallina: rimbalza sul foro del colpo, poi corre sul battito
 const s=r0/462,A=rr*Math.PI/180,at=k=>{const[a,b]=HT[cl(k,0,5)],X=(a-87)*s,Y=(b-545)*s;return[rx+X*Math.cos(A)-Y*Math.sin(A),ry+X*Math.sin(A)+Y*Math.cos(A)]};
 const film=seg(p,.84,.88),q=cl((p-.86)/.12),bw=Math.min(rh*.1,64);
 const ly=m?y0+rh*.34:H*.69,lh=m?rh*.42:H*.2,L=$('hb');L.style.top=ly+'px';L.style.height=lh+'px';L.style.opacity=film;L.style.clipPath=`inset(-60% ${(1-q)*100}% -60% 0)`;
 if(p>.8){const i=q*(HR.length-1),a=Math.floor(i),v=mix(HR[a],HR[Math.min(a+1,HR.length-1)],i-a);mv($('pb'),q*W-bw/2,ly+v/100*lh-bw/2,bw,q*900,film)}
 else if(u>0&&u<6){const[ax,ay]=at(n),[ex,ey]=at(n+1),h=4*f*(1-f),sd=n%2?1:-1;mv($('pb'),mix(ax,ex,f)-bw/2+sd*h*rw*.34,mix(ay,ey,f)-bw/2-h*rh*.3,bw*(1+h*.5),u*160,n>4?1-f:1)}
 else if(p>.2&&u<=0){const e=seg(p,.2,.26),[ex,ey]=at(0);mv($('pb'),mix(x0-80,ex,e)-bw/2,mix(H*.95,ey,e)-bw/2,bw,0,1)}else mv($('pb'),0,0,bw,0,0);
 const pkx=PK/(HR.length-1),hp=$('hp'),ho=seg(q,pkx-.02,pkx+.05);hp.style.opacity=ho;hp.style.transform=`translate(${W*pkx-hp.offsetWidth-(m?0:0)}px,${ly-hp.offsetHeight-bw*.7}px)`;
 // contatore e set
 const C=$('pc'),co=seg(p,.25,.29)*(1-seg(p,.5,.54));C.style.opacity=co;C.style.transform=`translateY(${(1-co)*30}px)`;
 const N=Math.round(1538*cl(u/6));C.firstElementChild.textContent=N>999?(EN?'1,':'1.')+String(N-1000).padStart(3,'0'):N;C.lastElementChild.textContent=u>=6?tr('colpi, 6-3 6-4'):u>=3?tr('colpi, 6-3'):tr('colpi');
 cap($('pcap'),p<.17?0:p<.5?1:p<.81?2:3)}
// SmartFab: il tempo T avanza con lo scroll. A e B chiedono a T=50, A si calibra 54-84, B aspetta e si calibra 90-116
const cv=$('cv2'),cx=cv.getContext('2d'),rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5;return v-Math.floor(v)};
const LN=[{n:tr('Macchina A'),g:t=>.16+.0142*t,c:[54,84]},{n:tr('Macchina B'),g:t=>.1+.0154*t,c:[90,116]},{n:tr('Macchina C'),g:t=>.12+.0032*t,c:[999,1000]}];
const val=(l,k,t)=>{const[a,b]=l.c,top=Math.min(l.g(Math.min(t,a)),.88),v=t<a?top:mix(top,.13,seg(t,a,b));return cl(v+Math.sin(t*.85+k*2)*.055+(rnd(t+k*300)-.5)*.07,.04,1)};
function fab(){const p=prog($('fab'),.56),W=cv.clientWidth,H=cv.clientHeight,d=Math.min(devicePixelRatio||1,2),m=W<=640,ft=$('ft');
 if(cv.width!==Math.round(W*d))cv.width=Math.round(W*d);if(cv.height!==Math.round(H*d))cv.height=Math.round(H*d);
 cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,H);
 const T=26+p*96,ax=m?18:W*.53,ar=m?W-18:W*.95,ay=m?ft.offsetTop+ft.offsetHeight+14:92,ab=H-(m?18:44),lh=(ab-ay)/3,nd=Math.min(m?44:62,lh*.42),gut=nd+(m?22:40),bw=ar-gut-ax,n=m?26:38,st=bw/n;
 const F=(w,z)=>`${w} ${z}px Archivo,Arial,sans-serif`,box=(x,y,w,h,r)=>{cx.beginPath();cx.roundRect?cx.roundRect(x,y,w,h,r):cx.rect(x,y,w,h)};
 const BLU='#1f45dc',RED='#e8425f',INK='#36091b',PNK='#ffc2cc',nx=ar-nd/2,ny=[];
 LN.forEach((l,k)=>{const y=ay+k*lh,hd=m?22:30,base=y+lh-(m?12:20),bh=base-y-hd,[a,b]=l.c,ask=k<2&&T>=50&&T<a,cal=T>=a&&T<b,col=cal?PNK:ask?RED:BLU;ny[k]=base-bh/2;
  cx.textBaseline='alphabetic';cx.textAlign='left';cx.fillStyle=INK;cx.font=F(700,m?15:19);cx.fillText(l.n,ax,y+(m?13:17));
  const stt=cal?tr('si sistema'):ask?(k===1&&T>54?tr('in attesa'):tr('deve fermarsi')):tr('in funzione');
  cx.font=F(500,m?14:17);cx.textAlign='right';cx.fillStyle=ask?'#c3223f':INK;if(!(k===1&&T>49.5&&T<55)&&!(k===2&&T>70&&T<77))cx.fillText(stt,ar,y+(m?13:17));
  cx.save();cx.beginPath();cx.rect(ax,y+hd,bw,bh);cx.clip();
  for(let t=Math.floor(T-n)-1;t<=T;t++){if(t<0)continue;const x=ax+(t-(T-n))*st,v=val(l,k,t)*Math.min(1,(T-t)*1.5),on=t>=a&&t<b;cx.fillStyle=on?PNK:k<2&&t>=50&&t<a?RED:BLU;box(x,base-v*bh,st*.66,v*bh,Math.min(4,st*.2));cx.fill()}
  cx.restore();cx.fillStyle=INK;cx.fillRect(ax,base,bw,2);
  // nodo della linea
  box(nx-nd/2,ny[k]-nd/2,nd,nd,nd*.26);cx.fillStyle=col;cx.fill();
  if(cal){cx.strokeStyle=INK;cx.lineWidth=nd*.09;cx.lineCap='round';cx.beginPath();cx.arc(nx,ny[k],nd*.24,-1.57,-1.57+6.283*cl((T-a)/(b-a)));cx.stroke()}
  else if(ask&&k===1&&T>54){cx.fillStyle='#fff';for(const q of[-1,1]){box(nx+q*nd*.12-nd*.05,ny[k]-nd*.2,nd*.1,nd*.4,2);cx.fill()}}
  else{cx.fillStyle='#fff';cx.beginPath();cx.arc(nx,ny[k],nd*.12,0,7);cx.fill()}});
 // messaggi fra i nodi
 const msg=(t,x,y,bg,fg,o=1,r=0)=>{cx.save();cx.globalAlpha=o;cx.translate(x,y);cx.rotate(r);cx.font=F(700,m?14:17);const w=cx.measureText(t).width+(m?18:26),h=m?28:36;box(-w/2,-h/2,w,h,h/2);cx.fillStyle=bg;cx.fill();cx.strokeStyle='#fff';cx.lineWidth=3;cx.stroke();cx.fillStyle=fg;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(t,0,1);cx.restore();return w};
 const e=nd*.62,go=seg(T,49.5,54),ap=(a,b)=>seg(T,a,a+1)*(1-seg(T,b-1,b));
 if(T>49.5&&T<55){msg(tr('tocca a me'),nx-(m?96:128),mix(ny[0]+e,ny[1]-e,go),RED,INK,ap(49.5,55));msg(tr('tocca a me'),nx-4,mix(ny[1]-e,ny[0]+e,go),RED,INK,ap(49.5,55))}
 if(T>70&&T<87){const f=seg(T,70,77),z=cl((T-77)/9);if(z<=0)msg(tr('messaggio vecchio'),nx-nd*(m?.75:.5),mix(ny[2]-e,ny[1]+e+10,f),'#d9d3d6',INK,ap(70,99));else{msg(tr('messaggio vecchio'),nx-nd*(m?.75:.5)-z*bw*.55,ny[1]+e+10-Math.sin(z*2.6)*lh*.35+z*z*lh*1.1,'#d9d3d6',INK,1-seg(z,.6,1),-z*2.2)}
  const k=1-cl(Math.abs(T-77.6)/2.4);if(k>0){cx.strokeStyle=INK;cx.globalAlpha=k;cx.lineWidth=4;box(nx-nd/2-7,ny[1]-nd/2-7,nd+14,nd+14,nd*.34);cx.stroke();cx.globalAlpha=1}}
 if(T>84&&T<91)msg(tr('tocca a te'),nx,mix(ny[0]+e,ny[1]-e*.4,seg(T,84.5,89.5)),'#e2ff45',INK,ap(84,91));
 cap($('fc'),T<49?0:T<69?1:T<86?2:3)}
function food(){const r=$('food').getBoundingClientRect(),q=still?.5:cl((innerHeight-r.top)/(innerHeight+r.height)),W=document.documentElement.clientWidth,g=Math.max(W*.05,18);
 // le due scritte si incrociano restando sempre dentro lo schermo
 for(const[i,t]of[['f1',1-q],['f2',q]])$(i).style.transform=`translateX(${mix(g,W-g-$(i).offsetWidth,t)}px)`}
// testo che si accende
const tx=$('txt');for(const e of tx.children)e.innerHTML=e.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const ws=[...tx.querySelectorAll('span')];
function esp(){const p=prog($('esp'),1);ws.forEach((w,i)=>w.style.opacity=mix(.32,1,cl((p/.85)*(ws.length+4)-i,0,1)))}
// Deloitte: i tre componenti entrano nella pagina, si riusano in un'altra, poi il percorso di sottoscrizione e la tesi
const slots=[['da',24,64,-60,-190,-14],['db',24,232,-90,330,12],['dc',308,232,420,300,-16]],fs=[...document.querySelectorAll('#ds2 .fs')],fd=[...document.querySelectorAll('#ds2 .fd')],fi=[...document.querySelectorAll('#ds2 .fi')];
function deloitte(){const p=prog($('deloitte'),.3),two=seg(p,.33,.46),out=seg(p,.55,.62),bk=seg(p,.84,.91),k=mix(1,.68,two),X=mix(20,0,two),Y=mix(52,8,two)-out*40,o=1-out;
 T($('dw'),X,Y,k,o);T($('dw2'),mix(700,232,two),mix(300,226,two)+out*40,.68,Math.min(two*2,1)*o);
 slots.forEach(([id,x,y,dx,dy,r],i)=>{if(i===0&&innerWidth<=640){dx=640;dy=30}const t=seg(p,.03+i*.07,.13+i*.07);T($(id),X+k*mix(x+dx,x,t),Y+k*mix(y+dy,y,t),k*mix(.8,1,t),o,mix(r,0,t))});
 T($('df'),20,52+(1-out)*60+bk*30,mix(.94,1,out)*mix(1,.8,bk),out*(1-bk));
 const f=cl((p-.62)/.19)*2;$('fl').setAttribute('stroke-dashoffset',380*(1-f/2));
 fd.forEach((e,i)=>e.setAttribute('opacity',i===0?seg(p,.6,.63):cl((f-i+.12)*8)));
 const st=f<.92?0:f<1.92?1:2;fs.forEach((e,i)=>e.setAttribute('opacity',i===st?1:0));
 fi.forEach((e,i)=>{e.style.transformBox='fill-box';e.style.transform=`scaleX(${cl((f-.95-i*.25)*4)})`});
 T($('dt'),mix(190,147,bk),mix(160,46,bk),mix(.7,1,bk),bk,mix(-9,-3,bk));
 cap($('dcap'),p<.33?0:p<.57?1:p<.85?2:3)}
// JECoMM: i gradini salgono uno dopo l'altro
const gr=[...document.querySelectorAll('#ruoli li')];
function ruoli(){if(still||innerWidth<=640){gr.forEach(e=>e.style.transform='');return}const r=gr[0].parentNode.getBoundingClientRect(),q=cl((innerHeight-r.top)/(innerHeight*.75));gr.forEach((e,i)=>e.style.transform=`translateY(${(1-seg(q,.1+i*.17,.42+i*.17))*101}%)`)}
const all=[['top',hero],['progetti',ward],['padel',padel],['fab',fab],['food',food],['esp',esp],['deloitte',deloitte],['ruoli',ruoli]];
let q=0;const draw=f=>{q=0;for(const[i,fn]of all)if(f===true||near($(i)))fn()},ask=()=>{if(!q)q=requestAnimationFrame(()=>draw())};
addEventListener('scroll',ask,{passive:true});const all2=()=>{fit();draw(true)};addEventListener('resize',all2);all2();document.fonts?.ready.then(all2);
const gal=$('gal'),go=d=>gal.scrollBy({left:d*(gal.children[0].offsetWidth+14),behavior:still?'auto':'smooth'});
$('gp').onclick=()=>go(-1);$('gn').onclick=()=>go(1);gal.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(d)}};
