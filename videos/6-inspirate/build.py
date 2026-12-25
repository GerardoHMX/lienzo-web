# Video 6: la sección Inspírate. Deliberate Thought, 138 golpes por minuto; los tiempos van en golpes. Sin voz: música todo el video.
# Las ocho demos son las reales de public/inspirate.html: se copian su marcado, su CSS y su JS, y cada escena recibe su avance p
# desde la línea de tiempo en lugar del scroll, así que el video siempre sale igual.
# Efectos: letras que caen, cortes, inmersión en una letra, pantallas de teléfono, chat, comentarios y zoom.
import sys,os,re,json,shutil,subprocess;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','comun'))
from lib import *
# Español: python3 build.py · Inglés: python3 build.py en (sale en ../6-inspirate-en)
L,D,x=idioma(__file__)
PUB=os.path.join(D,'..','..','public')
f=Film(138,108);t=f.t
preparar(D,[],['whoosh','whoosh-short','pop','click-soft','click','notification','key-press','impact-bass-1'])
for ft in ['inter-latin-400-normal.woff2','inter-latin-800-normal.woff2','unbounded-latin-600-normal.woff2']: shutil.copy(f'{PUB}/fonts/{ft}',f'{D}/assets/fonts/{ft}')

# ---- demos reales de Inspírate
html=open(f'{PUB}/inspirate.html').read()
css_ins=re.search(r'<style>(.*?)</style>',html,re.S).group(1)
def bloque(s,i):                         # el <div> que empieza en i, con sus <div> internos
    n=0
    for m in re.finditer(r'<div\b|</div>',s[i:]):
        n+=1 if m.group()!='</div>' else -1
        if n==0: return s[i:i+m.end()]
DEMOS=[]
for m in re.finditer(r'<section class="demo" data-s="(\w+)"',html):
    k=m.group(1);DEMOS.append((k,bloque(html,html.index('<div class="win">',m.end()))))
js_ins=open(f'{PUB}/inspirate.js').read()
js_ins=js_ins.replace("setTimeout(()=>el.classList.remove('hit'),700)","0")          # sin relojes: el video tiene que salir igual siempre
js_ins=js_ins[:js_ins.index('let queued=false;')]+'window.__demos=demos;demos.forEach(o=>o.fn(0));\n}\n'
os.makedirs(D+'/assets/inspirate',exist_ok=True)
if L=='es': cabeza='window.LW={lang:()=>"es",T:(a,b)=>a,t:a=>a,onLang:()=>{}};\n'
else:                                    # inglés: el mismo diccionario de la web, más lo que allí se deja como nombre propio
    dic=json.loads(subprocess.check_output(['node','-e','global.window={};require(process.argv[1]);console.log(JSON.stringify(window.LW_EN))',os.path.abspath(f'{PUB}/i18n-en.js')]))
    fuente=' '.join((html+js_ins).split());dic={k:v for k,v in dic.items() if k in fuente and k!=v}
    dic.update({'Tu':'My','Taller':'Garage','TU TALLER':'MY GARAGE','tutaller.example':'mygarage.example','casalumbre.studio/proyectos':'casalumbre.studio/projects',
        'copafutsalbarrio.com':'localfutsalcup.com','Copa Futsal Barrio':'Local Futsal Cup','rifafindecurso.com':'schooltripraffle.com'})
    cabeza='window.LW={lang:()=>"en",T:(a,b)=>b,t:a=>a,onLang:()=>{}};\nconst DIC='+json.dumps(dic,ensure_ascii=False)+''';
const traducir=()=>{const w=document.createTreeWalker(document.getElementById('tel3'),NodeFilter.SHOW_TEXT);for(let n;(n=w.nextNode());){const k=n.data.replace(/\\s+/g,' ').trim();
  if(DIC[k])n.data=n.data.replace(n.data.trim(),DIC[k]);else n.data=n.data.replace(/^(\\d+)(?:,(\\d+))? €$/,(_,a,b)=>'€'+a+(b?'.'+b:''))}};
'''
    js_ins=js_ins.replace('window.__demos=demos;','traducir();window.__demos=demos;')
