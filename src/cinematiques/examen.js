/* La cinématique du cauchemar de l'examen, reprise de la maquette (maquettes/cinematique). Dessinée en 480 x 270.
   `images` : deux images du chat choisi, `nom` : son nom. Rend la toile, sa durée et dessiner(t). */
NM.cinematiques.examen = (images, nom) => {

const W=480,H=270;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const out=mk(W,H)[0],O=out.getContext('2d');
const [sc,g]=mk(W,H),[lc,l]=mk(W,H),[bc,bg]=mk(W/4,H/4);
const R=(x,y,w,h,c,q=g)=>{q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const hex=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16));
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
const lerp=(a,b,t)=>a+(b-a)*ease(t);
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
/* sprites sculptés : chaque forme est un volume éclairé en haut à gauche, puis cerné */
function sculpt(w,h,parts,outline='#140b1e'){
 const [c,q]=mk(w,h),im=q.createImageData(w,h),d=im.data,id=new Int16Array(w*h).fill(-1);
 parts.forEach((p,n)=>{const ramp=p.r.map(hex);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let u,v;
   if(p.t==='e'){const a=p.a||0,dx=x+.5-p.x,dy=y+.5-p.y;u=(dx*Math.cos(a)+dy*Math.sin(a))/p.rx;v=(-dx*Math.sin(a)+dy*Math.cos(a))/p.ry;if(u*u+v*v>1)continue}
   else{const P=p.p;let ins=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];if((yi>y+.5)!==(yj>y+.5)&&x+.5<(xj-xi)*(y+.5-yi)/(yj-yi)+xi)ins=!ins}if(!ins)continue;u=0;v=0}
   let nx=u,ny=v,nz=Math.sqrt(Math.max(0,1-u*u-v*v));
   let lit=p.flat??clamp((-nx*.55-ny*.65+nz*.55)*.75+.2);
   if(p.stripe&&Math.sin(x*p.stripe[0]+y*p.stripe[1]+Math.sin(y*.5)*1.5)>.62)lit-=.28;
   const f=clamp(lit)*(ramp.length-1)+(BAY[(x&3)+(y&3)*4]/16-.5)*.7;
   const col=ramp[clamp(Math.round(f),0,ramp.length-1)];
   const k=(y*w+x)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255;id[y*w+x]=n;
  }});
 if(outline){const o=hex(outline),src=id.slice();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(src[y*w+x]>=0)continue;
   if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>x+a>=0&&x+a<w&&y+b>=0&&y+b<h&&src[(y+b)*w+x+a]>=0)){const k=(y*w+x)*4;d[k]=o[0];d[k+1]=o[1];d[k+2]=o[2];d[k+3]=255}}}
 q.putImageData(im,0,0);return c;
}
const FUR=['#3a1230','#64202a','#943c1c','#c4621c','#e88a28','#f9b33e','#ffd56c','#fff0b0'],CRM=['#5a4468','#8c6e80','#bf9c96','#e2c4ac','#fbe4c4','#fff6e2','#ffffff'],PNK=['#8a3a50','#d0687c','#f7a0a8'];
const E=(x,y,rx,ry,r,o={})=>({t:'e',x,y,rx,ry,r,...o}),P=(p,r,flat)=>({t:'p',p,r,flat});
/* Le chat de la partie, découpé dans ses images du jeu (100 x 96, pieds à la ligne 73) */
const decoupe=(img,w,h)=>{const[c,x]=mk(w,h);x.imageSmoothingEnabled=false;x.drawImage(img,19,4,62,70,(w-h*62/70)/2,0,h*62/70,h);return c};
const SIT=decoupe(images[0],62,70),BLINK=decoupe(images[1],62,70),catSleep=(()=>{const[c,x]=mk(66,56);x.imageSmoothingEnabled=false;x.drawImage(images[1],17,6,66,68,0,4,66,52);return c})();
const SKIN=['#48203c','#7a3a40','#ae5e4c','#d88a66','#f2b286','#ffd4a8','#ffeccc'],HAIR=['#0c0814','#1c0e22','#321a28','#52282a','#7a4230','#a4663a'];
const head=sculpt(46,42,[E(23,22,15,15,SKIN),E(8,24,3,4,SKIN),E(22,11,18,10,HAIR),E(10,17,6,9,HAIR,{a:.3}),E(36,16,6,9,HAIR,{a:-.4}),E(18,13,8,6,HAIR,{a:.5})]);
const pillow=sculpt(70,34,[E(35,19,33,13,['#5d5a86','#8f8cb4','#c3bfda','#e9e5f2','#ffffff'])]);
const BL=['#0c0a30','#161650','#1e2c74','#264a98','#306cb4','#4a94cc','#7cc0dc','#bce8e8'];
const quilt=sculpt(150,66,[P([[8,18],[40,8],[138,10],[147,26],[147,62],[4,62]],BL,.5),E(40,28,36,20,BL),E(82,30,40,20,BL,{a:.12}),E(122,30,28,22,BL),E(58,46,42,9,BL,{a:-.18}),E(108,48,38,9,BL,{a:.15}),
 P([[6,18],[40,6],[46,15],[10,29]],['#8f8cb4','#c3bfda','#e9e5f2','#ffffff'],.75)]);
