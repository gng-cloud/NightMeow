import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
W,H=480,230
def word(s,size,y,squash):
    f=ImageFont.truetype(F,size)
    m=Image.new('L',(900,200));d=ImageDraw.Draw(m);d.fontmode='1';d.text((450,100),s,font=f,fill=255,anchor='mm',stroke_width=2,stroke_fill=255)
    m=m.crop(m.getbbox());m=m.resize((m.width,int(m.height*squash)),Image.NEAREST)
    a=np.array(m);h,w=a.shape;k=.22
    a=cv2.warpAffine(a,np.float32([[1,-k,k*h],[0,1,0]]),(int(w+k*h),h),flags=cv2.INTER_NEAREST)
    o=np.zeros((H,W),np.uint8);x=(W-a.shape[1])//2;o[y:y+h,x:x+a.shape[1]]=a
    return o,y,h,x,a.shape[1]
img=np.zeros((H,W,4),np.uint8)
def paint(mask,col):
    img[mask>0]=(*col,255)
def move(m,dx,dy):return cv2.warpAffine(m,np.float32([[1,0,dx],[0,1,dy]]),(W,H),flags=cv2.INTER_NEAREST)
def dil(m,r):return cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)))
# lune
moon=np.zeros((H,W),np.uint8);cv2.circle(moon,(240,112),108,255,-1)
paint(dil(moon,3),(26,12,20));paint(moon,(92,62,160))
inner=np.zeros((H,W),np.uint8);cv2.circle(inner,(228,102),92,255,-1);paint(inner&moon,(122,88,194))
for cx,cy,r in ((170,62,12),(318,170,16),(300,48,7),(188,178,8)):
    c=np.zeros((H,W),np.uint8);cv2.circle(c,(cx,cy),r,255,-1);paint(c,(100,70,170))
def letters(s,size,y,sq,stops):
    m,y0,h,x0,w=word(s,size,y,sq)
    ext=np.zeros_like(m)
    for i in range(1,11):ext|=move(m,i//2,i)
    paint(dil(ext|m,5),(26,12,20));paint(dil(ext|m,3),(255,244,214));paint(dil(ext|m,1),(26,12,20))
    for i in range(10,0,-1):paint(move(m,i//2,i),(150,24,70) if i<6 else (84,12,70))
    paint(dil(m,1),(26,12,20))
    cols=np.array(stops);bay=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.5
    yy=np.clip((np.arange(H)[:,None]-y0)/h,0,1)*(len(cols)-1)
    idx=np.clip(np.floor(yy+.5+np.tile(bay,(58,120))[:H,:W]*.7),0,len(cols)-1).astype(int)
    sel=m>0;img[sel,:3]=cols[idx[sel]];img[sel,3]=255
    paint(m&~move(m,0,3),(255,255,240));paint(m&~move(m,0,-2),(130,20,40))
    return m,y0,h,x0,w
letters('NIGHT',62,26,1.05,[(255,250,200),(255,224,90),(255,180,40),(240,120,30)])
m2,y2,h2,x2,w2=letters('MEOW',78,100,1.12,[(255,230,110),(255,150,40),(232,60,50),(180,28,70)])
# griffures
for off in (-22,0,22):
    for col,wd in (((26,12,20),11),((255,255,255),6),((160,220,255),2)):
        c=np.zeros((H,W),np.uint8)
        p0=np.array((372+off,36+off*.4));p1=np.array((432+off,110+off*.4))
        n=np.array((-(p1-p0)[1],(p1-p0)[0]));n=n/np.linalg.norm(n)*wd/2
        cv2.fillPoly(c,[np.array([p0,(p0+p1)/2+n,p1,(p0+p1)/2-n],np.int32)],255);paint(c,col)
# oreilles et regard de chat sur le O
cols_=np.where(m2.any(0))[0]
f=ImageFont.truetype(F,78);tot=f.getlength('MEOW');ox=int(x2+w2*(f.getlength('ME')+f.getlength('O')/2)/tot)-1
oy=y2+h2//2
for s in (-1,1):
    ear=np.array([(ox+s*6,y2+3),(ox+s*24,y2-20),(ox+s*25,y2+9)],np.int32)
    c=np.zeros((H,W),np.uint8);cv2.fillPoly(c,[ear],255);paint(dil(c,3),(26,12,20));paint(c,(255,170,50))
    c2=np.zeros((H,W),np.uint8);cv2.fillPoly(c2,[((ear-ear.mean(0))*.5+ear.mean(0)).astype(np.int32)],255);paint(c2,(240,110,140))
for s in (-1,1):
    c=np.zeros((H,W),np.uint8);cv2.ellipse(c,(ox+s*6,oy),(5,8),0,0,360,255,-1);paint(dil(c,1),(26,12,20));paint(c,(150,255,120))
    cv2.ellipse(c:=np.zeros((H,W),np.uint8),(ox+s*6,oy),(1,6),0,0,360,255,-1);paint(c,(26,12,20))
    img[oy-4:oy-2,ox+s*6-3:ox+s*6-1]=(255,255,255,255)
logo=Image.fromarray(img);logo=logo.crop(logo.getbbox())
logo=logo.resize((logo.width*4,logo.height*4),Image.NEAREST);logo.save('nightmeow-logo.png')
bg=Image.new('RGBA',(1920,1080),(24,14,56,255));bg.alpha_composite(logo,((1920-logo.width)//2,(1080-logo.height)//2));bg.convert('RGB').save('s.png')