open(D+'/assets/inspirate/demos.js','w').write(cabeza+js_ins)
NOMBRES={'cafe':('Cafetería de especialidad','Parallax por capas'),'futsal':('Torneo de fútbol sala','Cancha 3D y marcador'),
 'pulso':('Lanzamiento de producto','Producto fijo con historia'),'moto':('Taller de motos','Parallax lateral'),
 'lumbre':('Portafolio de arquitectura','Galería horizontal'),'huerto':('Causa social','Trazo y contadores'),
 'rifa':('Rifa escolar','Meta de recaudación animada'),'aire':('Estudio de yoga','Revelado con máscara')}

if L=='en': NOMBRES={'cafe':('Specialty coffee shop','Layered parallax'),'futsal':('Futsal tournament','3D court and scoreboard'),
 'pulso':('Product launch','Pinned product story'),'moto':('Motorcycle workshop','Sideways parallax'),
 'lumbre':('Architecture portfolio','Horizontal gallery'),'huerto':('Social cause','Line drawing and counters'),
 'rifa':('School raffle','Animated fundraising goal'),'aire':('Yoga studio','Mask reveal')}

# ---- maquetación
K=1.9;CEL=round(444*K)                   # hoja de escritura v2: fila 1 vista cenital, fila 2 perfil
def figura(fila):                        # caja de la figura dentro de su celda
    return (65,378,33,406) if fila==0 else (67,377,15,417)
ZONA_H,HUECO=360,40
def colocar(fila):
    x0,x1,y0,y1=figura(fila);alto=(y1-y0)*K;total=alto+HUECO+ZONA_H
    top=round(900-total/2-y0*K);left=round(540-(x0+x1)/2*K);zona=round(top+y1*K+HUECO);return left,top,zona
PH_W,PH_H=500,1020;PH_T=170;PH_L=540-PH_W//2   # teléfono: pantalla lógica de 390 px de ancho, como un móvil
SCR_W,SCR_H=PH_W-28,PH_H-28;ESC=SCR_W/390
Z3=PH_T+PH_H+40                         # zona del texto bajo el teléfono
def sec(i,a,b,h,z,pista,extra=''):
    f.secs+=f'<section id="{i}" class="clip esc" data-start="{t(a)}" data-duration="{round(t(b)-t(a),3)}" data-track-index="{pista}" data-track-kind="graphics" style="z-index:{z}"{extra}>{h}</section>\n'
def mascota(i,fila):
    l,tp,_=colocar(fila);return f'<div id="{i}" class="cel" style="left:{l}px;top:{tp}px;width:{CEL}px;height:{CEL}px"><img src="assets/sprite/escritura.svg" alt="" style="width:{CEL*4}px;height:{CEL*2}px"></div>'
letras=lambda w,c='l':''.join(f'<span class="{c}">{x if x!=" " else "&nbsp;"}</span>' for x in w)
zona=lambda i,top,h,cont:f'<div id="{i}" class="zona" style="top:{top}px;height:{h}px">{cont}</div>'

