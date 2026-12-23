import re,io,base64,numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
src=open('toon.py').read()
js=src[src.index('js=r"""')+7:src.index('"""\nwith sync_playwright')]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    pg.set_content('<canvas id="c" width="480" height="270"></canvas><script>document.getElementById("c").getContext("2d").scale(.75,.75);'+js+'</script>')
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
# volume : reflet en haut à gauche, ombre tramée en bas à droite
ink=(np.abs(flat-np.array([26,12,20])).sum(2)<20)
def near(d):
    m=np.zeros_like(ink)
    for k in range(1,abs(d)+1): m|=np.roll(np.roll(ink,k*np.sign(d),0),k*np.sign(d),1)
    return m
out=flat.copy()
yy,xx=np.mgrid[0:270,0:480];chk=(xx+yy)%2==0;sparse=(xx%2==0)&(yy%2==0)
zone=(~ink)&(yy>40)&(yy<224)
hi=near(3)&zone&(flat.sum(2)<700); lo=near(-7)&zone&~hi; lo2=near(-3)&zone&~hi
def paint(mask,target,a):
    out[mask]=(out[mask]*(1-a)+np.array(target)*a).astype(int)
paint(hi,(255,250,225),.3)
paint(lo&chk,(60,20,70),.22)
paint(lo2,(50,12,60),.25)
Image.fromarray(out.astype(np.uint8)).resize((1920,1080),Image.NEAREST).save('chats-cartoon-pixel.png')