const GH=['#0c1640','#14305c','#1c5474','#2a7e88','#44ac9c','#74d4b0','#b0f2c8','#eafff0'];
const ghostF=[0,1,2,3].map(f=>{const w=f*Math.PI/2;return sculpt(96,112,[
 E(48,44,32,34,GH),E(48,66,30,22,GH),
 ...[0,1,2,3,4].map(i=>E(22+i*13+Math.sin(w+i)*3,86+Math.sin(w+i*1.7)*6,7,17-Math.abs(i-2)*2,GH,{a:Math.sin(w+i)*.25})),
 E(13,60,7,18,GH,{a:.75+Math.sin(w)*.2}),E(83,60,7,18,GH,{a:-.75-Math.sin(w)*.2}),
 E(35,40,8,11,['#06101c','#06101c'],{a:.45}),E(61,40,8,11,['#06101c','#06101c'],{a:-.45}),E(48,62,12,9+f%2*2,['#06101c','#10283a']),
],'#0c2634')});
/* décor pré-dessiné */
const [room,q]=mk(W,H);
(function(){
 const wall=q.createLinearGradient(0,0,0,170);wall.addColorStop(0,'#2a2150');wall.addColorStop(1,'#4a3770');q.fillStyle=wall;q.fillRect(0,0,W,170);
 for(let x=6;x<W;x+=22){R(x,0,7,170,'rgba(255,220,255,.045)',q);for(let y=8+(x%44?9:0);y<126;y+=20){R(x+2,y,3,1,'#6a549a',q);R(x+3,y-1,1,3,'#6a549a',q)}}
 R(0,128,W,42,'#33203e',q);R(0,126,W,3,'#8a5a5e',q);R(0,129,W,2,'#1d1028',q);
 for(let x=10;x<W;x+=40){R(x,137,30,26,'#46284a',q);R(x,137,30,1,'#6a3e62',q);R(x,162,30,1,'#1d1028',q)}
 R(0,168,W,102,'#4a2838',q);
 const tones=['#55303c','#4d2a38','#5e3640','#472634'];
 let y=170,h=7;while(y<H){let x=-rnd()*80;while(x<W){const w=50+rnd()*70;R(x,y,w,h,tones[rnd()*4|0],q);R(x,y,1,h,'#2a1422',q);for(let i=0;i<5;i++)R(x+rnd()*w,y+1+rnd()*(h-2),3+rnd()*10,1,'rgba(20,6,16,.28)',q);x+=w}R(0,y,W,1,'#2a1422',q);R(0,y+1,W,1,'rgba(255,190,160,.08)',q);y+=h;h+=2}
 R(0,168,W,3,'#1d1028',q);
 /* fenêtre */
 R(40,22,104,94,'#1d1028',q);R(43,25,98,88,'#7a5468',q);
 const sky=q.createLinearGradient(0,30,0,108);sky.addColorStop(0,'#0a1240');sky.addColorStop(1,'#3a55a0');q.fillStyle=sky;q.fillRect(49,31,86,76);
 for(let i=0;i<50;i++)R(50+rnd()*83,32+rnd()*52,1,1,rnd()>.8?'#fff':'#8fa8e0',q);
 q.fillStyle='#fff3c8';q.beginPath();q.arc(116,50,12,0,7);q.fill();R(111,46,4,3,'#e6d59c',q);R(119,54,3,3,'#e6d59c',q);R(120,44,2,2,'#e6d59c',q);
 let x=49;while(x<135){const w=8+rnd()*12,hh=10+rnd()*24;R(x,107-hh,Math.min(w,135-x),hh,'#0c0d2a',q);for(let i=0;i<6;i++)if(rnd()>.5)R(x+2+(i%2)*4,109-hh+(i>>1)*6,2,2,'#ffc86a',q);x+=w}
 R(90,31,4,76,'#7a5468',q);R(49,66,86,4,'#7a5468',q);R(36,113,112,6,'#9a6a70',q);R(36,119,112,3,'#2a1422',q);
 for(const[cx,dir]of[[26,1],[138,-1]]){for(let i=0;i<22;i++){const s=Math.sin(i*.85);R(cx+i,18,1,108+(i%5)*2,s>.4?'#a8486a':s>-.3?'#7e2f58':'#551f48',q)}R(cx,76,22,5,'#e0b060',q)}
 R(22,15,144,4,'#c89858',q);
 /* étagère */
 R(178,56,88,5,'#8a5a48',q);R(178,61,88,2,'#2a1422',q);
 let bx=182;const bk=['#c04a54','#3f8a7a','#d8a040','#5a6ac0','#8a4a9a','#e0d0b0'];
 while(bx<240){const w=4+rnd()*4|0,bh=15+rnd()*10|0,c=bk[rnd()*6|0];R(bx,56-bh,w,bh,c,q);R(bx,56-bh,1,bh,'rgba(255,255,255,.3)',q);R(bx,60-bh,w,1,'#f0e0b0',q);R(bx+w,56-bh,1,bh,'#1d1028',q);bx+=w+1}
 R(247,44,12,12,'#a85a40',q);for(let i=0;i<26;i++)R(243+rnd()*19,28+rnd()*17,4,3,rnd()>.5?'#3f8a5a':'#5ab070',q);
 R(204,76,36,30,'#1d1028',q);R(206,78,32,26,'#e8d8b8',q);R(215,88,14,10,'#e8902e',q);R(215,84,4,5,'#e8902e',q);R(225,84,4,5,'#e8902e',q);R(218,91,2,2,'#203018',q);R(224,91,2,2,'#203018',q);
 /* tapis */
 for(const[rx,ry,c]of[[104,30,'#d8a058'],[100,28,'#7a2a58'],[82,21,'#a84a6a'],[68,16,'#d8a058'],[64,14,'#8a3060']]){for(let yy=-ry;yy<=ry;yy++){const ww=rx*Math.sqrt(1-yy*yy/ry/ry);R(130-ww,224+yy,ww*2,1,c,q)}}
 /* table de nuit */
 R(262,166,44,7,'#b07850',q);R(265,173,38,38,'#6a3c38',q);R(268,177,32,14,'#8a5444',q);R(268,194,32,14,'#8a5444',q);R(281,183,6,3,'#e0b060',q);R(281,200,6,3,'#e0b060',q);R(266,211,4,8,'#4a2830',q);R(298,211,4,8,'#4a2830',q);
 R(282,152,4,14,'#c89858',q);R(276,164,16,3,'#c89858',q);
 R(267,163,12,3,'#3f8a7a',q);R(266,161,11,2,'#c04a54',q);
 /* lit */
 R(303,108,13,112,'#3a1c24',q);R(305,110,9,108,'#8a5040',q);R(305,110,3,108,'#b07050',q);q.fillStyle='#e0b060';q.beginPath();q.arc(309,106,7,0,7);q.fill();
 R(316,134,44,44,'#5a2e30',q);R(316,134,44,4,'#9a5c48',q);R(316,168,150,28,'#d8cfe4',q);R(316,186,150,10,'#9a90b8',q);R(316,196,152,14,'#6a3c38',q);R(316,196,152,3,'#b07850',q);
 R(462,144,14,78,'#3a1c24',q);R(464,146,10,74,'#8a5040',q);R(464,146,3,74,'#b07050',q);
 R(318,210,8,10,'#3a1c24',q);R(454,210,8,10,'#3a1c24',q);
})();

