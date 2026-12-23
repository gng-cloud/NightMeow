import base64
from playwright.sync_api import sync_playwright
src=open('index.html').read()
head=src[src.index('<script>')+8:src.index('/* décor pré-dessiné */')]
js=head+r"""
const q=O; seed=11;
const disc=(x,y,rx,ry,c,a=q)=>{a.fillStyle=c;a.beginPath();a.ellipse(x,y,rx,ry,0,0,7);a.fill()};
function glow(a,x,y,r,col,al=1){const gr=a.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');a.globalAlpha=al;a.fillStyle=gr;a.fillRect(x-r,y-r,r*2,r*2);a.globalAlpha=1}
/* vide du rêve */
const bgd=q.createRadialGradient(240,140,40,240,140,290);bgd.addColorStop(0,'#2c2270');bgd.addColorStop(1,'#07041a');q.fillStyle=bgd;q.fillRect(0,0,W,H);
for(let i=0;i<220;i++)R(rnd()*W,rnd()*H,1,1,rnd()>.8?'#fff':'#6a78c8',q);
/* plateforme : tranche, mur du fond, sol en dalles */
R(34,228,412,22,'#1c0e2c',q);for(let x=38;x<444;x+=18)R(x,232,14,12+rnd()*10,'#2c1840',q);
R(34,34,412,40,'#3c2a68',q);for(let x=40;x<444;x+=16){R(x,34,6,40,'#47327a',q);R(x+9,48,2,2,'#c89858',q)}R(34,66,412,8,'#5a3050',q);R(34,30,412,5,'#b07868',q);
const T=['#60384c','#573045','#693e50','#4f2c44'];
for(let y=74,r=0;y<228;y+=14,r++){for(let x=34-(r%3)*17;x<446;x+=52){const a=Math.max(x,34),w=Math.min(x+52,446)-a;if(w<=0)continue;R(a,y,w,14,T[rnd()*4|0],q);R(a,y,1,14,'#2c1430',q);for(let i=0;i<5;i++)R(a+rnd()*w,y+2+rnd()*10,3+rnd()*7,1,'rgba(20,4,30,.3)',q)}R(34,y,412,1,'#2c1430',q);R(34,y+1,412,1,'rgba(255,190,170,.12)',q)}
for(const x of[34,442])R(x,30,4,198,'#2c1430',q);
/* tableau noir */
R(176,36,128,32,'#8a5a48',q);R(179,39,122,26,'#1e4a48',q);q.font='bold 9px monospace';q.fillStyle='#d8f0e0';q.fillText('EXAMEN : 0 / 20',196,56);for(let i=0;i<30;i++)R(182+rnd()*114,41+rnd()*22,1,1,'rgba(255,255,255,.3)',q);
/* portes */
for(const x of[60,388]){R(x,38,32,36,'#1c0c28',q);R(x+3,41,26,33,'#0a0418',q);glow(q,x+16,60,22,'#8040d0',.8)}
/* lit au centre */
disc(240,152,56,16,'rgba(10,0,24,.5)');disc(240,146,70,34,'#7a2a58');disc(240,146,64,30,'#a84a6a');disc(240,146,52,23,'#7a2a58');
R(206,96,68,60,'#3a1c24',q);R(206,90,68,12,'#8a5040',q);R(206,90,68,3,'#c08060',q);R(210,102,60,50,'#e8e0f0',q);
q.drawImage(pillow,219,98,42,20);q.drawImage(head,225,98,30,27);R(233,113,5,1,'#2a1020',q);R(243,113,5,1,'#2a1020',q);
q.drawImage(quilt,208,116,66,40);R(206,153,68,7,'#6a3c38',q);
/* bureaux d'écolier et copies */
function desk(x,y){disc(x+20,y+27,24,6,'rgba(10,0,24,.45)');R(x+3,y+12,4,15,'#2e1620',q);R(x+33,y+12,4,15,'#2e1620',q);R(x,y,40,14,'#b87850',q);R(x,y,40,2,'#e0a870',q);R(x,y+14,40,4,'#6a3c38',q);R(x+7,y+3,11,8,'#f6f1e4',q);q.fillStyle='#e0303c';q.font='bold 8px monospace';q.fillText('0',x+10,y+10);R(x+26,y+4,8,2,'#4ab0a0',q)}
desk(64,104);desk(376,104);desk(70,184);desk(372,186);
for(let i=0;i<26;i++){const x=45+rnd()*385,y=80+rnd()*140;q.save();q.translate(x,y);q.rotate(rnd()*6);R(-4,-5,8,10,'#d8d0e0',q);R(-3,-3,5,1,'#7a70a0',q);R(-3,0,6,1,'#7a70a0',q);q.restore()}
/* bougies */
const candles=[[50,88],[430,88],[50,216],[430,216]];
for(const[x,y]of candles){R(x-3,y-8,6,10,'#f0e0c8',q);R(x-5,y+1,10,3,'#c89858',q);R(x-1,y-13,3,5,'#ffb040',q);R(x,y-12,1,2,'#fff0c0',q)}
/* ombrage */
const [mc,m]=mk(W,H);R(0,0,W,H,'#7670b8',m);m.globalCompositeOperation='lighter';
for(const[x,y]of candles)glow(m,x,y,90,'#c87830',.9);glow(m,240,135,110,'#a87850',.8);glow(m,240,55,100,'#305868',.8);
q.globalCompositeOperation='multiply';q.drawImage(mc,0,0);q.globalCompositeOperation='source-over';
/* ennemis */
function ghost(x,y,s,f){disc(x,y+112*s*.55+8,26*s,7*s,'rgba(10,0,24,.45)');q.globalCompositeOperation='lighter';glow(q,x,y,62*s,'#1a7a6a',.7);q.globalCompositeOperation='source-over';q.globalAlpha=.93;q.drawImage(ghostF[f],Math.round(x-48*s),Math.round(y-56*s),96*s,112*s);q.globalAlpha=1;for(const e of[-13,13])glow(q,x+e*s,y-14*s,9*s,'#ff3050',.9)}
ghost(130,140,.42,0);ghost(346,128,.42,2);ghost(318,205,.36,1);ghost(128,92,.3,3);
/* copies lancées */
for(const[x,y]of[[152,150],[170,157],[325,139],[306,148]]){R(x-5,y-4,9,8,'#fff8e8',q);R(x-3,y-2,5,1,'#e0303c',q);q.globalCompositeOperation='lighter';glow(q,x,y,10,'#ff5060',.7);q.globalCompositeOperation='source-over'}
/* le chat, et son coup de griffe */
const cat=catSit(false);disc(186,193,17,5,'rgba(10,0,24,.55)');q.drawImage(cat,163,149,41,46);q.globalAlpha=.6;q.drawImage(cat,163,149,41,46);q.globalAlpha=1;
q.globalCompositeOperation='lighter';glow(q,186,172,34,'#805020',.6);
q.lineCap='round';for(let i=0;i<3;i++){q.strokeStyle=['#fff6d0','#ffd070','#ff9040'][i];q.lineWidth=3-i*.6;q.beginPath();q.arc(178-i*2,166,31+i*6,2.35,4.0);q.stroke()}
for(let i=0;i<22;i++)R(140+rnd()*22,148+rnd()*40,2,2,'#ffd070',q);
for(let i=0;i<90;i++)R(40+rnd()*400,40+rnd()*200,1,1,'rgba(160,255,230,.7)',q);
q.globalCompositeOperation='source-over';
q.font='bold 10px monospace';q.fillStyle='#1d1028';q.fillText('24',140,123);q.fillStyle='#ffe066';q.fillText('24',139,122);
const v=q.createRadialGradient(240,140,140,240,140,300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(4,0,16,.7)');q.fillStyle=v;q.fillRect(0,0,W,H);
/* interface */
const box=(x,y,w,h)=>{R(x,y,w,h,'#c9a45c',q);R(x+2,y+2,w-4,h-4,'#140e2c',q)};
box(8,6,112,22);q.drawImage(cat,10,6,58,66,10,8,18,18);for(let i=0;i<5;i++){const x=34+i*16;const c=i<4?'#ff5a78':'#4a3858';disc(x+3,15,3.5,3.5,c);disc(x+9,15,3.5,3.5,c);q.fillStyle=c;q.beginPath();q.moveTo(x-.5,16);q.lineTo(x+12.5,16);q.lineTo(x+6,23);q.fill()}
box(152,6,176,18);q.font='bold 8px monospace';q.fillStyle='#e4dcff';q.fillText('SOMMEIL',158,18);R(204,11,118,8,'#2a2048',q);R(204,11,84,8,'#6fd6ff',q);R(204,11,84,2,'#c8f4ff',q);
box(372,6,100,18);q.fillStyle='#f4e9c8';q.fillText('MONDE 1 - 3/8',383,18);
box(8,244,120,20);q.fillStyle='#ffcf6e';q.fillText('GRIFFE DE FEU +1',16,257);
"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.set_content('<canvas id="c" width="480" height="270"></canvas><button id="b"></button><script>'+js+'</script>')
    print(errs)
    u=pg.evaluate("(()=>{const[c,x]=mk(1920,1080);x.imageSmoothingEnabled=false;x.drawImage(out,0,0,1920,1080);return c.toDataURL()})()")
    open('apercu-jeu-chat.png','wb').write(base64.b64decode(u.split(',')[1]));b.close()
