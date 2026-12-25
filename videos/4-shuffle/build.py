# Video 4: la mascota baila shuffle. Electrodoodle, 120 golpes por minuto; los tiempos van en golpes.
# Arriba, siempre la mascota bailando y del mismo tamaño; abajo, la zona del texto. Cada frase entra con otra animación:
# desenfoque, máscara, tracking y escritura. El cierre es el común de todos los videos.
import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','comun'))
import lib
from lib import *
# Español: python3 build.py · Inglés: python3 build.py en (sale en ../4-shuffle-en)
L,D,x=idioma(__file__)
f=Film(120,60);t=f.t
lib.LEAD.update({'typing':.02,'chime':.02})
preparar(D,[],['whoosh','whoosh-short','pop','click','impact-bass-1','chime','typing'])

# Hoja de 4 × 2 celdas de 384 × 512. Las figuras ocupan x 33–356 (centro 194,5) e y 11–477 de su celda.
H=740;S=H/512;W=round(384*S)            # celda mostrada: 555 × 740
FIG_T,FIG_B=11*S,477*S                  # alto real de la figura: 673 px
ZONA_H,HUECO=480,30                     # zona del texto y separación
TOTAL=(FIG_B-FIG_T)+HUECO+ZONA_H        # bloque mascota + texto
CENTRO=822                              # sube el bloque para que el texto acabe antes de los botones y el pie de las apps
TOP=round(CENTRO-TOTAL/2-FIG_T)         # celda
LEFT=round(540-194.5*S)                 # centra la figura, no la celda
ZONA_T=round(TOP+FIG_B+HUECO)
CY=round(TOP+(FIG_T+FIG_B)/2)           # centro de la figura: de aquí salen las cortinillas
FIN=52                                  # golpe del cierre

def sec(i,a,b,html,z,pista):
    f.secs+=f'<section id="{i}" class="clip esc" data-start="{t(a)}" data-duration="{round(t(b)-t(a),3)}" data-track-index="{pista}" data-track-kind="graphics" style="z-index:{z}">{html}</section>\n'
zona=lambda i,html:f'<div id="{i}" class="zona">{html}</div>'

# fondos: uno por frase, cada uno entra con una cortinilla circular desde la mascota
for k,(a,b,col) in enumerate([(0,16,'#ffd23f'),(15,28,'#eef0ff'),(27,40,'#ff5a4e'),(39,FIN+1,'#2b44ff')]):
    sec(f'f{k}',a,b,f'<div id="g{k}" class="fondo" style="background:{col}"></div>',1+k,1+k%2)
# escenario fijo: disco blanco y mascota, siempre en el mismo sitio y del mismo tamaño
sec('baile',0,FIN+1,f'<div id="disco" style="top:{CY-360}px"></div><div id="fig" style="left:{LEFT}px;top:{TOP}px;width:{W}px;height:{H}px"><img id="hoja" src="assets/sprite/shuffle.svg" alt="" style="width:{W*4}px;height:{H*2}px"></div>',10,3)

# 1. desenfoque, palabra a palabra
pal=lambda ws:' '.join(f'<span class="w">{w}</span>' for w in ws.split())
sec('p1',2,16,zona('z1',x(f'<h2 class="tit1">{pal("Tu web")}<br>{pal("a precio de")}<br><span class="w azulT" id="est">estudiante</span></h2>',
  f'<h2 class="tit1" style="font-size:92px">{pal("Your website")}<br>{pal("at a")} <span class="w azulT" id="est">student</span><br>{pal("price")}</h2>')),12,4)
