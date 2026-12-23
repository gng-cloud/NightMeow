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
const F=['#1c0e18','#38201e','#5a3426','#80502e','#a8743e','#cc9c5c','#ecc88c'];
const M=['#4a3854','#7a6674','#ac968e','#d4c0a8','#f0e2c6','#fffaf0'];
const PK=['#8a3a50','#d0687c','#f7a0a8'];
const S=[.2,.8],T={stripe:[.9,.25]};
/* touffes de poils : petites pointes le long d'un contour */
function fur(cx,cy,rx,ry,a0,a1,n,len,r){const out=[];for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/(n-1),x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,dx=Math.cos(a),dy=Math.sin(a)+.35;out.push(P([[x-dy*3.4,y+dx*3.4],[x+dx*len,y+dy*len],[x+dy*3.4,y-dx*3.4]],r,clamp(.5-dx*.3-dy*.25)))}return out}
function ears(x,y){return[P([[x-23,y-2],[x-21,y-28],[x-6,y-14]],F,.5),P([[x+23,y-2],[x+21,y-28],[x+6,y-14]],F,.4),P([[x-19,y-7],[x-19,y-21],[x-10,y-13]],PK,.6),P([[x+19,y-7],[x+19,y-21],[x+10,y-13]],PK,.4),
 P([[x-23,y-24],[x-22,y-36],[x-18,y-25]],F,.2),P([[x+23,y-24],[x+22,y-36],[x+18,y-25]],F,.2)]}
function headParts(x,y){return[...ears(x,y),...fur(x,y,23,17,.15,1.35,6,9,F),...fur(x,y,23,17,1.8,3.0,6,9,F),E(x,y,23,19,F),E(x,y+9,12,9,M),
 P([[x-3,y-18],[x+3,y-18],[x,y-9]],F,.1),P([[x-11,y-16],[x-7,y-16],[x-6,y-10]],F,.12),P([[x+11,y-16],[x+7,y-16],[x+6,y-10]],F,.12)]}
function face(g2,x,y,angry){for(const d of[-1,1]){const ex=x+d*10-5;R(ex,y-6,10,9,'#1b0f16',g2);R(ex+1,y-5,8,7,'#e8b830',g2);R(ex+1,y-2,8,4,'#ffe070',g2);R(ex+4,y-5,2,7,'#140c08',g2);R(ex+1,y-5,2,2,'#fff',g2);
  if(angry){g2.fillStyle='#2a1410';g2.beginPath();g2.moveTo(x+d*3,y-4);g2.lineTo(x+d*17,y-11);g2.lineTo(x+d*17,y-7);g2.lineTo(x+d*3,y-1);g2.fill()}}
 R(x-3,y+5,6,3,'#d0687c',g2);R(x-1,y+8,2,3,'#6a2c38',g2);R(x-6,y+11,5,1,'#7a5a50',g2);R(x+1,y+11,5,1,'#7a5a50',g2);
 g2.fillStyle='#fff6e4';for(const d of[-1,1])for(const[dy,l]of[[7,17],[11,15]])g2.fillRect(d<0?x-13-l:x+13,y+dy,l,1)}
function make(w,h,parts,f){const c=sculpt(w,h,parts,'#12070f');if(f)f(c.getContext('2d'));return c}
function bigEye(g2,x,y,r,px,py,iris){g2.fillStyle='#1b0f16';g2.beginPath();g2.arc(x,y,r+1.5,0,7);g2.fill();g2.fillStyle='#fffdf4';g2.beginPath();g2.arc(x,y,r,0,7);g2.fill();g2.fillStyle=iris;g2.beginPath();g2.arc(x+px,y+py,r*.55,0,7);g2.fill();g2.fillStyle='#10080c';g2.beginPath();g2.arc(x+px,y+py,r*.3,0,7);g2.fill();R(x+px-2,y+py-3,2,2,'#fff',g2)}
const line=(g2,pts,c,w=2)=>{g2.strokeStyle=c;g2.lineWidth=w;g2.beginPath();g2.moveTo(...pts[0]);for(const p of pts.slice(1))g2.lineTo(...p);g2.stroke()};
const coon=make(130,120,[E(106,78,14,34,F,{a:.55,...T}),...fur(108,72,13,30,-1.4,1.4,10,11,F),E(62,76,50,40,F,{stripe:[.2,.7]}),...fur(62,76,47,37,.2,2.95,16,9,F),
 ...fur(62,68,34,22,.15,3.0,14,14,M),E(62,74,32,28,M),E(40,113,13,6,M),E(84,113,13,6,M),
 P([[30,30],[28,2],[48,18]],F,.5),P([[94,30],[96,2],[76,18]],F,.4),P([[34,24],[33,10],[43,19]],PK,.6),P([[90,24],[91,10],[81,19]],PK,.4),E(62,40,34,27,F),...fur(62,42,33,24,.2,1.1,5,10,F),...fur(62,42,33,24,2.05,2.95,5,10,F),E(62,52,19,12,M),
 P([[56,16],[68,16],[62,28]],F,.1)],g2=>{bigEye(g2,48,37,9,2,1,'#e8b830');bigEye(g2,76,37,9,-2,1,'#e8b830');line(g2,[[37,24],[56,29]],'#2a1410',4);line(g2,[[87,24],[68,29]],'#2a1410',4);
  R(58,46,8,4,'#d0687c',g2);line(g2,[[50,59],[56,55],[68,55],[74,59]],'#4a2420',2);R(53,55,4,6,'#fff',g2);R(68,55,4,6,'#fff',g2);for(const d of[-1,1])for(const y of[50,55])line(g2,[[62+d*16,y],[62+d*36,y-2+(y-50)]],'#fff6e4',1)});
