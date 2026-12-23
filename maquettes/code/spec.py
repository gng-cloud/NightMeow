import base64
from playwright.sync_api import sync_playwright
src=open('index.html').read()
head=src[src.index('<script>')+8:src.index('/* décor pré-dessiné */')]
js=head+r"""
const q=O;q.imageSmoothingEnabled=false;seed=5;
const disc=(x,y,rx,ry,c)=>{q.fillStyle=c;q.beginPath();q.ellipse(x,y,rx,ry,0,0,7);q.fill()};
function glow(x,y,r,col,al=1){q.globalCompositeOperation='lighter';const gr=q.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');q.globalAlpha=al;q.fillStyle=gr;q.fillRect(x-r,y-r,r*2,r*2);q.globalAlpha=1;q.globalCompositeOperation='source-over'}
const bgd=q.createLinearGradient(0,0,0,H);bgd.addColorStop(0,'#1c1648');bgd.addColorStop(1,'#07041a');q.fillStyle=bgd;q.fillRect(0,0,W,H);
for(let i=0;i<140;i++)R(rnd()*W,rnd()*H,1,1,'#5a68b0',q);
const eye=(x,y,c,r=3)=>{disc(x,y,r+1,r+2,'#0a0614');disc(x,y,r*.6,r,c);R(x-1,y-2,1,1,'#fff',q);glow(x,y,r*4,c,.7)};
const PAPER=['#4a4478','#7a74a8','#b4aed4','#e4e0f4','#fffdf6'];
const INK=['#0a0424','#160c4a','#2a1c80','#4a38b8','#8070e8','#c0b4ff'];
const WOOD=['#3a1420','#6a2c28','#9a5030','#c87c40','#f0b060','#ffe0a0'];
const RED=['#2a0418','#5a0c28','#94182e','#cc3438','#f06850','#ffb090'];
const NIGHT=['#0c0820','#1c1440','#30245c','#4c3c80','#7460a8'];
function shadow(x,r){disc(x,176,r,r*.22,'rgba(0,0,0,.55)')}
/* 1 Copie hantée */
function sheetGhost(x,y){glow(x,y,48,'#404890',.8);
 const c=sculpt(70,84,[P([[14,8],[56,4],[62,56],[54,74],[46,64],[38,80],[30,66],[20,76],[10,58]],PAPER,.78),E(35,30,24,26,PAPER),P([[44,4],[56,4],[57,18]],PAPER,.35),
  E(9,44,5,14,PAPER,{a:.9}),E(63,40,5,14,PAPER,{a:-.9})],'#1a1238');
 q.drawImage(c,x-35,y-42);for(let i=0;i<4;i++)R(x-18,y+6+i*6,34-(i%2)*9,1,'#8a84b8',q);
 eye(x-10,y-12,'#ff3050',4);eye(x+10,y-13,'#ff3050',4);disc(x,y,6,4,'#0a0614');
 q.font='bold 16px monospace';q.fillStyle='#e0303c';q.fillText('0',x+9,y+28);q.strokeStyle='#e0303c';q.lineWidth=1.5;q.beginPath();q.arc(x+13.5,y+22,10,0,7);q.stroke()}
/* 2 Stylo rouge */
function penGhost(x,y){glow(x,y,46,'#801830',.8);q.save();q.translate(x,y);q.rotate(.22);
 const c=sculpt(44,100,[E(22,44,11,34,RED),E(22,14,13,9,RED),E(22,10,9,8,RED),P([[13,74],[31,74],[24,93],[20,93]],['#4a4478','#8a84b0','#d0cce8','#fff'],.7),P([[20,91],[24,91],[22,99]],INK,.3),
  P([[31,8],[36,10],[37,44],[33,44]],['#6a5020','#c89830','#ffe080'],.7),E(8,52,4,12,RED,{a:.7}),E(37,56,4,12,RED,{a:-.7})],'#1c0410');
 q.drawImage(c,-22,-50);eye(-5,-14,'#ffe040',3);eye(6,-14,'#ffe040',3);R(-6,-3,12,2,'#14040c',q);R(-3,-1,2,2,'#fff',q);q.restore();
 for(const[dx,dy,r]of[[-24,32,3],[-32,44,2],[-17,46,1.5]]){disc(x+dx,y+dy,r,r,'#e0303c');glow(x+dx,y+dy,8,'#ff3040',.8)}}
/* 3 Réveil */
function clockGhost(x,y){glow(x,y,46,'#907020',.8);
 const c=sculpt(76,80,[E(15,14,12,10,WOOD,{a:-.6}),E(61,14,12,10,WOOD,{a:.6}),E(38,40,29,29,WOOD),E(38,40,22,22,['#8a84b0','#c4c0e0','#ecEafa','#ffffff']),E(22,71,5,8,WOOD,{a:.5}),E(54,71,5,8,WOOD,{a:-.5}),E(38,8,4,5,WOOD)],'#240c14');
 q.drawImage(c,x-38,y-40);for(let i=0;i<12;i++)R(x+Math.cos(i*.524)*18,y+Math.sin(i*.524)*18,2,2,'#3a2a50',q);
 eye(x-8,y-5,'#40e0ff',4);eye(x+8,y-5,'#40e0ff',4);q.strokeStyle='#2a1830';q.lineWidth=2;q.beginPath();q.moveTo(x-11,y+11);for(let i=1;i<=6;i++)q.lineTo(x-11+i*3.7,y+11+(i%2)*4);q.stroke();
 q.strokeStyle='#ffd060';q.lineWidth=1;for(const d of[-1,1])for(const r of[38,43]){q.beginPath();q.arc(x,y,r,d<0?3.5:5.4,d<0?4.0:5.9);q.stroke()}}
/* 4 Pile de manuels */
function bookGhost(x,y){glow(x,y+6,54,'#206858',.7);
 const cols=[['#10302c','#1c5448','#2e8068','#4ab08c','#90e0b8'],['#2a0c20','#581838','#8a2c50','#c04c68','#f08890'],['#10163c','#1c2a6c','#2c48a0','#4874cc','#88b0f0'],['#3a1c10','#6c3a18','#a86420','#dc9a30','#ffd070']];
 [[-28,24,58,17],[-33,8,62,17],[-24,-9,54,18],[-29,-30,58,22]].forEach(([dx,dy,w,h],i)=>{const C=cols[i];R(x+dx-1,y+dy-1,w+2,h+2,'#0a0614',q);R(x+dx,y+dy,w,h,C[2],q);R(x+dx,y+dy,w,2,C[4],q);R(x+dx,y+dy+2,w,2,C[3],q);R(x+dx,y+dy+h-3,w,3,C[1],q);R(x+dx+w-9,y+dy+2,7,h-4,'#ece4d0',q);for(let k=4;k<h-4;k+=3)R(x+dx+w-9,y+dy+k,7,1,'#a89c90',q);R(x+dx+6,y+dy+2,2,h-4,C[4],q)});
 eye(x-12,y-18,'#80ff90',4);eye(x+8,y-18,'#80ff90',4);R(x-16,y-27,10,2,'#0a0614',q);R(x+5,y-27,10,2,'#0a0614',q);
 for(const d of[-1,1]){const c=sculpt(22,26,[E(11,13,9,11,cols[0])],'#0a0614');q.drawImage(c,x+d*33-11,y+4)}}
/* boss : le Professeur */
function profGhost(x,y){glow(x,y,96,'#5030a0',.9);
 const c=sculpt(150,150,[E(75,88,46,44,NIGHT),...[0,1,2,3,4,5].map(i=>E(36+i*16,126+(i%2)*6,9,18-Math.abs(i-2.5)*2,NIGHT)),E(30,88,11,30,NIGHT,{a:.8}),E(120,88,11,30,NIGHT,{a:-.8}),E(75,48,30,30,['#10303c','#1c5868','#2c8c88','#58c4a8','#a8f0cc','#eafff0']),
  P([[30,24],[75,6],[120,24],[75,40]],NIGHT,.55),E(75,27,22,10,NIGHT)],'#06030f');
 q.drawImage(c,x-75,y-75);R(x+34,y-51,2,26,'#e0b040',q);disc(x+35,y-23,4,5,'#e0b040');
 for(const d of[-1,1]){eye(x+d*13,y-28,'#ff3050',5);q.strokeStyle='#e8c060';q.lineWidth=2;q.beginPath();q.arc(x+d*13,y-28,11,0,7);q.stroke()}R(x-2,y-29,4,2,'#e8c060',q);
 disc(x,y-11,11,6,'#06030f');for(let i=0;i<4;i++)R(x-9+i*5,y-16,3,3,'#fff',q);
 q.fillStyle='#e0303c';q.beginPath();q.moveTo(x-6,y+1);q.lineTo(x+6,y+1);q.lineTo(x+9,y+34);q.lineTo(x,y+46);q.lineTo(x-9,y+34);q.fill();
 q.save();q.translate(x-60,y+22);q.rotate(-.7);R(-3,-44,6,62,'#d8b070',q);R(-3,-44,2,62,'#ffe0a0',q);q.restore()}
q.textAlign='center';q.font='bold 14px serif';q.fillStyle='#f4e9c8';q.fillText("Les spectres du cauchemar de l'examen",W/2,19);
const items=[[sheetGhost,52,'Copie hantée','fonce sur','le dormeur'],[penGhost,142,'Stylo rouge','tire de','l\'encre'],[clockGhost,234,'Réveil','tourne autour','du chat'],[bookGhost,326,'Manuels','lent mais','résistant']];
for(const[f,x,n,a,b]of items){R(x-43,30,86,190,'rgba(201,164,92,.55)',q);R(x-42,31,84,188,'#120c2c',q);shadow(x,26);f(x,108);q.textAlign='center';q.font='bold 9px monospace';q.fillStyle='#ffcf6e';q.fillText(n,x,192);q.font='8px monospace';q.fillStyle='#d8d0f4';q.fillText(a,x,203);q.fillText(b,x,213)}
R(375,30,100,190,'rgba(224,80,96,.8)',q);R(376,31,98,188,'#1a0c2c',q);shadow(425,36);q.save();q.translate(425,108);q.scale(.64,.64);profGhost(0,0);q.restore();
q.textAlign='center';q.font='bold 9px monospace';q.fillStyle='#ff8090';q.fillText('BOSS : le Prof',425,192);q.font='8px monospace';q.fillStyle='#d8d0f4';q.fillText('s\'attaque au',425,203);q.fillText('dormeur',425,213);
q.fillStyle='#8a80b8';q.fillText('Maquette : noms et comportements à valider',W/2,248);
"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.set_content('<canvas id="c" width="480" height="270"></canvas><button id="b"></button><script>'+js+'</script>')
    print(errs)
    u=pg.evaluate("(()=>{const[c,x]=mk(1920,1080);x.imageSmoothingEnabled=false;x.drawImage(out,0,0,1920,1080);return c.toDataURL()})()")
    open('spectres-cauchemar-examen.png','wb').write(base64.b64decode(u.split(',')[1]));b.close()
