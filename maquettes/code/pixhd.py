import re,io,base64,numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
src=open('toon.py').read()
js=src[src.index('js=r"""')+7:src.index('"""\nwith sync_playwright')]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    pg.set_content('<canvas id="c" width="960" height="540"></canvas><script>document.getElementById("c").getContext("2d").scale(1.5,1.5);'+js+'</script>')
    im=np.array(Image.open(io.BytesIO(base64.b64decode(pg.evaluate('document.getElementById("c").toDataURL()').split(',')[1]))).convert('RGB')).astype(int);b.close()
# palette : couleurs du dessin et leurs ombres
cols=set()
for h in re.findall(r"'#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})'",js):
    if len(h)==3:h=''.join(c*2 for c in h)
    cols.add(tuple(int(h[i:i+2],16) for i in (0,2,4)))
def mix(c,o,a): return tuple(int(c[i]*(1-a)+o[i]*a) for i in range(3))
base=list(cols)
pal=np.array(base+[mix(c,(60,20,30),.25) for c in base]+[mix(c,(90,40,70),.21) for c in base]+[mix(c,(20,6,24),.45) for c in base])
flat=pal[((im[:,:,None,:]-pal[None,None])**2).sum(3).argmin(2)]
# volume : chaque zone cernée est bombée et éclairée en haut à gauche
from scipy import ndimage as nd
def rgb(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)])
ink=(np.abs(flat-np.array([26,12,20])).sum(2)<24)
bgm=np.zeros(ink.shape,bool)
for h in ['#241850','#e8783c','#f4944a','#8a4ab8','#9c5ccc','#22a0a0','#34b8b0','#ffe066']:
    bgm|=(np.abs(flat-rgb(h)).sum(2)<14)
lab,n=nd.label(~ink&~bgm)
height=np.zeros(ink.shape)
for i,sl in enumerate(nd.find_objects(lab),1):
    m=np.pad(lab[sl]==i,1)
    if m.sum()<12: continue
    d=nd.distance_transform_edt(m); R_=min(d.max(),26)
    h=np.sqrt(np.clip(d*(2*R_-d),0,None)); h[d>R_]=R_
    height[sl][lab[sl]==i]=nd.gaussian_filter(h,2.2)[1:-1,1:-1][lab[sl]==i]
gy,gx=np.gradient(height)
nz=1/np.sqrt(gx**2+gy**2+1); lit=(-gx*nz*-1*0+gx*nz*.55+gy*nz*.65+nz*.55)
lit=lit-.55
bay=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.5
band=np.clip(np.round(lit*5.5+np.tile(bay,(135,240))*.7),-3,2).astype(int)
band[(lab==0)]=0
out=flat.astype(float)
for k,t,a in [(1,(255,244,214),.22),(2,(255,252,236),.45),(-1,(110,40,90),.16),(-2,(70,24,86),.32),(-3,(44,14,70),.46)]:
    m=band==k
    if k==2: m&=flat.sum(2)<700
    out[m]=out[m]*(1-a)+np.array(t)*a
# lumière douce sur les fonds
yy,xx=np.mgrid[0:540,0:960]
for x0 in (165,480,795):
    d=np.sqrt((xx-x0)**2+((yy-255)*.8)**2)/200
    z=bgm&(yy>82)&(yy<448)&(np.abs(xx-x0)<148)
    q=np.clip(np.round(d*4+np.tile(bay,(135,240))*.9),0,5)
    out[z]=out[z]*(1-(q[z]*.085)[:,None])+np.array((30,8,60))*(q[z]*.085)[:,None]
Image.fromarray(out.clip(0,255).astype(np.uint8)).resize((1920,1080),Image.NEAREST).save('chats-cartoon-pixel-hd.png')
