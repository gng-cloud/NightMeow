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
ghost(262,214,0);ghost(410,206,2);ghost(398,292,1);ghost(150,190,3);ghost(522,150,0);
for(const[x,y]of[[275,222],[285,227],[424,190],[432,176]]){R(x-2,y-2,5,4,'#fff8e8',q);R(x-1,y-1,3,1,'#e0303c',q);q.globalCompositeOperation='lighter';glow(q,x,y,6,'#ff5060',.7);q.globalCompositeOperation='source-over'}
const cat=catSit(false);disc(298,251,9,3,'rgba(10,0,24,.55)');q.globalCompositeOperation='lighter';glow(q,298,238,22,'#a06828',.6);q.globalCompositeOperation='source-over';q.imageSmoothingEnabled=false;q.drawImage(cat,285,218,31,35);
q.lineCap='round';for(let i=0;i<3;i++){q.strokeStyle=['#fff6d0','#ffd070','#ff9040'][i];q.lineWidth=2-i*.4;q.beginPath();q.arc(287,232,19+i*4,3.3,4.5);q.stroke()}
q.font='bold 8px monospace';q.fillStyle='#ffe066';q.fillText('24',256,192);
const v=q.createRadialGradient(320,190,200,320,190,400);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(4,0,16,.65)');q.fillStyle=v;q.fillRect(0,0,BW,BH);
const box=(x,y,w,h)=>{R(x,y,w,h,'#c9a45c',q);R(x+1,y+1,w-2,h-2,'#140e2c',q)};
box(8,6,96,18);q.drawImage(cat,10,6,58,66,11,7,14,16);for(let i=0;i<5;i++){const x=30+i*13,c=i<4?'#ff5a78':'#4a3858';disc(x+2.5,13,2.8,2.8,c);disc(x+7.5,13,2.8,2.8,c);q.fillStyle=c;q.beginPath();q.moveTo(x-.3,14);q.lineTo(x+10.3,14);q.lineTo(x+5,20);q.fill()}
box(246,6,150,15);q.font='bold 8px monospace';q.fillStyle='#e4dcff';q.fillText('SOMMEIL',251,16);R(293,10,98,7,'#2a2048',q);R(293,10,70,7,'#6fd6ff',q);
box(548,6,84,15);q.fillStyle='#f4e9c8';q.fillText('MONDE 1 - 3/8',557,16);
box(8,340,100,15);q.fillStyle='#ffcf6e';q.fillText('GRIFFE DE FEU +1',14,350);
"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.set_content('<canvas id="c" width="480" height="270"></canvas><button id="b"></button><script>'+js+'</script>')
    print(errs)
    u=pg.evaluate("(()=>{const[c,x]=mk(1920,1080);x.imageSmoothingEnabled=false;x.drawImage(out,0,0,1920,1080);return c.toDataURL()})()")
    open('apercu-jeu-chat-chambre-v2.png','wb').write(base64.b64decode(u.split(',')[1]));b.close()
