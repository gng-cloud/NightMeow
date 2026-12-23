s=open('coon.py').read()
a=s.index('/* de face */'); b=s.index('with sync_playwright')
cats=r'''function bigEye(g2,x,y,r,px,py,iris){g2.fillStyle='#1b0f16';g2.beginPath();g2.arc(x,y,r+1.5,0,7);g2.fill();g2.fillStyle='#fffdf4';g2.beginPath();g2.arc(x,y,r,0,7);g2.fill();g2.fillStyle=iris;g2.beginPath();g2.arc(x+px,y+py,r*.55,0,7);g2.fill();g2.fillStyle='#10080c';g2.beginPath();g2.arc(x+px,y+py,r*.3,0,7);g2.fill();R(x+px-2,y+py-3,2,2,'#fff',g2)}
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
items.forEach(([img,x,n,race,atk,st],i)=>{R(x-74,31,148,232,i===0?'#ffd060':'rgba(201,164,92,.55)',q);R(x-72,33,144,228,i===0?'#241850':'#160f36',q);glow(x,110,75,'#6a4a90',.6);disc(x,166,44,8,'rgba(0,0,0,.55)');
 q.drawImage(img,Math.round(x-img.width/2),170-img.height);q.textAlign='center';q.font='bold 13px monospace';q.fillStyle='#ffcf6e';q.fillText(n,x,188);q.font='8px monospace';q.fillStyle='#d8d0f4';q.fillText(race+' - '+atk,x,200);
 ['Vie','Portée','Vitesse'].forEach((l,k)=>{const y=212+k*14;q.textAlign='left';q.fillStyle='#a996e0';q.fillText(l,x-58,y+6);for(let j=0;j<5;j++)R(x-8+j*13,y,10,7,j<st[k]?['#ff5a78','#6fd6ff','#80e060'][k]:'#2a2048',q)})});
"""
'''
s=s[:a]+cats+s[b:]
open('choix.py','w').write(s.replace('maine-coon.png','choix-des-chats.png'))
