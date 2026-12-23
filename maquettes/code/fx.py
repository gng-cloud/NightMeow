import math,random,subprocess,cv2
src=open('game.py').read(); exec(src[:src.index('FPS=20')])
from PIL import ImageFont
random.seed(4)
FPS=30
F_=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',15)
def word(txt,col,scale):
    w=Image.new('RGBA',(150,30));d=ImageDraw.Draw(w);d.fontmode='1'
    d.text((75,15),txt,font=F_,fill=col,anchor='mm',stroke_width=2,stroke_fill=(26,12,20))
    return w.resize((int(150*scale),int(30*scale)),Image.NEAREST)
cx,cy=960,760
# coups : instant, sens (1 droite, -1 gauche), force, mot
hits=[(.8,1,1.0,'PAF !'),(2.0,1,1.25,'BIM !'),(3.9,-1,1.9,'BOUM !!')]
parts=[]
for h,(t,s,f,w) in enumerate(hits):
    ix,iy=cx+s*150,cy-60
    L=[]
    for i in range(int(46*f)):
        an=random.uniform(-1.2,1.2) if i%3 else random.uniform(-3.14,3.14)
        v=random.uniform(250,900)*f**.5
        kind='paper' if (h>0 and i%4==0) else 'spark'
        L.append((s*math.cos(an)*v,math.sin(an)*v-160,random.uniform(.25,.75),random.choice([(255,250,220),(255,200,70),(255,110,40)]),kind,random.random()*6))
    parts.append((ix,iy,L))
def flash(sp,a):
    r,g,b,al=sp.split();w=Image.new('RGB',sp.size,(255,255,255))
    o=Image.blend(sp.convert('RGB'),w,a).convert('RGBA');o.putalpha(al);return o