const CR=['#5a3c48','#8c6a68','#bc9c88','#e2c8a8','#f8e6c8','#fff8e8'],DK=['#140a14','#2a161c','#462a28','#64403a'];
const siam=make(110,140,[E(84,100,5,32,DK,{a:.5}),E(90,70,5,12,DK,{a:-.7}),E(52,94,17,30,CR),E(42,126,6,13,DK),E(62,126,6,13,DK),E(40,136,9,4,DK),E(66,136,9,4,DK),E(52,70,9,18,CR),
 E(26,78,5,22,DK,{a:1.0}),E(10,66,8,8,DK),
 P([[30,38],[6,2],[50,22]],DK,.6),P([[76,38],[100,2],[56,22]],DK,.45),P([[29,30],[16,11],[41,23]],PK,.6),P([[77,30],[90,11],[65,23]],PK,.4),
 P([[27,30],[79,30],[62,66],[44,66]],CR,.75),E(53,38,26,19,CR),E(53,52,15,14,DK)],g2=>{bigEye(g2,42,37,8,4,1,'#3aa8ff');bigEye(g2,65,37,8,-4,1,'#3aa8ff');line(g2,[[34,26],[50,30]],'#2a161c',2);line(g2,[[73,21],[58,27]],'#2a161c',2);
  R(50,49,6,3,'#f7a0a8',g2);line(g2,[[45,57],[52,61],[62,55]],'#f8e6c8',2);R(56,59,5,6,'#ff8090',g2);
  g2.fillStyle='#d8405c';g2.beginPath();g2.arc(10,55,10,0,7);g2.fill();for(const d of[-5,0,5])line(g2,[[2,55+d],[18,51+d]],'#ffa0b0',1)});
const SK=['#5a2c44','#94505c','#c47a74','#e8a490','#fcc8ac','#ffe4cc'],PU=['#0c3038','#14545c','#1e8480','#38b0a0','#80e0c8'];
const sphy=make(130,120,[E(102,100,4,20,SK,{a:1.1}),E(112,84,4,12,SK,{a:.1}),E(65,88,23,22,PU),E(42,92,6,18,PU,{a:.6}),E(88,92,6,18,PU,{a:-.6}),E(33,106,6,6,SK),E(97,106,6,6,SK),E(53,111,8,7,SK),E(77,111,8,7,SK),
 P([[46,42],[2,8],[24,62]],SK,.6),P([[84,42],[128,8],[106,62]],SK,.45),P([[40,40],[12,19],[27,52]],PK,.55),P([[90,40],[118,19],[103,52]],PK,.4),E(65,46,29,25,SK),E(65,60,15,10,SK)],g2=>{bigEye(g2,52,45,10,-1,2,'#80d040');bigEye(g2,79,44,7,1,0,'#80d040');
  for(const y of[24,29,34])line(g2,[[55,y],[61,y+2],[69,y+2],[75,y]],'#a8605c',1);R(62,56,6,3,'#c8506c',g2);line(g2,[[55,64],[60,67],[65,63],[70,67],[75,64]],'#6a2c38',2);R(56,66,3,5,'#fff',g2);
  for(let x=46;x<86;x+=6){line(g2,[[x,88],[x+3,93],[x+6,88]],'#f4e9c8',2)}line(g2,[[46,75],[65,80],[84,75]],'#80e0c8',3)});
q.textAlign='center';q.font='bold 16px serif';q.fillStyle='#f4e9c8';q.fillText('Choisis ton gardien',W/2,21);
const items=[[coon,82,'BOUBOULE','Maine Coon','Grosse baffe',[5,2,2]],[siam,240,'SIDONIE','Siamois','Pelote',[3,4,3]],[sphy,398,'PLUME','Sans poils','Pressé',[1,3,5]]];
items.forEach(([img,x,n,race,atk,st],i)=>{R(x-74,31,148,232,i===0?'#ffd060':'rgba(201,164,92,.55)',q);R(x-72,33,144,228,i===0?'#241850':'#160f36',q);glow(x,110,75,'#6a4a90',.6);disc(x,171,44,8,'rgba(0,0,0,.55)');
 q.drawImage(img,Math.round(x-img.width/2),175-img.height);q.textAlign='center';q.font='bold 13px monospace';q.fillStyle='#ffcf6e';q.fillText(n,x,188);q.font='8px monospace';q.fillStyle='#d8d0f4';q.fillText(race+' - '+atk,x,200);
 ['Vie','Portée','Vitesse'].forEach((l,k)=>{const y=212+k*14;q.textAlign='left';q.fillStyle='#a996e0';q.fillText(l,x-58,y+6);for(let j=0;j<5;j++)R(x-8+j*13,y,10,7,j<st[k]?['#ff5a78','#6fd6ff','#80e060'][k]:'#2a2048',q)})});
"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.set_content('<canvas id="c" width="480" height="270"></canvas><button id="b"></button><script>'+js+'</script>')
    print(errs)
    u=pg.evaluate("(()=>{const[c,x]=mk(1920,1080);x.imageSmoothingEnabled=false;x.drawImage(out,0,0,1920,1080);return c.toDataURL()})()")
    open('choix-des-chats.png','wb').write(base64.b64decode(u.split(',')[1]));b.close()