# 2. máscara, renglón a renglón, y un subrayado que pinta «la atención»
sec('p2',16,28,zona('z2','<h2 class="tit2"><span class="m"><span>'+x('Que tu web','Make your')+'</span></span><span class="m"><span>'+x('llame','website')+'</span></span><span class="m"><span id="aten"><i id="marca"></i><b>'+x('la atención','stand out')+'</b></span></span></h2>'),12,5)
# 3. tracking: las letras llegan muy separadas y se juntan
sec('p3',28,40,zona('z3','<h2 class="tit3">'+''.join(f'<span class="ren" id="e{j}">'+''.join(f'<span class="l">{c if c!=" " else "&nbsp;"}</span>' for c in w)+'</span>' for j,w in enumerate(x(['Elige','cómo pagar'],['Choose','how to pay'])))+'</h2>'),12,4)
# 4. escritura con cursor
lineas=x(['Trabajamos,','sin','complicarte','la vida'],['We work','together,','with','no hassle'])
n=0;h4=''
for ln in lineas:
    h4+='<span class="ren">'
    for c in ln: h4+=f'<span class="ch" id="c{n}">{c if c!=" " else "&nbsp;"}<i class="car" id="k{n}"></i></span>';n+=1
    h4+='</span>'
N4=n
sec('p4',40,FIN+1,zona('z4',f'<h2 class="tit4 blanco">{h4}</h2>'),12,5)

CRED=credito(L,'Electrodoodle')
jsfin=f.cierre(FIN,CRED,*x((),(MARCA_EN,LLAMADA_EN,BIO_EN)))

# sonido: aterrizaje, cada cambio de texto y lo que pasa en pantalla
for a in [('aterriza','impact-bass-1',1,.8,.2),('t1','whoosh',2,.55,.4),('t1b','pop',4,.5,.45),
 ('cambio2','whoosh',16,.55,.45),('t2a','whoosh-short',16.5,.55,.3),('t2b','whoosh-short',17,.55,.3),('marca','click',18,.35,.6),('t2c','pop',20,.5,.35),
 ('cambio3','whoosh',28,.55,.45),('t3','chime',30,2.4,.3),
 ('cambio4','whoosh',40,.55,.45),('teclas1','typing',40.5,1.5,.5),('teclas2','typing',43.5,1.3,.5),('vida','pop',48,.5,.45)]: f.son(*a)

