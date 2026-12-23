import base64,io
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from playwright.sync_api import sync_playwright
js=r'''
const K='#1a0c14';let g,B=0,F1=0,F2=0,SW=0,k=-1;
function tail(x,y,fn){g.save();g.translate(x,y);g.rotate(SW);g.translate(-x,-y);fn();g.restore()}
function P(d,f,lw=1.3){const p=new Path2D(d);g.lineJoin=g.lineCap='round';if(lw){g.lineWidth=lw*2;g.strokeStyle=K;g.stroke(p)}if(f){g.fillStyle=f;g.fill(p)}}
function E(x,y,rx,ry,f,lw=1.3){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);if(lw){g.lineWidth=lw*2;g.strokeStyle=K;g.stroke()}g.fillStyle=f;g.fill()}
function L(d,c=K,w=1.3){g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(d))}
function T(d,c,w){L(d,K,w+2.6);L(d,c,w)}
const eye=(x,y,r,iris,dx=0,pr=.6)=>{E(x,y,r,r*1.1,'#ffffff',1);E(x+dx,y+.3,r*pr,r*pr,iris,0);E(x+dx,y+.6,r*pr*.6,r*pr*.65,K,0)};
/* vues : 0 face, 1 profil, 2 dos, 3 attaque */
function bouboule(v){const F='#b87a3e',D='#4a2a1c',W='#fff2d8';
 tail(v==1?20:46,48,()=>T(v==1?'M20 48 Q6 48 9 30':'M46 48 Q60 46 55 30','#8a5630',7));
 E(25,57-F1,6,4,W);E(39,57-F2,6,4,W);g.translate(0,B);
 P('M32 30 C16 30 10 44 13 51 L9 53 L15 55 C20 61 44 61 49 55 L55 53 L51 51 C54 44 48 30 32 30 Z',F);
 if(v!=2)P(v==1?'M40 40 Q52 44 48 55 L43 52 L40 57 L36 52 Q32 43 40 40 Z':'M32 40 C23 40 21 49 24 53 L27 51 L28 56 L32 53 L36 56 L37 51 L40 53 C43 49 41 40 32 40 Z',W,.8);
 const h=v==1?4:0;
 P(`M${18+h} 22 L${15+h} 4 L${29+h} 13 Z`,F);P(`M${46+h} 22 L${49+h} 4 L${35+h} 13 Z`,F);if(v!=2){P(`M${19+h} 17 L${18+h} 9 L${25+h} 13 Z`,'#f08898',0);P(`M${45+h} 17 L${46+h} 9 L${39+h} 13 Z`,'#f08898',0)}
 P(`M${32+h} 10 C${20+h} 10 ${16+h} 19 ${17+h} 26 L${12+h} 30 L${19+h} 31 L${16+h} 36 L${24+h} 35 C${28+h} 39 ${36+h} 39 ${40+h} 35 L${48+h} 36 L${45+h} 31 L${52+h} 30 L${47+h} 26 C${48+h} 19 ${44+h} 10 ${32+h} 10 Z`,F);
 if(v==2){L('M32 12 v8 M26 13 l2 6 M38 13 l-2 6 M20 42 l7 3 M44 42 l-7 3 M22 49 l7 2 M42 49 l-7 2',D,2.6)}
 else{const x=v==1?38:32;L(`M${x} 11 v5 M${x-5} 12 l1 4 M${x+5} 12 l-1 4`,D,2);
  eye(x-6,23,4,'#f0b820',1);eye(x+6,23,4,'#f0b820',-1);P(`M${x-13} 16 L${x-1} 21 L${x-2} 23.5 L${x-13} 19.5 Z`,D,0);P(`M${x+13} 16 L${x+1} 21 L${x+2} 23.5 L${x+13} 19.5 Z`,D,0);
  E(x,31,9,5.5,W,1);E(x,28.5,3,2,'#f08898',0);P(`M${x-6} 32 Q${x} 39 ${x+6} 32 Q${x} 35 ${x-6} 32 Z`,'#7a1830',.7);P(`M${x-4.5} 33 l1.5 4 l2 -3 Z`,'#ffffff',0);P(`M${x+4.5} 33 l-1.5 4 l-2 -3 Z`,'#ffffff',0)}
 const paw=(x,y,r)=>{E(x,y,r,r*.92,W);if(v!=2){E(x,y-1,r*.34,r*.28,'#f08898',0);L(`M${x-r*.4} ${y+r*.45} v${r*.4} M${x+r*.4} ${y+r*.45} v${r*.4}`,K,1.2)}};
 if(v==3){paw(12,49,6.5);if(k<2)paw(52+k*2,38-k*9,9+k);else if(k<5){L('M40 14 Q70 24 62 56','#fff6d0',3.5);L('M44 22 Q62 32 56 52','#ffb040',2.4);paw(52,49,12.5-(k-2))}else paw(52,47,9)}else if(v==1){paw(16,47-F2,7);paw(47,48-F1,8)}else{paw(13,47,8);paw(51,47,8)}}
function sidonie(v){const C='#f6e4c4',D='#3a2028';
 tail(v==1?24:40,50,()=>T(v==1?'M24 50 C4 56 4 30 14 30':'M40 50 C62 56 62 32 52 28',D,4.5));
 for(const x of[27,37]){const f=x<32?F1:F2;T(`M${x} 49 v${8-f}`,D,3.2);E(x+(x<32?-1:1),59-f,4,2.6,D)}g.translate(0,B);
 P('M32 33 C25 37 21 45 23 50 C25 55 39 55 41 50 C43 45 39 37 32 33 Z',C);
 const h=v==1?3:0;
 P(`M${22+h} 19 L${8+h} 3 L${19+h} 29 Z`,D);P(`M${42+h} 19 L${56+h} 3 L${45+h} 29 Z`,D);if(v!=2){P(`M${20+h} 18 L${13+h} 9 L${19+h} 23 Z`,'#f08898',0);P(`M${44+h} 18 L${51+h} 9 L${45+h} 23 Z`,'#f08898',0)}
 P(`M${32+h} 8 C${19+h} 8 ${18+h} 18 ${21+h} 23 C${24+h} 28 ${28+h} 35 ${32+h} 35 C${36+h} 35 ${40+h} 28 ${43+h} 23 C${46+h} 18 ${45+h} 8 ${32+h} 8 Z`,C);
 if(v==2){E(32,13,6,3,'#c8a488',0)}else{const x=v==1?37:32;E(x,26,6.5,7,D,0);
  eye(x-5.5,19,4.3,'#30a8ff',.6,.55);eye(x+5.5,19,4.3,'#30a8ff',-.6,.55);
  for(const s of[-1,1]){const ex=x+s*5.5;P(`M${ex-4.6} 18.4 C${ex-4.4} 12.6 ${ex+4.4} 12.6 ${ex+4.6} 18.4 Z`,'#c890c8',.7);L(`M${ex+s*4} 17 l${s*3.5} -2.5`,K,1.3)}
  P(`M${x-2} 25 h4 l-2 2 Z`,'#f08898',0);P(`M${x-4} 29.5 Q${x} 27.5 ${x+4} 29.5 Q${x} 34 ${x-4} 29.5 Z`,'#e0245c',.6)}
 for(let i=0;i<6;i++)E(25.5+i*2.6+h*.5,37+Math.sin(i/5*3.14)*3,1.7,1.7,'#ffffff',.6);
 const yarn=(x,y,r)=>{E(x,y,r,r,'#f0486c');L(`M${x-r*.7} ${y-r*.2} q${r*.7} ${r*.6} ${r*1.4} ${-r*.1} M${x-r*.2} ${y-r*.8} q${-r*.4} ${r*.8} ${r*.3} ${r*1.6}`,'#ffc0d0',1)};
 if(v==3){if(k<2){T(`M25 41 Q14 40 ${12-k*2} ${30-k*4}`,D,3.2);yarn(12-k*3,27-k*5,6)}else if(k<6){T('M39 41 L48 36',D,3.2);const x=[52,62,70,76][k-2];L(`M48 36 Q${(48+x)/2} ${30+(k%2)*10} ${x} 36`,'#ffc0d0',1.6);yarn(x,36,6.5)}else{T('M25 41 Q16 45 15 36',D,3.2);yarn(14,32,3+(k-6)*2)}}
 else{T('M25 41 Q16 45 15 36',D,3.2);yarn(14,32,v==2?5:6)}}
function plume(v){const S='#f8bca4',Y='#e8e04a';
 tail(v==1?24:40,50,()=>T(v==1?'M24 50 Q8 56 10 40 q1 -6 -4 -7':'M40 50 Q56 56 54 40 q-1 -6 4 -7',S,2.4));
 const lunge=v==3&&k>=2&&k<6;for(const x of[28,36]){const f=x<32?F1:F2,l=x<32;T(`M${x} 50 l${lunge?(l?-7:5):(l?-2:2)} ${8-f}`,S,2.2);E(x+(lunge?(l?-8:6):(l?-3:3)),59-f,3.6,2.2,S)}g.translate(0,B);
 P('M25 37 h14 l4 15 q-11 4 -22 0 Z',Y);L('M24 46 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l2 2','#e0486c',1.6);
 const h=v==1?3:0;
 P(`M${21+h} 24 L${4+h} 3 L${13+h} 39 Z`,S);P(`M${43+h} 24 L${60+h} 3 L${51+h} 39 Z`,S);P(`M${19+h} 24 L${9+h} 11 L${14+h} 31 Z`,'#e8708c',0);P(`M${45+h} 24 L${55+h} 11 L${50+h} 31 Z`,'#e8708c',0);
 E(32+h,25,15,16,S);L(`M${32+h} 9 q-2 -6 2 -7 q3 0 1 3`,K,1.2);
 if(v==2){L('M25 18 q7 -3 14 0 M24 23 q8 -3 16 0 M26 28 q6 -2 12 0','#c87c78',1.2)}else{const x=v==1?37:32;
  eye(x-6.5,22,6.3,'#70d030',1,.3);eye(x+7,21,7.6,'#70d030',-1.2,.27);E(x,31,1.8,1.3,'#e8607c',0);
  P(`M${x-7} 33 Q${x} 43 ${x+8} 32 Q${x} 36 ${x-7} 33 Z`,'#7a1830',.7);P(`M${x-2} 35 h4.4 v3.4 h-4.4 Z`,'#ffffff',.4)}
 const cup=(x,y)=>{P(`M${x-4} ${y-4} h8 l-1 8 h-6 Z`,'#ffffff',1);E(x,y-4,3.6,1.2,'#6a3a20',0);L(`M${x-1} ${y-7} q-2 -2 0 -5`,'#ffffff',1.2)};
 if(v==3&&k>=2&&k<6){L(`M${2-k} 30 h10 M${1-k} 42 h13 M${4-k} 52 h9`,'#e8f8ff',1.8);T('M39 41 L49 38',S,2.2);L('M50 28 q12 8 4 22','#ffffff',2.4);L('M55 27 q12 10 3 25','#90e0ff',1.6);E(51,38,3.6,3.6,S)}
 else{T('M25 41 Q17 46 15 42',S,2.2);cup(13,40);L('M56 44 q3 3 0 6 q-3 3 0 6 M8 50 q-3 3 0 6','#e8f8ff',1.2)}}
'''
PAL=np.array([[int(h[i:i+2],16) for i in (0,2,4)] for h in "1a0c14 b87a3e 8a5630 4a2a1c fff2d8 f08898 ffffff f0b820 7a1830 fff6d0 ffb040 f6e4c4 3a2028 c8a488 30a8ff c890c8 e0245c f0486c ffc0d0 f8bca4 e8e04a e0486c e8708c 70d030 e8607c c87c78 6a3a20 e8f8ff 90e0ff".split()])
H,WW=76,100
def pixel(a):
    a=a.astype(int);idx=((a[:,:,None,:3]-PAL[None,None])**2).sum(3).argmin(2);idx[a[:,:,3]<128]=len(PAL)
    bl=idx.reshape(H,4,WW,4).transpose(0,2,1,3).reshape(H,WW,16)
    cnt=np.stack([(bl==i).sum(2) for i in range(len(PAL)+1)],2);cnt[:,:,0]=(cnt[:,:,0]*1.35).astype(int)
    m=cnt.argmax(2);s=np.zeros((H,WW,4),np.uint8);on=m<len(PAL);s[on,:3]=PAL[m[on]];s[on,3]=255
    ink=(m==0)|~on;o=s.astype(float)
    nb=lambda dy,dx:np.roll(np.roll(ink,dy,0),dx,1)
    fill=on&(m!=0)
    shade=fill&(nb(-1,0)|nb(-2,0)|nb(0,-1)|nb(-2,-2))
    light=fill&~shade&(nb(1,0)|nb(1,1))&(s[:,:,:3].sum(2)<700)
    o[shade,:3]=o[shade,:3]*.72+np.array([70,20,80])*.28
    o[light,:3]=o[light,:3]*.65+np.array([255,246,220])*.35
    return Image.fromarray(o.clip(0,255).astype(np.uint8))

