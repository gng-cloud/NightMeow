s=open('mock4.py').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)>=1,a; s=s.replace(a,b,n)
# une seule fenêtre, décalée
rep("for(const x of[150,430]){","for(const x of[190]){")
rep("disc(195,51,7,7,'#fff3c8');","disc(235,51,7,7,'#fff3c8');")
rep("for(const[x,c]of[[252,'#e8902e'],[364,'#4ab0a0']]){R(x,42,24,28,","for(const[x,c,y0]of[[292,'#e8902e',38],[318,'#4ab0a0',56]]){R(x,y0,24,28,")
rep("R(x+2,44,20,24,'#e8d8b8',q);R(x+7,54,10,9,c,q);R(x+7,51,3,3,c,q);R(x+14,51,3,3,c,q)}","R(x+2,y0+2,20,24,'#e8d8b8',q);R(x+7,y0+12,10,9,c,q);R(x+7,y0+9,3,3,c,q);R(x+14,y0+9,3,3,c,q)}")
# tapis de travers
rep("/* grand tapis */\n","/* grand tapis */\nq.save();q.translate(352,224);q.rotate(-.16);q.translate(-320,-200);\n")
rep("R(320+Math.cos(an)*135-1,200+Math.sin(an)*58-1,3,3,['#f0c070','#4ab0a0','#e06878'][i%3],q)}","R(320+Math.cos(an)*135-1,200+Math.sin(an)*58-1,3,3,['#f0c070','#4ab0a0','#e06878'][i%3],q)}\nq.restore();")
# lit à droite, une seule table de chevet
rep("/* grand lit contre le mur, tables de chevet */\n","/* grand lit à droite, une table de chevet */\nq.save();q.translate(122,0);\n")
rep("for(const x of[240,374]){","q.restore();\nfor(const x of[362]){")
# bureau sous la fenêtre
rep("/* bureau */\n","/* bureau */\nq.save();q.translate(-352,-154);\n")
rep("/* coffre à jouets","q.restore();\n/* coffre à jouets")
rep("shade2(76,297,34);","q.save();q.translate(468,12);shade2(76,297,34);")
rep("disc(92,266,6,5,'#f0c070');","disc(92,266,6,5,'#f0c070');q.restore();")
rep("shade2(470,285,16);","q.save();q.translate(-440,-70);shade2(470,285,16);")
rep("disc(477,256,7,5,'#6a92d2');","disc(477,256,7,5,'#6a92d2');q.restore();")
rep("shade2(100,200,20);","q.save();q.translate(8,86);shade2(100,200,20);")
rep("R(119,166,1,10,'#e8e0f0',q);","R(119,166,1,10,'#e8e0f0',q);q.restore();")
rep("for(const x of[238,254]){disc(x,200,","for(const x of[446,460]){disc(x,200,")
rep("const candles=[[253,86],[387,86]];","const candles=[[375,86]];")
rep("glow(m,180,130,110,'#3048a0',.8);glow(m,460,130,110,'#3048a0',.8);","glow(m,220,120,170,'#3048a0',.9);")
rep("glow(m,320,200,150,","glow(m,420,190,150,")
a=s.index("ghost(238,226,0);"); b=s.index("const cat=catSit(false);")
s=s[:a]+"""ghost(262,214,0);ghost(410,206,2);ghost(398,292,1);ghost(150,190,3);ghost(522,150,0);
for(const[x,y]of[[275,222],[285,227],[424,190],[432,176]]){R(x-2,y-2,5,4,'#fff8e8',q);R(x-1,y-1,3,1,'#e0303c',q);q.globalCompositeOperation='lighter';glow(q,x,y,6,'#ff5060',.7);q.globalCompositeOperation='source-over'}
"""+s[b:]
s=s.replace("disc(274,263,9,3","disc(298,251,9,3").replace("glow(q,274,250,22","glow(q,298,238,22").replace("q.drawImage(cat,261,230,31,35)","q.drawImage(cat,285,218,31,35)").replace("q.arc(263,244,","q.arc(287,232,").replace("q.fillText('24',232,204)","q.fillText('24',256,192)")
s=s.replace("apercu-jeu-chat-chambre.png","apercu-jeu-chat-chambre-v2.png")
open('mock5.py','w').write(s)