# 1. vista cenital; la pregunta cae letra a letra
_,_,za=colocar(0)
sec('e1',0,8,'<div class="fondo amarilloF"></div>'+mascota('m1',0)+zona('z1',za,ZONA_H,'<h2 class="gr" style="font-size:80px">'+''.join(f'<span class="ren">{letras(w)}</span>' for w in x(['¿Quieres que tu web','llame la atención?'],['Want your website','to stand out?']))+'</h2>'),2,1)
# 2. corte a perfil; «Le doy movimiento» sube letra a letra y la cámara entra por la «o»
_,_,zb=colocar(1)
mov='<span class="ren">'+letras('Le doy')+'</span><span class="ren">'+letras('m')+'<span class="l" id="ojo">o</span>'+letras('vimiento')+'</span>'
if L=='en': mov='<span class="ren">'+letras('I make')+'</span><span class="ren">'+letras('it m')+'<span class="l" id="ojo">o</span>'+letras('ve')+'</span>'
sec('e2',8,16,f'<div class="fondo suave"></div><div id="cam2">'+mascota('m2',1)+zona('z2',zb,ZONA_H,f'<h2 class="gr" style="font-size:104px">{mov}</h2>')+'</div>',3,2)
# 3. las ocho demos dentro del teléfono
pantallas=''.join(f'<div class="capa" id="d_{k}"><div class="demo" data-s="{k}"><div class="stick"><div class="meter"><i></i></div>{w}</div></div></div>' for k,w in DEMOS)
textos=''.join(f'<div class="nom" id="n_{k}"><span class="m"><b>{NOMBRES[k][0]}</b></span><span class="eti">{NOMBRES[k][1]}</span></div>' for k,_ in DEMOS)
telefono=lambda i,cont:f'<div id="{i}" class="tel" style="left:{PH_L}px;top:{PH_T}px;width:{PH_W}px;height:{PH_H}px"><div class="scr"><div class="log" style="width:390px;height:{round(SCR_H/ESC)}px;transform:scale({ESC:.4f})">{cont}</div></div><i class="isla"></i></div>'
sec('e3',16,64,'<div class="fondo" style="background:#2b44ff"></div>'+telefono('tel3',pantallas)+f'<div class="zona blanco" style="top:{Z3}px;height:300px">{textos}</div>',4,1)
# 4. chat en el teléfono y un comentario de la marca
CHAT=[('yo','¿Puedes hacer algo así para mi negocio?',66),('el','¡Claro! Cualquier web puede llevar animaciones.',70),('yo','¿Y se ve bien en el móvil?',74),('el','Sí, en todas las pantallas.',78)]
if L=='en': CHAT=[(q,e,b) for (q,_,b),e in zip(CHAT,['Can you make something like this for my business?','Of course! Any website can have animations.','And does it look good on mobile?','Yes, on every screen.'])]
NEGOCIO=x('Tu web a precio de estudiante','Your website at a student price')
chat='<div class="chat"><div class="cab"><b>W</b><div><strong>'+NEGOCIO+'</strong><small>'+x('en línea','online')+'</small></div></div><div class="hilo">'+''.join(
    f'<p class="bur {q}" id="b{j}">{tx}</p>'+(f'<p class="bur el escribe" id="w{j}"><i></i><i></i><i></i></p>' if q=='yo' else '') for j,(q,tx,_) in enumerate(CHAT))+'</div></div>'
coment='<div class="com" id="com"><b class="av">W</b><div><strong>'+NEGOCIO+'</strong><p id="comt">'+' '.join(letras(w,'c') for w in x('¿Cuál te gustó más? Te leo en los comentarios','Which one is your favourite? Tell me in the comments').split())+'</p><span class="meg"><i id="cor">♥</i> '+x('Responder','Reply')+'</span></div></div>'
sec('e4',64,88,'<div class="fondo amarilloF"></div>'+telefono('tel4',chat)+f'<div class="zona" style="top:{Z3}px;height:300px">{coment}</div>',5,2)
# 5. zoom hacia atrás: vuelve la mascota y la llamada a Inspírate
sec('e5',88,101,'<div class="fondo suave"></div>'+mascota('m5',0)+zona('z5',za,ZONA_H,'<h2 class="gr" style="font-size:92px">'+x('<span class="ren">Inspírate</span><span class="ren azulT">con 8 ideas</span></h2><p class="sub2">En la web, sección Inspírate</p>','<span class="ren">Get inspired</span><span class="ren azulT">by 8 ideas</span></h2><p class="sub2">On the website, “Get inspired” section</p>')+'')+telefono('tel5','<div style="position:absolute;inset:0;background:#2b44ff"></div>'),6,1)

