import math,random,subprocess,cv2
src=open('game.py').read(); exec(src[:src.index('FPS=20')])
from PIL import ImageFont
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.set_content('<canvas id="c" width="480" height="270"></canvas><button id="b"></button><script>'+head+sj+'</script>')
    prof=img(pg.evaluate("(()=>{const [c,x]=mk(220,200);q=x;q.imageSmoothingEnabled=false;profGhost(110,100);return c.toDataURL()})()"));b.close()
random.seed(7);FPS=30;W,H=1920,1080
def cl(v):return max(0.,min(1.,v))
def eo(u):u=cl(u);return 1-(1-u)**3
def txt(s,size,c1,c2,outline,scale):
    f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',size)
    w=int(f.getlength(s))+outline*2+8;h=int(size*1.45)+outline*2
    m=Image.new('L',(w,h));d=ImageDraw.Draw(m);d.fontmode='1';d.text((w//2,h//2),s,font=f,fill=255,anchor='mm')
    o=Image.new('L',(w,h));d=ImageDraw.Draw(o);d.fontmode='1';d.text((w//2,h//2),s,font=f,fill=255,anchor='mm',stroke_width=outline,stroke_fill=255)
    out=Image.new('RGBA',(w,h));sh=Image.new('L',(w,h));sh.paste(o,(0,3))
    out.paste((10,2,24,255),(0,0),sh);out.paste((40,8,50,255),(0,0),o)
    g=np.linspace(0,1,h)[:,None,None];gr=(np.array(c1)*(1-g)+np.array(c2)*g).repeat(w,1).astype(np.uint8)
    out.paste(Image.fromarray(gr),(0,0),m)
    return out.resize((w*scale,h*scale),Image.NEAREST)
T1=txt('NIGHT',52,(255,250,215),(255,190,60),3,6)
T2=txt('MEOW !',52,(255,225,120),(240,80,50),3,6)
LOGO=Image.open('nightmeow-logo.png').convert('RGBA');LOGO=LOGO.resize((int(LOGO.width*660/LOGO.height),660),Image.NEAREST)
START=txt('APPUIE SUR A',14,(255,255,255),(200,190,255),2,4)
sheet=Image.open('chats-cartoon-pixel-hd.png').convert('RGBA')
panels=[sheet.crop((x+2,148,x+622,882)) for x in (20,650,1280)]
for q_ in panels: ImageDraw.Draw(q_).rectangle((0,0,q_.width-1,q_.height-1),outline=(26,12,20),width=16)
room=Image.open('fond-chambre.png').convert('RGB')
night=Image.fromarray((np.array(room)*np.array([.55,.5,.8])).astype(np.uint8))
def rays(t,c1,c2):
    a=Image.new('RGB',(480,270),c1);d=ImageDraw.Draw(a)
    for i in range(20):
        an=i*math.pi/10+t*.35
        d.polygon([(240,135),(240+400*math.cos(an),135+400*math.sin(an)),(240+400*math.cos(an+.14),135+400*math.sin(an+.14))],fill=c2)
    return a.resize((W,H),Image.NEAREST)
def put(f,s,x,y,z=1):
    if z!=1:s=s.resize((max(1,int(s.width*z)),max(1,int(s.height*z))),Image.NEAREST)
    f.paste(s,(int(x-s.width/2),int(y-s.height/2)),s)
def shake(f,a):
    if a<1:return f
    o=Image.new('RGB',f.size,(10,4,24));o.paste(f,(int(random.uniform(-a,a)),int(random.uniform(-a,a))));return o
def white(f,a):return Image.blend(f,Image.new('RGB',f.size,(255,244,225)),cl(a)) if a>0 else f
def cam(z,cx,cy):
    w,h=W/z,H/z;x=min(max(cx-w/2,0),W-w);y=min(max(cy-h/2,0),H-h)
    return night.crop((int(x),int(y),int(x+w),int(y+h))).resize((W,H),Image.NEAREST)
parts=[(random.uniform(-3.14,3.14),random.uniform(300,1500),random.choice([(255,250,220),(255,200,70),(255,110,40),(160,140,255)]),random.randint(6,18)) for _ in range(150)]
def frame(t):
    if t<2.6:   # le dormeur
        f=cam(2.6-.5*t/2.6,1325,380)
        d=ImageDraw.Draw(f)
        for i in range(3):
            u=(t*.6+i/3)%1
            z=txt('Z',14,(200,225,255),(130,160,255),2,int(3+u*4));put(f,z,1120+u*230+math.sin(u*7)*30,430-u*380)
        f=Image.blend(Image.new('RGB',(W,H)),f,cl(t/1.2))
    elif t<4.4: # les spectres se réveillent
        u=t-2.6;f=Image.blend(cam(1.2,960,540),Image.new('RGB',(W,H),(12,0,28)),cl(u*.8))
        for i,(n,x) in enumerate([('sheetGhost',330),('penGhost',660),('clockGhost',1260),('bookGhost',1590)]):
            a=eo((u-.15*i)/.6)
            if a>0:
                g=G[n];put(f,g,x,1280-a*(560+60*(i%2))+18*math.sin(t*6+i),3.2)
        a=eo((u-.8)/.9)
        if a>0:put(f,prof,960,1400-a*900,3+1.6*a)
        f=shake(f,14*cl((u-1.1)*2))
        f=white(f,(u-1.65)*7)
    elif t<7.4: # les trois gardiens entrent en claquant
        u=t-4.4;i=min(2,int(u));v=u-i
        cols=[((184,84,40),(226,120,56)),((88,44,128),(128,72,168)),((20,108,112),(36,150,148))][i]
        f=rays(t,*cols)
        side=[-1,1,-1][i]
        x=960+side*1500*(1-eo(v/.18))-side*260
        put(f,panels[i],x,560,1.08+.04*v)
        name=['BOUBOULE','SIDONIE','PLUME'][i];sub=['LA GROSSE BAFFE','LA PELOTE DE DIVA','TROP DE CAFÉ'][i]
        tx=960+side*(450+1400*(1-eo((v-.08)/.18)))
        put(f,txt(name,28,(255,255,255),(255,224,102),3,5),tx,460)
        put(f,txt(sub,13,(255,224,102),(255,170,60),2,4),tx,640)
        f=shake(f,34*cl(1-(v-.18)/.22) if v>.16 else 0)
        f=white(f,.8*(1-(v-.17)/.12) if v>.17 else 0)
    elif t<8.4: # les trois ensemble, puis éclair
        u=t-7.4;f=rays(t*3,(36,24,80),(70,44,130))
        for i,x in enumerate((330,960,1590)):
            put(f,panels[i],x,560+(1 if i==1 else -1)*900*(1-eo(u/.3)),.98+.1*u)
        f=shake(f,26*cl((u-.3)*3))
        f=white(f,(u-.65)*3.2)
    else:       # le titre s'écrase
        u=t-8.4;f=rays(t*.4,(30,18,70),(48,30,104));d=ImageDraw.Draw(f)
        for i,x in enumerate((370,960,1550)):
            put(f,panels[i],x+(0 if i==1 else (-60 if i==0 else 60)),905+500*(1-eo((u-1.0)/.5)),.42)
        hit1,hit2=.28,.45
        for T,y,h0 in ((LOGO,375,hit2),):
            v=u-(h0-.28)
            if v>0:
                z=1+3.5*(1-cl(v/.28))**2
                put(f,T,960,y,z)
        for h0,cy,pw in ((hit2,375,1.3),):
            v=u-h0
            if 0<=v<1.1:
                r=v*1700*pw
                if v<.5:d.ellipse((960-r,cy-r*.45,960+r,cy+r*.45),outline=(255,230,170),width=max(2,int(40*(1-v*2))))
                for an,sp,c,sz in parts[:int(90*pw)]:
                    x=960+math.cos(an)*sp*v*pw;y=cy+math.sin(an)*sp*v*.6+600*v*v
                    s=max(0,int(sz*(1-v/1.1)));d.rectangle((x-s,y-s,x+s,y+s),fill=c)
        if 0:  # reflet qui balaie le titre
            sx=-300+(u-1.4)%2.2*2000
            a=np.array(f);yy,xx=np.mgrid[0:600,0:W];band=(np.abs(xx+yy*.6-sx)<60)&(a[:600,:,0]>225)&(a[:600,:,1]>75)
            a[:600][band]=(255,255,245);f=Image.fromarray(a)
        if u>1.7 and int((u-1.7)*2.4)%2==0:put(f,START,960,725)
        for h0,p in ((hit2,70),):
            v=u-h0
            if 0<=v<.4:f=shake(f,p*(1-v/.4))
            if 0<=v<.2:f=white(f,(.55 if p<50 else .95)*(1-v/.2))
    return f
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r',str(FPS),'-i','-','-c:v','libx264','-crf','19','-pix_fmt','yuv420p','jeu-intro.mp4'],stdin=subprocess.PIPE)
keep=[]
for n in range(int(12.4*FPS)):
    o=frame(n/FPS);ff.stdin.write(o.tobytes())
    if n in (45,118,150,237,262,345):keep.append(o)
ff.stdin.close();ff.wait()
m=Image.new('RGB',(1920,1620))
for i,o in enumerate(keep):m.paste(o.resize((960,540)),((i%2)*960,(i//2)*540))
m.save('s.png')
