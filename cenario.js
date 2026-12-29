const c=document.getElementById('c'),x=c.getContext('2d'),W=960,H=540,HOR=300;
let cam=600,noite=0,alvo=0,drag=null;const teclas={};
const rnd=(n)=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
const mix=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=p(a),B=p(b);
 return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t))})`};
const cor=(dia,n)=>mix(dia,n,noite);
const ret=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};
const grad=(y0,y1,cs)=>{const g=x.createLinearGradient(0,y0,0,y1);cs.forEach((k,i)=>g.addColorStop(i/(cs.length-1),k));return g};
const bola=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const linha=(p,f,l)=>{x.strokeStyle=f;x.lineWidth=l;x.lineCap='round';x.beginPath();x.moveTo(p[0],p[1]);
 for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()};

function ceu(t){
 ret(0,0,W,HOR,grad(0,HOR,[cor('#2b4a7e','#050817'),cor('#b86b8a','#0f1838'),cor('#ff9b5c','#1d2b52'),cor('#ffd58a','#34406a')]));
 x.globalAlpha=noite;for(let i=0;i<110;i++)ret(rnd(i)*W,rnd(i+200)*200,1.5,1.5,'#fff');x.globalAlpha=1;
 const sx=700-cam*.04,sy=235-noite*150;
 const g=x.createRadialGradient(sx,sy,8,sx,sy,130);g.addColorStop(0,cor('#fff0bc','#aab8e0'));g.addColorStop(1,'rgba(255,180,100,0)');
 bola(sx,sy,130,g);bola(sx,sy,26,cor('#fff6d5','#e8edf8'));
 for(let i=0;i<9;i++){const a=((rnd(i+7)*1400+t*4-cam*.06)%1400+1400)%1400-200,b=50+rnd(i+30)*150;
  x.globalAlpha=.28;for(let k=0;k<6;k++){x.fillStyle=cor('#ffc6a0','#3a456e');x.beginPath();
  x.ellipse(a+k*24,b+rnd(i*9+k)*9,42,7+rnd(k+i)*6,0,0,7);x.fill()}x.globalAlpha=1}
}
// prédios da Beira-Mar e farol do Mucuripe ao longe
function orla(){
 for(let i=0;i<34;i++){const a=i*31-cam*.12+40,h=25+rnd(i+3)*75,w=18+rnd(i+9)*14;if(a>W||a<-40)continue;
  ret(a,HOR-h,w,h,cor(i%3?'#8a6478':'#a47b84','#141b36'));
  for(let j=HOR-h+5;j<HOR-5;j+=7)for(let k=a+3;k<a+w-3;k+=6)
   if(rnd(i*31+j*7+k-a)>.55)ret(k,j,2.5,3,cor('#d9a58f','#ffd27a'))}
 const f=1180-cam*.12;ret(f,HOR-62,9,62,cor('#e9d8cc','#59607e'));ret(f-2,HOR-70,13,9,'#b23a32');
 if(noite>.5){bola(f+4,HOR-66,3,'#fff3b0')}
}
function mar(t){
 ret(0,HOR,W,150,grad(HOR,450,[cor('#c98d7a','#1a2a4d'),cor('#3f7f86','#0d2038'),cor('#1f5f68','#081528')]));
 for(let i=0;i<420;i++){const d=rnd(i+1),y=HOR+2+d*d*140,l=4+d*40,a=((rnd(i)*1200+Math.sin(t+i)*9-cam*(.15+d*.25))%1200+1200)%1200-100;
  x.globalAlpha=.1+rnd(i+5)*.2;ret(a,y,l,1+d*1.5,cor('#ffe3b5','#8fa8d8'))}
 const sx=700-cam*.04;for(let i=0;i<60;i++){const d=i/60,w=(12+d*90)*(.3+rnd(i+Math.floor(t*5))*.7);
  x.globalAlpha=.5*(1-d*.5);ret(sx-w/2+Math.sin(t*2+i)*7,HOR+i*2.4,w,1.4,cor('#ffe08a','#cdd8f5'))}x.globalAlpha=1;
}
function jangada(a,y,s,t){x.save();x.translate(a,y+Math.sin(t*1.3+a*.01)*2);x.scale(s,s);
 linha([-30,0,32,0],cor('#5a3a26','#101425'),7);linha([0,0,4,-66],'#3b2a20',2);
 x.fillStyle=cor('#fbeedb','#7f87a8');x.beginPath();x.moveTo(4,-66);x.quadraticCurveTo(38,-36,26,-10);x.lineTo(2,-6);x.fill();x.restore()}
function ponte(){ // Ponte dos Ingleses
 const a=1050-cam*.55,y=348,m=cor('#4b3228','#0c0f1d');
 for(let i=0;i<=16;i++){const p=a+i*34;linha([p,y,p-3,y+62],m,6);if(i<16){linha([p,y+10,p+34,y+44],m,2);linha([p+34,y+10,p,y+44],m,2)}
  linha([p,y,p,y-18],m,2.5)}
 ret(a-6,y-4,560,10,m);linha([a,y-18,a+548,y-18],m,3);
 for(let i=1;i<16;i+=3){const p=a+i*34;linha([p,y-18,p,y-44],m,2);luz(p,y-46,16)}
}
function luz(a,y,r){if(noite<.05)return;const g=x.createRadialGradient(a,y,1,a,y,r);
 g.addColorStop(0,`rgba(255,214,130,${noite})`);g.addColorStop(1,'rgba(255,190,90,0)');bola(a,y,r,g)}
function estoril(){ // casarão do Estoril
 const a=1500-cam*.8,y=442;if(a>W||a<-320)return;const p=cor('#c96a4a','#4a2b36'),b=cor('#f4e3cc','#6d6678');
 ret(a,y-118,280,118,p);ret(a+92,y-158,96,40,p);
 const telha=(e,d,h,al)=>{x.fillStyle=cor('#8f3b2c','#291a28');x.beginPath();x.moveTo(e-10,h);x.lineTo(e+18,h-al);x.lineTo(d-18,h-al);x.lineTo(d+10,h);x.fill()};
 telha(a,a+280,y-116,26);telha(a+92,a+188,y-156,30);ret(a,y-62,280,5,b);
 for(let i=0;i<6;i++)for(const j of[y-108,y-48]){const q=a+16+i*45,h=j>y-60?48:36;
  x.fillStyle=b;x.beginPath();x.arc(q+11,j+10,14,Math.PI,0);x.fill();ret(q-3,j+10,28,h-10,b);
  x.fillStyle=cor('#35546a','#ffc766');x.beginPath();x.arc(q+11,j+10,10,Math.PI,0);x.fill();ret(q+1,j+10,20,h-13,x.fillStyle);ret(q+10,j,2,h-3,b)}
 x.fillStyle=b;x.font='bold 15px Georgia';x.textAlign='center';x.fillText('ESTORIL',a+140,y-130)
}
function coqueiro(a,y,h,t,s){const topo=a+s*22,m=cor('#6b4a32','#15131f');
 x.strokeStyle=m;x.lineWidth=11;x.beginPath();x.moveTo(a,y);x.quadraticCurveTo(a,y-h*.6,topo,y-h);x.stroke();
 for(let j=8;j<h-8;j+=9){const u=j/h,p=a+s*22*u*u;linha([p-5,y-j,p+5,y-j-1],cor('#4d3322','#0b0a12'),1.5)}
 for(let i=0;i<9;i++){const g=Math.PI*(.9+i*.15),v=Math.sin(t*1.4+i+a)*4,ex=topo+Math.cos(g)*75,ey=y-h+Math.sin(g)*42+28+v,
  mx=topo+Math.cos(g)*44,my=y-h+Math.sin(g)*52-10,f=cor(i%2?'#2f6b3a':'#24542f','#0c2420');
  x.fillStyle=f;x.beginPath();x.moveTo(topo,y-h);x.quadraticCurveTo(mx,my-12,ex,ey);x.quadraticCurveTo(mx,my+12,topo,y-h);x.fill()}
 bola(topo-6,y-h+8,6,m);bola(topo+6,y-h+9,6,m)}
function calcadao(){
 ret(0,428,W,14,cor('#d9b184','#2c2a3c'));ret(0,442,W,98,grad(442,540,[cor('#cdbca6','#3a3a52'),cor('#e8dcc8','#4a4962')]));
 // pedra portuguesa: ondas pretas
 for(let f=0;f<4;f++){const y=458+f*24,p=[];for(let a=-20;a<=W+20;a+=10)p.push(a,y+Math.sin((a+cam)*.045)*7);linha(p,cor('#4a403c','#171828'),7+f)}
 for(let i=0;i<500;i++){const a=((rnd(i)*1100-cam)%1100+1100)%1100-50;ret(a,444+rnd(i+77)*94,3,2,'rgba(60,45,40,.25)')}
}
function poste(a){if(a<-60||a>W+60)return;const m=cor('#2f2a2c','#07070d');linha([a,462,a,300],m,5);linha([a-18,304,a+18,304],m,3);
 for(const d of[-18,18]){bola(a+d,312,6,cor('#f2e6c4','#fff0b8'));luz(a+d,312,55)}}
// assets/fundo.jpg é o cenário; o desenho em canvas fica de reserva se a imagem não carregar.
const foto=new Image();foto.src='assets/fundo.jpg';
// Arte de fundo: escala proporcional, com uma pequena folga lateral para a câmera percorrer.
function cenaFoto(t){
 const s=Math.max(W*1.12/foto.naturalWidth,H/foto.naturalHeight),w=foto.naturalWidth*s,h=foto.naturalHeight*s,
  a=-cam/1400*(w-W),b=-(h-H)*.28;
 x.drawImage(foto,a,b,w,h);
 // posições em fração da imagem, para acompanhar a câmera
 const px=u=>a+u*w,py=v=>b+v*h;
 for(let i=0;i<34;i++){const y=.525+rnd(i+1)*.065,u=.27+rnd(i)*(.035+(y-.525)*.6);
  x.globalAlpha=Math.max(0,Math.sin(t*3+i*2.4))*.7*(1-noite*.6);ret(px(u),py(y),3+rnd(i+5)*8,1.5,'#ffe9b0')}
 x.globalAlpha=1;
 if(noite<.01)return;
 x.globalCompositeOperation='multiply';ret(0,0,W,H,mix('#ffffff','#34427a',noite));
 x.globalCompositeOperation='lighter';x.globalAlpha=.8;
 for(const[u,v]of[[.618,.108],[.642,.102],[.658,.118],[.628,.130]]){luz(px(u),py(v),34)}
 x.globalAlpha=.3;luz(px(.642),py(.69),170);
 x.globalAlpha=1;x.globalCompositeOperation='source-over';
}
function quadro(ms){
 const t=ms/1000;cam+=((teclas.ArrowRight||teclas.d?1:0)-(teclas.ArrowLeft||teclas.a?1:0))*5;cam=Math.max(0,Math.min(1400,cam));
 noite+=(alvo-noite)*.04;
 if(foto.complete&&foto.naturalWidth)cenaFoto(t);
 else{ceu(t);orla();mar(t);jangada(380-cam*.2,322,.45,t);jangada(900-cam*.3,345,.8,t);ponte();calcadao();estoril();
  for(let i=0;i<8;i++){const a=i*330+80-cam;if(a>-150&&a<W+150)coqueiro(a,450,180+rnd(i)*60,t,i%2?1:-1)}
  for(let i=0;i<8;i++)poste(i*360+250-cam)}
 requestAnimationFrame(quadro)
}
addEventListener('keydown',e=>teclas[e.key]=1);addEventListener('keyup',e=>teclas[e.key]=0);
c.onpointerdown=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>drag=null;
c.onpointermove=e=>{if(drag!==null){cam-=e.clientX-drag;drag=e.clientX}};
document.getElementById('t').onclick=()=>alvo=1-alvo;
requestAnimationFrame(quadro);
