import base64,io,math,subprocess
import numpy as np
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
a=open('anim_run.py').read()
js=a[a.index("js=r'''")+7:a.index("'''\nPAL")]
exec(a[a.index('PAL=np.array'):a.index('import math\ndef params')])
H=96
top=r"""
/* Bouboule vu de dessus : d = bas, haut, droite ; s = pas ; k = attaque */
function bouTop(d,s,k){const F='#b87a3e',D='#4a2a1c',W='#fff2d8';
 const paw=(x,y,r,pad)=>{E(x,y,r,r*.85,W);if(pad)E(x,y,r*.36,r*.3,'#f08898',0)};
 const b=-Math.abs(s)*1.5;
 const face=(x,y)=>{eye(x-6,y,3.6,'#f0b820',1);eye(x+6,y,3.6,'#f0b820',-1);P(`M${x-12} ${y-6} L${x-1} ${y-2} L${x-2} ${y+.5} L${x-12} ${y-3} Z`,D,0);P(`M${x+12} ${y-6} L${x+1} ${y-2} L${x+2} ${y+.5} L${x+12} ${y-3} Z`,D,0);E(x,y+7,8,4.6,W,1);E(x,y+5,2.6,1.7,'#f08898',0);L(`M${x-4} ${y+9} q4 3 8 0`,'#7a1830',1.2)};
 const ears=(x,y)=>{P(`M${x-13} ${y-7} L${x-17} ${y-21} L${x-3} ${y-13} Z`,F);P(`M${x+13} ${y-7} L${x+17} ${y-21} L${x+3} ${y-13} Z`,F);P(`M${x-12} ${y-10} L${x-14} ${y-17} L${x-7} ${y-13} Z`,'#f08898',0);P(`M${x+12} ${y-10} L${x+14} ${y-17} L${x+7} ${y-13} Z`,'#f08898',0)};
 const headShape=(x,y)=>P(`M${x} ${y-15} C${x-12} ${y-15} ${x-17} ${y-7} ${x-16} ${y} L${x-21} ${y+4} L${x-14} ${y+6} L${x-16} ${y+11} L${x-8} ${y+11} C${x-4} ${y+15} ${x+4} ${y+15} ${x+8} ${y+11} L${x+16} ${y+11} L${x+14} ${y+6} L${x+21} ${y+4} L${x+16} ${y} C${x+17} ${y-7} ${x+12} ${y-15} ${x} ${y-15} Z`,F);
 if(d==0){T(`M32 18 Q${32+s*14} 4 ${40+s*12} 6`,'#8a5630',7);E(32,30+b,18,17,F);L(`M24 ${17+b} l5 4 M40 ${17+b} l-5 4 M18 ${26+b} l7 2 M46 ${26+b} l-7 2`,D,2.6);
  if(k<0){paw(20,53-Math.max(0,s)*4,6,0);paw(44,53-Math.max(0,-s)*4,6,0)}
  ears(32,38+b);headShape(32,38+b);L(`M32 ${25+b} v5 M27 ${26+b} l1 4 M37 ${26+b} l-1 4`,D,2);face(32,39+b)}
 else if(d==1){if(k<0){paw(20,17-Math.max(0,s)*4,6,0);paw(44,17-Math.max(0,-s)*4,6,0)}
  ears(32,25+b);headShape(32,25+b);L(`M32 ${12+b} v10 M25 ${14+b} l3 8 M39 ${14+b} l-3 8`,D,2.6);E(32,43+b,18,16,F);L(`M32 ${32+b} v20 M20 ${38+b} l8 3 M44 ${38+b} l-8 3 M21 ${47+b} l8 2 M43 ${47+b} l-8 2`,D,2.6);T(`M32 57 Q${32+s*14} 68 ${42+s*10} 64`,'#8a5630',7)}
 else{T(`M13 36 Q0 ${30+s*8} 5 ${18+s*6}`,'#8a5630',7);
  if(k<0){paw(17+s*5,52,5,0);paw(43-s*5,52,5,0)}
  E(27,37+b,19,14,F);L(`M17 ${27+b} l3 8 M26 ${24+b} l1 9 M14 ${37+b} l7 3`,D,2.6);
  if(k<0)paw(30-s*5,54,5.5,0);
  ears(42,31+b);headShape(42,31+b);L(`M42 ${18+b} v5 M37 ${19+b} l1 4 M47 ${19+b} l-1 4`,D,2);face(44,32+b);
  if(k<0)paw(50+s*5,53,5.5,0)}
 if(k>=0){const t=[0,1,2,3][k];
  const arc=(p,q)=>{if(t==1||t==2){L(p,'#fff6d0',4);L(q,'#ffb040',2.4)}};
  if(d==0){paw(19,53,6,1);const y=[50,66,64,56][t],x=[52,42,30,42][t];arc('M60 50 Q42 78 8 58','M54 52 Q40 70 16 58');paw(x,y,[10,12,11,8][t],1)}
  if(d==1){paw(19,19,6,0);const y=[20,2,4,14][t],x=[52,42,30,42][t];arc('M60 20 Q42 -8 8 12','M54 18 Q40 0 16 12');paw(x,y,[10,12,11,8][t],0)}
  if(d==2){paw(30,54,5.5,0);const x=[46,62,60,52][t],y=[20,34,50,52][t];arc('M42 10 Q82 26 60 60','M44 17 Q70 30 57 54');paw(x,y,[10,12,11,8][t],1)}}}
"""
spec=open('spec.py').read()
sj=spec[spec.index('js=head+r"""')+12:spec.index("q.textAlign='center';q.font='bold 14px serif'")].replace('const q=O;','let q=O;')
idx=open('index.html').read(); head=idx[idx.index('<script>')+8:idx.index('/* décor pré-dessiné */')]
def img(u):return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.set_content('<script>'+js+top+'</script>')
    def spr(d,s,k):
        return pixel(np.array(img(pg.evaluate(f"(()=>{{const c=document.createElement('canvas');c.width={WW*4};c.height={H*4};g=c.getContext('2d');g.scale(4,4);g.translate(18,14);bouTop({d},{s},{k});return c.toDataURL()}})()"))))
    cat={}
    for d in (0,1,2):
        cat[d,'idle']=[spr(d,0,-1)]
        cat[d,'walk']=[spr(d,s,-1) for s in (1,0,-1,0)]
        cat[d,'atk']=[spr(d,0,k) for k in range(4)]
    for key in list(cat):
        if key[0]==2: cat[3,key[1]]=[f.transpose(Image.FLIP_LEFT_RIGHT) for f in cat[key]]
    pg2=b.new_page();pg2.on('pageerror',lambda e:errs.append(str(e)))
    pg2.set_content('<canvas id="c" width="480" height="270"></canvas><button id="b"></button><script>'+head+sj+'</script>')
    G={n:img(pg2.evaluate(f"(()=>{{const [c,x]=mk(130,150);q=x;q.imageSmoothingEnabled=false;{n}(65,75);return c.toDataURL()}})()")) for n in ('sheetGhost','penGhost','clockGhost','bookGhost')}
    print(errs);b.close()