def frame(t,freeze):
    img=bg.copy()
    fxl=np.zeros((270,480,3),np.uint8); sol=Image.new('RGBA',(480,270)); d=ImageDraw.Draw(sol)
    face=2 if t<3.2 else 3
    k=-1
    for (h,s,f,w) in hits:
        u=t-h
        if -.28<=u<0:k=0
        elif 0<=u<.08:k=1
        elif .08<=u<.2:k=2
        elif .2<=u<.34:k=3
    lunge=0
    for (h,s,f,w) in hits:
        u=t-h
        if -.05<u<.3: lunge=s*40*max(0,1-abs(u-.05)/.25)
    sp=CS[face,'atk'][k] if k>=0 else CS[face,'idle'][0]
    items=[]
    # copie hantée
    if t<2.0:
        u=t-.8
        x=cx+165+(0 if u<0 else 90*math.sin(min(1,u/.5)*1.57)-70*max(0,u-.5))
        g=GS['sheetGhost']
        if 0<=u<.14: g=flash(g,.95 if int(u*30)%2==0 else .4)
        items.append((x,cy+4,g,1+(.25*max(0,1-u/.15) if u>=0 else 0)))
    # réveil
    if 2.4<t<3.9:
        x=cx-520+360*min(1,(t-2.4)/1.3)
        items.append((x,cy+4,GS['clockGhost'],1))
    for x,y,g,sq in items:
        sh=Image.new('RGBA',(90,28));ImageDraw.Draw(sh).ellipse((0,0,89,27),fill=(10,0,24,130));img.alpha_composite(sh,(int(x-45),int(y-12)))
        if sq!=1:g=g.resize((int(g.width*sq),int(g.height/sq)),Image.NEAREST)
        img.alpha_composite(g,(int(x-g.width/2),int(y-g.height+20+7*math.sin(t*6))))
    sh=Image.new('RGBA',(100,30));ImageDraw.Draw(sh).ellipse((0,0,99,29),fill=(10,0,24,140));img.alpha_composite(sh,(int(cx+lunge-50),cy-16))
    img.alpha_composite(sp,(int(cx+lunge-100),cy-146))
    words=[]
    white=0
    for hi,(h,s,f,w) in enumerate(hits):
        u=t-h
        ix,iy,L=parts[hi]; X,Y=ix//4,iy//4
        if -.28<=u<0:  # charge : braises qui convergent vers la patte
            p=(u+.28)/.28
            for j in range(14):
                an=j*.449+p*3; r=(1-p)*34*f+3
                px,py=(cx+s*40)//4+math.cos(an)*r,(cy-55)//4+math.sin(an)*r
                cv2.rectangle(fxl,(int(px),int(py)),(int(px)+1,int(py)+1),(255,170,50),-1)
        if u<0 or u>.9: continue
        if u<.3:  # trois griffures de feu
            q=min(1,u/.07); fade=1-max(0,u-.12)/.18
            for j,off in enumerate((-11,0,11)):
                pts=[]
                for i in range(13):
                    a=-1.15+2.3*(i/12)*q
                    pts.append((int(X-s*16*f+s*math.cos(a)*(30*f+j*1.5)),int(Y+off*f*.8+math.sin(a)*24*f)))
                for wid,col in ((int(6*f)+1,(200,60,20)),(int(3*f)+1,(255,170,40)),(1,(255,255,230))):
                    for i in range(12):
                        ww=max(1,int(wid*math.sin((i+.5)/12*3.14)))
                        cv2.line(fxl,pts[i],pts[i+1],tuple(int(c*fade) for c in col),ww)
        if u<.1:  # étoile d'impact
            R=(7+u*110)*f**.6
            pts=[(int(X+math.cos(j*.393+hi)*R*(1 if j%2==0 else .35)),int(Y+math.sin(j*.393+hi)*R*(1 if j%2==0 else .35))) for j in range(16)]
            cv2.fillPoly(fxl,[np.array(pts)],(255,200,80) if u>.06 else (255,255,235))
            cv2.circle(fxl,(X,Y),int(R*.22),(255,255,255),-1)
        if u<.4:  # onde de choc
            a=1-u/.4; R=int((8+u*200)*f)
            cv2.ellipse(fxl,(X,(cy-4)//4),(R,int(R*.42)),0,0,360,(int(255*a),int(210*a),int(150*a)),max(1,int(4*a*f)))
        for vx,vy,life,col,kind,ph in L:
            if u>=life: continue
            px=(ix+vx*u*(1-u*.45))/4; py=(iy+vy*u+900*u*u)/4
            if kind=='paper':
                c=math.cos(ph+u*18)*4; e=math.sin(ph+u*11)*3
                d.polygon([(px-c,py-e),(px+e,py-c),(px+c,py+e),(px-e,py+c)],fill=(240,236,248,255),outline=(90,70,120,255))
            else:
                tx,ty=px-vx*.008*(1-u),py-(vy+1800*u)*.008*(1-u)
                cv2.line(fxl,(int(px),int(py)),(int(tx),int(ty)),col,2 if u<life*.5 else 1)
        if u<.7:
            pop=1.25 if u<.08 else 1
            words.append((word(w,(255,224,102) if f<1.5 else (255,120,60),(4+f*1.4)*pop/2),ix+s*10,iy-130-u*60))
            words.append((word(str(int(24*f*f)),(255,255,255),2.6),ix+s*110,iy-20-u*160))
        if u<.05*f: white=max(white,.14 if f>1.5 else 0)
    img.alpha_composite(sol.resize((1920,1080),Image.NEAREST))
    a=np.array(img.convert('RGB'))
    glow=cv2.GaussianBlur(fxl,(0,0),6)
    a=cv2.add(a,cv2.resize(cv2.convertScaleAbs(glow,alpha=.55),(1920,1080)))
    big=cv2.resize(fxl,(1920,1080),interpolation=cv2.INTER_NEAREST)
    m=big.max(2)>25; a[m]=np.maximum(a[m],big[m])
    out=Image.fromarray(a).convert('RGBA')
    for im,x,y in words: out.alpha_composite(im,(int(x-im.width/2),int(y-im.height/2)))
    # caméra : zoom et secousse
    sx=sy=0;z=1.9
    for h,s,f,w in hits:
        u=t-h
        if 0<=u<.3:
            amp=16*f*f*(1-u/.3); sx+=random.uniform(-amp,amp); sy+=random.uniform(-amp,amp)
            z+=.12*f*(1-u/.3)
    w,hh=1920/z,1080/z
    x0=min(max(cx-w/2+sx,0),1920-w); y0=min(max(cy-80-hh/2+sy,0),1080-hh)
    out=out.crop((int(x0),int(y0),int(x0+w),int(y0+hh))).resize((1920,1080),Image.NEAREST).convert('RGB')
    if white: out=Image.blend(out,Image.new('RGB',out.size,(255,240,220)),white)
    return out
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r',str(FPS),'-i','-','-c:v','libx264','-crf','20','-preset','fast','-pix_fmt','yuv420p','jeu-effets.mp4'],stdin=subprocess.PIPE)
keep=[]
def emit(o): ff.stdin.write(o.tobytes())
def run(t0,t1,speed,label=None):
    t=t0;done=set()
    while t<t1:
        o=frame(t,False)
        if label:
            l=word(label,(255,255,255),5);o.paste(l,(960-l.width//2,930),l)
        emit(o)
        for h,s,f,w in hits:
            if h not in done and h+.03<=t<h+.12:
                done.add(h);keep.append(o)
                for _ in range(int(3*f)): emit(o)
        t+=speed/FPS
run(0,5.0,1)
run(3.55,4.7,.3,'AU RALENTI')
ff.stdin.close();ff.wait()
m=Image.new('RGB',(1920,1080))
for i,k in enumerate([keep[0],keep[2],frame(2.18,False),frame(4.1,False)]):m.paste(k.resize((960,540)),((i%2)*960,(i//2)*540))
m.save('s.png')