import math
def params(mode,i):
    if mode=='idle': return dict(v=0,B=[0,0,.6,1.2,1.4,1.2,.6,0][i],F1=0,F2=0,SW=.1*math.sin(i/8*6.283),k=-1)
    if mode=='walk': s=math.sin(i/8*6.283); return dict(v=1,B=-abs(s)*1.8,F1=max(0,s)*4,F2=max(0,-s)*4,SW=.14*s,k=-1)
    return dict(v=3,B=[1,2,-1,0,0,0,1,0][i],F1=0,F2=0,SW=[.1,.2,-.2,-.2,-.1,0,0,0][i],k=i)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.set_content('<script>'+js+'</script>')
    S={}
    for n in ('bouboule','sidonie','plume'):
        for mode in ('idle','walk','atk'):
            fr=[]
            for i in range(8):
                q=params(mode,i)
                dx=[0,-3,6,12,14,10,4,0][i] if (n=='plume' and mode=='atk') else 0
                u=pg.evaluate(f"""(()=>{{const c=document.createElement('canvas');c.width={WW*4};c.height={H*4};g=c.getContext('2d');g.scale(4,4);g.translate({14+dx},10);B={q['B']};F1={q['F1']};F2={q['F2']};SW={q['SW']};k={q['k']};{n}({q['v']});return c.toDataURL()}})()""")
                fr.append(pixel(np.array(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA'))))
            S[n,mode]=fr
    print(errs);b.close()
def font(z):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',z)
frames=[]
for i in range(8):
    W=Image.new('RGB',(1200,900),(36,24,80));d=ImageDraw.Draw(W)
    for j,t in enumerate(['AU REPOS','MARCHE','ATTAQUE']):d.text((180+200+j*333,40),t,font=font(28),fill=(255,224,102),anchor='mm')
    for r,(n,col) in enumerate([('bouboule',(144,74,36)),('sidonie',(86,46,116)),('plume',(22,99,99))]):
        y=80+r*272;d.rounded_rectangle((15,y,1185,y+260),20,fill=col)
        d.text((110,y+130),n.upper(),font=font(26),fill='white',anchor='mm')
        for j,mode in enumerate(['idle','walk','atk']):
            x=380+j*333-(14+32)*3
            sx=380+j*333
            d.ellipse((sx-60,y+210,sx+60,y+234),fill=tuple(int(c*.6) for c in col))
            sp=S[n,mode][i].resize((WW*3,H*3),Image.NEAREST);W.paste(sp,(x,y+20),sp)
    frames.append(W)
pal=frames[2].quantize(255,dither=Image.Dither.NONE)
q=[f.quantize(palette=pal,dither=Image.Dither.NONE) for f in frames]
q[0].save('chats-animes.gif',save_all=True,append_images=q[1:],duration=110,loop=0)
m=Image.new('RGB',(2400,1800));[m.paste(frames[i],((n%2)*1200,(n//2)*900)) for n,i in enumerate([0,2,3,6])];m.resize((1600,1200)).save('s.png')