/* détails et matières */
(function(){
 const grad=(x,y,w,h,a,b,hor)=>{const gr=q.createLinearGradient(x,y,hor?x+w:x,hor?y:y+h);gr.addColorStop(0,a);gr.addColorStop(1,b);q.fillStyle=gr;q.fillRect(x,y,w,h)};
 const free=(x,y)=>!((x>18&&x<170&&y>12&&y<124)||(x>174&&x<270&&y>24&&y<108));
 for(let y=10,r=0;y<122;y+=18,r++)for(let x=(r%2)*11+4;x<W;x+=22){if(!free(x,y))continue;
  for(const[dx,dy,c]of[[0,-4,'#8a62a8'],[-1,-3,'#6c4a94'],[1,-3,'#6c4a94'],[-3,0,'#4a7a96'],[3,0,'#4a7a96'],[0,3,'#6c4a94'],[0,0,'#d0a070'],[-2,2,'#3c5a80'],[2,2,'#3c5a80'],[0,5,'#3c2a68']])R(x+dx,y+dy,1,1,c,q)}
 for(let i=0;i<2600;i++)R(rnd()*W,rnd()*126,1,1,rnd()>.5?'rgba(255,200,240,.07)':'rgba(10,0,40,.14)',q);
 /* moulures et boiseries */
 grad(0,0,W,9,'#1a0c28','#4c2c48');R(0,9,W,1,'#b0788a',q);for(let x=3;x<W;x+=8)R(x,4,4,3,'#6c4260',q);
 for(let x=10;x<W;x+=40){R(x,136,31,1,'#160a20',q);R(x,137,1,26,'#160a20',q);R(x+30,137,1,26,'#8a5678',q);R(x+2,140,26,20,'#3e2240',q);R(x+2,140,26,1,'#1c0c28',q);R(x+2,159,26,1,'#70446a',q);
  for(let i=0;i<14;i++)R(x+3+rnd()*23,141+rnd()*16,1,2+rnd()*4,'rgba(255,170,150,.09)',q)}
 /* parquet : veinage, noeuds, clous */
 for(let i=0;i<900;i++){const x=rnd()*W,y=171+rnd()*99;R(x,y,2+rnd()*9,1,rnd()>.55?'rgba(255,180,130,.10)':'rgba(30,4,24,.22)',q)}
 for(let i=0;i<22;i++){const x=rnd()*W,y=174+rnd()*92;R(x,y,5,3,'#2e1420',q);R(x+1,y+1,3,1,'#6a3a3a',q);R(x-2,y-1,9,1,'rgba(30,4,24,.25)',q);R(x-2,y+3,9,1,'rgba(30,4,24,.25)',q)}
 grad(0,171,W,26,'rgba(14,2,26,.6)','rgba(14,2,26,0)');
 /* tapis tissé et franges */
 const rug=(rx,ry,n,cols)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=130+Math.cos(a)*rx,y=224+Math.sin(a)*ry,c=cols[i%cols.length];R(x-1,y-1,3,3,c,q);R(x,y-2,1,5,c,q)}};
 rug(91,24,40,['#f0c070','#4ab0a0','#e06878']);rug(52,12,22,['#f0c070','#4ab0a0']);
 for(let i=0;i<1400;i++){const a=rnd()*6.283,d=Math.sqrt(rnd());R(130+Math.cos(a)*d*101,224+Math.sin(a)*d*28,1,1,rnd()>.5?'rgba(255,190,220,.16)':'rgba(20,0,30,.22)',q)}
 for(let i=-26;i<=26;i+=3){const w=104*Math.sqrt(1-(i/30)**2);R(130-w-5,224+i,5,1,'#d8a878',q);R(130+w,224+i,5,1,'#d8a878',q)}
 /* guirlande */
 for(let x=172;x<=300;x+=2){const y=18+Math.sin((x-172)/128*Math.PI*3)**2*7;R(x,y,2,1,'#180c22',q)}
 /* horloge */
 const disc=(x,y,r,c)=>{q.fillStyle=c;q.beginPath();q.arc(x,y,r,0,7);q.fill()};
 disc(296,50,15,'#1d1028');disc(296,50,13,'#c89858');disc(296,50,11,'#f4ecd8');for(let i=0;i<12;i++)R(296+Math.cos(i*.524)*9,50+Math.sin(i*.524)*9,1,1,'#3a2a40',q);R(295,42,2,9,'#2a1830',q);R(296,49,7,2,'#2a1830',q);disc(296,50,1.5,'#c04a54');
 /* affiche : diplôme rêvé */
 R(330,34,46,58,'#1d1028',q);grad(332,36,42,54,'#2c6a78','#1c2a58');disc(353,58,11,'#f4d070');disc(353,58,7,'#e09040');R(348,68,4,14,'#c04a54',q);R(355,68,4,14,'#c04a54',q);for(let i=0;i<3;i++)R(338,40+i*4,30-i*6,2,'#e8d8b8',q);
 /* bureau de révision */
 R(396,104,84,6,'#b07050',q);R(396,110,84,3,'#3a1c24',q);R(400,113,6,55,'#5a3034',q);R(470,113,6,55,'#5a3034',q);R(434,113,40,20,'#764038',q);R(449,122,9,2,'#e0b060',q);
 const bk=['#c04a54','#3f8a7a','#d8a040','#5a6ac0'];for(let i=0;i<5;i++){R(402+(i%2)*3,99-i*5,28,5,bk[i%4],q);R(402+(i%2)*3,99-i*5,28,1,'rgba(255,255,255,.35)',q);R(427+(i%2)*3,100-i*5,3,3,'#f0e8d0',q)}
 R(436,101,22,3,'#f6f1e4',q);R(440,100,18,1,'#c8c0d8',q);R(462,93,8,11,'#4ab0a0',q);R(470,95,3,5,'#4ab0a0',q);R(463,84,2,10,'#e8c060',q);R(466,86,2,8,'#c04a54',q);
 R(444,62,30,26,'#1d1028',q);R(446,64,26,22,'#e8d8b8',q);for(let i=0;i<5;i++)R(449,67+i*4,20-(i%3)*4,1,'#7a6a90',q);disc(459,64,2,'#e0404c');
 /* chaussons et pelote */
 for(const x of[228,246]){q.fillStyle='#1d1028';q.beginPath();q.ellipse(x,214,10,6,-.2,0,7);q.fill();q.fillStyle='#d0586c';q.beginPath();q.ellipse(x,213,8.5,4.5,-.2,0,7);q.fill();disc(x+4,211,3,'#f8d0c8');disc(x-3,213,2.5,'#5a1c3a')}
 disc(46,226,10,'#1d1028');disc(46,226,8.5,'#2e8a86');for(let i=-6;i<=6;i+=3){R(40+i*.4,226+i,12,1,'#6ad0b8',q)}for(let x=54;x<86;x++)R(x,233+Math.sin(x*.3)*2,1,1,'#4ab0a0',q);
 /* occlusion : ombres sous les meubles et dans les coins */
 const soft=(x,y,rx,ry,a)=>{q.save();q.translate(x,y);q.scale(1,ry/rx);const gr=q.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,`rgba(10,0,24,${a})`);gr.addColorStop(1,'rgba(10,0,24,0)');q.fillStyle=gr;q.fillRect(-rx,-rx,rx*2,rx*2);q.restore()};
 soft(392,214,100,16,.75);soft(283,218,30,7,.7);soft(438,169,52,7,.65);
 grad(0,0,70,H,'rgba(12,0,30,.55)','rgba(12,0,30,0)',true);grad(W-70,0,70,H,'rgba(12,0,30,0)','rgba(12,0,30,.55)',true);
})();
/* abat-jour */
const [shade,sq]=mk(34,24);
for(let y=0;y<18;y++){const w=18+y*.75;const gr=sq.createLinearGradient(17-w/2,0,17+w/2,0);gr.addColorStop(0,'#a8482c');gr.addColorStop(.3,'#f09840');gr.addColorStop(.55,'#ffd478');gr.addColorStop(1,'#b85430');R(17-w/2,y+2,w,1,gr,sq)}
for(let i=-2;i<=2;i++)for(let y=2;y<20;y++)R(17+i*(4+y*.16),y,1,1,'rgba(130,40,30,.35)',sq);
R(8,1,18,2,'#6a2a2c',sq);R(1,19,32,2,'#6a2a2c',sq);for(let x=2;x<33;x+=3)R(x,21,1,2,'#f0b050',sq);
/* liseré de lumière sur les silhouettes */
const rimCache=new Map();
function rim(img,col,dx,dy){let m=rimCache.get(img);if(!m)rimCache.set(img,m=new Map());const k=col+dx+dy;if(!m.has(k)){const[c,x]=mk(img.width,img.height);x.drawImage(img,0,0);x.globalCompositeOperation='destination-out';x.drawImage(img,-dx,-dy);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);m.set(k,c)}return m.get(k)}
function glow(q,x,y,r,col,a){const gr=q.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');q.globalAlpha=clamp(a);q.fillStyle=gr;q.fillRect(x-r,y-r,r*2,r*2);q.globalAlpha=1}
const shadow=(x,y,r)=>{g.fillStyle='rgba(12,4,24,.45)';g.beginPath();g.ellipse(x,y,r,r*.24,0,0,7);g.fill()};
const LINES=[[1.2,5,'Narrateur','Minuit. Demain, c\'est le grand examen.'],[5.4,8.3,'Dormeur','Mmh... j\'ai rien révisé...'],[8.6,11,'Spectre','Zéro... zéro sur vingt !'],[14,17.6,nom,'Pas touche à mon humain.']];
const dust=[...Array(60)].map(()=>[rnd()*W,rnd()*H,rnd()*6]);
function draw(t){
 const night=ease((t-6)/4),gx=lerp(-60,376,(t-7.5)/3.5),gy=lerp(60,48,(t-7.5)/3.5)+Math.sin(t*2.2)*5,ga=clamp((t-7.5)/1.5)*.9;
 g.drawImage(room,0,0);
 /* dormeur */
 const tw=night*Math.sin(t*13)*1.6,br=Math.round(Math.sin(t*1.8));
 g.drawImage(pillow,314,128);g.drawImage(head,Math.round(328+tw),116);
 const hx=Math.round(328+tw);
 if(t>9.3){R(hx+13,139,6,2,'#2a1020');R(hx+27,139,6,2,'#2a1020');R(hx+12,134,7,2,'#4a2420');R(hx+28,134,7,2,'#4a2420');R(hx+19,148,8,5,'#5a1828');R(hx+40,126+(t*14)%12,2,4,'#9ae0ff')}
 else{R(hx+13,140,6,1,'#2a1020');R(hx+27,140,6,1,'#2a1020');R(hx+14,141,4,1,'#2a1020');R(hx+28,141,4,1,'#2a1020');R(hx+20,149,6,1,'#8a3a40')}
 g.drawImage(quilt,322,138-br,148,66+br);
 /* chat */
 shadow(130,231,36);
 let cx=130,cy=232;
 if(t<11){const s=Math.sin(t*1.8)>0?1:0;g.drawImage(catSleep,97,176-s,66,56+s)}
 else{const j=Math.sin(clamp((t-11)/.55)*Math.PI)*24,k=(t-13.2)/.9;cx=lerp(130,238,k);if(k>0&&k<1)cy=232;
  const hop=k>0&&k<1?Math.sin(clamp(k)*Math.PI)*34:0;shadow(cx,231,28);
  g.drawImage(Math.sin(t*2.1)>.97?BLINK:SIT,Math.round(cx-31),Math.round(cy-69-j-hop));
  if(t<12.6){R(cx-3,cy-96-j,6,13,'#1d1028');R(cx-2,cy-95-j,4,8,'#ffe066');R(cx-2,cy-85-j,4,3,'#ffe066')}}
 /* copies */
 if(t>7){for(let i=0;i<10;i++){const a=t*.8+i*.63,p=ease((t-7-i*.18)/2.5),x=lerp(-20,378+Math.cos(a)*(70+i*4),p),y=lerp(40+i*9,94+Math.sin(a*1.3)*44,p),ws=Math.cos(t*2.4+i);
  g.save();g.translate(x,y);g.rotate(Math.sin(a*2)*.4);g.scale(Math.abs(ws)*.7+.3,1);R(-9,-12,18,24,'#1d1028');R(-8,-11,16,22,ws>0?'#f6f1e4':'#c8c0d0');for(let k=0;k<4;k++)R(-6,-7+k*4,12-(k%2)*3,1,'#8a86a8');g.fillStyle='#e0303c';g.font='bold 10px monospace';g.fillText('0',0,9);g.restore()}}
 /* lumière */
 const flick=night>.3&&Math.sin(t*19)+Math.sin(t*31)>1.1?.45:1;
 l.globalCompositeOperation='source-over';R(0,0,W,H,night>.5?'#564c94':'#6c68ae',l);
 l.globalCompositeOperation='lighter';
 glow(l,284,146,175,'#d8843a',flick);glow(l,200,230,140,'#5a2468',.7);glow(l,440,70,130,'#1c5a68',.8);glow(l,284,146,60,'#ffc070',flick*.8);glow(l,100,70,110,'#3a5ab0',.8);
 l.fillStyle='rgba(70,110,200,.28)';l.beginPath();l.moveTo(50,108);l.lineTo(136,108);l.lineTo(250,262);l.lineTo(96,262);l.fill();
 if(ga)glow(l,gx+48,gy+60,130,'#1f8a7a',ga);
 if(t>11)glow(l,cx,cy-35,55,'#806040',.8);
 g.globalCompositeOperation='multiply';g.drawImage(lc,0,0);g.globalCompositeOperation='source-over';
 /* spectre et halos, au-dessus de l'ombre */
 if(ga){g.globalAlpha=ga;const s=1+Math.sin(t*3)*.02;g.drawImage(ghostF[(t*7|0)%4],Math.round(gx),Math.round(gy),96*s,112*s);g.globalAlpha=1}
 g.globalCompositeOperation='lighter';
 glow(g,284,146,34,'#ffb050',.55*flick);g.globalCompositeOperation='source-over';g.globalAlpha=flick<1?.75:1;g.drawImage(shade,267,133);g.globalAlpha=1;g.globalCompositeOperation='lighter';glow(g,284,146,16,'#fff0c0',.7*flick);
 if(ga){glow(g,gx+48,gy+48,82,'#1a7a6a',ga*.45);for(const e of[35,61])glow(g,gx+e,gy+42,9,'#ff3050',ga*(.8+Math.sin(t*8)*.2))
  for(let i=0;i<18;i++){const p=(t*.7+i*.137)%1;R(gx+48+Math.sin(i*5+t)*34*(1+p)-p*30,gy+80+p*50,2,2,`rgba(130,255,220,${(1-p)*ga})`)}}
 const sp=t<11?catSleep:SIT,kx=t<11?97:Math.round(cx-31),ky=t<11?176:Math.round(cy-69-Math.sin(clamp((t-11)/.55)*Math.PI)*24-((t>13.2&&t<14.1)?Math.sin((t-13.2)/.9*Math.PI)*34:0));
 const kw=sp.width,kh=sp.height;
 g.globalAlpha=.5*flick;g.drawImage(rim(sp,'#ffa040',1,0),kx,ky,kw,kh);g.globalAlpha=.55;g.drawImage(rim(sp,'#4a78ff',-1,-1),kx,ky,kw,kh);
 g.globalAlpha=.35;g.drawImage(rim(head,'#ff9840',-1,0),hx,116);g.drawImage(rim(quilt,'#ff9048',-1,-1),322,138-br,148,66+br);
 if(ga){g.globalAlpha=ga*.45;g.drawImage(rim(quilt,'#30ffc0',0,-1),322,138-br,148,66+br);g.drawImage(rim(sp,'#30e0b0',1,-1),kx,ky,kw,kh)}
 g.globalAlpha=1;
 for(let i=0;i<9;i++){const x=178+i*15,y=20+Math.sin((x-172)/128*Math.PI*3)**2*7,c=['#ffc050','#ff6080','#60e0d0','#a080ff'][i%4],a=.7+.3*Math.sin(t*3+i*1.7);glow(g,x,y+2,11,c,a*.55);R(x-1,y,3,4,c);R(x,y+1,1,1,'#fff')}
 for(const[x,y,ph]of dust){const px=(x+Math.sin(t*.4+ph)*14+t*3)%W,py=(y-t*5+H*40)%H;R(px,py,1,1,`rgba(255,225,190,${.18+.18*Math.sin(t*2+ph)})`)}
 g.globalCompositeOperation='source-over';
 if(t<8.5)for(let i=0;i<3;i++){const p=(t*.35+i/3)%1;g.fillStyle=`rgba(210,220,255,${1-p})`;g.font=`bold ${8+p*7|0}px monospace`;g.fillText('z',368+p*26,122-p*40)}
}
function frame(t){
 draw(t);
 /* caméra */
 let z=1,fx=240,fy=135,a,b;
 const keys=[[0,1.55,140,180],[3.5,1.15,230,150],[5,1.6,365,150],[7.5,1,240,135],[10.6,1,240,135],[11.1,1.8,135,196],[13,1.6,150,192],[14.2,1.2,270,140],[30,1.3,290,135]];
 for(let i=0;i<keys.length-1;i++)if(t>=keys[i][0]&&t<keys[i+1][0]){a=keys[i];b=keys[i+1];const k=(t-a[0])/(b[0]-a[0]);z=lerp(a[1],b[1],k);fx=lerp(a[2],b[2],k);fy=lerp(a[3],b[3],k)}
 const sw=W/z,sh=H/z,sh_=t>10.8&&t<11.8?Math.sin(t*70)*3:0;
 const sx=clamp(fx-sw/2+sh_,0,W-sw),sy=clamp(fy-sh/2,0,H-sh);
 O.imageSmoothingEnabled=false;O.drawImage(sc,sx,sy,sw,sh,0,0,W,H);
 /* halo et flou de profondeur en haut et en bas */
 bg.drawImage(out,0,0,W/4,H/4);O.imageSmoothingEnabled=true;
 O.globalCompositeOperation='lighter';O.globalAlpha=.16;O.filter='blur(5px) brightness(1.1)';O.drawImage(bc,0,0,W,H);O.filter='none';O.globalAlpha=1;O.globalCompositeOperation='source-over';
 for(const[y0,h]of[[0,34],[H-38,38]])for(let i=0;i<4;i++){const yy=y0?y0+i*h/4:(3-i)*h/4;O.globalAlpha=.22*(i+1);O.filter='blur(2px)';O.drawImage(out,0,yy,W,h/4,0,yy,W,h/4)}
 O.filter='none';O.globalAlpha=1;
 glow(O,240,135,330,'rgba(0,0,0,0)',1);
 {const px=-(sx+sw/2-240)*.35;O.save();O.filter='blur(3px)';
  O.fillStyle='#0c0620';for(let i=0;i<13;i++){const a=-2.6+i*.22+Math.sin(t*.8+i)*.03;O.save();O.translate(8+px,268);O.rotate(a+1.57);O.beginPath();O.ellipse(0,-34-(i%3)*12,7,26,0,0,7);O.fill();O.restore()}
  O.beginPath();O.ellipse(478+px,276,62,34,0,0,7);O.fill();O.fillRect(452+px,226,13,50);O.beginPath();O.arc(458+px,226,10,0,7);O.fill();O.restore();}
 O.globalCompositeOperation='soft-light';{const gr=O.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2060c0');gr.addColorStop(.5,'#805080');gr.addColorStop(1,'#ff9030');O.fillStyle=gr;O.globalAlpha=.55;O.fillRect(0,0,W,H);O.globalAlpha=1}O.globalCompositeOperation='source-over';
 const v=O.createRadialGradient(240,135,120,240,135,300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(4,0,16,.72)');O.fillStyle=v;O.fillRect(0,0,W,H);
 const bar=Math.round(lerp(135,16,t/1.2));R(0,0,W,bar,'#05040c',O);R(0,H-bar,W,bar,'#05040c',O);
 for(const[a_,b_,who,s]of LINES)if(t>=a_&&t<b_){R(40,6,400,46,'#c9a45c',O);R(42,8,396,42,'#f4e9c8',O);R(44,10,392,38,'rgba(20,14,44,.96)',O);O.font='bold 11px monospace';O.fillStyle='#ffcf6e';O.fillText(who,54,24);O.font='12px monospace';O.fillStyle='#fff';O.fillText(s.slice(0,Math.floor((t-a_)*30)),54,40)}
 if(t>8&&t<18){const s=lerp(1,.55,(t-9.5)/6);O.font='bold 10px monospace';O.fillStyle='#e4dcff';O.fillText('SOMMEIL',312,248);R(362,239,106,12,'#c9a45c',O);R(364,241,102,8,'#140e2c',O);R(365,242,100*s,6,s>.7?'#6fd6ff':'#ff9a5a',O);R(365,242,100*s,2,'rgba(255,255,255,.45)',O)}
 if(t>18){O.globalAlpha=ease(t-18);R(0,0,W,H,'#07051a',O);O.globalAlpha=1}
 if(t>19){O.globalAlpha=ease(t-19);O.textAlign='center';glow(O,240,200,110,'#14584c',.8);O.drawImage(ghostF[(t*7|0)%4],216,160,48,56);O.fillStyle='#a996e0';O.font='14px serif';O.fillText('— MONDE 1 —',240,90);O.font='bold 28px serif';O.fillStyle='#1d1028';O.fillText('Le cauchemar de l\'examen',242,126);O.fillStyle='#f4e9c8';O.fillText('Le cauchemar de l\'examen',240,124);O.textAlign='left';O.globalAlpha=1}
}
/* Les bruitages du film, calés sur ses images : [instant, son] */
const sons=[[.4,'ronfle'],[1.2,'parole'],[2.8,'ronfle'],[5.4,'parole'],[5.9,'ronfle'],[7,'encre'],[7.5,'spectre_apparait'],[8,'boss'],[8.6,'parole'],[9.3,'dormeur_touche'],[10,'dormeur_touche'],[11,'miaou'],[11.1,'vague'],[13.2,'special_choc'],[14,'parole'],[14.2,'impact'],[19,'ultime_choc']];
return { canvas: out, duree: 21, dessiner: frame, sons };
};
