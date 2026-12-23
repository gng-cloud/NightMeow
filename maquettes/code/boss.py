import base64
from playwright.sync_api import sync_playwright
src=open('index.html').read()
head=src[src.index('<script>')+8:src.index('/* décor pré-dessiné */')]
js=head+r"""
const BW=640,BH=360;out.width=BW;out.height=BH;const q=O;q.imageSmoothingEnabled=false;seed=11;
const disc=(x,y,rx,ry,c,a=q)=>{a.fillStyle=c;a.beginPath();a.ellipse(x,y,rx,ry,0,0,7);a.fill()};
function glow(a,x,y,r,col,al=1){const gr=a.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');a.globalAlpha=al;a.fillStyle=gr;a.fillRect(x-r,y-r,r*2,r*2);a.globalAlpha=1}
const bgd=q.createRadialGradient(320,190,60,320,190,390);bgd.addColorStop(0,'#2c2270');bgd.addColorStop(1,'#07041a');q.fillStyle=bgd;q.fillRect(0,0,BW,BH);
for(let i=0;i<300;i++)R(rnd()*BW,rnd()*BH,1,1,rnd()>.8?'#fff':'#6a78c8',q);
R(20,336,600,14,'#1c0e2c',q);
/* mur du fond avec papier peint */
R(20,28,600,76,'#4a3a78',q);for(let x=26;x<616;x+=16){R(x,28,5,70,'#554286',q);for(let y=36;y<94;y+=14){R(x+10,y,1,3,'#8a70b0',q);R(x+9,y+1,3,1,'#8a70b0',q)}}
R(20,28,600,4,'#b07868',q);R(20,98,600,6,'#6a3450',q);R(20,98,600,1,'#c08880',q);
/* parquet chaud */
const T=['#7a4a3c','#704234','#855242','#683c32'];
for(let y=104,r=0;y<336;y+=12,r++){for(let x=20-(r%4)*19;x<620;x+=76){const a=Math.max(x,20),w=Math.min(x+76,620)-a;if(w<=0)continue;const h=Math.min(12,336-y);R(a,y,w,h,T[rnd()*4|0],q);R(a,y,1,h,'#3a1c24',q);for(let i=0;i<5;i++)R(a+rnd()*w,y+2+rnd()*8,3+rnd()*9,1,'rgba(40,8,20,.22)',q)}R(20,y,600,1,'#3a1c24',q)}
for(const x of[20,617])R(x,28,3,308,'#2c1430',q);
const shade2=(x,y,rx)=>disc(x,y,rx,rx*.2,'rgba(16,0,26,.45)');
/* fenêtres à rideaux, de chaque côté du lit */
for(const x of[190]){R(x,36,60,52,'#8a5a60',q);R(x+4,40,52,44,'#16246a',q);for(let i=0;i<14;i++)R(x+5+rnd()*49,41+rnd()*40,1,1,'#cfe0ff',q);R(x+29,40,3,44,'#8a5a60',q);R(x+4,61,52,2,'#8a5a60',q);for(const cx of[x-9,x+57])for(let i=0;i<12;i++)R(cx+i,34,1,60,i%4<2?'#b04a6c':'#7e2f58',q);R(x-12,32,84,3,'#c89858',q)}
disc(235,51,7,7,'#fff3c8');
/* cadres */
for(const[x,c,y0]of[[292,'#e8902e',38],[318,'#4ab0a0',56]]){R(x,y0,24,28,'#2a1430',q);R(x+2,y0+2,20,24,'#e8d8b8',q);R(x+7,y0+12,10,9,c,q);R(x+7,y0+9,3,3,c,q);R(x+14,y0+9,3,3,c,q)}
/* armoire */
shade2(70,151,44);R(32,48,76,102,'#3a1c24',q);R(35,52,70,94,'#8a5444',q);R(69,52,2,94,'#3a1c24',q);for(const x of[40,75]){R(x,58,25,36,'#9a6250',q);R(x,100,25,40,'#9a6250',q);R(x,58,25,1,'#c08468',q);R(x,100,25,1,'#c08468',q)}R(63,96,4,8,'#e0b060',q);R(73,96,4,8,'#e0b060',q);R(30,45,80,6,'#b07050',q);
/* bibliothèque */
shade2(575,146,42);R(540,50,70,96,'#3a1c24',q);const bk=['#c04a54','#3f8a7a','#d8a040','#5a6ac0','#8a4a9a','#e0d0b0'];for(let r=0;r<3;r++){const y=56+r*30;R(544,y,62,26,'#5a3034',q);let x=546;while(x<600){const w=3+rnd()*4|0,h=14+rnd()*10|0;R(x,y+26-h,w,h,bk[rnd()*6|0],q);R(x,y+26-h,1,h,'rgba(255,255,255,.3)',q);x+=w+1}R(542,y+26,66,3,'#b07050',q)}
/* grand tapis */
q.save();q.translate(352,224);q.rotate(-.16);q.translate(-320,-200);
disc(320,200,150,66,'#d8a058');disc(320,200,145,63,'#6a2a58');disc(320,200,126,52,'#a84a6a');disc(320,200,104,42,'#d8a058');disc(320,200,100,40,'#7a3060');
for(let i=0;i<44;i++){const an=i/44*6.283;R(320+Math.cos(an)*135-1,200+Math.sin(an)*58-1,3,3,['#f0c070','#4ab0a0','#e06878'][i%3],q)}
q.restore();
/* grand lit à droite, une table de chevet */
q.save();q.translate(122,0);
disc(320,184,52,12,'rgba(16,0,26,.5)');R(276,66,88,32,'#3a1c24',q);R(279,69,82,28,'#8a5040',q);R(279,69,82,3,'#c08060',q);R(274,92,92,94,'#3a1c24',q);R(278,94,84,86,'#e8e0f0',q);
q.drawImage(pillow,292,96,56,27);q.drawImage(head,301,95,38,35);R(312,112,6,1,'#2a1020',q);R(324,112,6,1,'#2a1020',q);q.drawImage(quilt,276,115,89,66);R(276,180,88,8,'#8a5040',q);
q.restore();
for(const x of[362]){shade2(x+13,130,18);R(x,100,26,28,'#6a3c38',q);R(x,100,26,5,'#b07850',q);R(x+4,110,18,7,'#8a5444',q);R(x+11,113,4,2,'#e0b060',q);R(x+12,90,2,10,'#c89858',q);for(let i=0;i<10;i++)R(x+8-i*.5,82+i,10+i,1,i<2?'#ffe0a0':'#ffb860',q)}
/* bureau */
q.save();q.translate(-352,-154);
shade2(566,296,40);R(532,262,70,20,'#b87850',q);R(532,262,70,2,'#e0a870',q);R(532,282,70,5,'#6a3c38',q);R(536,287,4,12,'#3a1c24',q);R(594,287,4,12,'#3a1c24',q);R(540,265,18,12,'#f6f1e4',q);q.fillStyle='#e0303c';q.font='bold 9px monospace';q.fillText('0',546,275);R(566,266,20,4,'#5a6ac0',q);R(568,270,18,4,'#c04a54',q);R(590,258,3,10,'#c89858',q);R(586,254,11,5,'#4ab0a0',q);
q.restore();
/* coffre à jouets, pouf, panier, arbre à chat, chaise */
q.save();q.translate(468,12);shade2(76,297,34);R(48,268,56,28,'#3a1c24',q);R(50,276,52,18,'#3f8a7a',q);R(50,270,52,7,'#6ac0a8',q);R(73,276,6,6,'#e0b060',q);disc(60,265,5,5,'#e06878');disc(92,266,6,5,'#f0c070');q.restore();
shade2(166,276,20);disc(166,266,19,13,'#2a1030');disc(166,265,17,11,'#c8607a');disc(160,260,7,4,'#e890a0');
q.save();q.translate(-440,-70);shade2(470,285,16);R(456,258,28,26,'#c89858',q);for(let y=262;y<284;y+=5)R(456,y,28,1,'#8a5a38',q);disc(466,257,9,5,'#e8e0f0');disc(477,256,7,5,'#6a92d2');q.restore();
q.save();q.translate(8,86);shade2(100,200,20);R(86,192,30,8,'#a86848',q);R(97,164,8,30,'#d8b888',q);for(let y=167;y<194;y+=4)R(97,y,8,1,'#8a6a48',q);R(84,158,34,8,'#a86848',q);disc(120,178,3,3,'#e06878');R(119,166,1,10,'#e8e0f0',q);q.restore();
q.save();q.translate(-312,-136);shade2(528,312,12);R(520,292,16,5,'#8a5444',q);R(518,300,20,7,'#a86848',q);R(520,307,3,7,'#3a1c24',q);R(533,307,3,7,'#3a1c24',q);q.restore();
/* petits objets */
for(const x of[446,460]){disc(x,200,7,4,'#2a1030');disc(x,199,6,3,'#d0586c');disc(x+3,198,2,2,'#f8d0c8')}
for(const[x,y]of[[520,228],[505,296],[488,190],[150,150],[210,318]]){q.save();q.translate(x,y);q.rotate(rnd()*6);R(-4,-5,8,10,'#f0ecf8',q);R(-3,-2,5,1,'#7a70a0',q);R(-2,1,3,2,'#e0303c',q);q.restore()}
const candles=[[375,86]];
const [mc,m]=mk(BW,BH);R(0,0,BW,BH,'#9c92d0',m);m.globalCompositeOperation='lighter';
for(const[x,y]of candles)glow(m,x,y,90,'#c87830',.9);glow(m,420,190,150,'#8a6050',.8);glow(m,220,120,170,'#3048a0',.9);
q.globalCompositeOperation='multiply';q.drawImage(mc,0,0);q.globalCompositeOperation='source-over';
function ghost(x,y,f){disc(x,y+19,10,3,'rgba(10,0,24,.45)');q.globalCompositeOperation='lighter';glow(q,x,y,24,'#1a7a6a',.7);q.globalCompositeOperation='source-over';q.drawImage(ghostF[f],x-12,y-14,24,28);for(const e of[-3,3])glow(q,x+e,y-3,3,'#ff3050',.9)}
{const glowA=glow;
{
function sglow(x,y,r,col,al=1){q.globalCompositeOperation='lighter';glowA(q,x,y,r,col,al);q.globalCompositeOperation='source-over'}
const eye=(x,y,c,r=3)=>{disc(x,y,r+1,r+2,'#0a0614');disc(x,y,r*.6,r,c);R(x-1,y-2,1,1,'#fff',q);sglow(x,y,r*4,c,.7)};
const PAPER=['#4a4478','#7a74a8','#b4aed4','#e4e0f4','#fffdf6'];
const INK=['#0a0424','#160c4a','#2a1c80','#4a38b8','#8070e8','#c0b4ff'];
const WOOD=['#3a1420','#6a2c28','#9a5030','#c87c40','#f0b060','#ffe0a0'];
const RED=['#2a0418','#5a0c28','#94182e','#cc3438','#f06850','#ffb090'];
const NIGHT=['#0c0820','#1c1440','#30245c','#4c3c80','#7460a8'];
function shadow(x,r){disc(x,176,r,r*.22,'rgba(0,0,0,.55)')}
/* 1 Copie hantée */
function sheetGhost(x,y){sglow(x,y,48,'#404890',.8);
 const c=sculpt(70,84,[P([[14,8],[56,4],[62,56],[54,74],[46,64],[38,80],[30,66],[20,76],[10,58]],PAPER,.78),E(35,30,24,26,PAPER),P([[44,4],[56,4],[57,18]],PAPER,.35),
  E(9,44,5,14,PAPER,{a:.9}),E(63,40,5,14,PAPER,{a:-.9})],'#1a1238');
 q.drawImage(c,x-35,y-42);for(let i=0;i<4;i++)R(x-18,y+6+i*6,34-(i%2)*9,1,'#8a84b8',q);
 eye(x-10,y-12,'#ff3050',4);eye(x+10,y-13,'#ff3050',4);disc(x,y,6,4,'#0a0614');
 q.font='bold 16px monospace';q.fillStyle='#e0303c';q.fillText('0',x+9,y+28);q.strokeStyle='#e0303c';q.lineWidth=1.5;q.beginPath();q.arc(x+13.5,y+22,10,0,7);q.stroke()}
/* 2 Stylo rouge */
function penGhost(x,y){sglow(x,y,46,'#801830',.8);q.save();q.translate(x,y);q.rotate(.22);
 const c=sculpt(44,100,[E(22,44,11,34,RED),E(22,14,13,9,RED),E(22,10,9,8,RED),P([[13,74],[31,74],[24,93],[20,93]],['#4a4478','#8a84b0','#d0cce8','#fff'],.7),P([[20,91],[24,91],[22,99]],INK,.3),
  P([[31,8],[36,10],[37,44],[33,44]],['#6a5020','#c89830','#ffe080'],.7),E(8,52,4,12,RED,{a:.7}),E(37,56,4,12,RED,{a:-.7})],'#1c0410');
 q.drawImage(c,-22,-50);eye(-5,-14,'#ffe040',3);eye(6,-14,'#ffe040',3);R(-6,-3,12,2,'#14040c',q);R(-3,-1,2,2,'#fff',q);q.restore();
 for(const[dx,dy,r]of[[-24,32,3],[-32,44,2],[-17,46,1.5]]){disc(x+dx,y+dy,r,r,'#e0303c');sglow(x+dx,y+dy,8,'#ff3040',.8)}}
/* 3 Réveil */
function clockGhost(x,y){sglow(x,y,46,'#907020',.8);
 const c=sculpt(76,80,[E(15,14,12,10,WOOD,{a:-.6}),E(61,14,12,10,WOOD,{a:.6}),E(38,40,29,29,WOOD),E(38,40,22,22,['#8a84b0','#c4c0e0','#ecEafa','#ffffff']),E(22,71,5,8,WOOD,{a:.5}),E(54,71,5,8,WOOD,{a:-.5}),E(38,8,4,5,WOOD)],'#240c14');
 q.drawImage(c,x-38,y-40);for(let i=0;i<12;i++)R(x+Math.cos(i*.524)*18,y+Math.sin(i*.524)*18,2,2,'#3a2a50',q);
 eye(x-8,y-5,'#40e0ff',4);eye(x+8,y-5,'#40e0ff',4);q.strokeStyle='#2a1830';q.lineWidth=2;q.beginPath();q.moveTo(x-11,y+11);for(let i=1;i<=6;i++)q.lineTo(x-11+i*3.7,y+11+(i%2)*4);q.stroke();
 q.strokeStyle='#ffd060';q.lineWidth=1;for(const d of[-1,1])for(const r of[38,43]){q.beginPath();q.arc(x,y,r,d<0?3.5:5.4,d<0?4.0:5.9);q.stroke()}}
/* 4 Pile de manuels */
function bookGhost(x,y){sglow(x,y+6,54,'#206858',.7);
 const cols=[['#10302c','#1c5448','#2e8068','#4ab08c','#90e0b8'],['#2a0c20','#581838','#8a2c50','#c04c68','#f08890'],['#10163c','#1c2a6c','#2c48a0','#4874cc','#88b0f0'],['#3a1c10','#6c3a18','#a86420','#dc9a30','#ffd070']];
 [[-28,24,58,17],[-33,8,62,17],[-24,-9,54,18],[-29,-30,58,22]].forEach(([dx,dy,w,h],i)=>{const C=cols[i];R(x+dx-1,y+dy-1,w+2,h+2,'#0a0614',q);R(x+dx,y+dy,w,h,C[2],q);R(x+dx,y+dy,w,2,C[4],q);R(x+dx,y+dy+2,w,2,C[3],q);R(x+dx,y+dy+h-3,w,3,C[1],q);R(x+dx+w-9,y+dy+2,7,h-4,'#ece4d0',q);for(let k=4;k<h-4;k+=3)R(x+dx+w-9,y+dy+k,7,1,'#a89c90',q);R(x+dx+6,y+dy+2,2,h-4,C[4],q)});
 eye(x-12,y-18,'#80ff90',4);eye(x+8,y-18,'#80ff90',4);R(x-16,y-27,10,2,'#0a0614',q);R(x+5,y-27,10,2,'#0a0614',q);
 for(const d of[-1,1]){const c=sculpt(22,26,[E(11,13,9,11,cols[0])],'#0a0614');q.drawImage(c,x+d*33-11,y+4)}}
/* boss : le Professeur */
function profGhost(x,y){sglow(x,y,96,'#5030a0',.9);
 const c=sculpt(150,150,[E(75,88,46,44,NIGHT),...[0,1,2,3,4,5].map(i=>E(36+i*16,126+(i%2)*6,9,18-Math.abs(i-2.5)*2,NIGHT)),E(30,88,11,30,NIGHT,{a:.8}),E(120,88,11,30,NIGHT,{a:-.8}),E(75,48,30,30,['#10303c','#1c5868','#2c8c88','#58c4a8','#a8f0cc','#eafff0']),
  P([[30,24],[75,6],[120,24],[75,40]],NIGHT,.55),E(75,27,22,10,NIGHT)],'#06030f');
 q.drawImage(c,x-75,y-75);R(x+34,y-51,2,26,'#e0b040',q);disc(x+35,y-23,4,5,'#e0b040');
 for(const d of[-1,1]){eye(x+d*13,y-28,'#ff3050',5);q.strokeStyle='#e8c060';q.lineWidth=2;q.beginPath();q.arc(x+d*13,y-28,11,0,7);q.stroke()}R(x-2,y-29,4,2,'#e8c060',q);
 disc(x,y-11,11,6,'#06030f');for(let i=0;i<4;i++)R(x-9+i*5,y-16,3,3,'#fff',q);
 q.fillStyle='#e0303c';q.beginPath();q.moveTo(x-6,y+1);q.lineTo(x+6,y+1);q.lineTo(x+9,y+34);q.lineTo(x,y+46);q.lineTo(x-9,y+34);q.fill();
 q.save();q.translate(x-60,y+22);q.rotate(-.7);R(-3,-44,6,62,'#d8b070',q);R(-3,-44,2,62,'#ffe0a0',q);q.restore()}

function put(f,x,y,k){disc(x,y+48*k,30*k,7*k,'rgba(10,0,24,.5)');q.save();q.translate(x,y);q.scale(k,k);f(0,0);q.restore()}
put(profGhost,205,168,1.12);
put(sheetGhost,330,262,.42);put(sheetGhost,110,270,.42);put(penGhost,500,150,.42);put(clockGhost,370,306,.42);put(bookGhost,132,214,.52);
}}
const cat=catSit(false);disc(298,251,9,3,'rgba(10,0,24,.55)');q.globalCompositeOperation='lighter';glow(q,298,238,22,'#a06828',.6);q.globalCompositeOperation='source-over';q.imageSmoothingEnabled=false;q.drawImage(cat,285,218,31,35);
q.lineCap='round';for(let i=0;i<3;i++){q.strokeStyle=['#fff6d0','#ffd070','#ff9040'][i];q.lineWidth=2-i*.4;q.beginPath();q.arc(287,232,19+i*4,3.3,4.5);q.stroke()}
q.font='bold 8px monospace';q.fillStyle='#ffe066';q.fillText('24',268,196);
const v=q.createRadialGradient(320,190,200,320,190,400);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(4,0,16,.65)');q.fillStyle=v;q.fillRect(0,0,BW,BH);
const box=(x,y,w,h)=>{R(x,y,w,h,'#c9a45c',q);R(x+1,y+1,w-2,h-2,'#140e2c',q)};
box(8,6,96,18);q.drawImage(cat,10,6,58,66,11,7,14,16);for(let i=0;i<5;i++){const x=30+i*13,c=i<4?'#ff5a78':'#4a3858';disc(x+2.5,13,2.8,2.8,c);disc(x+7.5,13,2.8,2.8,c);q.fillStyle=c;q.beginPath();q.moveTo(x-.3,14);q.lineTo(x+10.3,14);q.lineTo(x+5,20);q.fill()}
box(246,6,150,15);q.font='bold 8px monospace';q.fillStyle='#e4dcff';q.fillText('SOMMEIL',251,16);R(293,10,98,7,'#2a2048',q);R(293,10,70,7,'#6fd6ff',q);
box(548,6,84,15);q.fillStyle='#f4e9c8';q.fillText('MONDE 1 - BOSS',557,16);
box(170,338,300,17);q.fillStyle='#ff8090';q.fillText('LE PROF',178,349);R(232,343,230,7,'#3a1428',q);R(232,343,176,7,'#e8404c',q);box(8,340,100,15);q.fillStyle='#ffcf6e';q.fillText('GRIFFE DE FEU +1',14,350);
"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.set_content('<canvas id="c" width="480" height="270"></canvas><button id="b"></button><script>'+js+'</script>')
    print(errs)
    u=pg.evaluate("(()=>{const[c,x]=mk(1920,1080);x.imageSmoothingEnabled=false;x.drawImage(out,0,0,1920,1080);return c.toDataURL()})()")
    open('apercu-jeu-chat-boss.png','wb').write(base64.b64decode(u.split(',')[1]));b.close()