css=f'''
#disco{{position:absolute;left:{540-360}px;width:720px;height:720px;border-radius:50%;background:#fff}}
#fig{{position:absolute;overflow:hidden}}#hoja{{position:absolute;left:0;top:0;max-width:none}}
.zona{{position:absolute;left:120px;right:120px;top:{ZONA_T}px;height:{ZONA_H}px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}}
.zona h2{{font-family:Unbounded;font-weight:800;letter-spacing:-.02em;line-height:1.06;color:#121429}}
.zona h2.blanco{{color:#fff}}.azulT{{color:#2b44ff}}
.tit1{{font-size:104px}}.tit1 .w{{display:inline-block}}
.tit2{{font-size:100px}}.m{{display:block;overflow:hidden;padding:0 .1em .06em}}.m>span{{display:inline-block}}
#aten{{position:relative;color:#121429}}#aten b{{position:relative;font-weight:800}}#marca{{position:absolute;left:-.12em;right:-.12em;bottom:.04em;height:.5em;background:#ff5a4e;border-radius:.12em;transform-origin:0 50%}}
.tit3{{font-size:100px;white-space:nowrap}}.tit3 .l{{display:inline-block}}#e0{{font-size:150px}}
.tit4{{font-size:88px;line-height:1.1}}.ren{{display:block;white-space:nowrap}}.ch{{position:relative;display:inline-block}}
.car{{position:absolute;right:-.06em;top:.1em;width:.09em;height:.95em;background:#ffd23f}}
.ch,.car,.tit1 .w,.m>span,#marca,.tit3 .l{{opacity:0}}
'''
js=f'''
// escenario: el disco aparece, la mascota cae y baila un fotograma cada medio golpe
const W={W},H={H},FIN={FIN};
tl.fromTo('#disco',{{scale:0}},{{scale:1,duration:.4,ease:'back.out(1.6)'}},0)
  .fromTo('#fig',{{y:-1300}},{{y:0,duration:.42,ease:'power3.in'}},t(1)-.42);
for(let s=0;s<(FIN-1)*2;s++){{const k=s%8;tl.set('#hoja',{{x:-(k%4)*W,y:-Math.floor(k/4)*H}},t(1+s/2))}}
for(let b=1;b<FIN;b++)tl.fromTo('#disco',{{scale:1.035}},{{scale:1,duration:.3,ease:'power2.out',immediateRender:false}},t(b));
// cortinillas de fondo desde el centro de la mascota
[[1,16],[2,28],[3,40]].forEach(([k,b])=>tl.fromTo('#g'+k,{{clipPath:'circle(0px at 540px {CY}px)'}},{{clipPath:'circle(1800px at 540px {CY}px)',duration:.45,ease:'power2.in'}},t(b)-.45));
// 1. desenfoque
tl.fromTo('.tit1 .w',{{opacity:0,filter:'blur(24px)',y:20}},{{opacity:1,filter:'blur(0px)',y:0,duration:.4,ease:'power2.out',stagger:t(.5)}},t(2))
  .fromTo('#est',{{scale:1.3}},{{scale:1,duration:.5,ease:'back.out(2)',immediateRender:false}},t(4));
[8,12].forEach(b=>golpe('#z1',b,14));
tl.to('#z1',{{opacity:0,filter:'blur(24px)',duration:.3,ease:'power2.in'}},t(16)-.3);
// 2. máscara
tl.fromTo('.m>span',{{opacity:1,yPercent:110}},{{opacity:1,yPercent:0,duration:.45,ease:'power4.out',stagger:t(.5)}},t(16))
  .fromTo('#marca',{{opacity:1,scaleX:0}},{{opacity:1,scaleX:1,duration:.35,ease:'power3.out'}},t(18));
[20,22,24].forEach(b=>tl.fromTo('#aten',{{rotation:-4}},{{rotation:0,duration:.5,ease:'elastic.out(1,.35)'}},t(b)));
tl.to('.m>span',{{yPercent:-110,duration:.3,ease:'power3.in',stagger:.05}},t(28)-.4);
// 3. tracking
['#e0','#e1'].forEach((r,j)=>{{const ls=document.querySelectorAll(r+' .l'),m=(ls.length-1)/2,fs=j?100:150;
  ls.forEach((l,i)=>tl.fromTo(l,{{opacity:0,x:(i-m)*fs*.6}},{{opacity:1,x:0,duration:1.1,ease:'power3.out'}},t(28+j))
    .to(l,{{opacity:0,x:(i-m)*fs*.45,duration:.3,ease:'power2.in'}},t(40)-.3))}});
golpe('#z3',32,14);golpe('#z3',36,14);
// 4. escritura: una letra cada {round(5.5/N4,3)} golpes y el cursor detrás
const N={N4},paso=t(5.5)/N;
for(let i=0;i<N;i++){{const q=t(40.5)+i*paso;tl.set('#c'+i,{{opacity:1}},q).set('#k'+i,{{opacity:1}},q);if(i)tl.set('#k'+(i-1),{{opacity:0}},q)}}
for(let b=46.5;b<FIN;b+=.5)tl.set('#k'+(N-1),{{opacity:(b*2)%2?0:1}},t(b));
tl.to([{','.join(f"'#c'+(N-{k})" for k in range(len(lineas[-1]),0,-1))}],{{color:'#ffd23f',duration:.15}},t(48))
  .fromTo('#z4 .ren:last-child',{{scale:1.25}},{{scale:1,duration:.5,ease:'back.out(2)'}},t(48));
'''
open(D+'/index.html','w').write(escribir(f,x('Shuffle: tu web a precio de estudiante','Shuffle: your website at a student price'),css,js+jsfin,CRED,'electrodoodle.mp3',llamada=x('Pide tu presupuesto',LLAMADA_EN),lang=L))
print('duración',f.dur,'TOP',TOP,'ZONA_T',ZONA_T,'CY',CY,'letras',N4)
