import base64
from playwright.sync_api import sync_playwright
js=r"""
const c=document.getElementById('c'),g=c.getContext('2d');const K='#1a0c14';
function P(d,fill,lw=4){const p=new Path2D(d);g.lineJoin=g.lineCap='round';g.lineWidth=lw*2;g.strokeStyle=K;if(lw)g.stroke(p);if(fill){g.fillStyle=fill;g.fill(p)}return p}
function E(x,y,rx,ry,fill,lw=4,a=0){g.beginPath();g.ellipse(x,y,rx,ry,a,0,7);if(lw){g.lineWidth=lw*2;g.strokeStyle=K;g.stroke()}g.fillStyle=fill;g.fill()}
function L(d,col=K,lw=3){g.lineCap=g.lineJoin='round';g.strokeStyle=col;g.lineWidth=lw;g.stroke(new Path2D(d))}
function cel(p,col,dx,dy){g.save();g.clip(p);g.fillStyle=col;g.translate(dx,dy);g.fill(p);g.restore()}
function eye(x,y,r,px,py,iris,ir=.45){E(x,y,r,r*1.12,'#fff',3);E(x+px,y+py,r*ir,r*ir,iris,0);E(x+px,y+py,r*ir*.55,r*ir*.55,K,0);E(x+px-r*ir*.3,y+py-r*ir*.35,r*.13,r*.13,'#fff',0)}
function T(s,x,y,f,col,out=4){g.font=f;g.textAlign='center';g.lineJoin='round';g.lineWidth=out;g.strokeStyle=K;g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)}
/* fond à rayons */
function panel(x,w,c1,c2){g.save();g.beginPath();g.rect(x,52,w,258);g.clip();g.fillStyle=c1;g.fillRect(x,52,w,258);g.fillStyle=c2;for(let i=0;i<18;i++){const a=i*Math.PI/9;g.beginPath();g.moveTo(x+w/2,170);g.arc(x+w/2,170,300,a,a+.17);g.fill()}g.restore();g.lineWidth=5;g.strokeStyle=K;g.strokeRect(x,52,w,258)}
g.fillStyle='#241850';g.fillRect(0,0,640,360);
panel(10,200,'#e8783c','#f4944a');panel(220,200,'#8a4ab8','#9c5ccc');panel(430,200,'#22a0a0','#34b8b0');
T('CHOISIS TON GARDIEN !',320,36,'900 28px sans-serif','#ffe066',7);
for(const x of[110,320,530])E(x,292,70,11,'rgba(20,6,24,.45)',0);
/* BOUBOULE : un tonneau de muscles et de poils */
P('M168 250 C215 240 205 150 180 140 C200 180 185 215 150 225 Z','#8a5630');
L('M178 165 l14 -3 M186 188 l15 2 M178 212 l12 8','#4a2a1c',7);
for(const x of[82,140])E(x,280,17,11,'#fff2d8');
let b=P('M110 120 C40 120 20 180 28 215 L14 222 L34 232 L22 248 L48 248 C62 278 160 280 174 248 L198 246 L186 232 L206 220 L190 214 C198 170 178 120 110 120 Z','#b87a3e');cel(b,'rgba(60,20,30,.25)',26,14);
P('M110 185 C62 185 56 225 66 240 L60 254 L80 250 L84 264 L100 256 L110 268 L122 256 L138 264 L142 250 L162 254 L154 238 C164 220 156 185 110 185 Z','#fff2d8',3);
P('M62 118 L48 68 L96 98 Z','#b87a3e');P('M158 118 L174 68 L124 98 Z','#b87a3e');P('M64 108 L58 84 L84 100 Z','#f08898',0);P('M156 108 L164 84 L136 100 Z','#f08898',0);
L('M50 70 l-6 -16 M172 70 l8 -16',K,5);
let h=P('M110 90 C68 90 54 120 58 148 L40 158 L62 164 L50 180 L76 176 C90 190 130 190 144 176 L170 180 L158 164 L180 158 L162 148 C166 120 152 90 110 90 Z','#c88a48');cel(h,'rgba(60,20,30,.2)',20,10);
L('M110 94 l0 16 M96 96 l4 12 M124 96 l-4 12','#4a2a1c',6);
eye(92,128,14,4,2,'#f0b820');eye(130,128,14,-4,2,'#f0b820');P('M68 108 L108 122 L106 130 L70 120 Z','#4a2a1c',2);P('M154 108 L114 122 L116 130 L152 120 Z','#4a2a1c',2);
E(111,150,30,17,'#fff2d8',3);E(111,142,9,6,'#f08898',2);P('M84 156 Q111 182 140 154 Q111 166 84 156 Z','#7a1830',3);P('M94 160 l5 11 l6 -8 Z','#fff',2);P('M118 164 l6 9 l5 -13 Z','#fff',2);
for(const[x,s]of[[46,-1],[176,1]]){E(x,226,27,25,'#fff2d8');for(const i of[-10,0,10])L(`M${x+i} ${240} l0 9`,K,3);E(x,222,9,7,'#f08898',0)}
/* SIDONIE : la diva */
P('M352 268 C420 280 410 190 385 170 C372 158 392 138 406 150 C396 148 388 158 398 168 C430 200 425 295 350 284 Z','#3a2028');
for(const x of[300,340]){P(`M${x-7} 236 L${x-4} 282 L${x+6} 282 L${x+9} 236 Z`,'#3a2028');E(x+(x<320?-6:8),285,16,8,'#3a2028')}
b=P('M320 160 C300 170 278 205 282 232 C286 258 354 258 358 232 C362 205 340 170 320 160 Z','#f6e4c4');cel(b,'rgba(90,40,70,.22)',20,8);
P('M308 118 C296 140 326 150 308 182 L332 182 C350 150 318 140 332 118 Z','#f6e4c4');
for(let i=0;i<9;i++){const a=.15+i*.34;E(320-Math.cos(a)*19,173+Math.sin(a)*13,5,5,'#fffaff',2)}
P('M292 96 L228 60 L278 140 Z','#3a2028');P('M348 96 L412 60 L362 140 Z','#3a2028');P('M284 102 L246 78 L278 122 Z','#f08898',0);P('M356 102 L394 78 L362 122 Z','#f08898',0);
h=P('M320 68 C276 68 270 100 280 118 C290 138 306 158 320 158 C334 158 350 138 360 118 C370 100 364 68 320 68 Z','#f6e4c4');cel(h,'rgba(90,40,70,.2)',18,6);
E(320,128,23,25,'#3a2028',0);
eye(301,103,17,3,3,'#30a8ff',.5);eye(340,103,17,-3,3,'#30a8ff',.5);
P('M283 101 C284 80 318 80 319 101 Z','#c890c8',3);P('M322 101 C323 80 357 80 358 101 Z','#c890c8',3);
L('M284 98 l-12 -8 M287 91 l-9 -11 M357 98 l12 -8 M354 91 l9 -11',K,4);L('M284 72 Q300 62 314 74 M326 68 Q342 58 358 66',K,4);
P('M312 125 L328 125 L320 133 Z','#f08898',2);P('M304 141 Q320 134 336 141 Q328 155 320 148 Q312 155 304 141 Z','#e0245c',3);E(342,132,2.5,2.5,K,0);
L('M284 210 Q250 215 252 180',K,15);L('M284 210 Q250 215 252 180','#3a2028',9);E(252,170,13,13,'#3a2028');E(252,148,21,21,'#f0486c',3);L('M236 140 q16 8 32 2 M233 152 q18 8 36 -2 M244 130 q-6 18 6 38','#ffb0c0',3);
/* PLUME : survolté */
for(const[x,y]of[[446,200],[452,225],[614,200],[608,228]])L(`M${x} ${y} q-8 6 0 12 q8 6 0 12`,'#fff',3);
L('M560 262 q40 8 36 -26 q-2 -16 12 -18',K,13);L('M560 262 q40 8 36 -26 q-2 -16 12 -18','#f4b49c',7);
for(const x of[512,548]){L(`M${x} 255 l${x<530?-10:10} 26`,K,13);L(`M${x} 255 l${x<530?-10:10} 26`,'#f4b49c',7);E(x+(x<530?-14:14),284,13,7,'#f4b49c')}
b=P('M506 204 L554 204 L568 262 Q530 274 492 262 Z','#e8e04a');cel(b,'rgba(120,70,0,.25)',18,6);L('M500 236 l10 -9 l10 9 l10 -9 l10 9 l10 -9 l10 9','#e0486c',5);
P('M492 130 L436 66 L462 184 Z','#f4b49c');P('M568 130 L624 66 L598 184 Z','#f4b49c');P('M484 130 L450 90 L466 160 Z','#e8708c',0);P('M576 130 L610 90 L594 160 Z','#e8708c',0);
h=P('M530 82 C480 82 466 130 474 160 C482 200 506 212 530 212 C554 212 578 200 586 160 C594 130 580 82 530 82 Z','#f8bca4');cel(h,'rgba(130,40,60,.2)',22,8);
L('M510 96 q20 -8 40 0 M506 106 q24 -8 48 0','#b06468',3);L('M528 82 q-6 -18 6 -22 q10 0 4 10',K,3);
eye(506,140,27,4,0,'#70d030',.22);eye(558,136,32,-5,2,'#70d030',.2);L('M486 150 l8 -4 M488 126 l8 4 M578 152 l-8 -5 M580 118 l-8 6','#e05060',2);
E(531,170,7,5,'#e8607c',2);P('M500 180 Q531 214 564 178 Q531 190 500 180 Z','#7a1830',3);P('M522 186 l0 11 l9 0 l0 -10 Z','#fff',2);P('M532 187 l0 10 l9 -1 l0 -10 Z','#fff',2);
L('M506 215 Q480 225 476 208',K,13);L('M506 215 Q480 225 476 208','#f4b49c',7);P('M462 184 L490 184 L486 208 L466 208 Z','#fff',3);L('M462 190 q-12 4 2 12',K,4);E(476,185,13,4,'#6a3a20',2);L('M470 176 q-6 -8 2 -14 M484 176 q-6 -8 2 -14','#fff',3);
P('M600 130 q10 14 0 18 q-10 -4 0 -18','#90e0ff',2);
/* étiquettes */
for(const[x,n,s]of[[110,'BOUBOULE','La grosse baffe'],[320,'SIDONIE','La pelote de diva'],[530,'PLUME','Trop de café']]){P(`M${x-84} 302 L${x+84} 296 L${x+80} 338 L${x-80} 344 Z`,'#ffe066',3);T(n,x,322,'900 21px sans-serif','#fff',6);g.font='bold 11px sans-serif';g.fillStyle=K;g.fillText(s,x,337)}
"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1920,'height':1080});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.set_content('<canvas id="c" width="1920" height="1080"></canvas><script>document.getElementById("c").getContext("2d").scale(3,3);'+js+'</script>')
    print(errs)
    open('chats-cartoon.png','wb').write(base64.b64decode(pg.evaluate('document.getElementById("c").toDataURL()').split(',')[1]));b.close()
