s=open('index.html').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)

# palettes à décalage de teinte
rep("const FUR=['#5a2418','#8f3f1c','#c4671f','#e8902e','#fbb74e','#ffdc8a']","const FUR=['#3a1230','#64202a','#943c1c','#c4621c','#e88a28','#f9b33e','#ffd56c','#fff0b0']")
rep("CRM=['#8d7468','#c4a996','#ead6bd','#fff0d8','#fffaf0']","CRM=['#5a4468','#8c6e80','#bf9c96','#e2c4ac','#fbe4c4','#fff6e2','#ffffff']")
rep("const SKIN=['#7a4038','#b06a54','#dc9674','#f4bc94','#ffdab4'],HAIR=['#160c14','#2c1a22','#4a2c2c','#6e4434']","const SKIN=['#48203c','#7a3a40','#ae5e4c','#d88a66','#f2b286','#ffd4a8','#ffeccc'],HAIR=['#0c0814','#1c0e22','#321a28','#52282a','#7a4230','#a4663a']")
rep("const BL=['#141a46','#202c6a','#2f4590','#4466b4','#6a92d2','#9cc0ea']","const BL=['#0c0a30','#161650','#1e2c74','#264a98','#306cb4','#4a94cc','#7cc0dc','#bce8e8']")
rep("const GH=['#1d4a5c','#2f7a84','#52b4ac','#8fe4cf','#d4fff0']","const GH=['#0c1640','#14305c','#1c5474','#2a7e88','#44ac9c','#74d4b0','#b0f2c8','#eafff0']")

# détails du décor
details = r"""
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
"""
rep("function glow(q,x,y,r,col,a)", details+"function glow(q,x,y,r,col,a)")

# lumière plus colorée
rep("night>.5?'#514a80':'#66639a'","night>.5?'#3c3478':'#4e4c92'")
rep("glow(l,284,146,150,'#c8853a',flick);","glow(l,284,146,175,'#d8843a',flick);glow(l,200,230,140,'#5a2468',.7);glow(l,440,70,130,'#1c5a68',.8);")

# liserés, abat-jour, guirlande
rep("R(274,139,20,13,flick<1?'#a86a30':'#ffd890');","g.globalCompositeOperation='source-over';g.globalAlpha=flick<1?.75:1;g.drawImage(shade,267,133);g.globalAlpha=1;g.globalCompositeOperation='lighter';")
rep(" for(const[x,y,ph]of dust)", """ const sp=t<11?catSleep:SIT,kx=t<11?97:Math.round(cx-31),ky=t<11?192:Math.round(cy-69-Math.sin(clamp((t-11)/.55)*Math.PI)*24-((t>13.2&&t<14.1)?Math.sin((t-13.2)/.9*Math.PI)*34:0));
 const kw=t<11?66:sp.width,kh=t<11?40:sp.height;
 g.globalAlpha=.5*flick;g.drawImage(rim(sp,'#ffa040',1,0),kx,ky,kw,kh);g.globalAlpha=.55;g.drawImage(rim(sp,'#4a78ff',-1,-1),kx,ky,kw,kh);
 g.globalAlpha=.35;g.drawImage(rim(head,'#ff9840',-1,0),hx,116);g.drawImage(rim(quilt,'#ff9048',-1,-1),322,138-br,148,66+br);
 if(ga){g.globalAlpha=ga*.45;g.drawImage(rim(quilt,'#30ffc0',0,-1),322,138-br,148,66+br);g.drawImage(rim(sp,'#30e0b0',1,-1),kx,ky,kw,kh)}
 g.globalAlpha=1;
 for(let i=0;i<9;i++){const x=178+i*15,y=20+Math.sin((x-172)/128*Math.PI*3)**2*7,c=['#ffc050','#ff6080','#60e0d0','#a080ff'][i%4],a=.7+.3*Math.sin(t*3+i*1.7);glow(g,x,y+2,11,c,a*.55);R(x-1,y,3,4,c);R(x,y+1,1,1,'#fff')}
 for(const[x,y,ph]of dust)""")

# avant-plan flou et étalonnage
rep(" const v=O.createRadialGradient(240,135,120,240,135,300);", """ {const px=-(sx+sw/2-240)*.35;O.save();O.filter='blur(3px)';
  O.fillStyle='#0c0620';for(let i=0;i<13;i++){const a=-2.6+i*.22+Math.sin(t*.8+i)*.03;O.save();O.translate(8+px,268);O.rotate(a+1.57);O.beginPath();O.ellipse(0,-34-(i%3)*12,7,26,0,0,7);O.fill();O.restore()}
  O.beginPath();O.ellipse(478+px,276,62,34,0,0,7);O.fill();O.fillRect(452+px,226,13,50);O.beginPath();O.arc(458+px,226,10,0,7);O.fill();O.restore();}
 O.globalCompositeOperation='soft-light';{const gr=O.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2060c0');gr.addColorStop(.5,'#805080');gr.addColorStop(1,'#ff9030');O.fillStyle=gr;O.globalAlpha=.55;O.fillRect(0,0,W,H);O.globalAlpha=1}O.globalCompositeOperation='source-over';
 const v=O.createRadialGradient(240,135,120,240,135,300);""")
open('index.html','w').write(s)
