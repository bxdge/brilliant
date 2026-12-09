const U={bk:'nmU0jvu',bn:'XK9tU13',bp:'qbZgSA7',bq:'svheKRO',br:'qWbPNpe',bb:'XHL79Tf',wb:'OEXv9ht',wn:'8hvsGLR',wp:'8A23bth',wr:'Pz4FCD3',wk:'7cLeutz',wq:'UPrIam8'};
const src=k=>`https://i.imgur.com/${U[k]}.png`,BR='https://i.imgur.com/F0J5mE1.png';
const GL={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
function mkImg(k){const i=new Image();i.draggable=false;i.src=src(k);
 i.onerror=()=>{i.onerror=null;i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><text x="22.5" y="37" font-size="40" text-anchor="middle" fill="${k[0]=='w'?'#fff':'#111'}" stroke="#000" stroke-width="1">${GL[k[1]]}</text></svg>`)};return i}
const N=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],K8=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
const V={p:1,n:3,b:3,r:5,q:9,k:0};
const opp=c=>c=='w'?'b':'w';
function att(b,s,by){const r=s>>3,c=s&7;
 const at=(rr,cc,ts)=>{if(rr<0||rr>7||cc<0||cc>7)return false;const p=b[rr*8+cc];return p&&p.c==by&&ts.includes(p.t)};
 const pr=by=='w'?r+1:r-1;if(at(pr,c-1,'p')||at(pr,c+1,'p'))return true;
 for(const[d,e]of N)if(at(r+d,c+e,'n'))return true;
 for(const[d,e]of K8){if(at(r+d,c+e,'k'))return true;
  let rr=r+d,cc=c+e;while(rr>=0&&rr<8&&cc>=0&&cc<8){const p=b[rr*8+cc];if(p){if(p.c==by&&(p.t=='q'||p.t==(d&&e?'b':'r')))return true;break}rr+=d;cc+=e}}
 return false}
function pseudo(b,s,ep,cr){const p=b[s],r=s>>3,c=s&7,us=p.c,o=[];
 if(p.t=='p'){const d=us=='w'?-1:1,st=us=='w'?6:1,pr=us=='w'?0:7;
  const add=(t,fl)=>{if((t>>3)==pr)for(const q of'qrbn')o.push({f:s,t,pr:q});else o.push({f:s,t,fl})};
  if(!b[s+d*8]){add(s+d*8);if(r==st&&!b[s+d*16])o.push({f:s,t:s+d*16,fl:'dp'})}
  for(const e of[-1,1]){const cc=c+e;if(cc<0||cc>7)continue;const t=s+d*8+e;
   if(b[t]&&b[t].c!=us)add(t);else if(t==ep)o.push({f:s,t,fl:'ep'})}
 }else if(p.t=='n'||p.t=='k'){
  for(const[d,e]of p.t=='n'?N:K8){const rr=r+d,cc=c+e;if(rr<0||rr>7||cc<0||cc>7)continue;const t=rr*8+cc;if(!b[t]||b[t].c!=us)o.push({f:s,t})}
  if(p.t=='k'){const hr=us=='w'?7:0,x=opp(us);
   if(s==hr*8+4&&!att(b,s,x)){
    if(cr[us+'K']&&!b[s+1]&&!b[s+2]&&b[s+3]&&b[s+3].t=='r'&&b[s+3].c==us&&!att(b,s+1,x)&&!att(b,s+2,x))o.push({f:s,t:s+2,fl:'oo'});
    if(cr[us+'Q']&&!b[s-1]&&!b[s-2]&&!b[s-3]&&b[s-4]&&b[s-4].t=='r'&&b[s-4].c==us&&!att(b,s-1,x)&&!att(b,s-2,x))o.push({f:s,t:s-2,fl:'ooo'})}}
 }else for(const[d,e]of K8){if(p.t=='b'&&!(d&&e))continue;if(p.t=='r'&&d&&e)continue;
  let rr=r+d,cc=c+e;while(rr>=0&&rr<8&&cc>=0&&cc<8){const t=rr*8+cc;if(b[t]){if(b[t].c!=us)o.push({f:s,t});break}o.push({f:s,t});rr+=d;cc+=e}}
 return o}
function app(b,m){const n=b.slice(),p=n[m.f];n[m.f]=null;
 if(m.fl=='ep')n[m.t+(p.c=='w'?8:-8)]=null;
 n[m.t]=m.pr?{...p,t:m.pr}:p;
 if(m.fl=='oo'){n[m.t-1]=n[m.t+1];n[m.t+1]=null}
 if(m.fl=='ooo'){n[m.t+1]=n[m.t-2];n[m.t-2]=null}
 return n}
const kpos=(b,c)=>b.findIndex(p=>p&&p.t=='k'&&p.c==c);
function legal(b,c,ep,cr){const o=[];b.forEach((p,s)=>{if(p&&p.c==c)for(const m of pseudo(b,s,ep,cr)){const n=app(b,m);if(!att(n,kpos(n,c),opp(c)))o.push(m)}});return o}
function updCr(cr,m,p){const n={...cr};if(p.t=='k'){n[p.c+'K']=n[p.c+'Q']=0}
 for(const s of[m.f,m.t]){if(s==63)n.wK=0;if(s==56)n.wQ=0;if(s==7)n.bK=0;if(s==0)n.bQ=0}return n}
const sqn=s=>'abcdefgh'[s&7]+(8-(s>>3));
function san(b,m,L){const p=b[m.f],cap=b[m.t]||m.fl=='ep';
 if(m.fl=='oo')return'O-O';if(m.fl=='ooo')return'O-O-O';
 let s='';
 if(p.t=='p'){if(cap)s+='abcdefgh'[m.f&7]}
 else{s+=p.t.toUpperCase();const ot=L.filter(x=>x!==m&&x.t==m.t&&b[x.f].t==p.t);
  if(ot.length){if(!ot.some(x=>(x.f&7)==(m.f&7)))s+='abcdefgh'[m.f&7];else if(!ot.some(x=>(x.f>>3)==(m.f>>3)))s+=8-(m.f>>3);else s+=sqn(m.f)}}
 s+=(cap?'x':'')+sqn(m.t);if(m.pr)s+='='+m.pr.toUpperCase();return s}

let B,turn,ep,cr,sel,lm,last,hist,over,pe,pend,drag,oppOn=true,aiT,bFx=[],bT;
const OPP_DELAY=1500;
const bd=document.getElementById('bd'),pl=document.getElementById('pl'),ov=document.getElementById('over');
const sqs=[];
for(let i=0;i<64;i++){const d=document.createElement('div');d.style.left=(i&7)*12.5+'%';d.style.top=(i>>3)*12.5+'%';
 if(!(i&7))d.innerHTML+=`<i class="ra">${8-(i>>3)}</i>`;if((i>>3)==7)d.innerHTML+=`<i class="fi">${'abcdefgh'[i&7]}</i>`;
 bd.insertBefore(d,pl);sqs.push(d)}
function init(){clearTimeout(aiT);if(typeof hideMateVideo=='function')hideMateVideo();clearFx();B=Array(64).fill(null);let id=0;const bk='rnbqkbnr';
 for(let c=0;c<8;c++){B[c]={t:bk[c],c:'b',id:id++};B[8+c]={t:'p',c:'b',id:id++};B[48+c]={t:'p',c:'w',id:id++};B[56+c]={t:bk[c],c:'w',id:id++}}
 turn='w';ep=-1;cr={wK:1,wQ:1,bK:1,bQ:1};sel=null;lm=[];last=null;hist=[];over=null;pend=null;drag=null;
 pl.innerHTML='';pe={};document.querySelectorAll('.badge,#pr,#dim').forEach(e=>e.remove());ov.style.display='none';render()}
function render(){
 const wk=kpos(B,'w'),bk=kpos(B,'b'),ck=att(B,wk,'b')?wk:att(B,bk,'w')?bk:-1;
 sqs.forEach((d,i)=>{const cl=[((i>>3)+(i&7))%2?'dark':'light','sq'];
  if(i==sel)cl.push('s');
  const t=sel!=null&&lm.find(x=>x.t==i);if(t)cl.push(B[i]||t.fl=='ep'?'cp':'m');
  if(i==ck)cl.push('ck');d.className=cl.join(' ')});
 const seen=new Set();
 B.forEach((p,i)=>{if(!p)return;seen.add(p.id);let el=pe[p.id];const k=p.c+p.t;
  if(!el){el=pe[p.id]=document.createElement('div');el.className='pc';pl.appendChild(el)}
  if(el.dataset.k!=k){el.dataset.k=k;el.innerHTML='';el.appendChild(mkImg(k))}
  if(!(drag&&drag.el==el)){el.style.left=(i&7)*12.5+'%';el.style.top=(i>>3)*12.5+'%'}
  el.style.zIndex=last&&i==last.t?5:2});
 for(const id in pe)if(!seen.has(+id)){const el=pe[id];delete pe[id];setTimeout(()=>el.remove(),160)}
 const mv=document.getElementById('mv');let h='';
 for(let i=0;i<hist.length;i+=2){const c=x=>x?`<span>${x}<img src="${BR}" onerror="this.outerHTML='!!'"></span>`:'<span></span>';h+=`<div class="mr"><b>${i/2+1}.</b>${c(hist[i])}${c(hist[i+1])}</div>`}
 mv.innerHTML=h;mv.scrollTop=1e5}
function select(s){sel=s;lm=s==null?[]:legal(B,'w',ep,cr).filter(m=>m.f==s);render()}
function sqAt(e){const r=bd.getBoundingClientRect();const c=Math.min(7,Math.max(0,Math.floor((e.clientX-r.left)/r.width*8))),w=Math.min(7,Math.max(0,Math.floor((e.clientY-r.top)/r.height*8)));return w*8+c}
const MS=new Audio('https://videotourl.com/audio/1796490223674-c7b86537-52e4-45d0-8cd0-526d0d1bc014.mp3');MS.preload='auto';
const SA=k=>{const a=new Audio('https://videotourl.com/audio/'+k+'.mp3');a.preload='auto';return a};
const SND={move:MS,check:SA('1796556012483-813a0ad0-680b-49d8-bd2a-ea89a13d8dec'),castle:SA('1796556051532-b148bfe1-1b4f-4924-8709-5faf1cee5b5e'),promote:SA('1796556088784-d3e6880c-00b2-4ec7-b2de-d03d55f390c0')};
function snd(cap,kind){const a=SND[kind]||MS;try{a.currentTime=0;const pr=a.play();if(pr)pr.catch(()=>beep(cap))}catch(e){beep(cap)}}
let ac;function beep(cap){try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=cap?190:140;g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.09);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.1)}catch(e){}}

const EXI='https://i.imgur.com/HqftZAk.png';new Image().src=EXI;
const EXC='<svg viewBox="0 0 228 305" fill="#fff"><g id="e"><path d="M0 32Q0 0 32 0H58Q90 0 90 32L77 212Q76 220 68 220H22Q14 220 13 212Z"/><rect x="20" y="255" width="50" height="50" rx="9"/></g><use href="#e" x="138"/></svg>';
function clearFx(){clearTimeout(bT);bFx.forEach(a=>a.cancel());bFx=[];document.querySelectorAll('.badge,.hl,.bw').forEach(e=>e.remove())}
function brilliantFx(m){clearFx();
 const D=1200,f=t=>t/D,u=bd.clientWidth/8,pc=pe[B[m.t].id],flip=(m.t&7)==7;
 const A=(el,kf)=>{const a=el.animate(kf,{duration:D,fill:'forwards'});bFx.push(a);return a};
 const at=(cls,s)=>{const e=document.createElement('div');e.className=cls;e.style.left=(s&7)*12.5+'%';e.style.top=(s>>3)*12.5+'%';return e};
 const mint='rgba(38,194,163,.52)',teal='rgb(49,180,167)',E='cubic-bezier(.22,.8,.3,1)',IO='ease-in-out';
 const ho=at('hl',m.f),hd=at('hl',m.t);ho.style.background=hd.style.background=mint;
 bd.insertBefore(ho,pl);bd.insertBefore(hd,pl);
 A(ho,[{opacity:0},{opacity:1,offset:f(50)},{opacity:1}]);
 A(hd,[{backgroundColor:mint,offset:0},{backgroundColor:mint,offset:f(33),easing:E},{backgroundColor:teal,offset:f(183)},
       {backgroundColor:teal,offset:f(1000),easing:IO},{backgroundColor:mint,offset:f(1183)},{backgroundColor:mint,offset:1}]);
 if(pc)A(pc,[{opacity:1,offset:0},{opacity:1,offset:f(33),easing:E},{opacity:.3,offset:f(183)},
             {opacity:.3,offset:f(1000),easing:IO},{opacity:1,offset:f(1183)},{opacity:1,offset:1}]);
 const w=at('bw',m.t);w.style.setProperty('--u',u+'px');
 w.innerHTML='<div class="bp"><span>Brilliant!</span></div><div class="bx"><img draggable="false" src="'+EXI+'"></div>';bd.appendChild(w);
 w.querySelector('.bx img').onerror=e=>{e.target.parentNode.innerHTML=EXC};
 const bp=w.firstChild,bx=w.lastChild,pl0=flip?-55:35,pl1=flip?-14:76,xl1=flip?-10:80;
 const base={left:pl0+'%',top:'-13%',width:'120%',height:'35%',borderRadius:'999px',backgroundColor:'#fff'};
 A(bp,[{...base,opacity:0,transform:'translateY(16%) scale(.9)',offset:0},
       {...base,opacity:0,transform:'translateY(16%) scale(.9)',offset:f(33),easing:E},
       {...base,opacity:1,transform:'none',offset:f(183)},
       {...base,opacity:1,transform:'none',offset:f(1033),easing:IO},
       {...base,left:(pl0+pl1)/2+'%',width:'70%',height:'36%',opacity:.8,offset:f(1105)},
       {left:pl1+'%',top:'-14%',width:'38%',height:'38%',borderRadius:'50%',backgroundColor:'#2dc29c',opacity:1,transform:'none',offset:f(1183)},
       {left:pl1+'%',top:'-14%',width:'38%',height:'38%',borderRadius:'50%',backgroundColor:'#2dc29c',opacity:1,transform:'none',offset:1}]);
 A(bp.firstChild,[{opacity:1,offset:0},{opacity:1,offset:f(1033)},{opacity:0,offset:f(1105)},{opacity:0,offset:1}]);
 const bxb={left:'14%',top:'19%',width:'72%',height:'72%'};
 A(bx,[{...bxb,opacity:0,transform:'scale(.8)',offset:0},{...bxb,opacity:0,transform:'scale(.8)',offset:f(70),easing:E},
       {...bxb,opacity:1,transform:'none',offset:f(200)},{...bxb,opacity:1,transform:'none',offset:f(1017),easing:IO},
       {left:xl1+'%',top:'-10%',width:'30%',height:'30%',opacity:1,transform:'none',offset:f(1183)},
       {left:xl1+'%',top:'-10%',width:'30%',height:'30%',opacity:1,transform:'none',offset:1}]);
 const b=document.createElement('div');b.className='badge';
 b.style.cssText=`left:${(m.t&7)*12.5+(flip?-1.75:9.5)}%;top:${(m.t>>3)*12.5-1.75}%;width:4.75%;opacity:0;animation:none`;
 const im=new Image();im.src=BR;im.onerror=()=>{b.className+=' fb';b.textContent='!!';im.remove()};b.appendChild(im);bd.appendChild(b);
 bT=setTimeout(()=>{b.style.opacity=1;w.remove()},D+30)}

const MATE_SOLVED='Solved!',MATE_TXT='Mate';
const TICK='<svg viewBox="0 0 64 47"><path d="M9 22L26 38L56 8" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="butt" stroke-linejoin="miter"/></svg>';
const KB={};
function kingBox(k,cb){if(KB[k])return cb(KB[k]);const p=new Image();p.crossOrigin='anonymous';
 p.onload=()=>{try{const w=p.naturalWidth,h=p.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(p,0,0);
  const d=x.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]>40){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}
  if(x1<0)return;KB[k]={cx:(x0+x1+1)/2/w,cy:(y0+y1+1)/2/h,bw:(x1-x0+1)/w,bh:(y1-y0+1)/h};cb(KB[k])}catch(e){}};
 p.src=src(k)}
function mateFx(m,ks){clearFx();
 const D=1600,S=130,IN=S+380,O0=1150,O1=1520,f=t=>t/D,u=bd.clientWidth/8,pc=pe[B[m.t].id],kp=pe[B[ks].id],kc=B[ks].c;
 const A=(el,kf)=>{const a=el.animate(kf,{duration:D,fill:'forwards'});bFx.push(a);return a};
 const at=(cls,s)=>{const e=document.createElement('div');e.className=cls;e.style.left=(s&7)*12.5+'%';e.style.top=(s>>3)*12.5+'%';return e};
 const OUT='cubic-bezier(.16,1,.3,1)',IO='cubic-bezier(.65,0,.35,1)',POP='cubic-bezier(.34,1.56,.64,1)',std=s=>((s>>3)+(s&7))%2?'#BACA2B':'#F5F682';
 const hl=(s,bg)=>{const e=at('hl',s);e.style.background=bg;bd.insertBefore(e,pl);return e};
 hl(m.f,std(m.f));const hd=hl(m.t,std(m.t)),hk=hl(ks,'#e14d49'),G='#97c257',Y=std(m.t);
 A(hd,[{backgroundColor:Y,offset:0},{backgroundColor:Y,offset:f(S),easing:OUT},{backgroundColor:G,offset:f(IN)},
       {backgroundColor:G,offset:f(O0),easing:IO},{backgroundColor:Y,offset:f(O1)},{backgroundColor:Y,offset:1}]);
 A(hk,[{opacity:0,offset:0},{opacity:0,offset:f(S),easing:OUT},{opacity:1,offset:f(IN)},{opacity:1,offset:1}]);
 if(pc)A(pc,[{opacity:1,offset:0},{opacity:1,offset:f(S),easing:OUT},{opacity:.3,offset:f(IN)},{opacity:.3,offset:f(O0),easing:IO},{opacity:1,offset:f(O1)},{opacity:1,offset:1}]);
 if(kp)A(kp,[{opacity:1,offset:0},{opacity:1,offset:f(S),easing:OUT},{opacity:.22,offset:f(IN)},{opacity:.22,offset:1}]);
 const mk=(s,html)=>{const w=at('bw',s);w.style.setProperty('--u',u+'px');w.innerHTML=html;bd.appendChild(w);return w};
 const cx=s=>(s&7)==7?5:95,ty=s=>(s>>3)==0?1:-13;
 const lo='translate(-50%,22%) scale(.85)',hi='translate(-50%,0) scale(1)',gone='translate(-50%,-4%) scale(.3)';
 const place=(p,s,cls,txt)=>{p.className='mp '+cls;p.innerHTML='<span>'+txt+'</span>';p.style.left=cx(s)+'%';p.style.top=ty(s)+'%';p.style.transformOrigin='50% 50%'};
 const wq=mk(m.t,'<div class="mp"></div><div class="mc">'+TICK+'</div><div class="mb">'+TICK+'</div>');
 const [pq,tk,bg]=wq.children;place(pq,m.t,'ok',MATE_SOLVED);
 A(pq,[{opacity:0,transform:lo,offset:0},{opacity:0,transform:lo,offset:f(S),easing:OUT},{opacity:1,transform:hi,offset:f(IN)},
       {opacity:1,transform:hi,offset:f(O0),easing:IO},{opacity:0,transform:gone,offset:f(O0+300)},{opacity:0,transform:gone,offset:1}]);
 A(tk,[{opacity:0,transform:'scale(.6)',offset:0},{opacity:0,transform:'scale(.6)',offset:f(S+90),easing:OUT},{opacity:1,transform:'scale(1)',offset:f(IN)},
       {opacity:1,transform:'scale(1)',offset:f(O0),easing:IO},{opacity:0,transform:'scale(.5)',offset:f(O0+220)},{opacity:0,transform:'scale(.5)',offset:1}]);
 bg.style.left=(cx(m.t)-18.5)+'%';bg.style.top=((m.t>>3)==0?2.5:-13.5)+'%';
 A(bg,[{opacity:0,transform:'scale(.4)',offset:0},{opacity:0,transform:'scale(.4)',offset:f(O0+80),easing:POP},{opacity:1,transform:'scale(1)',offset:f(O1)},{opacity:1,transform:'scale(1)',offset:1}]);
 const wk=mk(ks,'<div class="mp"></div><div class="mk"></div>'),[pk,ic]=wk.children;
 const im=mkImg((kc=='w'?'w':'b')+'k');im.style.filter='brightness(0)';ic.appendChild(im);
 kingBox((kc=='w'?'w':'b')+'k',b=>{const S=.46/Math.max(b.bw,b.bh);ic.style.width=ic.style.height=S*100+'%';ic.style.left=(50-S*50)+'%';ic.style.top=(50-S*50+7)+'%';
  im.style.transform='translate('+(-(b.cy-.5)*100)+'%,'+((b.cx-.5)*100)+'%) rotate(-90deg)'});
 place(pk,ks,'mt',MATE_TXT);
 A(pk,[{opacity:0,transform:lo,offset:0},{opacity:0,transform:lo,offset:f(S),easing:OUT},{opacity:1,transform:hi,offset:f(IN)},{opacity:1,transform:hi,offset:1}]);
 A(ic,[{opacity:0,transform:'scale(.7)',offset:0},{opacity:0,transform:'scale(.7)',offset:f(S+60),easing:POP},{opacity:1,transform:'scale(1)',offset:f(IN+40)},{opacity:1,transform:'scale(1)',offset:1}])}

const DRAW_TXT='Draw';
const HALF_IMG='https://i.imgur.com/q8bbih8.png',HALF={w:HALF_IMG,b:HALF_IMG};
new Image().src=HALF_IMG;
function drawFx(){clearFx();
 const D=1000,S=130,IN=S+380,f=t=>t/D,u=bd.clientWidth/8;
 const A=(el,kf)=>{const a=el.animate(kf,{duration:D,fill:'forwards'});bFx.push(a);return a};
 const at=(cls,s)=>{const e=document.createElement('div');e.className=cls;e.style.left=(s&7)*12.5+'%';e.style.top=(s>>3)*12.5+'%';return e};
 const OUT='cubic-bezier(.16,1,.3,1)',POP='cubic-bezier(.34,1.56,.64,1)',GR='#4D4C4C';
 const lo='translate(-50%,22%) scale(.85)',hi='translate(-50%,0) scale(1)';
 for(const c of['w','b']){const ks=kpos(B,c);if(ks<0)continue;const kp=pe[B[ks].id];
  const h=at('hl',ks);h.style.background=GR;bd.insertBefore(h,pl);
  A(h,[{opacity:0,offset:0},{opacity:0,offset:f(S),easing:OUT},{opacity:1,offset:f(IN)},{opacity:1,offset:1}]);
  if(kp)A(kp,[{opacity:1,offset:0},{opacity:1,offset:f(S),easing:OUT},{opacity:.3,offset:f(IN)},{opacity:.3,offset:1}]);
  const w=at('bw',ks);w.style.setProperty('--u',u+'px');
  w.innerHTML='<div class="mp dr"><span>'+DRAW_TXT+'</span></div><div class="dh"><img draggable="false" src="'+HALF[c]+'"></div>';bd.appendChild(w);
  const [pp,ic]=w.children;
  ic.firstChild.onerror=e=>{ic.innerHTML='<b style="color:'+(c=='w'?'#111':'#fff')+'">\u00BD</b>'};
  pp.style.left=((ks&7)==7?5:95)+'%';pp.style.top=((ks>>3)==0?1:-13)+'%';pp.style.transformOrigin='50% 50%';
  A(pp,[{opacity:0,transform:lo,offset:0},{opacity:0,transform:lo,offset:f(S),easing:OUT},{opacity:1,transform:hi,offset:f(IN)},{opacity:1,transform:hi,offset:1}]);
  A(ic,[{opacity:0,transform:'scale(.6)',offset:0},{opacity:0,transform:'scale(.6)',offset:f(S+60),easing:POP},{opacity:1,transform:'scale(1)',offset:f(IN+40)},{opacity:1,transform:'scale(1)',offset:1}])}}
function play(m){if(m.pr){showPromo(m)}else doMove(m)}
function showPromo(m){pend=m;render();const col=m.t&7;
 const dim=document.createElement('div');dim.id='dim';const pr=document.createElement('div');pr.id='pr';pr.style.left=col*12.5+'%';pr.style.top='0';
 for(const q of'qnrb'){const d=document.createElement('div');d.appendChild(mkImg('w'+q));d.onpointerdown=e=>{e.stopPropagation();dim.remove();pr.remove();pend=null;doMove(lm.find(x=>x.f==m.f&&x.t==m.t&&x.pr==q))};pr.appendChild(d)}
 dim.onpointerdown=e=>{e.stopPropagation();dim.remove();pr.remove();pend=null;select(null)};bd.append(dim,pr)}

const mvBox=document.getElementById('mateVid'),mvVid=mvBox.querySelector('video');let mvT;
function showMateVideo(){mvBox.style.display='flex';mvVid.currentTime=0;mvVid.muted=false;
 const p=mvVid.play();if(p)p.catch(()=>{mvVid.muted=true;mvVid.play().catch(()=>{})});
 try{(mvBox.requestFullscreen||mvBox.webkitRequestFullscreen).call(mvBox)}catch(e){}}
function hideMateVideo(){clearTimeout(mvT);mvVid.pause();mvBox.style.display='none';
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
mvVid.onerror=hideMateVideo;mvVid.onpause=()=>{if(mvBox.style.display=='flex'&&!mvVid.ended)mvVid.play().catch(()=>{})};
mvVid.onended=hideMateVideo;
mvBox.addEventListener('contextmenu',e=>e.preventDefault());
function doMove(m){const p=B[m.f],c=p.c,L=legal(B,c,ep,cr),cap=!!B[m.t]||m.fl=='ep';
 let sn=san(B,m,L);cr=updCr(cr,m,p);ep=m.fl=='dp'?(m.f+m.t)/2:-1;B=app(B,m);last=m;sel=null;lm=[];
 const o=opp(c),chk=att(B,kpos(B,o),c),has=legal(B,o,ep,cr).length>0;sn+=chk?(has?'+':'#'):'';hist.push(sn);
 const ps=B.filter(x=>x&&x.t!='k');
 if(!has)over=chk?`Checkmate!<br>${c=='w'?'White':'Black'} wins`:'Stalemate<br>Draw';
 else if(!ps.length||(ps.length==1&&'bn'.includes(ps[0].t)))over='Draw<br>Insufficient material';
 snd(cap,m.pr?'promote':chk?'check':(m.fl=='oo'||m.fl=='ooo')?'castle':'move');
 turn=c=='w'?(oppOn?'b':'w'):'w';render();(!has&&chk?(mateFx(m,kpos(B,o)),clearTimeout(mvT),mvT=setTimeout(showMateVideo,1500)):over?drawFx():brilliantFx(m));
 if(over){if(!chk)document.getElementById('ckn').textContent=over.replace('<br>',' — ')}
 else if(turn=='b'){aiT=setTimeout(ai,OPP_DELAY)}}
function ai(){if(!oppOn||over||turn!='b')return;const L=legal(B,'b',ep,cr);let best=null,bs=-1e9;
 for(const m of L){const n=app(B,m);let s=(n[m.t]&&B[m.t]?V[B[m.t].t]:0)+(m.fl=='ep'?1:0)+(m.pr?8:0)+Math.random()*.6;
  const wl=legal(n,'w',-1,cr);let g=0;for(const w of wl)if(n[w.t])g=Math.max(g,V[n[w.t].t]);
  s-=g*.9;if(!wl.length&&att(n,kpos(n,'w'),'b'))s+=100;if(s>bs){bs=s;best=m}}
 doMove(best)}
bd.addEventListener('pointerdown',e=>{if(over||pend||turn!='w')return;const s=sqAt(e);
 if(sel!=null){const m=lm.find(x=>x.t==s);if(m){play(m);return}}
 const p=B[s];if(p&&p.c=='w'){select(s);const el=pe[p.id];drag={s,el,moved:0,x:e.clientX,y:e.clientY};bd.setPointerCapture(e.pointerId)}else select(null)});
function mvDrag(e){const r=bd.getBoundingClientRect();drag.el.style.left=((e.clientX-r.left)/r.width*100-6.25)+'%';drag.el.style.top=((e.clientY-r.top)/r.height*100-6.25)+'%'}
bd.addEventListener('pointermove',e=>{if(!drag)return;
 if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>4){drag.moved=1;bd.style.cursor='grabbing';drag.el.style.transition='none';drag.el.style.zIndex=9}
 if(drag.moved){mvDrag(e);const h=sqAt(e);sqs.forEach((d,i)=>d.classList.toggle('hv',i==h))}});
bd.addEventListener('pointerup',e=>{if(!drag)return;bd.style.cursor='';const d=drag;drag=null;const s=sqAt(e);
 const m=d.moved&&s!=d.s&&sel==d.s&&lm.find(x=>x.t==s);
 if(m)play(m);else render();
 if(d.moved)setTimeout(()=>{d.el.style.transition=''},40)});
document.getElementById('tg').onchange=e=>{oppOn=e.target.checked;
 document.getElementById('st').textContent=oppOn?'Opponent is ON — they reply after each of your moves.':'Opponent is OFF — you can keep moving freely, they cannot move.';
 if(!oppOn){clearTimeout(aiT);if(!over)turn='w'}else if(!over&&turn=='b')aiT=setTimeout(ai,550)};
document.getElementById('nw').onclick=()=>{document.getElementById('ckn').textContent='';init()};
const MATES=[
 ['Back-rank mate: Rd8#','6k1/5ppp/8/8/8/8/5PPP/3R2K1'],
 ['Queen mate on the h-file: Qg7#','7k/8/5K2/8/8/8/8/6Q1'],
 ['Smothered mate: Nf7#','6rk/6pp/8/6N1/8/8/8/6K1'],
 ['Scholar\'s mate: Qxf7#','r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR'],
 ['Rook mate on rank 8: Rh8#','k7/8/1K6/8/8/8/8/7R']
];let mi=0;
function loadMate(i){init();const [name,fen]=MATES[i];B=Array(64).fill(null);let id=0,s=0;
 for(const ch of fen){if(ch=='/')continue;if(/\d/.test(ch)){s+=+ch;continue}
  B[s++]={t:ch.toLowerCase(),c:ch==ch.toLowerCase()?'b':'w',id:id++}}
 cr={wK:0,wQ:0,bK:0,bQ:0};pl.innerHTML='';pe={};render();
 document.getElementById('ckn').textContent='Test '+(i+1)+'/'+MATES.length+': '+name+'  (White to move)'}
document.getElementById('ckb').onclick=()=>{loadMate(mi);mi=(mi+1)%MATES.length};
const DRAWS=[
 ['Stalemate: Qf7','7k/8/6K1/8/8/8/8/5Q2'],
 ['Insufficient material: Bxd4','k7/8/8/8/3n4/8/5B2/6K1']
];let di=0;
function loadFen(fen){B=Array(64).fill(null);let id=0,s=0;
 for(const ch of fen){if(ch=='/')continue;if(/\d/.test(ch)){s+=+ch;continue}
  B[s++]={t:ch.toLowerCase(),c:ch==ch.toLowerCase()?'b':'w',id:id++}}
 cr={wK:0,wQ:0,bK:0,bQ:0};pl.innerHTML='';pe={};render()}
document.getElementById('drb').onclick=()=>{init();const [name,fen]=DRAWS[di];loadFen(fen);
 document.getElementById('ckn').textContent='Draw test '+(di+1)+'/'+DRAWS.length+': '+name+'  (White to move)';di=(di+1)%DRAWS.length};
init();
