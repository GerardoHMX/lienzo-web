# Video 5: «Hago webs de todo tipo», con voz. Un mismo guion en español (python3 build.py es) e inglés (python3 build.py en).
# Arriba, siempre la mascota en videollamada y del mismo tamaño; su boca sigue el volumen de la voz. Abajo, una pantalla por frase.
# Música solo en la entrada y en el cierre común; mientras habla, nada de música.
# La voz se genera antes, gratis y en el equipo, con Kokoro:
#   ~/.cache/hyperframes/kokoro-venv/bin/python ../comun/voz.py lineas.json <voz> <idioma> assets/voz
import sys,os,json,math;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','comun'))
from lib import *
L=sys.argv[1] if len(sys.argv)>1 else 'es'
AQUI=os.path.dirname(os.path.abspath(__file__))
D=AQUI if L=='es' else AQUI+'-en'
G=json.load(open(AQUI+'/guion.json'))[L]
V=json.load(open(D+'/assets/voz/voz.json'))
preparar(D,[],['pop','click-soft','impact-bass-1','whoosh'])

# ---- tiempos (segundos): entrada con música, frases separadas por una pausa, cierre con música
MUS_FIN=3.4;T0=3.6;PAUSA=.45
ini=[];t0=T0
for v in V: ini.append(round(t0,3));t0+=v['dur']+PAUSA
FIN_VOZ=ini[-1]+V[-1]['dur']
S=math.ceil((FIN_VOZ+.5)/.5)           # golpe del cierre (120 golpes por minuto)
f=Film(120,S+8);t=f.t
def corte(i):                           # momento aproximado de una palabra dentro de la frase, por su posición en el texto
    tx=V[i]['texto'];k=tx.index(G['cortes'][str(i)]);return round(ini[i]+V[i]['dur']*k/len(tx),3)

# ---- maquetación: bloque mascota + zona de texto centrado en el área útil
K=2.0;CELDA=round(444*K)
FIG_T,FIG_B=95*K,414*K                  # la ventana ocupa y 95–414 de su celda
ZONA_H,HUECO=600,40
TOTAL=(FIG_B-FIG_T)+HUECO+ZONA_H
TOP=round(900-TOTAL/2-FIG_T)
LEFT=round(540-221.5*K)                 # centra la ventana (x 22–421), no la celda
ZONA_T=round(TOP+FIG_B+HUECO)
CY=round(TOP+(FIG_T+FIG_B)/2)

