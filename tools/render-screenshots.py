#!/usr/bin/env python3
"""Render 4 distinct mid-action 1024x640 shots of THE DAWN MARKET POST."""
import math, os
from PIL import Image, ImageDraw, ImageFont
B="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
R="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
def F(s,b=True): return ImageFont.truetype(B if b else R,s)
INK=(34,44,52); TEAL=(38,105,100); AMBER=(245,166,35); RED=(178,44,36)
OUT=os.path.join(os.path.dirname(__file__),"..","screenshots")

def base():
    im=Image.new("RGB",(1024,640),(242,234,216)); d=ImageDraw.Draw(im,"RGBA")
    for x in range(0,1024,64): d.line([(x,0),(x,640)],fill=(226,214,188),width=2)
    for y in range(0,640,64): d.line([(0,y),(1024,y)],fill=(226,214,188),width=2)
    return im,d

def stalls(d,dense=False):
    rows=[(128,"COD"),(312,"OYSTER")]
    for y,kind in rows:
        for x in range(36,820,252):
            if y==312 and x in (288,540): continue
            d.rectangle([x,y,x+210,y+54],fill=(250,246,235),outline=(90,80,64),width=3)
            for i in range(6):
                c=TEAL if i%2==0 else (250,246,235)
                d.polygon([(x+i*28,y),(x+i*28+28,y),(x+i*28+20,y-20),(x+i*28+8,y-20)],fill=c)
            for i in range(4):
                cx=x+14+i*40
                d.rectangle([cx,y+30,cx+30,y+52],fill=(196,150,92),outline=(120,86,48),width=2)
                d.ellipse([cx+5,y+34,cx+25,y+46],fill=(150,180,190))
            d.text((x+8,y+6),kind,font=F(16),fill=INK)

def cone(d,x,y,ang,length=330,half=0.36,alpha=105):
    pts=[(x,y)]
    for i in range(25):
        a=ang-half+2*half*i/24; pts.append((x+length*math.cos(a),y+length*math.sin(a)))
    d.polygon(pts,fill=(245,166,35,alpha))
    for s in (-half,half):
        d.line([(x,y),(x+length*math.cos(ang+s),y+length*math.sin(ang+s))],fill=(220,130,20,190),width=4)

