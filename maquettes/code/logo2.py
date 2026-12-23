import numpy as np,cv2,sys
from PIL import Image,ImageDraw,ImageFont
W,H=480,280
D='/tmp/fonts/fontsource-%s-5.3.1/package/files/%s-latin-400-normal.woff'
INK=(26,12,20)
def build(font):
    img=np.zeros((H,W,4),np.uint8)
    def paint(m,c):img[m>0]=(*c,255)
    def move(m,dx,dy):return cv2.warpAffine(m,np.float32([[1,0,dx],[0,1,dy]]),(W,H),flags=cv2.INTER_NEAREST)
    def dil(m,r):return cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)))
    def blank():return np.zeros((H,W),np.uint8)
    def word(s,width,cx,cy,k):
        f=ImageFont.truetype(D%(font,font),200)
        m=Image.new('L',(1600,500));ImageDraw.Draw(m).text((800,250),s,font=f,fill=255,anchor='mm')
        m=m.crop(m.getbbox());m=m.resize((width,int(m.height*width/m.width*1.08)),Image.LANCZOS)
        a=blank();x=cx-width//2;y=cy-m.height//2;a[y:y+m.height,x:x+width]=np.array(m)
        # ondulation : le mot monte vers la droite et se cambre
        yy,xx=np.mgrid[0:H,0:W].astype(np.float32);u=(xx-cx)/(width/2)
        sy=yy+u*k-(u**2)*9+5
        sx=xx+(yy-cy)*(.16 if font!='lobster' else .02)
        a=cv2.remap(a,sx,sy.astype(np.float32),cv2.INTER_LINEAR)
        return ((a>110)*255).astype(np.uint8)
    # lune
    moon=blank();cv2.circle(moon,(240,128),112,255,-1);paint(dil(moon,3),INK);paint(moon,(92,62,160))
    c=blank();cv2.circle(c,(228,118),96,255,-1);paint(c&moon,(122,88,194))
    def bez(p,w0,wmid,w1):
        t=np.linspace(0,1,120)[:,None];p=np.array(p,float)
        q=(1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]
        m=blank()
        for i,(x,y) in enumerate(q):
            u=i/119;r=(w0*(1-u)+w1*u)*(1-np.sin(u*np.pi))+wmid*np.sin(u*np.pi)
            cv2.circle(m,(int(x),int(y)),max(1,int(r)),255,-1)
        return m
    def style(m,stops,depth=9):
        ext=blank()
        for i in range(1,depth+1):ext|=move(m,i//2,i)
        all_=ext|m
        paint(dil(all_,6),INK);paint(dil(all_,4),(255,244,214));paint(dil(all_,2),INK)
        for i in range(depth,0,-1):paint(move(m,i//2,i),(150,24,70) if i<6 else (84,12,70))
        paint(dil(m,1),INK)
        ys=np.where(m.any(1))[0];y0,h=ys[0],ys[-1]-ys[0]
        cols=np.array(stops);bay=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.5
        yy=np.clip((np.arange(H)[:,None]-y0)/h,0,1)*(len(cols)-1)
        idx=np.clip(np.floor(yy+.5+np.tile(bay,(70,120))*.7),0,len(cols)-1).astype(int)
        sel=m>0;img[sel,:3]=cols[idx[sel]];img[sel,3]=255
        paint(m&~move(m,2,3),(255,255,240));paint(m&~move(m,-1,-2),(130,20,40))
    a=word('Night',250,222,74,13)
    style(a,[(255,252,210),(255,226,90),(255,180,40),(245,125,30)])
    b=word('Meow',340,240,174,15)
    # la queue : un grand trait souple qui souligne le mot
    tail=bez([(92,232),(190,258),(360,222),(404,184)],1,9,6)|bez([(404,184),(432,158),(462,166),(446,186)],6,6,3)
    style(b|tail,[(255,232,110),(255,152,40),(234,60,50),(178,28,70)])
    for off in (-15,0,15):
        for col,wd in ((INK,6),((255,255,255),3)):
            paint(bez([(372+off,34+off*.5),(392+off,48+off*.5),(410+off,68+off*.5),(420+off,94+off*.5)],0,wd,0),col)
    out=Image.fromarray(img);out=out.crop(out.getbbox())
    return out.resize((out.width*4,out.height*4),Image.NEAREST)
sheet=Image.new('RGBA',(1920,3600),(24,14,56,255))
for i,f in enumerate(['knewave','lobster','lilita-one']):
    l=build(f);l.save(f'logo-{f}.png');sheet.alpha_composite(l,((1920-l.width)//2,i*1200+(1200-l.height)//2))
sheet.convert('RGB').resize((960,1800)).save('s.png')
