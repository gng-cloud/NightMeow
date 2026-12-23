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
/* de face */
const sit=make(120,128,[E(92,100,13,28,F,{a:.65,...T}),...fur(96,94,12,24,-1.2,1.4,9,10,F),E(102,76,9,13,F,{a:.3}),
 E(58,88,31,32,F,{stripe:[.2,.7]}),E(34,104,18,17,F,{stripe:[.1,.6]}),E(82,104,18,17,F,{stripe:[.1,.6]}),
 ...fur(58,68,24,16,.2,2.94,11,15,M),E(58,74,23,22,M),E(45,110,9,15,F,{stripe:[.1,1]}),E(71,110,9,15,F,{stripe:[.1,1]}),E(44,121,12,6,M),E(72,121,12,6,M),...headParts(58,44)],g2=>face(g2,58,44));
/* profil, en marche */
const walk=make(150,112,[E(24,44,12,32,F,{a:-.55,...T}),...fur(22,40,12,28,1.6,4.9,10,11,F),
 E(46,86,7,20,F,{a:.35}),E(94,86,7,20,F,{a:.25}),E(66,64,40,24,F,{stripe:[.75,.15]}),...fur(66,66,36,22,.5,2.6,9,10,F),E(36,68,19,21,F,{stripe:[.6,.3]}),
 E(32,90,8,17,F,{a:-.3}),E(108,86,8,21,F,{a:-.35}),E(29,104,11,5,M),E(117,102,11,5,M),E(52,103,10,5,M),E(92,104,10,5,M),
 ...fur(100,58,17,20,.2,2.6,9,13,M),E(100,60,17,20,M),...headParts(108,42)],g2=>face(g2,108,42));
/* coup de griffe */
const hit=make(140,132,[E(26,70,12,34,F,{a:-.3,...T}),...fur(24,62,12,30,1.7,4.8,10,11,F),
 E(48,110,17,17,F),E(92,110,15,15,F),E(68,86,27,32,F,{a:.2,stripe:[.2,.7]}),E(50,122,13,6,M),E(95,121,13,6,M),
 E(44,86,9,23,F,{a:.8}),E(28,100,9,8,M),...fur(72,70,21,16,.3,2.8,10,13,M),E(72,74,20,20,M),...headParts(72,46),
 E(108,64,10,26,F,{a:1.0,stripe:[.5,.8]}),E(123,47,13,12,M)],g2=>{face(g2,72,46,true);for(const[x,y,x2,y2]of[[116,39,113,30],[124,36,125,26],[132,39,137,31]]){g2.strokeStyle='#fff';g2.lineWidth=2.5;g2.beginPath();g2.moveTo(x,y);g2.lineTo(x2,y2);g2.stroke()}});
/* endormi dans la cuisine */
const nap=make(130,84,[E(70,48,50,30,F,{stripe:[.7,.15]}),...fur(70,48,48,28,-2.2,1.2,16,9,F),E(66,68,52,11,F,{stripe:[.6,0],a:-.05}),...fur(66,68,50,10,.3,2.8,10,8,F),
 ...ears(36,50),E(36,50,23,17,F),E(36,59,12,8,M),E(58,70,11,6,M),E(22,71,10,5,M)],g2=>{for(const d of[-1,1]){R(36+d*10-5,49,10,2,'#1b0f16',g2);R(36+d*10-3,51,6,1,'#1b0f16',g2)}R(33,55,6,3,'#d0687c',g2)});
q.textAlign='center';q.font='bold 15px serif';q.fillStyle='#f4e9c8';q.fillText('Le Maine Coon',W/2,19);
q.font='9px monospace';q.fillStyle='#a996e0';q.fillText('costaud, combat au corps à corps',W/2,31);
const items=[[sit,60,'De face'],[walk,179,'En marche'],[hit,301,'Coup de griffe'],[nap,421,'La sieste']];
for(const[img,x,n]of items){const w=x===60||x===421?108:118;R(x-w/2-1,40,w+2,200,'rgba(201,164,92,.55)',q);R(x-w/2,41,w,198,'#160f36',q);glow(x,140,70,'#6a4a90',.6);disc(x,194,44,8,'rgba(0,0,0,.55)');
 const k=Math.min(1,(w-6)/img.width);q.drawImage(img,Math.round(x-img.width*k/2),Math.round(197-img.height*k),Math.round(img.width*k),Math.round(img.height*k));q.textAlign='center';q.font='bold 9px monospace';q.fillStyle='#ffcf6e';q.fillText(n,x,226)}
q.lineCap='round';for(let i=0;i<3;i++){q.strokeStyle=['#fff6d0','#ffd070','#ff9040'][i];q.lineWidth=2.5-i*.5;q.beginPath();q.arc(319,108,26+i*5,-1.35,.15);q.stroke()}
q.font='bold 9px monospace';q.fillStyle='#cfd8ff';q.fillText('z',438,128);q.fillText('z',447,116);q.fillText('z',456,103);
q.textAlign='center';q.font='8px monospace';q.fillStyle='#8a80b8';q.fillText('Points de vie élevés, plus lent que les autres races : proposition à valider',W/2,254);
"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.set_content('<canvas id="c" width="480" height="270"></canvas><button id="b"></button><script>'+js+'</script>')
    print(errs)
    u=pg.evaluate("(()=>{const[c,x]=mk(1920,1080);x.imageSmoothingEnabled=false;x.drawImage(out,0,0,1920,1080);return c.toDataURL()})()")
    open('maine-coon.png','wb').write(base64.b64decode(u.split(',')[1]));b.close()
