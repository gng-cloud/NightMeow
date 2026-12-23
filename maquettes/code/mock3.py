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
R(20,34,600,30,'#3c2a68',q);for(let x=26;x<616;x+=14){R(x,34,5,30,'#47327a',q);R(x+8,44,1,1,'#c89858',q)}R(20,58,600,6,'#5a3050',q);R(20,31,600,3,'#b07868',q);
const T=['#60384c','#573045','#693e50','#4f2c44'];
for(let y=64,r=0;y<336;y+=10,r++){for(let x=20-(r%3)*12;x<620;x+=36){const a=Math.max(x,20),w=Math.min(x+36,620)-a;if(w<=0)continue;const h=Math.min(10,336-y);R(a,y,w,h,T[rnd()*4|0],q);R(a,y,1,h,'#2c1430',q);for(let i=0;i<3;i++)R(a+rnd()*w,y+2+rnd()*7,2+rnd()*5,1,'rgba(20,4,30,.3)',q)}R(20,y,600,1,'#2c1430',q)}
for(const x of[20,617])R(x,31,3,305,'#2c1430',q);
R(272,35,96,26,'#8a5a48',q);R(274,37,92,22,'#1e4a48',q);q.font='bold 8px monospace';q.fillStyle='#d8f0e0';q.fillText('EXAMEN : 0 / 20',284,51);
for(const x of[70,546]){R(x,38,22,26,'#1c0c28',q);R(x+2,40,18,24,'#0a0418',q);glow(q,x+11,54,16,'#8040d0',.8)}
/* lit */
disc(320,204,44,21,'#7a2a58');disc(320,204,39,18,'#a84a6a');disc(320,204,30,13,'#7a2a58');
R(301,176,38,42,'#3a1c24',q);R(301,173,38,7,'#8a5040',q);R(303,180,34,34,'#e8e0f0',q);
q.drawImage(pillow,308,178,24,12);q.drawImage(head,311,178,18,16);q.drawImage(quilt,302,188,37,24);R(301,215,38,4,'#6a3c38',q);
function desk(x,y){disc(x+13,y+18,15,4,'rgba(10,0,24,.45)');R(x+2,y+8,2,10,'#2e1620',q);R(x+22,y+8,2,10,'#2e1620',q);R(x,y,26,9,'#b87850',q);R(x,y,26,1,'#e0a870',q);R(x,y+9,26,2,'#6a3c38',q);R(x+4,y+2,7,5,'#f6f1e4',q);R(x+6,y+3,2,3,'#e0303c',q)}
for(const[x,y]of[[96,104],[180,104],[434,104],[518,104],[96,276],[180,276],[434,276],[518,276]])desk(x,y);
for(let i=0;i<34;i++){const x=30+rnd()*580,y=72+rnd()*255;q.save();q.translate(x,y);q.rotate(rnd()*6);R(-2,-3,5,6,'#d8d0e0',q);R(-1,-1,3,1,'#7a70a0',q);q.restore()}
/* obstacles et décor */
function rug(x,y,w,h,a,b){R(x,y,w,h,a,q);R(x+3,y+3,w-6,h-6,b,q);R(x+6,y+6,w-12,h-12,a,q);for(let i=y+2;i<y+h;i+=4){R(x-3,i,3,1,'#d8a878',q);R(x+w,i,3,1,'#d8a878',q)}for(let i=x+10;i<x+w-10;i+=9)R(i,y+h/2-1,3,3,'#e0b060',q)}
rug(60,168,82,44,'#7a2a58','#2e6a78');rug(498,170,82,44,'#7a2a58','#2e6a78');rug(278,282,86,34,'#3a3080','#a84a6a');
function ink(x,y,r){disc(x,y,r,r*.55,'#07030f');disc(x+r*.8,y+r*.2,r*.45,r*.3,'#07030f');disc(x-r*.7,y-r*.25,r*.4,r*.25,'#07030f');disc(x+r*1.5,y+r*.5,2.5,1.8,'#07030f');disc(x-r*.2,y-r*.15,r*.6,r*.25,'#3a2a90');R(x-r*.4,y-r*.25,4,1,'#b0a8ff',q)}
ink(208,252,18);ink(452,116,15);ink(462,262,11);ink(150,82,10);
function books(x,y,n){disc(x+8,y+4,12,4,'rgba(10,0,24,.5)');const c=['#c04a54','#3f8a7a','#d8a040','#5a6ac0','#8a4a9a'];for(let i=0;i<n;i++){const dx=((i*7)%5)-2;R(x+dx,y-i*4,17,4,c[(i+x)%5],q);R(x+dx,y-i*4,17,1,'rgba(255,255,255,.4)',q);R(x+dx+13,y-i*4+1,3,2,'#f0e8d0',q)}}
books(188,150,5);books(206,157,3);books(420,232,6);books(402,240,3);books(36,128,4);books(586,128,5);books(36,290,6);books(584,292,3);books(348,108,4);books(252,296,3);
function flipped(x,y){disc(x+18,y+19,23,5,'rgba(10,0,24,.55)');R(x,y,36,18,'#6a3c38',q);R(x+2,y+2,32,14,'#b87850',q);R(x+2,y+2,32,2,'#e0a870',q);R(x+4,y-7,3,8,'#4a2830',q);R(x+29,y-7,3,8,'#4a2830',q);R(x+10,y+7,16,1,'#8a5440',q);R(x+14,y+11,8,1,'#8a5440',q)}
flipped(232,128);flipped(374,148);flipped(198,216);flipped(394,210);flipped(302,250);
function chair(x,y,a){disc(x,y+7,9,3,'rgba(10,0,24,.45)');q.save();q.translate(x,y);q.rotate(a);R(-6,-8,12,3,'#c08860',q);R(-6,-5,2,6,'#8a5440',q);R(4,-5,2,6,'#8a5440',q);R(-7,0,14,5,'#a86848',q);R(-6,5,2,6,'#4a2830',q);R(4,5,2,6,'#4a2830',q);q.restore()}
chair(122,130,.3);chair(196,128,-1.4);chair(466,128,1.7);chair(540,132,-.2);chair(116,298,1.5);chair(206,300,-.3);chair(452,300,.2);chair(540,300,-1.6);
function bag(x,y,c){disc(x,y+8,10,3,'rgba(10,0,24,.45)');disc(x,y,8,9,'#160a20');disc(x,y,7,8,c);R(x-4,y+1,8,5,'rgba(0,0,0,.3)',q);R(x-2,y+1,4,1,'#e0c080',q)}
bag(152,250,'#c04a54');bag(496,96,'#3f8a7a');bag(372,312,'#5a6ac0');
function paperball(x,y){disc(x,y,3,2.5,'#d8d0e0');R(x-1,y,3,1,'#8a80b0',q)}
for(let i=0;i<30;i++)paperball(40+rnd()*560,76+rnd()*245);
const candles=[[34,80],[606,80],[34,322],[606,322]];
for(const[x,y]of candles){R(x-2,y-5,4,7,'#f0e0c8',q);R(x-3,y+2,6,2,'#c89858',q);R(x-1,y-9,2,4,'#ffb040',q)}
const [mc,m]=mk(BW,BH);R(0,0,BW,BH,'#a8a0e0',m);m.globalCompositeOperation='lighter';
for(const[x,y]of candles)glow(m,x,y,90,'#c87830',.9);glow(m,320,196,120,'#a87850',.8);glow(m,320,60,110,'#305868',.8);
q.globalCompositeOperation='multiply';q.drawImage(mc,0,0);q.globalCompositeOperation='source-over';
function ghost(x,y,f){disc(x,y+19,10,3,'rgba(10,0,24,.45)');q.globalCompositeOperation='lighter';glow(q,x,y,24,'#1a7a6a',.7);q.globalCompositeOperation='source-over';q.drawImage(ghostF[f],x-12,y-14,24,28);for(const e of[-3,3])glow(q,x+e,y-3,3,'#ff3050',.9)}
ghost(234,196,0);ghost(430,150,2);ghost(392,268,1);ghost(172,140,3);ghost(130,226,2);ghost(512,222,0);ghost(286,100,1);
for(const[x,y]of[[247,203],[256,206],[411,160],[398,167]]){R(x-2,y-2,5,4,'#fff8e8',q);R(x-1,y-1,3,1,'#e0303c',q);q.globalCompositeOperation='lighter';glow(q,x,y,6,'#ff5060',.7);q.globalCompositeOperation='source-over'}
const cat=catSit(false);disc(264,233,9,3,'rgba(10,0,24,.55)');q.globalCompositeOperation='lighter';glow(q,264,220,22,'#a06828',.6);q.globalCompositeOperation='source-over';q.imageSmoothingEnabled=false;q.drawImage(cat,251,200,31,35);
q.lineCap='round';for(let i=0;i<3;i++){q.strokeStyle=['#fff6d0','#ffd070','#ff9040'][i];q.lineWidth=2-i*.4;q.beginPath();q.arc(257,214,19+i*4,3.3,4.5);q.stroke()}
q.font='bold 8px monospace';q.fillStyle='#ffe066';q.fillText('24',229,173);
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
    open('apercu-jeu-chat-obstacles.png','wb').write(base64.b64decode(u.split(',')[1]));b.close()