CRED=credito(L,'Deliberate Thought')
jsfin=f.cierre(100,CRED,*x((),(MARCA_EN,LLAMADA_EN,BIO_EN)))
# sonido sutil: cambios de texto, cortes, burbujas
son=[('cae','click-soft',1,.37,.25),('corte2','whoosh-short',8,.55,.25),('sube2','click-soft',9,.37,.22),('entra','whoosh',15.5,.55,.3)]
son+=[(f'demo{j}','click-soft' if j%2 else 'whoosh-short',16+j*6,.37 if j%2 else .5,.2) for j in range(1,8)]
son+=[('cambio4','whoosh',64,.55,.28)]+[(f'msg{j}','notification' if q=='yo' else 'pop',b,.5,.18) for j,(q,_,b) in enumerate(CHAT)]
son+=[('coment','pop',82,.5,.2),('corazon','click',86,.35,.3),('zoom','whoosh',88,.55,.28),('cta','pop',90,.5,.22)]
for a in son: f.son(*a)

frames=lambda sel,fila,a,b,paso=.5:f"for(let s=0;s<({b}-{a})/{paso};s++){{const k={fila*4}+s%4;tl.set('{sel} img',{{x:-(k%4)*{CEL},y:-Math.floor(k/4)*{CEL}}},t({a}+s*{paso}))}}"
css=f'''
@font-face{{font-family:Inter;font-weight:400;src:url(assets/fonts/inter-latin-400-normal.woff2) format("woff2")}}
@font-face{{font-family:Inter;font-weight:600;src:url(assets/fonts/inter-latin-600-normal.woff2) format("woff2")}}
@font-face{{font-family:Inter;font-weight:700;src:url(assets/fonts/inter-latin-700-normal.woff2) format("woff2")}}
@font-face{{font-family:Inter;font-weight:800;src:url(assets/fonts/inter-latin-800-normal.woff2) format("woff2")}}
@font-face{{font-family:Unbounded;font-weight:600;src:url(assets/fonts/unbounded-latin-600-normal.woff2) format("woff2")}}
:root{{color-scheme:light;--bg:#fff;--ink:#121429;--mute:#50536e;--soft:#eef0ff;--line:#d8dbf3;--blue:#2b44ff;--coral:#ff5a4e;--sun:#ffd23f;--win:#fff}}
.cel{{position:absolute;overflow:hidden}}.cel img{{position:absolute;left:0;top:0;max-width:none}}
.zona{{position:absolute;left:120px;right:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#121429}}.zona.blanco{{color:#fff}}
.gr{{font-family:Unbounded;font-weight:800;line-height:1.08;letter-spacing:-.02em}}.ren{{display:block;white-space:nowrap}}.l{{display:inline-block}}
.azulT{{color:#2b44ff}}.sub2{{margin-top:22px;font:700 40px/1.2 InterWeb;color:#50536e}}
#cam2{{position:absolute;inset:0}}
.tel{{position:absolute;border-radius:70px;background:#121429;padding:14px;box-shadow:0 40px 80px -30px rgba(10,14,60,.55)}}
.scr{{position:relative;width:100%;height:100%;border-radius:56px;overflow:hidden;background:#fff}}
.log{{position:absolute;left:0;top:0;transform-origin:0 0;font:16px/1.55 Inter,sans-serif;color:#121429}}
.isla{{position:absolute;left:50%;top:30px;width:120px;height:34px;margin-left:-60px;border-radius:20px;background:#121429}}
.capa{{position:absolute;inset:0;overflow:hidden;background:#fff}}
.capa .demo{{height:100%}}.capa .stick{{position:relative;top:0;display:block;height:100%;padding:0;max-width:none}}.capa .meter{{display:none}}
.capa .win{{height:100%!important;border-radius:0;box-shadow:none}}.capa .win .wb{{height:66px;padding-top:30px}}
.capa *{{transition:none!important}}.capa .wb .url{{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}
.nom{{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px}}
.nom .m{{display:block;overflow:hidden}}.nom b{{display:inline-block;max-width:840px;font:800 58px/1.1 Unbounded;letter-spacing:-.02em;text-wrap:balance}}
.nom .eti{{display:inline-block;padding:14px 30px;border-radius:99px;background:#ffd23f;color:#121429;font:700 38px/1 InterWeb}}
.chat{{position:absolute;inset:0;display:flex;flex-direction:column;background:#eef0ff}}
.chat .cab{{display:flex;align-items:center;gap:12px;padding:58px 16px 14px;background:#fff;border-bottom:1px solid #d8dbf3}}
.chat .cab b{{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#015273;color:#fff;font:800 20px Unbounded}}
.chat .cab strong{{display:block;font:700 15px/1.2 Inter}}.chat .cab small{{color:#1f7a40;font-size:13px}}
.hilo{{flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:10px;padding:16px}}
.bur{{max-width:78%;padding:10px 14px;border-radius:18px;font:600 17px/1.35 Inter}}
.bur.yo{{align-self:flex-end;background:#2b44ff;color:#fff;border-bottom-right-radius:6px}}
.bur.el{{align-self:flex-start;background:#fff;color:#121429;border-bottom-left-radius:6px;box-shadow:0 2px 0 #d8dbf3}}
.escribe{{display:flex;gap:5px}}.escribe i{{width:8px;height:8px;border-radius:50%;background:#9aa0c7}}
.com{{display:flex;gap:20px;align-items:flex-start;width:840px;padding:28px 30px;border-radius:30px;background:#fff;border:6px solid #121429;text-align:left}}
.com .av{{flex:none;display:grid;place-items:center;width:80px;height:80px;border-radius:50%;background:#015273;color:#fff;font:800 38px Unbounded}}
.com>div{{flex:1;min-width:0}}.com strong{{display:block;font:700 30px/1.2 InterWeb;color:#50536e}}.com p{{margin:8px 0 12px;font:700 40px/1.25 InterWeb;color:#121429}}
.meg{{font:700 28px InterWeb;color:#50536e}}.meg i{{display:inline-block;font-style:normal;color:#ff5a4e;margin-right:6px}}
{css_ins}
.l,.c,.bur,.nom,.capa,.sub2{{opacity:0}}
'''
NJ=len(DEMOS)
js=f'''
const CEL={CEL};
// 1. vista cenital tecleando; las letras caen en escalera
{frames('#m1',0,0,8)}
tl.fromTo('#z1 .l',{{opacity:0,y:-160,rotation:-12}},{{opacity:1,y:0,rotation:0,duration:.42,ease:'back.out(1.8)',stagger:.035}},t(1));
// 2. corte seco a perfil; las letras suben; inmersión por la «o»
{frames('#m2',1,8,16)}
tl.fromTo('#z2 .l',{{opacity:0,yPercent:110}},{{opacity:1,yPercent:0,duration:.4,ease:'power4.out',stagger:.04}},t(9));
const ojo=document.getElementById('ojo'),cam=document.getElementById('cam2');
const centro=()=>{{let x=ojo.offsetWidth/2,y=ojo.offsetHeight*.56,e=ojo;while(e&&e!==cam){{x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}}return [x,y]}};
tl.fromTo('#cam2',{{scale:1,x:0,y:0}},{{scale:70,x:()=>(540-centro()[0]).toFixed(1),y:()=>(960-centro()[1]).toFixed(1),duration:t(1.6),ease:'power3.in',immediateRender:false,
  transformOrigin:()=>centro()[0].toFixed(1)+'px '+centro()[1].toFixed(1)+'px'}},t(14.4));
// 3. demos: el teléfono sale del zoom y cada demo avanza su animación real
tl.fromTo('#tel3',{{scale:3.2,y:300}},{{scale:1,y:0,duration:.6,ease:'power3.out'}},t(16));
const DM=window.__demos||[];const NJ={NJ};
DM.forEach((o,j)=>{{const a=16+j*6,b=a+6,id=o.d.dataset.s,cap='#d_'+id,pr={{p:0}};
  tl.set(cap,{{opacity:1,zIndex:j+1}},t(a)).set('#n_'+id,{{opacity:1}},t(a));
  if(j)[ // cortes alternos: seco, barrido y zoom
   ()=>{{}},
   ()=>tl.fromTo(cap,{{xPercent:100}},{{xPercent:0,duration:.35,ease:'power4.out'}},t(a)),
   ()=>tl.fromTo(cap,{{scale:1.6,opacity:0}},{{scale:1,opacity:1,duration:.4,ease:'power3.out'}},t(a)),
  ][j%3]();
  tl.fromTo(pr,{{p:0}},{{p:.98,duration:t(6),ease:'none',onUpdate:()=>o.fn(pr.p)}},t(a));
  tl.fromTo('#n_'+id+' b',{{yPercent:110}},{{yPercent:0,duration:.35,ease:'power4.out'}},t(a)+.05).fromTo('#n_'+id+' .eti',{{scale:0}},{{scale:1,duration:.35,ease:'back.out(2)'}},t(a)+.2);
  if(j<NJ-1)tl.set(['#n_'+id],{{opacity:0}},t(b)).set(cap,{{opacity:0}},t(b)+.45);
  if(j%2)tl.fromTo('#tel3',{{scale:1.04}},{{scale:1,duration:.4,ease:'power2.out',immediateRender:false}},t(a));}});
// 4. chat: escribe, llega, contesta; y el comentario de la marca
tl.fromTo('#tel4',{{y:1300}},{{y:0,duration:.5,ease:'power4.out'}},t(64));
{json.dumps([[j,q,b] for j,(q,_,b) in enumerate(CHAT)])}.forEach(([j,q,b])=>{{
  if(q==='yo'){{tl.fromTo('#b'+j,{{opacity:0,scale:.75,transformOrigin:'100% 100%'}},{{opacity:1,scale:1,duration:.12}},t(b)).set('#w'+j,{{opacity:1}},t(b+1.5)).set('#w'+j,{{display:'none'}},t(b+4));
    [0,1,2].forEach(i=>tl.fromTo('#w'+j+' i:nth-child('+(i+1)+')',{{y:0}},{{y:-6,duration:.2,yoyo:true,repeat:5,ease:'sine.inOut'}},t(b+1.5)+i*.12))}}
  else tl.fromTo('#b'+j,{{opacity:0,scale:.75,transformOrigin:'0% 100%'}},{{opacity:1,scale:1,duration:.12}},t(b));}});
tl.fromTo('#com',{{y:400,opacity:0}},{{y:0,opacity:1,duration:.45,ease:'back.out(1.4)'}},t(82));
document.querySelectorAll('#comt .c').forEach((c,i)=>tl.set(c,{{opacity:1}},t(82.5)+i*.045));
tl.fromTo('#cor',{{scale:1}},{{scale:1.8,duration:.12,yoyo:true,repeat:1}},t(86));
// 5. zoom hacia atrás: el teléfono se aleja y vuelve la mascota
tl.fromTo('#tel5',{{scale:1,opacity:1}},{{scale:.12,y:-120,opacity:0,duration:.6,ease:'power3.in'}},t(88)).fromTo('#m5',{{scale:2.2,opacity:0}},{{scale:1,opacity:1,duration:.6,ease:'power3.out'}},t(88)+.2);
{frames('#m5',0,88,101)}
tl.fromTo('#z5 .ren',{{yPercent:60,opacity:0,filter:'blur(14px)'}},{{yPercent:0,opacity:1,filter:'blur(0px)',duration:.45,stagger:t(1)}},t(90)).fromTo('#z5 .sub2',{{opacity:0}},{{opacity:1,duration:.3}},t(92));
'''
# la música suena todo el video
musica=f'<audio id="musica" class="clip" src="assets/bgm/deliberate-thought.mp3" data-start="0" data-duration="{f.dur}" data-track-index="8" data-volume="1" data-fade-out="1.4"></audio>\n'
pagina=escribir(f,x('Inspírate: webs que llaman la atención','Get inspired: websites that stand out'),css,js+jsfin,CRED,None,audio=musica,llamada=x('Pide tu presupuesto',LLAMADA_EN),lang=L)
pagina=pagina.replace('<script src="assets/gsap.min.js"></script>','<script src="assets/gsap.min.js"></script>')
pagina=pagina.replace('<script>\nconst B=','<script src="assets/inspirate/demos.js"></script>\n<script>\nconst B=',1)
open(D+'/index.html','w').write(pagina)
print('duración',f.dur,'demos',[k for k,_ in DEMOS])
