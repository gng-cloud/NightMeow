from playwright.sync_api import sync_playwright
import base64,io,time
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':700});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/cine/index.html')
    ts=[1.8,4.5,8,10.4,11.6,15,17,20.5]
    im=Image.new('RGB',(1920,2160))
    for i,t in enumerate(ts):
        u=pg.evaluate(f'(()=>{{window.T={t};frame({t});return out.toDataURL()}})()')
        f=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').resize((960,540),Image.NEAREST)
        im.paste(f,((i%2)*960,(i//2)*540))
    print(pg.evaluate('(()=>{let a=performance.now();for(let i=0;i<60;i++)frame(9+i/60);return (performance.now()-a)/60})()'))
    im.save('sheet.png');print(errs);b.close()