def person(d,x,y,coat,label=None,sub=None,scale=1.0,ghost=False):
    h=int(74*scale); w=int(34*scale)
    if ghost:
        for i in range(28):
            a=i/28*2*math.pi
            px,py=x+24*scale*math.cos(a),y+38*scale*math.sin(a)
            d.ellipse([px-3,py-3,px+3,py+3],fill=(70,80,90))
        d.ellipse([x-13*scale,y-52*scale,x+13*scale,y-26*scale],outline=(70,80,90),width=3)
    else:
        d.ellipse([x-15*scale,y-h,x+15*scale,y-h+30*scale],fill=(232,190,150),outline=INK,width=3)
        d.rectangle([x-w//2,y-h+28*scale,x+w//2,y],fill=coat,outline=INK,width=3)
        d.line([(x-8*scale,y),(x-12*scale,y+22*scale)],fill=INK,width=int(7*scale))
        d.line([(x+8*scale,y),(x+14*scale,y+22*scale)],fill=INK,width=int(7*scale))
        d.ellipse([x+16*scale,y-34*scale,x+34*scale,y-16*scale],fill=AMBER,outline=INK,width=2)
    if label:
        for j,(t,sz,col) in enumerate([(label,19,INK)]+([(sub,17,(90,60,20))] if sub else [])):
            f=F(sz); w=d.textlength(t,font=f)
            yy=y+(28+j*24)*scale
            d.rounded_rectangle([x-w/2-7,yy-3,x+w/2+7,yy+sz+5],8,fill=(255,250,238,235),outline=(150,130,95))
            d.text((x,yy),t,font=f,fill=col,anchor="ma")

def forecast(d,x,y,ang):
    # dashed forecast arc: where the warden turns next
    for i in range(9):
        a=ang-0.7+i*0.09
        px,py=x+86*math.cos(a),y-30+86*math.sin(a)
        d.ellipse([px-4,py-4,px+4,py+4],fill=(178,44,36))

def prints(d,pts,washed_from=99):
    for i,(x,y) in enumerate(pts):
        c=(90,95,100,70) if i>=washed_from else (40,44,54,215)
        d.ellipse([x-7,y-12,x+7,y+12],fill=c)
        d.ellipse([x+12,y-4,x+24,y+16],fill=c)

def sign(d,x,y,lines,w=252):
    d.rectangle([x,y,x+w,y+58],fill=(122,84,46),outline=(70,46,24),width=4)
    d.line([(x+18,y+58),(x+18,y+82)],fill=(70,46,24),width=6)
    d.line([(x+w-18,y+58),(x+w-18,y+82)],fill=(70,46,24),width=6)
    for i,t in enumerate(lines):
        d.text((x+w//2,y+8+i*25),t,font=F(19),fill=(255,244,214),anchor="ma")

def exit_gate(d,gold=False):
    d.rectangle([872,66,1004,238],fill=(245,166,35),outline=(150,92,10),width=6)
    d.rectangle([890,92,986,238],fill=(255,214,120))
    d.text((938,128),"EXIT",font=F(44),fill=INK,anchor="ma")
    if gold: d.text((938,196),"GOLD · unseen",font=F(19),fill=RED,anchor="ma")

def header(d,headline,sub):
    d.text((24,14),"THE DAWN MARKET POST",font=F(34),fill=INK)
    d.text((24,54),headline,font=F(23),fill=RED)
    d.text((24,84),sub,font=F(19),fill=INK)

def strip(d):
    d.rectangle([0,604,1024,640],fill=(38,52,60))
    d.text((512,622),"384 levels · 1,152 medals · 20 stall kinds · bot 384/384 unseen",
           font=F(21),fill=(255,244,214),anchor="ma")

def hose_band(d,x0=430):
    d.polygon([(x0,90),(x0+190,90),(x0+90,604),(x0-100,604)],fill=(70,150,190,72))
    d.text((x0+6,214),"hose washes prints",font=F(18),fill=(20,80,110),
           stroke_width=3,stroke_fill=(242,234,216))
    d.text((x0+6,238),"footsteps masked",font=F(18),fill=(20,80,110),
           stroke_width=3,stroke_fill=(242,234,216))

def ice_screen(d,x,y,slit=True):
    d.rectangle([x,y,x+176,y+100],fill=(207,232,239,225),outline=(51,85,94),width=5)
    for i in range(5): d.line([(x+16+i*36,y+8),(x+4+i*36,y+92)],fill=(255,255,255,160),width=5)
    if slit:
        d.rectangle([x+70,y+34,x+106,y+50],fill=INK)
        d.ellipse([x+80,y+36,x+96,y+48],fill=(255,255,255))
        d.arc([x+58,y+22,x+118,y+62],start=300,end=200,fill=RED,width=5)
        d.text((x+88,y+106),"E slit · closes 3.4s · seen 18%",font=F(18),fill=INK,anchor="ma",
               stroke_width=3,stroke_fill=(242,234,216))
    else:
        d.text((x+88,y+106),"ice screen · seen 0%",font=F(18),fill=INK,anchor="ma",
               stroke_width=3,stroke_fill=(242,234,216))

def wardens_cover(d):
    cone(d,730,262,2.86,390); forecast(d,730,262,2.86)
    person(d,730,300,(38,52,60),"MARA 76%","turns 2.6s →",1.15)
    cone(d,185,238,0.45,240); forecast(d,185,238,0.45)
    person(d,185,272,(70,60,90),"PETR 34%","turns 1.9s →",0.92)
    cone(d,115,418,0.2,220); forecast(d,115,418,0.2)
    person(d,115,452,(90,50,60),"INES 41%","hears steps · 2.3s",0.92)
    cone(d,855,418,2.75,240); forecast(d,855,418,2.75)
    person(d,855,452,(50,80,60),"TOMAS 28%","bottom lane · 2.1s",0.92)

def shot1():
    im,d=base(); stalls(d); hose_band(d)
    header(d,"CARRY 12 PAST MARA: $360 — CAUGHT, LOSE ALL",
           "MARA hunts your wet prints, not you · 1 Lift satchel → 2 Post unseen")
    prints(d,[(70,560),(120,535),(175,515),(230,495),(285,470),(340,448),(395,425),(445,400),(490,372)],6)
    wardens_cover(d); exit_gate(d)
    person(d,635,435,None,None,None,1.35,ghost=True)
    d.text((620,338),"THINKS: HERE ✗",font=F(21),fill=RED,anchor="ma",
           stroke_width=3,stroke_fill=(242,234,216))
    for i in range(10):  # dashed memory route ghost -> MARA post
        x=492+i*20; y=330-i*7; d.ellipse([x,y,x+7,y+7],fill=(90,90,90))
    d.text((560,300),"remembers · route changed",font=F(17),fill=INK,
           stroke_width=3,stroke_fill=(242,234,216))
    person(d,325,468,(122,59,30),None,None,1.15)
    d.rectangle([347,430,379,458],fill=RED,outline=INK,width=2)
    d.text((363,435),"12",font=F(18),fill=(255,255,255),anchor="ma")
    ice_screen(d,385,360)
    d.text((500,498),"NEAR MISS — prints seen, not you:",font=F(19),fill=RED,anchor="ma",
           stroke_width=3,stroke_fill=(242,234,216))
    d.text((500,523),"wary 76% → 18% in 6s, hose washed trail",font=F(19),fill=INK,anchor="ma",
           stroke_width=3,stroke_fill=(242,234,216))
    sign(d,24,540,["1 BANK 6 · seen 0%","keep $180"],236)
    sign(d,700,540,["2 CARRY 12 · seen 18%","$360 · caught = lose all"],300)
    strip(d); return im

def shot2():
    im,d=base(); stalls(d); hose_band(d,300)
    header(d,"TOSS CRATE −$15: THE GHOST RUNS THE WRONG WAY",
           "false prints drag MARA's belief to the crab lane")
    prints(d,[(90,540),(150,515),(215,492),(280,470)],99)
    prints(d,[(560,430),(630,455),(700,480),(770,500),(835,515)],99)
    cone(d,730,262,1.05,360); forecast(d,730,262,1.05)
    person(d,730,300,(38,52,60),"MARA 58%","turning to ghost",1.15)
    cone(d,185,238,0.45,240); person(d,185,272,(70,60,90),"PETR 34%","turns 1.9s →",0.92)
    cone(d,115,418,0.2,220); person(d,115,452,(90,50,60),"INES 41%","hears steps · 2.3s",0.92)
    cone(d,855,418,2.75,240); person(d,855,452,(50,80,60),"TOMAS 28%","bottom lane · 2.1s",0.92)
    exit_gate(d)
    # crate mid-flight with price on it
    for i in range(12):
        x=330+i*38; y=430-120*math.sin(i/11*math.pi); d.ellipse([x,y,x+6,y+6],fill=(120,90,50))
    d.rectangle([520,292,586,338],fill=(196,150,92),outline=(120,86,48),width=4)
    d.text((553,302),"TOSS",font=F(19),fill=INK,anchor="ma")
    d.text((553,324),"−$15",font=F(19),fill=RED,anchor="ma")
    person(d,855,430,None,None,None,1.15,ghost=True)
    d.text((855,388),"THINKS: HERE ✗",font=F(20),fill=RED,anchor="ma",
           stroke_width=3,stroke_fill=(242,234,216))
    person(d,300,478,(122,59,30),None,None,1.05)
    d.rectangle([320,446,350,472],fill=RED,outline=INK,width=2)
    ice_screen(d,180,360,slit=False)
    sign(d,24,540,["1 BANK 6 · seen 0%","keep $180"],236)
    sign(d,700,540,["2 CARRY 12 · seen 18%","$360 · caught = lose all"],300)
    strip(d); return im

def shot3():
    im,d=base(); stalls(d,dense=True)
    header(d,"OPEN HOSE −$10: FLOOD THE LANE, WARY DIES",
           "MARA saw prints, not you — wary 76% → 18% in 6s")
    d.polygon([(380,90),(640,90),(560,604),(300,604)],fill=(70,150,190,110))
    d.text((512,114),"FLOODED LANE · prints washing · footsteps masked",font=F(20),fill=(15,70,100),
           anchor="ma",stroke_width=3,stroke_fill=(242,234,216))
    prints(d,[(80,560),(140,535),(200,512),(265,490),(330,465),(395,440),(455,412)],3)
    wardens_cover(d); exit_gate(d)
    person(d,635,435,None,None,None,1.35,ghost=True)
    d.text((635,350),"ghost fading ✗",font=F(20),fill=RED,anchor="ma",
           stroke_width=3,stroke_fill=(242,234,216))
    person(d,352,452,(122,59,30),None,None,1.05)
    d.rectangle([372,420,402,446],fill=RED,outline=INK,width=2)
    ice_screen(d,268,348)
    # hose wheel with price
    d.ellipse([216,400,296,480],outline=(20,90,130),width=10)
    d.line([(256,400),(256,480)],fill=(20,90,130),width=7)
    d.line([(216,440),(296,440)],fill=(20,90,130),width=7)
    d.text((256,486),"OPEN HOSE −$10",font=F(19),fill=(15,70,100),anchor="ma",
           stroke_width=3,stroke_fill=(242,234,216))
    sign(d,300,540,["3 WAIT hose · toll −$20","wary cools 76% → 18%"],300)
    sign(d,700,540,["2 CARRY 12 · seen 18%","$360 · caught = lose all"],300)
    strip(d); return im

def shot4():
    im,d=base(); stalls(d,dense=True); hose_band(d,180)
    header(d,"LATE MARKET: POSTING 12 AT THE GATE, UNSEEN",
           "two cones crossed on forecast turns · belief left in the crab lane")
    prints(d,[(90,560),(170,520),(260,480),(360,430),(470,375),(580,315),(690,255),(790,205)],4)
    cone(d,730,262,2.86,340); person(d,730,300,(38,52,60),"MARA 18%","lost the trail",1.15)
    cone(d,185,238,0.45,240); person(d,185,272,(70,60,90),"PETR 22%","turns 1.9s →",0.92)
    cone(d,115,418,0.2,220); person(d,115,452,(90,50,60),"INES 19%","hears steps · 2.3s",0.92)
    cone(d,855,418,2.75,240); person(d,855,452,(50,80,60),"TOMAS 15%","bottom lane · 2.1s",0.92)
    exit_gate(d,gold=True)
    person(d,852,302,(122,59,30),None,None,1.1)
    d.rectangle([872,266,906,294],fill=RED,outline=INK,width=2)
    d.text((889,271),"12",font=F(18),fill=(255,255,255),anchor="ma")
    d.text((852,344),"posting 12 unseen",font=F(20),fill=INK,anchor="ma",
           stroke_width=3,stroke_fill=(242,234,216))
    person(d,620,475,None,None,None,1.15,ghost=True)
    d.text((620,403),"MARA THINKS: HERE ✗",font=F(20),fill=RED,anchor="ma",
           stroke_width=3,stroke_fill=(242,234,216))
    ice_screen(d,268,348,slit=False)
    sign(d,24,540,["1 BANK 6 · seen 0%","keep $180"],236)
    sign(d,700,540,["2 CARRY 12 · seen 18%","$360 · caught = lose all"],300)
    strip(d); return im

os.makedirs(OUT,exist_ok=True)
for i,fn in enumerate([shot1,shot2,shot3,shot4],1):
    p=os.path.join(OUT,f"{i}-dawn-market.jpg")
    fn().save(p,quality=84)
    print(p,os.path.getsize(p))