def sized(n,w):
    s=G[n];return s.resize((w,w*150//130),Image.NEAREST)
GS={'sheetGhost':sized('sheetGhost',156),'penGhost':sized('penGhost',156),'clockGhost':sized('clockGhost',156),'bookGhost':sized('bookGhost',182)}
CS={k:[f.resize((WW*2,H*2),Image.NEAREST) for f in v] for k,v in cat.items()}
bg=Image.open('fond-chambre.png').convert('RGBA')
FPS=20
def lerp(path,t):
    if t<=path[0][0]:return path[0][1:]
    for (t0,x0,y0),(t1,x1,y1) in zip(path,path[1:]):
        if t0<=t<=t1:
            u=(t-t0)/(t1-t0);return x0+(x1-x0)*u,y0+(y1-y0)*u
    return path[-1][1:]
catp=[(0,400,900),(1.6,720,760),(2.3,720,760),(3.8,1180,760),(4.6,1180,760),(5.8,1180,620),(6.5,1180,620),(8.0,600,600),(8.8,600,600),(10,900,820)]
# (début, fin, direction, état)
acts=[(0,1.6,2,'walk'),(1.6,1.9,2,'idle'),(1.9,2.3,2,'atk'),(2.3,3.8,2,'walk'),(3.8,4.1,2,'idle'),(4.1,4.5,2,'atk'),(4.5,4.6,1,'idle'),(4.6,5.8,1,'walk'),(5.8,6.0,1,'idle'),(6.0,6.4,1,'atk'),(6.4,6.5,3,'idle'),(6.5,8.0,3,'walk'),(8.0,8.3,3,'idle'),(8.3,8.7,3,'atk'),(8.7,8.8,0,'idle'),(8.8,10,0,'walk'),(10,11,0,'idle')]
# spectres : chemin, instant du coup fatal
gh=[('sheetGhost',[(0,1500,930),(2.05,845,765)],2.05),
    ('penGhost',[(0,1750,520),(1.5,1480,720),(4.25,1310,755)],4.25),
    ('clockGhost',[(0,200,450),(3.0,700,420),(4.8,1000,450),(6.15,1185,500)],6.15),
    ('bookGhost',[(0,120,620),(6,380,580),(8.45,465,595)],8.45),
    ('sheetGhost',[(3,100,330),(11,1150,470)],None)]
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r',str(FPS),'-i','-','-c:v','libx264','-crf','19','-pix_fmt','yuv420p','jeu-apercu.mp4'],stdin=subprocess.PIPE)
keep={}
for n in range(11*FPS):
    t=n/FPS;F=bg.copy();d=ImageDraw.Draw(F)
    cx,cy=lerp(catp,t);items=[]
    st=next((x for x in acts if x[0]<=t<x[1]),acts[-1]);fr=CS[st[2],st[3]]
    i=int((t-st[0])/.1)%4 if st[3]=='walk' else min(3,int((t-st[0])/.1)) if st[3]=='atk' else 0
    items.append((cy,'cat',cx,cy,fr[i]))
    fx=[]
    for name,path,die in gh:
        if t<path[0][0]:continue
        x,y=lerp(path,t)
        if die is not None and t>=die:
            a2=t-die
            if a2<.6:fx.append((path[-1][1],path[-1][2]-60,a2))
            continue
        items.append((y,name,x,y,GS[name]))
    for y,kind,x,yy,s in sorted(items,key=lambda i:i[0]):
        r=44 if kind=='cat' else 40
        sh=Image.new('RGBA',(2*r,30));ImageDraw.Draw(sh).ellipse((0,0,2*r-1,29),fill=(10,0,24,130));F.alpha_composite(sh,(int(x-r),int(yy-16)))
        if kind=='cat':F.alpha_composite(s,(int(x-100),int(yy-146)))
        else:F.alpha_composite(s,(int(x-s.width/2),int(yy-s.height+20+8*math.sin(t*5+x*.01))))
    # encre du stylo
    for t0 in (1.6,2.6,3.5):
        a2=t-t0
        if 0<=a2<.8:
            x0,y0=lerp(gh[1][1],t0);x1,y1=lerp(catp,t0+.8)
            x=x0+(x1-x0)*a2/.8+(0);y=y0-70+(y1-60-y0+70)*a2/.8-90*math.sin(a2/.8*3.14)
            d.ellipse((x-12,y-12,x+12,y+12),fill=(224,48,60),outline=(40,4,16),width=4)
    for x,y,a2 in fx:
        R=20+a2*190
        for j in range(10):
            an=j*.628+x;px,py=x+math.cos(an)*R,y+math.sin(an)*R*.8;z=max(2,int(16*(1-a2/.6)))
            d.rectangle((px-z,py-z,px+z,py+z),fill=[(255,246,208),(255,176,64),(170,160,255)][j%3])
    sl=.72-(.06 if t>7 else 0)
    d.rectangle((879,30,1173,50),fill=(42,32,72));d.rectangle((879,30,879+int(294*sl),50),fill=(111,214,255))
    out=F.convert('RGB');ff.stdin.write(out.tobytes())
    if n in (38,82,121,170):keep[n]=out
ff.stdin.close();ff.wait()
m=Image.new('RGB',(1920,1080))
for i,k in enumerate(sorted(keep)):m.paste(keep[k].resize((960,540)),((i%2)*960,(i//2)*540))
m.save('s.png')
W=Image.new('RGB',(2000,1200),(90,60,100))
for r,d in enumerate((0,1,2)):
    for c,f in enumerate(cat[d,'walk'][:1]+cat[d,'atk']):
        big=f.resize((400,304),Image.NEAREST);W.paste(big,(c*400,r*400+40),big)
W.resize((1000,600)).save('sheet.png')
