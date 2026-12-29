// Lutador: estados, controles e desenho. Usa c, x, W, cam e noite (cenario.js) e QUADROS (lutador-frames.js).
const folha=new Image();folha.src='assets/lutador.png';
const CHAO=505,ESC=1.75,MARGEM=W*.12; // MARGEM: folga lateral da arte, a mesma de cenaFoto
// quadros por segundo de cada animação
const FPS={idle:6,walk:10,corrida:15,partida:18,parada:14,jab1:14,jab2:14,gancho:11,combo:11,baixo:12,
 frontal:11,lateral:10,defesa:14,pulo:9,queda:16,levantar:7,hit:10,stun:6,vitoria:6};
const heroi={px:380,y:0,vy:0,dir:1,anim:'idle',ini:0,fila:null};
const seg={},novo={}; // seg: tecla mantida; novo: tecla recém-apertada

function troca(anim,agora){heroi.anim=anim;heroi.ini=agora;heroi.fila=null}
const GOLPES={j:'jab1',k:'frontal',l:'lateral',u:'baixo',c:'combo',h:'hit',g:'levantar',t:'stun',v:'vitoria'};
const LIVRE=['idle','walk','corrida','partida','parada','vitoria','stun'];
const SEQUENCIA={jab1:'jab2',jab2:'gancho'}; // apertar J de novo encadeia o combo

let antes=0;
function atualiza(agora){
 const dt=Math.min(.05,(agora-antes)/1000||0);antes=agora;
 const lado=(seg.dir?1:0)-(seg.esq?1:0),n=QUADROS[heroi.anim].length,i=Math.floor((agora-heroi.ini)*FPS[heroi.anim]/1000);
 const acabou=i>=n,golpe=Object.keys(GOLPES).find(k=>novo[k]);
 if(heroi.anim==='pulo'){
  heroi.px+=lado*230*dt;heroi.vy+=1500*dt;heroi.y+=heroi.vy*dt;
  if(heroi.y>=0){heroi.y=0;troca('queda',agora)}
 }else if(LIVRE.includes(heroi.anim)){
  if(lado)heroi.dir=lado;
  if(novo.pulo){heroi.vy=-560;troca('pulo',agora)}
  else if(golpe)troca(GOLPES[golpe],agora);
  else if(seg.def)troca('defesa',agora);
  else if(lado){
   const corre=seg.corre;
   if(corre){if(heroi.anim==='partida'){if(acabou)troca('corrida',agora)}else if(heroi.anim!=='corrida')troca('partida',agora)}
   else if(heroi.anim!=='walk')troca('walk',agora);
   heroi.px+=lado*(heroi.anim==='corrida'?340:heroi.anim==='partida'?200:150)*dt;
  }else if(heroi.anim==='corrida'||heroi.anim==='partida')troca('parada',agora);
  else if(heroi.anim==='walk'||(heroi.anim==='parada'&&acabou))troca('idle',agora);
  else if(heroi.anim==='stun'&&agora-heroi.ini>2000)troca('idle',agora);
  else if(heroi.anim==='vitoria'&&acabou)troca('idle',agora);
 }else if(heroi.anim==='defesa'){
  if(!seg.def)troca('idle',agora);
 }else{
  if(novo.j&&SEQUENCIA[heroi.anim])heroi.fila=SEQUENCIA[heroi.anim];
  if(acabou)troca(heroi.fila||'idle',agora);
 }
 for(const k in novo)delete novo[k];
 heroi.px=Math.max(70,Math.min(W+MARGEM-70,heroi.px));
 // a câmera acompanha o lutador
 const alvoCam=Math.max(0,Math.min(1,(heroi.px-W/2)/MARGEM))*1400;cam+=(alvoCam-cam)*Math.min(1,dt*6);
}
function desenhaLutador(agora){
 atualiza(agora);
 if(!folha.complete||!folha.naturalWidth)return;
 const q=QUADROS[heroi.anim],bruto=Math.max(0,Math.floor((agora-heroi.ini)*FPS[heroi.anim]/1000));
 const repete=['idle','walk','corrida','stun'].includes(heroi.anim);
 // no pulo o quadro acompanha a subida e a descida
 const i=heroi.anim==='pulo'?Math.max(0,Math.min(q.length-1,Math.floor((heroi.vy+560)/1120*q.length)))
  :repete?bruto%q.length:Math.min(q.length-1,bruto);
 const[sx,sy,w,h,ax,ay]=q[i],tela=heroi.px-cam/1400*MARGEM,sombra=Math.max(.35,1+heroi.y/220);
 x.fillStyle=`rgba(10,5,15,${.4*sombra})`;x.beginPath();x.ellipse(tela,CHAO,55*sombra,10*sombra,0,0,7);x.fill();
 x.save();x.translate(tela,CHAO+heroi.y);x.scale(heroi.dir*ESC,ESC);
 x.imageSmoothingQuality='high';x.filter=noite>.01?`brightness(${1-noite*.35})`:'none';
 x.drawImage(folha,sx,sy,w,h,-ax,-ay,w,h);x.restore();
}
// controles: teclado e botões de toque
const TECLAS={ArrowLeft:'esq',KeyA:'esq',ArrowRight:'dir',KeyD:'dir',ArrowUp:'pulo',KeyW:'pulo',Space:'pulo',
 ArrowDown:'def',KeyS:'def',ShiftLeft:'corre',ShiftRight:'corre'};
for(const k in GOLPES)TECLAS['Key'+k.toUpperCase()]=k;
const aperta=k=>{if(!seg[k])novo[k]=true;seg[k]=true},solta=k=>seg[k]=false;
addEventListener('keydown',e=>{const k=TECLAS[e.code];if(!k||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();aperta(k)});
addEventListener('keyup',e=>{const k=TECLAS[e.code];if(k)solta(k)});
addEventListener('blur',()=>{for(const k in seg)seg[k]=false});
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k;
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);
  if(k==='corre'){seg.corre=!seg.corre;b.classList.toggle('ativo',seg.corre)}else aperta(k)};
 b.onpointerup=b.onpointercancel=()=>{if(k!=='corre')solta(k)};
 b.oncontextmenu=e=>e.preventDefault()}
// o laço começa só depois de o lutador estar carregado
requestAnimationFrame(quadro);
