src=open('sprites.py').read()
js=src[src.index('js=r"""')+7:src.index('"""\nwith sync_playwright')]
def rep(a,b):
    global js
    assert js.count(a)==1,a
    js=js.replace(a,b)
js=js.replace("const K='#1a0c14';let g;","const K='#1a0c14';let g,B=0,F1=0,F2=0,SW=0,k=-1;\nfunction tail(x,y,fn){g.save();g.translate(x,y);g.rotate(SW);g.translate(-x,-y);fn();g.restore()}")
# Bouboule
rep("T(v==1?'M20 48 Q6 48 9 30':'M46 48 Q60 46 55 30','#8a5630',7);","tail(v==1?20:46,48,()=>T(v==1?'M20 48 Q6 48 9 30':'M46 48 Q60 46 55 30','#8a5630',7));")
rep("E(25,57,6,4,W);E(39,57,6,4,W);","E(25,57-F1,6,4,W);E(39,57-F2,6,4,W);g.translate(0,B);")
rep("if(v==3){paw(12,49,6.5);L('M38 20 Q64 24 60 54','#fff6d0',3);L('M42 27 Q58 32 54 50','#ffb040',2.2);paw(52,45,11)}else if(v==1){paw(47,48,8)}else{paw(13,47,8);paw(51,47,8)}",
 """if(v==3){paw(12,49,6.5);if(k<2)paw(52+k*2,38-k*9,9+k);else if(k<5){L('M40 14 Q70 24 62 56','#fff6d0',3.5);L('M44 22 Q62 32 56 52','#ffb040',2.4);paw(52,49,12.5-(k-2))}else paw(52,47,9)}else if(v==1){paw(16,47-F2,7);paw(47,48-F1,8)}else{paw(13,47,8);paw(51,47,8)}""")
# Sidonie
rep("T(v==1?'M24 50 C4 56 4 30 14 30':'M40 50 C62 56 62 32 52 28',D,4.5);","tail(v==1?24:40,50,()=>T(v==1?'M24 50 C4 56 4 30 14 30':'M40 50 C62 56 62 32 52 28',D,4.5));")
rep("for(const x of[27,37]){T(`M${x} 49 v8`,D,3.2);E(x+(x<32?-1:1),59,4,2.6,D)}","for(const x of[27,37]){const f=x<32?F1:F2;T(`M${x} 49 v${8-f}`,D,3.2);E(x+(x<32?-1:1),59-f,4,2.6,D)}g.translate(0,B);")
rep("if(v==3){T('M39 41 L48 36',D,3.2);L('M38 30 q8 -4 12 0 M40 46 q8 2 12 -4','#ffc0d0',1.6);L('M50 36 q4 -3 6 0','#f0486c',1.4);yarn(56,34,6.5)}",
 """if(v==3){if(k<2){T(`M25 41 Q14 40 ${12-k*2} ${30-k*4}`,D,3.2);yarn(12-k*3,27-k*5,6)}else if(k<6){T('M39 41 L48 36',D,3.2);const x=[52,62,70,76][k-2];L(`M48 36 Q${(48+x)/2} ${30+(k%2)*10} ${x} 36`,'#ffc0d0',1.6);yarn(x,36,6.5)}else{T('M25 41 Q16 45 15 36',D,3.2);yarn(14,32,3+(k-6)*2)}}""")
# Plume
rep("T(v==1?'M24 50 Q8 56 10 40 q1 -6 -4 -7':'M40 50 Q56 56 54 40 q-1 -6 4 -7',S,2.4);","tail(v==1?24:40,50,()=>T(v==1?'M24 50 Q8 56 10 40 q1 -6 -4 -7':'M40 50 Q56 56 54 40 q-1 -6 4 -7',S,2.4));")
rep("for(const x of[28,36]){T(`M${x} 50 l${v==3?(x<32?-7:5):(x<32?-2:2)} 8`,S,2.2);E(x+(v==3?(x<32?-8:6):(x<32?-3:3)),59,3.6,2.2,S)}",
 "const lunge=v==3&&k>=2&&k<6;for(const x of[28,36]){const f=x<32?F1:F2,l=x<32;T(`M${x} 50 l${lunge?(l?-7:5):(l?-2:2)} ${8-f}`,S,2.2);E(x+(lunge?(l?-8:6):(l?-3:3)),59-f,3.6,2.2,S)}g.translate(0,B);")
rep("if(v==3){L('M2 30 h10 M1 42 h13 M4 52 h9','#e8f8ff',1.8);","if(v==3&&k>=2&&k<6){L(`M${2-k} 30 h10 M${1-k} 42 h13 M${4-k} 52 h9`,'#e8f8ff',1.8);")
out="import base64,io\nimport numpy as np\nfrom PIL import Image,ImageDraw,ImageFont\nfrom playwright.sync_api import sync_playwright\njs=r'''"+js+"'''\n"
out+=src[src.index('PAL=np.array'):src.index('def pixel(a):')]
body=src[src.index('def pixel(a):'):src.index('S={n:[pixel')]
body=body.replace('reshape(64,4,64,4)','reshape(H,4,WW,4)').replace('reshape(64,64,16)','reshape(H,WW,16)').replace('(64,64,4)','(H,WW,4)')
out+="H,WW=76,100\n"+body+r'''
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
'''
open('anim_run.py','w').write(out)