# ---- miniaturas de la sección «Hago webs de todo tipo» del sitio, en su versión clara
Wc,Lc,Bc,Cc,Sc,SO,INK='#ffffff','#d8dbf3','#2b44ff','#ff5a4e','#ffd23f','#eef0ff','#121429'
r=lambda x,y,w,h,fi,rx=3:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fi}"/>'
top=r(10,8,180,10,Wc,3)+r(14,11,24,4,Bc,2)+r(150,11,36,4,Lc,2)
WF={
 'landing':top+r(10,24,180,88,Bc,6)+r(24,40,96,10,Wc)+r(24,56,70,6,Wc)+r(24,74,44,14,Sc,7)+f'<circle cx="152" cy="68" r="26" fill="{Cc}"/>',
 'empresa':top+r(10,24,180,34,Cc,6)+r(22,36,80,8,Wc)+''.join(r(10+i*61,64,58,48,Wc,6)+r(18+i*61,72,20,20,Bc,4)+r(18+i*61,98,40,4,Lc,2) for i in range(3)),
 'tienda':top+f'<circle cx="180" cy="13" r="4" fill="{Cc}"/>'+''.join(r(10+i*45,26,41,86,Wc,6)+r(15+i*45,31,31,40,Sc if i%2 else Bc,4)+r(15+i*45,78,24,4,Lc,2)+r(15+i*45,88,18,6,Cc,2)+r(15+i*45,100,31,8,Bc,4) for i in range(4)),
 'citas':top+r(10,24,120,88,Wc,6)+''.join(r(16+(i%5)*22,32+(i//5)*19,18,15,Bc if i==7 else Cc if i==13 else SO,3) for i in range(20))+r(136,24,54,88,Wc,6)+''.join(r(142,32+i*19,42,13,Bc if i==1 else Lc,6) for i in range(4)),
 'menu':top+r(10,24,180,88,Wc,6)+''.join(r(20,32+i*16,70,5,Lc if i else Cc,2)+f'<line x1="96" y1="{34.5+i*16}" x2="160" y2="{34.5+i*16}" stroke="{Lc}" stroke-dasharray="2 3"/>'+r(164,31+i*16,18,7,Bc,2) for i in range(5)),
 'porta':top+r(10,24,70,52,Bc,6)+r(84,24,52,34,Sc,6)+r(140,24,50,60,Cc,6)+r(84,62,52,50,Cc,6)+r(10,80,70,32,Sc,6)+r(140,88,50,24,Bc,6),
 'blog':top+''.join(r(10,24+i*45,180,41,Wc,6)+r(16,30+i*45,46,29,Sc if i else Cc,4)+r(70,32+i*45,90,6,INK,2)+r(70,44+i*45,110,4,Lc,2)+r(70,52+i*45,80,4,Lc,2) for i in range(2)),
 'evento':top+r(10,24,96,88,Cc,6)+r(20,36,60,8,Wc)+r(20,50,40,6,Wc)+f'<circle cx="106" cy="68" r="7" fill="{SO}"/>'+r(20,88,56,14,Sc,7)+r(114,24,76,88,Wc,6)+''.join(r(122,32+i*18,60,12,SO,4) for i in range(3))+r(122,88,60,14,Bc,7),
 'panel':r(10,8,40,104,Bc,6)+''.join(r(18,20+i*14,24,5,Wc,2) for i in range(4))+r(56,8,134,50,Wc,6)+''.join(r(66+i*20,50-h,12,h,Cc if i==5 else Sc,2) for i,h in enumerate([18,30,22,38,28,44]))+r(56,62,134,50,Wc,6)+''.join(r(64,70+i*13,118,7,Lc if i else Bc,2) for i in range(3)),
}
CLAVES=['landing','empresa','tienda','citas','menu','porta','blog','evento','panel']

# ---- pantallas: (id, inicio, html, fondo, animación de entrada)
FONDOS=['#2b44ff','#ffd23f','#eef0ff','#ff5a4e','#2b44ff','#ffd23f','#eef0ff','#ff5a4e','#2b44ff','#ffd23f','#eef0ff','#ff5a4e','#2b44ff']
fs=lambda ls:min(100,round(840/(max(len(x) for x in ls)*.72)))   # tamaño grande que quepa en 840 px
pal=lambda ws,c='w':' '.join(f'<span class="{c}">{w}</span>' for w in ws.split())
letras=lambda w:''.join(f'<span class="l">{c if c!=" " else "&nbsp;"}</span>' for c in w)
def tarjeta(k,n): return f'<div class="tar"><svg viewBox="0 0 200 120" aria-hidden="true">{WF[CLAVES[k]]}</svg></div><h2 class="tt">{G["tipos"][k]}</h2>'
pant=[('titulo',0,f'<h2 class="gr">{pal(G["titulo"])}</h2>','blur'),
 ('hola',ini[0],f'<h2 class="gr" style="font-size:{fs([G["hola"]])}px"><span class="m"><span>{G["hola"]}</span></span></h2>','mascara'),
 ('pregunta',ini[1],f'<h2 class="gr" style="font-size:{fs(G["pregunta"])}px">'+''.join(f'<span class="ren">{letras(w)}</span>' for w in G['pregunta'])+'</h2>','tracking')]
ENTRADAS=['pop','derecha','giro','abajo','recorte','izquierda','pop','derecha','giro']
for k,ti in enumerate([ini[2],ini[3],ini[4],ini[5],ini[6],ini[7],corte(7),ini[8],corte(8)]): pant.append((f'tipo{k}',ti,tarjeta(k,k),ENTRADAS[k]))
esc=G['elegir'];N9=len(''.join(esc))
h9='';n=0
for w in esc:
    h9+='<span class="ren">'
    for c in w: h9+=f'<span class="ch" id="c{n}">{c if c!=" " else "&nbsp;"}<i class="car" id="k{n}"></i></span>';n+=1
    h9+='</span>'
pant+= [('elegir',ini[9],f'<h2 class="gr" style="font-size:{fs(esc)}px">{h9}</h2>','escritura'),
 ('presu',ini[10],f'<h2 class="gr" style="font-size:{fs(G["presupuesto"])}px">'+'<br>'.join(f'<span class="pp">{w}</span>' for w in G['presupuesto'])+'</h2><i id="subr"></i>','golpe')]

FIN=t(S)
for j,(i,a,html,_) in enumerate(pant):
    b=pant[j+1][1] if j+1<len(pant) else FIN+.45
    col=FONDOS[j%len(FONDOS)];claro=' blanco' if col in ('#2b44ff','#ff5a4e') and col=='#2b44ff' else ''
    ent=a if j==0 else a-.35        # el fondo entra un poco antes que el texto
    f.secs+=f'<section id="f_{i}" class="clip esc" data-start="{round(ent,3)}" data-duration="{round(b-ent+.01,3)}" data-track-index="{1+j%2}" data-track-kind="graphics" style="z-index:{1+j}"><div class="fondo" style="background:{col}"></div></section>\n'
    f.secs+=f'<section id="p_{i}" class="clip esc" data-start="{round(a,3)}" data-duration="{round(b-a,3)}" data-track-index="{4+j%2}" data-track-kind="graphics" style="z-index:60"><div class="zona{claro}" id="z_{i}">{html}</div></section>\n'
f.secs+=f'<section id="llamada" class="clip esc" data-start="0" data-duration="{round(FIN+.45,3)}" data-track-index="3" data-track-kind="graphics" style="z-index:50"><div id="ven" style="left:{LEFT}px;top:{TOP}px;width:{CELDA}px;height:{CELDA}px"><img id="hoja" src="assets/sprite/videollamada.svg" alt="" style="width:{CELDA*4}px;height:{CELDA*2}px"></div></section>\n'

jsfin=f.cierre(S,G['credito'],G['marca'],G['llamada'],BIO if L=='es' else BIO_EN)
# sonido: un toque suave en cada cambio de pantalla, alternando dos sonidos
for j,(i,a,_,_) in enumerate(pant[1:]): f.son(f's_{i}','pop' if j%2 else 'click-soft',a*2,.5 if j%2 else .37,.22 if j%2 else .32)
f.son('aterriza','impact-bass-1',1,.8,.35)
f.son('entra','whoosh',2,.55,.3)
voz=''.join(f'<audio id="voz{k}" class="clip" src="assets/voz/{k:02d}.wav" data-start="{ini[k]}" data-duration="{v["dur"]}" data-track-index="7" data-volume="1.4"></audio>\n' for k,v in enumerate(V))
musica=(f'<audio id="musica1" class="clip" src="assets/bgm/electrodoodle.mp3" data-start="0" data-duration="{MUS_FIN}" data-track-index="8" data-volume=".4" data-fade-out="1.1"></audio>\n'
        f'<audio id="musica2" class="clip" src="assets/bgm/electrodoodle.mp3" data-start="{FIN}" data-duration="{round(f.dur-FIN,3)}" data-media-start="0" data-track-index="8" data-volume=".4" data-fade-in=".3" data-fade-out="1.4"></audio>\n')

# bocas: cada frase trae sus cambios de fotograma, medidos sobre su audio
bocas=[[round(ini[k]+tt,3),fr] for k,v in enumerate(V) for tt,fr in v['bocas']]

css=f'''
#ven{{position:absolute;overflow:hidden}}#hoja{{position:absolute;left:0;top:0;max-width:none}}
.zona{{position:absolute;left:120px;right:120px;top:{ZONA_T}px;height:{ZONA_H}px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#121429}}
.zona.blanco{{color:#fff}}
.gr{{font:800 96px/1.08 Unbounded;letter-spacing:-.02em}}.gr .w,.gr .pp{{display:inline-block}}
.m{{display:block;overflow:hidden;padding:0 .1em .08em}}.m>span{{display:inline-block}}
.ren{{display:block;white-space:nowrap}}.l{{display:inline-block}}
.tar{{width:700px;padding:18px;border-radius:30px;background:#fff;border:6px solid #121429}}.tar svg{{display:block;width:100%;height:auto;border-radius:16px;background:#eef0ff}}
.tt{{margin-top:26px;font:800 62px/1.1 Unbounded;letter-spacing:-.02em;max-width:840px;text-wrap:balance}}
.ch{{position:relative;display:inline-block}}.car{{position:absolute;right:-.06em;top:.1em;width:.09em;height:.95em;background:#ff5a4e}}
#z_elegir .ren:last-child{{color:#ffd23f}}
#subr{{display:block;width:620px;height:18px;margin-top:18px;border-radius:9px;background:#ff5a4e;transform-origin:0 50%}}
.gr .w,.m>span,.l,.ch,.car,.pp,#subr{{opacity:0}}
'''
js=f'''
// videollamada: cae al empezar y su boca sigue la voz
const CEL={CELDA};const boca=(f,q)=>tl.set('#hoja',{{x:-(f%4)*CEL,y:-Math.floor(f/4)*CEL}},q);
boca(0,0);
tl.fromTo('#ven',{{y:-1400}},{{y:0,duration:.42,ease:'power3.in'}},.5-.42).to('#ven',{{y:14,duration:.06}},.5).to('#ven',{{y:0,duration:.45,ease:'elastic.out(1,.4)'}},.56);
{json.dumps(bocas)}.forEach(([q,f])=>boca(f,q));
// fondos: cortinilla circular desde la videollamada
{json.dumps([[i,round(a-.35,3)] for i,a,_,_ in pant[1:]])}.forEach(([i,q])=>tl.fromTo('#f_'+i+' .fondo',{{clipPath:'circle(0px at 540px {CY}px)'}},{{clipPath:'circle(1800px at 540px {CY}px)',duration:.4,ease:'power2.in'}},q));
// entradas
const E={{
 blur:(s,q)=>tl.fromTo(s+' .w',{{opacity:0,filter:'blur(22px)',y:20}},{{opacity:1,filter:'blur(0px)',y:0,duration:.45,ease:'power2.out',stagger:.18}},q),
 mascara:(s,q)=>tl.fromTo(s+' .m>span',{{opacity:1,yPercent:110}},{{opacity:1,yPercent:0,duration:.5,ease:'power4.out'}},q),
 tracking:(s,q)=>document.querySelectorAll(s+' .ren').forEach((rn,j)=>{{const ls=rn.querySelectorAll('.l'),m=(ls.length-1)/2;ls.forEach((l,i)=>tl.fromTo(l,{{opacity:0,x:(i-m)*55}},{{opacity:1,x:0,duration:.9,ease:'power3.out'}},q+j*.25))}}),
 pop:(s,q)=>tl.fromTo(s+' .tar',{{scale:.5,rotation:-6}},{{scale:1,rotation:0,duration:.5,ease:'back.out(2)'}},q),
 derecha:(s,q)=>tl.fromTo(s+' .tar',{{x:900}},{{x:0,duration:.45,ease:'power4.out'}},q),
 izquierda:(s,q)=>tl.fromTo(s+' .tar',{{x:-900}},{{x:0,duration:.45,ease:'power4.out'}},q),
 giro:(s,q)=>tl.fromTo(s+' .tar',{{rotationY:90,transformPerspective:1200}},{{rotationY:0,duration:.5,ease:'power3.out'}},q),
 abajo:(s,q)=>tl.fromTo(s+' .tar',{{y:520,rotation:5}},{{y:0,rotation:0,duration:.5,ease:'back.out(1.4)'}},q),
 recorte:(s,q)=>tl.fromTo(s+' .tar',{{clipPath:'inset(0 0 100% 0 round 30px)'}},{{clipPath:'inset(0 0 0% 0 round 30px)',duration:.45,ease:'power3.out'}},q),
 escritura:(s,q)=>{{const N={N9},paso=Math.min(.09,{V[9]['dur']*.6}/N);for(let i=0;i<N;i++){{const p=q+.1+i*paso;tl.set('#c'+i,{{opacity:1}},p).set('#k'+i,{{opacity:1}},p);if(i)tl.set('#k'+(i-1),{{opacity:0}},p)}}
   for(let p=q+.1+N*paso+.3,b=0;p<q+{V[9]['dur']+PAUSA};p+=.3,b++)tl.set('#k'+(N-1),{{opacity:b%2?1:0}},p)}},
 golpe:(s,q)=>tl.fromTo(s+' .pp',{{opacity:0,scale:1.8}},{{opacity:1,scale:1,duration:.32,ease:'power3.in',stagger:.4}},q).fromTo('#subr',{{opacity:1,scaleX:0}},{{opacity:1,scaleX:1,duration:.4,ease:'power3.out'}},q+1),
}};
{json.dumps([[i,a,e] for i,a,_,e in pant])}.forEach(([i,q,e])=>{{E[e]('#z_'+i,i=='titulo'?1:q);if(i.startsWith('tipo'))tl.fromTo('#z_'+i+' .tt',{{opacity:0,filter:'blur(14px)'}},{{opacity:1,filter:'blur(0px)',duration:.35}},q+.18)}});
'''
open(D+'/index.html','w').write(escribir(f,G['titulo_doc'],css,js+jsfin,G['credito'],None,audio=musica+voz,llamada=G['llamada'],lang=L))
print(L,'duración',f.dur,'voz',round(FIN_VOZ,2),'cierre',FIN,'TOP',TOP,'ZONA_T',ZONA_T)
